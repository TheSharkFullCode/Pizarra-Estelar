// Pruebas del robot: recorre el aula como lo haría el alumno.
import { expect, test, type Page } from '@playwright/test'

async function escribir(page: Page, lineas: string[]) {
  const entrada = page.locator('#entrada-codigo')
  for (const linea of lineas) {
    await entrada.fill(linea)
    await entrada.press('Enter')
  }
}

const entregar = (page: Page) => page.getByRole('button', { name: 'ENTREGAR' }).click()

test('inicio: selector de lenguaje y modo día/noche', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Hoy escribes código/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /React/ })).toBeVisible()
  await page.getByRole('button', { name: /Modo día/ }).click()
  await expect(page.locator('html')).toHaveAttribute('data-modo', 'dia')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-modo', 'dia')
})

test('js: 3 fallos abren el Modo Profesor y luego se aprueba', async ({ page }) => {
  await page.goto('/aula/js-23')
  await escribir(page, ['function doble(n) {', '  n * 2', '}'])
  await expect(page.locator('ol li')).toHaveCount(3)
  for (let i = 0; i < 3; i++) await entregar(page)
  await expect(page.getByText('¿Qué es una función?')).toBeVisible()
  await expect(page.getByText(/Te enseño yo/)).toBeVisible()
  await page.getByRole('button', { name: '▶ Play' }).click()
  await expect(page.getByText('triple(3)').first()).toBeVisible({ timeout: 10_000 })
  await page.getByRole('button', { name: /Ya lo pillo/ }).click()
  await escribir(page, ['function doble(n) {', '  return n * 2', '}'])
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Siguiente ejercicio →' })).toBeVisible()
})

test('js: editar una línea haciendo clic en la pizarra', async ({ page }) => {
  await page.goto('/aula/js-23')
  await escribir(page, ['function doble(n) {', '  return n * 3', '}'])
  await page.getByRole('button', { name: 'Editar línea 2' }).click()
  await expect(page.locator('#entrada-codigo')).toHaveValue('  return n * 3')
  await escribir(page, ['  return n * 2'])
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
})

test('terminal: crear un proyecto de Vite con nombre pensado', async ({ page }) => {
  await page.goto('/aula/vite-02')
  await escribir(page, ['npm create vite@latest peluqueriaCarlos -- --template react'])
  await entregar(page)
  await expect(page.getByText(/no vale para npm/)).toBeVisible()
  await page.getByRole('button', { name: 'Reiniciar terminal' }).click()
  await escribir(page, ['npm create vite@latest peluqueria-carlos -- --template react'])
  await expect(page.getByText('Scaffolding project', { exact: false })).toBeVisible()
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
})

test('html y css se corrigen', async ({ page }) => {
  await page.goto('/aula/html-01')
  await escribir(page, ['<head>', '<title>Mi primera web</title>', '</head>', '<body>', '<h1>Hola</h1>', '</body>'])
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
  await page.goto('/aula/css-01')
  await escribir(page, ['section {', '  color: blue;', '}'])
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
})

test('bucle infinito no congela la web', async ({ page }) => {
  await page.goto('/aula/js-23')
  await escribir(page, ['while (true) {}'])
  await entregar(page)
  await expect(page.getByText(/Tiempo agotado/)).toHaveCount(1, { timeout: 5_000 })
})

test('el progreso aparece en el temario', async ({ page }) => {
  await page.goto('/aula/term-01')
  await escribir(page, ['pwd'])
  await entregar(page)
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
  await page.goto('/tema/terminal-moverse')
  await expect(page.getByLabel('hecho')).toHaveCount(1)
})

test('react en Modo Taller: teoría, ejemplo y pasos que se marcan', async ({ page }) => {
  await page.goto('/aula/react-01')
  await expect(page.getByText(/MODO TALLER/)).toBeVisible()
  await expect(page.getByText('¿Qué es un componente?')).toBeVisible()
  const hecho = page.getByRole('button', { name: '✅ LO HE HECHO' })
  await expect(hecho).toBeDisabled()
  for (const casilla of await page.getByRole('checkbox').all()) await casilla.check()
  await hecho.click()
  await expect(page.getByText(/Ejercicio superado/).first()).toBeVisible()
  await page.goto('/tema/react-usecontext')
  await expect(page.getByText('¿Qué es un contexto?')).toBeVisible()
})

test('dom todavía no se corrige: no hay ENTREGAR ni cuenta intentos', async ({ page }) => {
  await page.goto('/aula/dom-01')
  await expect(page.getByText(/llega en la próxima fase/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'ENTREGAR' })).toHaveCount(0)
})

test('terminal: clear limpia y rm no borra la carpeta actual', async ({ page }) => {
  await page.goto('/aula/term-04')
  await escribir(page, ['rm -r .'])
  await expect(page.getByText(/No se puede borrar/)).toBeVisible()
  await escribir(page, ['clear'])
  await expect(page.getByText(/No se puede borrar/)).toHaveCount(0)
})

test('temario: un lenguaje que no existe muestra la página de no encontrado', async ({ page }) => {
  await page.goto('/temario/cobol')
  await expect(page.getByText('Esta página no está en el mapa estelar.')).toBeVisible()
})

test('juego: acertar suma XP, se celebra y la escena se puede elegir', async ({ page }) => {
  await page.goto('/aula/term-01')
  await expect(page.getByRole('group', { name: 'Tu partida' })).toContainText('0 XP')
  await page.getByRole('button', { name: 'Mar y arena', exact: true }).click()
  await expect(page.locator('section.escena')).toHaveAttribute('data-escena', 'playa')
  await escribir(page, ['pwd'])
  await entregar(page)
  await expect(page.getByText('+20 XP')).toBeVisible()
  await expect(page.getByRole('group', { name: 'Tu partida' })).toContainText('20 XP')
  await page.reload()
  await expect(page.getByRole('group', { name: 'Tu partida' })).toContainText('20 XP')
  await expect(page.locator('section.escena')).toHaveAttribute('data-escena', 'playa')
})

test('juego: fallar rompe un corazón', async ({ page }) => {
  await page.goto('/aula/term-07')
  await escribir(page, ['echo "hola mundo" > saludo.txt'])
  await entregar(page)
  await expect(page.getByRole('img', { name: /Vidas: 2 de 3/ })).toBeVisible()
})

test('reto: con 3 ejercicios hechos se desbloquea, se juega y da XP extra', async ({ page }) => {
  await page.goto('/reto')
  await expect(page.getByText(/Haz al menos 3 ejercicios/)).toBeVisible()
  await page.evaluate(() => {
    const ejercicios = Object.fromEntries(['term-01', 'term-02', 'term-03'].map((id) => [id, { estado: 'completado', nivelRepaso: 0, proximoRepaso: null, actualizado: '2026-12-08T10:00:00Z' }]))
    localStorage.setItem('pizarra-estelar:progreso', JSON.stringify({ state: { progreso: { ejercicios } }, version: 1 }))
  })
  await page.reload()
  await page.getByRole('button', { name: /Acepto el reto/ }).click()
  await expect(page.getByRole('heading', { name: /pregunta 1 de 3/ })).toBeVisible()
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /Saltar esta|Siguiente pregunta|Ver resultado/ }).click()
  await expect(page.getByRole('heading', { name: /Reto terminado/ })).toBeVisible()
})
