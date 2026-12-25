// El robot juega como el alumno: escribe, falla, pide ayuda, aprueba, sale y vuelve.
import { expect, test, type Page } from '@playwright/test'
import { abrir, comprobar, escribirCodigo, escribirComandos } from './ayudas'

const DOBLE = 'function doble(n) {\n  return n * 2\n}'
const jugador = (page: Page) => page.getByRole('group', { name: 'Tu partida' })
const superada = (page: Page) => page.getByText('Misión superada', { exact: true })

/** Deja hechas unas misiones, como si el alumno ya las hubiera jugado. */
async function conHechas(page: Page, ids: string[]) {
  await page.addInitScript((lista) => {
    if (window.top !== window || localStorage.getItem('pizarra-estelar:partida')) return
    const logros = Object.fromEntries(lista.map((id) => [id, { estrellas: 3, xp: 20, hecho: '2026-12-20T10:00:00Z' }]))
    localStorage.setItem('pizarra-estelar:partida', JSON.stringify({ state: { partida: { logros, cambiado: '2026-12-20T10:00:00Z' }, dueno: null }, version: 2 }))
  }, ids)
}

test('el aula cabe entera en un portátil, sin desplazar la página', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 })
  for (const id of ['js-16', 'term-09', 'react-23', 'css-06']) {
    await abrir(page, id)
    const alto = await page.evaluate(() => document.documentElement.scrollHeight)
    expect(alto, id).toBeLessThanOrEqual(768)
    const boton = await page.getByRole('button', { name: 'Comprobar' }).boundingBox()
    expect(boton!.y + boton!.height, id).toBeLessThanOrEqual(768)
  }
})

test('tres fallos: Nova da una clase y tu código sigue ahí', async ({ page }) => {
  await abrir(page, 'js-23')
  await escribirCodigo(page, 'function doble(n) {\n  n * 2\n}')
  for (let i = 0; i < 2; i++) expect((await comprobar(page)).aprobado).toBe(false)
  await expect(page.getByRole('img', { name: 'Vidas: 1 de 3' })).toBeVisible()
  await page.getByRole('button', { name: 'Comprobar' }).click()
  const clase = page.getByRole('dialog', { name: 'Clase de Nova' })
  await expect(clase.getByText('¿Qué es una función?')).toBeVisible()
  await clase.getByRole('button', { name: /Seguir/ }).click()
  await clase.getByRole('button', { name: /Seguir/ }).click()
  await clase.getByRole('button', { name: /Ver el ejemplo/ }).click()
  await expect(clase.getByLabel('Ejemplo del profesor')).toContainText('triple(3)', { timeout: 10_000 })
  await clase.getByRole('button', { name: /Lo intento otra vez/ }).click()
  await expect(page.locator('.cm-content')).toContainText('n * 2')
  await escribirCodigo(page, DOBLE)
  expect((await comprobar(page)).aprobado).toBe(true)
  await expect(page.locator('.superada').getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
  // Con ayuda también cuenta como hecho.
  await page.goto('/tema/js-funciones-basicas')
  await expect(page.locator('.mision-hecha')).toHaveCount(1)
})

test('a la primera: 3 estrellas, XP y Enter lleva a la siguiente misión', async ({ page }) => {
  await abrir(page, 'js-23')
  await escribirCodigo(page, DOBLE)
  await page.keyboard.press('Control+Enter')
  await expect(superada(page)).toBeVisible()
  await expect(page.locator('.superada').getByRole('img', { name: '3 de 3 estrellas' })).toBeVisible()
  await expect(jugador(page)).toContainText('20 XP')
  await expect(page.getByRole('link', { name: /Siguiente misión/ })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/js-24/)
  await page.reload()
  await expect(jugador(page)).toContainText('20 XP')
})

test('el editor: Tab mete espacios, el borrador aguanta una recarga y se puede empezar de nuevo', async ({ page }) => {
  await abrir(page, 'e-js-5')
  await page.locator('.cm-content').click()
  await page.keyboard.press('Control+Home')
  await page.keyboard.press('Tab')
  await expect(page.locator('.cm-line').first()).toHaveText('  function puedeEntrar(edad) {')
  await page.keyboard.type('// mío ')
  await page.reload()
  await expect(page.locator('.cm-content')).toContainText('// mío')
  await page.getByRole('button', { name: /Empezar de nuevo/ }).click()
  await expect(page.locator('.cm-content')).not.toContainText('// mío')
})

test('dejar el hueco sin rellenar avisa, pero no quita vidas', async ({ page }) => {
  await abrir(page, 'h-js-7')
  await page.getByRole('button', { name: 'Comprobar' }).click()
  await expect(page.getByText(/Queda un hueco por rellenar/)).toBeVisible()
  await expect(page.getByRole('img', { name: 'Vidas: 3 de 3' })).toBeVisible()
  // El hueco ya está elegido: basta con escribir.
  await page.reload()
  await page.locator('.cm-content').waitFor()
  await page.keyboard.type('return')
  expect((await comprobar(page)).fallos).toEqual([])
})

test('un error de escritura marca su línea', async ({ page }) => {
  await abrir(page, 'js-23')
  await escribirCodigo(page, 'function doble(n) {\n  return n *\n}')
  await comprobar(page)
  await expect(page.locator('.cm-linea-fallo')).toHaveText('}')
  await expect(page.locator('.panel-mision')).toContainText('Línea 3')
})

test('la consola prueba el código sin gastar vidas', async ({ page }) => {
  await abrir(page, 'js-23')
  await escribirCodigo(page, 'function doble(n) {\n  return n * 3\n}')
  await page.getByRole('button', { name: /Ejecutar/ }).click()
  await expect(page.getByRole('region', { name: 'Consola' })).toContainText('doble(4) → 12')
  await expect(page.getByRole('img', { name: 'Vidas: 3 de 3' })).toBeVisible()
})

test('React se ve en vivo y funciona mientras se escribe', async ({ page }) => {
  await abrir(page, 'react-11')
  const previa = page.frameLocator('iframe[title="Vista previa"]')
  await previa.getByRole('button', { name: '+1' }).click()
  await expect(previa.getByText('Clientes: 1')).toBeVisible()
})

test('terminal: el explorador enseña lo que se crea y ↑ repite un comando', async ({ page }) => {
  await abrir(page, 'term-04')
  await escribirComandos(page, ['mkdir mi-web'])
  await expect(page.getByLabel('Explorador de archivos')).toContainText('mi-web')
  await page.keyboard.press('ArrowUp')
  await expect(page.getByLabel('Escribe un comando')).toHaveValue('mkdir mi-web')
  await escribirComandos(page, ['cls'])
  await expect(page.locator('.terminal-salida')).toHaveCount(0)
  expect((await comprobar(page)).fallos).toEqual([])
})

test('reto: cerrado sin misiones; con cinco hechas se juega sin pistas', async ({ page }) => {
  await page.goto('/reto')
  await expect(page.getByText(/Completa 3 misiones más/)).toBeVisible()
  await page.evaluate(() => localStorage.clear())
  await conHechas(page, ['term-01', 'term-02', 'term-04'])
  await page.goto('/reto')
  await page.getByRole('button', { name: /Acepto el reto/ }).click()
  await expect(page.getByRole('button', { name: 'Pista' })).toHaveCount(0)
  for (let i = 0; i < 3; i++) {
    const titulo = await page.locator('.panel-mision h1').innerText()
    await escribirComandos(page, titulo.includes('Dónde') || titulo.includes('dónde') ? ['pwd'] : titulo.includes('Documentos') ? ['cd Documentos'] : ['mkdir mi-web'])
    expect((await comprobarGolpe(page))).toBe(true)
    await page.getByRole('button', { name: /Siguiente|Ver el resultado/ }).click()
  }
  await expect(page.getByRole('heading', { name: '¡Reto perfecto!' })).toBeVisible()
  await expect(jugador(page)).toContainText('XP')
})

async function comprobarGolpe(page: Page) {
  await page.getByRole('button', { name: 'Comprobar' }).click()
  await expect(page.getByText('¡Golpe!')).toBeVisible()
  return true
}

test('jefe: cerrado al principio; tres fallos y gana él', async ({ page }) => {
  await page.goto('/jefe/css')
  await expect(page.getByText(/Antes, completa el 60 %/)).toBeVisible()
  await page.evaluate(() => localStorage.clear())
  await conHechas(page, ['h-css-1', 'e-css-1', 'css-01', 'css-02', 'css-03', 'h-css-2'])
  await page.goto('/jefe/css')
  await page.getByRole('button', { name: /A por él/ }).click()
  await escribirCodigo(page, 'p { color: green; }')
  await comprobar(page)
  await comprobar(page)
  await page.getByRole('button', { name: 'Comprobar' }).click()
  await expect(page.getByRole('heading', { name: 'Esta vez ha ganado él' })).toBeVisible()
})

test('mapa, día y noche, y una dirección que no existe', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Terminal/ })).toBeVisible()
  await page.getByLabel('Ajustes').click()
  await page.getByRole('button', { name: /Modo día/ }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-modo', 'dia')
  await page.goto('/temario/cobol')
  await expect(page.getByText('Esta página no está en el mapa estelar.')).toBeVisible()
})

