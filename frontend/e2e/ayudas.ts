// Lo que hace el robot en el aula: escribir, comprobar y mirar si ha aprobado.
import { expect, type Page } from '@playwright/test'

export async function abrir(page: Page, id: string) {
  await page.goto(`/aula/${id}`)
  await page.getByRole('button', { name: 'Comprobar' }).waitFor()
}
export async function escribirCodigo(page: Page, codigo: string) {
  await page.locator('.cm-content').fill(codigo)
}
export async function escribirComandos(page: Page, comandos: string[]) {
  const entrada = page.getByLabel('Escribe un comando')
  for (const c of comandos) {
    await entrada.fill(c)
    await entrada.press('Enter')
  }
}
/** Pulsa Comprobar y devuelve si ha aprobado y lo que falla. */
export async function comprobar(page: Page): Promise<{ aprobado: boolean; fallos: string[] }> {
  await page.getByRole('button', { name: 'Comprobar' }).click()
  const superada = page.getByText('Misión superada', { exact: true })
  const mal = page.locator('.objetivo-mal')
  const nova = page.locator('.panel-mision .nova-animo, .panel-mision .nova-explica')
  await expect.poll(async () => (await superada.count()) > 0 || (await mal.count()) > 0 || ((await nova.count()) > 0 && (await page.getByText('A ver…').count()) === 0), { timeout: 12_000, intervals: [40, 80, 150] }).toBe(true)
  const aprobado = (await superada.count()) > 0
  return { aprobado, fallos: aprobado ? [] : [...(await mal.allInnerTexts()), await page.locator('.panel-mision [role=status]').innerText()] }
}
