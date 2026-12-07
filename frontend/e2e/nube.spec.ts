// Login y sincronización con un Supabase simulado (las peticiones se responden desde el test).
import { expect, test, type Page } from '@playwright/test'

const USUARIO = { id: '11111111-1111-1111-1111-111111111111', email: 'oscar@correo.es', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }

async function simularSupabase(page: Page, filasIniciales: object[] = [], tablaRota = false) {
  const subidas: unknown[] = []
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
    if (url.pathname === '/rest/v1/pizarra_progreso' && tablaRota) return ruta.fulfill({ status: 404, json: { code: '42P01', message: 'relation "public.pizarra_progreso" does not exist' } })
    if (url.pathname === '/rest/v1/pizarra_progreso' && peticion.method() === 'GET') return ruta.fulfill({ json: filasIniciales })
    if (url.pathname === '/rest/v1/pizarra_progreso' && peticion.method() === 'POST') {
      subidas.push(peticion.postDataJSON())
      return ruta.fulfill({ status: 201, json: [] })
    }
    return ruta.fulfill({ status: 404, json: {} })
  })
  return subidas
}

async function entrar(page: Page, contrasena: string) {
  await page.getByLabel('Email').fill('oscar@correo.es')
  await page.getByLabel('Contraseña').fill(contrasena)
  await page.getByRole('button', { name: 'ENTRAR' }).click()
}

test('sin sesión pide login y rechaza una contraseña incorrecta', async ({ page }) => {
  await simularSupabase(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Entra en tu aula/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Hoy escribes código/ })).toHaveCount(0)
  await entrar(page, 'mal')
  await expect(page.getByRole('alert')).toHaveText('Email o contraseña incorrectos.')
})

test('al entrar carga el progreso de la nube y sube lo nuevo', async ({ page }) => {
  const subidas = await simularSupabase(page, [{ ejercicio_id: 'term-01', estado: 'completado', nivel_repaso: 0, proximo_repaso: null, actualizado: '2026-12-01T10:00:00Z' }])
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByText('☁️ Guardado en la nube')).toBeVisible()
  await page.goto('/tema/terminal-moverse')
  await expect(page.getByLabel('hecho')).toHaveCount(1)
  await page.goto('/aula/term-02')
  await page.locator('#entrada-codigo').fill('cd Documentos')
  await page.locator('#entrada-codigo').press('Enter')
  await page.getByRole('button', { name: 'ENTREGAR' }).click()
  await expect(page.getByText('¡Perfecto! Ejercicio superado.')).toBeVisible()
  await expect.poll(() => JSON.stringify(subidas)).toContain('term-02')
})

test('salir vuelve a pedir login', async ({ page }) => {
  await simularSupabase(page)
  await page.goto('/')
  await entrar(page, 'correcta')
  await page.getByRole('button', { name: /Salir/ }).click()
  await expect(page.getByRole('heading', { name: /Entra en tu aula/ })).toBeVisible()
})

test('si la tabla falla, la app se puede usar y avisa con opción de reintentar', async ({ page }) => {
  await simularSupabase(page, [], true)
  await page.goto('/')
  await entrar(page, 'correcta')
  await expect(page.getByText(/No se pudo guardar en la nube/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reintentar' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Hoy escribes código/ })).toBeVisible()
})
