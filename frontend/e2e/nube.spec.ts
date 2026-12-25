// Login y partida en la nube, con un Supabase simulado (las peticiones se responden desde el test).
import { expect, test, type Page } from '@playwright/test'
import { abrir, comprobar, escribirComandos } from './ayudas'

const USUARIO = { id: '11111111-1111-1111-1111-111111111111', email: 'oscar@correo.es', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
interface Fila { datos: { logros: Record<string, { estrellas: number; xp: number }>; xpExtra: Record<string, number>; dias: string[] } }

async function simularSupabase(page: Page, inicial: Fila | null = null, tablaRota = false) {
  const nube: { fila: Fila | null } = { fila: inicial }
  await page.route('https://pizarra-prueba.supabase.co/**', async (ruta) => {
    const peticion = ruta.request()
    const url = new URL(peticion.url())
    if (url.pathname === '/auth/v1/token') {
      const cuerpo = peticion.postDataJSON() as { password?: string }
      if (cuerpo.password !== 'correcta') return ruta.fulfill({ status: 400, json: { code: 'invalid_credentials', message: 'Invalid login credentials' } })
      const ahora = Math.floor(Date.now() / 1000)
      return ruta.fulfill({ json: { access_token: 'token', token_type: 'bearer', expires_in: 3600, expires_at: ahora + 3600, refresh_token: 'refresco', user: USUARIO } })
    }
    if (url.pathname === '/auth/v1/logout') return ruta.fulfill({ status: 204 })
    if (url.pathname !== '/rest/v1/pizarra_partida' || tablaRota) return ruta.fulfill({ status: 404, json: { code: '42P01', message: 'no existe' } })
    if (peticion.method() === 'GET') return ruta.fulfill({ json: nube.fila ? [nube.fila] : [] })
    nube.fila = peticion.postDataJSON() as Fila
    return ruta.fulfill({ status: 201, json: [] })
  })
  return nube
}
async function entrar(page: Page, contrasena: string) {
  await page.getByLabel('Email').fill('oscar@correo.es')
  await page.getByLabel('Contraseña').fill(contrasena)
  await page.getByRole('button', { name: 'Entrar' }).click()
}
const LOGRO = { estrellas: 3, xp: 20, hecho: '2026-12-01T10:00:00Z' }

test('sin sesión pide login y rechaza una contraseña incorrecta', async ({ page }) => {
  await simularSupabase(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Entra en tu aula' })).toBeVisible()
  await expect(page.getByLabel('Mundos')).toHaveCount(0)
  await entrar(page, 'mal')
  await expect(page.getByRole('alert')).toHaveText('Email o contraseña incorrectos.')
})

test('trae la partida de la nube y sube estrellas, XP y racha', async ({ page }) => {
  const nube = await simularSupabase(page, { datos: { logros: { 'term-01': LOGRO }, xpExtra: { movil: 7 }, dias: ['2026-12-01'] } })
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByRole('group', { name: 'Tu partida' })).toContainText('27 XP')
  await abrir(page, 'term-02')
  await escribirComandos(page, ['cd Documentos'])
  expect((await comprobar(page)).aprobado).toBe(true)
  await expect.poll(() => nube.fila?.datos.logros['term-02']).toMatchObject({ estrellas: 3, xp: 20 })
  expect(nube.fila?.datos.logros['term-01']).toMatchObject({ estrellas: 3 })
  expect(nube.fila?.datos.xpExtra.movil).toBe(7)
  expect(nube.fila?.datos.dias).toHaveLength(2)
})

test('un cambio hecho mientras se está subiendo también llega', async ({ page }) => {
  const nube = await simularSupabase(page)
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByLabel('Mundos')).toBeVisible()
  for (const [id, c] of [['term-02', 'cd Documentos'], ['term-04', 'mkdir mi-web']] as const) {
    await abrir(page, id)
    await escribirComandos(page, [c])
    await comprobar(page)
  }
  await expect.poll(() => Object.keys(nube.fila?.datos.logros ?? {}).sort()).toEqual(['term-02', 'term-04'])
})

test('si la nube falla un momento, se reintenta solo', async ({ page }) => {
  const nube = await simularSupabase(page)
  let caida = true
  await page.route('**/rest/v1/pizarra_partida**', (ruta) => (caida ? ruta.fulfill({ status: 503, json: { message: 'caída' } }) : ruta.fallback()))
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByLabel('Mundos')).toBeVisible()
  expect(nube.fila).toBeNull()
  caida = false
  await expect.poll(() => nube.fila !== null, { timeout: 10_000 }).toBe(true)
})

test('salir justo después de aprobar no pierde nada', async ({ page }) => {
  const nube = await simularSupabase(page, { datos: { logros: {}, xpExtra: {}, dias: [], cambiado: '2099-01-01T00:00:00Z' } as Fila['datos'] })
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByLabel('Mundos')).toBeVisible()
  await abrir(page, 'term-02')
  await escribirComandos(page, ['cd Documentos'])
  await comprobar(page)
  await page.getByLabel('Ajustes').click()
  await page.getByRole('button', { name: /Salir/ }).click()
  await expect(page.getByRole('heading', { name: 'Entra en tu aula' })).toBeVisible()
  expect(nube.fila?.datos.logros['term-02']).toBeDefined()
})

test('salir vuelve a pedir login', async ({ page }) => {
  await simularSupabase(page)
  await page.goto('/')
  await entrar(page, 'correcta')
  await page.getByLabel('Ajustes').click()
  await page.getByRole('button', { name: /Salir/ }).click()
  await expect(page.getByRole('heading', { name: 'Entra en tu aula' })).toBeVisible()
})

test('si la tabla falla se puede jugar igual, y avisa con opción de reintentar', async ({ page }) => {
  await simularSupabase(page, null, true)
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByLabel('Mundos')).toBeVisible()
  await page.getByLabel('Ajustes').click()
  await expect(page.getByText(/No se ha podido guardar en la nube/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reintentar' })).toBeVisible()
})