test('no se ganan estrellas con la solución ya puesta ni recargando tras pedir ayuda', async ({ page }) => {
  await abrir(page, 'js-23')
  await page.getByRole('button', { name: 'Enséñame' }).click()
  await page.getByRole('button', { name: 'Cerrar la clase' }).click()
  await escribirCodigo(page, DOBLE)
  await page.reload()
  await expect(page.locator('.cm-content')).toContainText('n * 2')
  expect((await comprobar(page)).aprobado).toBe(true)
  await expect(page.locator('.superada').getByRole('img', { name: '1 de 3 estrellas' })).toBeVisible()
  await abrir(page, 'js-23')
  await expect(page.locator('.cm-content')).not.toContainText('n * 2')
})

test('un error dentro de un clic se explica en español', async ({ page }) => {
  await abrir(page, 'dom-03')
  await escribirCodigo(page, 'document.querySelector("#btn").addEventListener("click", () => {\n  salidaa.textContent = "Hola Oscar"\n})')
  await comprobar(page)
  await expect(page.locator('.panel-mision')).toContainText('«salidaa» no existe')
})

test('dos pestañas: lo que haces en una no borra lo de la otra', async ({ context }) => {
  const [una, otra] = [await context.newPage(), await context.newPage()]
  await abrir(una, 'term-04')
  await abrir(otra, 'term-02')
  await escribirComandos(una, ['mkdir mi-web'])
  expect((await comprobar(una)).aprobado).toBe(true)
  await escribirComandos(otra, ['cd Documentos'])
  expect((await comprobar(otra)).aprobado).toBe(true)
  await otra.goto('/')
  await expect(otra.locator('.portada-cifras')).toContainText('2 de 237')
})
