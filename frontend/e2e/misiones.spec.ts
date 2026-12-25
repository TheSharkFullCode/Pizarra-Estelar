// Todas las misiones, una a una y en la web: la solución aprueba, y el código de partida o una respuesta mala no.
import { expect, test, type Page } from '@playwright/test'
import { todasLasUbicaciones } from '../src/lib/temario'
import { abrir, comprobar, escribirCodigo, escribirComandos } from './ayudas'
import { CAMBIOS, HUECOS } from './soluciones/cambios'
import { CODIGO } from './soluciones/codigo'
import * as terminal from './soluciones/terminal'
import * as variantes from './soluciones/variantes'

const MISIONES = todasLasUbicaciones().map((u) => u.ejercicio)
const PROYECTOS = todasLasUbicaciones().filter((u) => u.proyectoId)
/** En los proyectos, la solución de un paso es el código con el que empieza el siguiente. */
const delPasoSiguiente = (id: string) => {
  const i = PROYECTOS.findIndex((u) => u.ejercicio.id === id)
  return i >= 0 && PROYECTOS[i + 1]?.proyectoId === PROYECTOS[i]?.proyectoId ? PROYECTOS[i + 1]?.ejercicio.codigoInicial : undefined
}
function solucion(id: string, partida = ''): string | undefined {
  if (HUECOS[id]) return partida.replaceAll('___', () => HUECOS[id]!)
  if (CAMBIOS[id]) return CAMBIOS[id].reduce((c, [de, a]) => { expect(c, `${id}: ${de}`).toContain(de); return c.replace(de, () => a) }, partida)
  return CODIGO[id] ?? delPasoSiguiente(id)
}
const intentar = async (page: Page, id: string, codigo: string) => {
  await abrir(page, id)
  await escribirCodigo(page, codigo)
  return comprobar(page)
}
test('todo-04 · también vale: con prev y tres puntos', async ({ page }) => {
  const codigo = delPasoSiguiente('todo-04')!.replace('setTareas([...tareas,', 'setTareas((prev) => [...prev,')
  expect(codigo).toContain('...prev')
  expect((await intentar(page, 'todo-04', codigo)).fallos).toEqual([])
})
test.use({ contextOptions: { reducedMotion: 'reduce' } })

for (const e of MISIONES) {
  test(`${e.id} · la solución aprueba`, async ({ page }) => {
    if (e.lenguaje === 'terminal') {
      expect(terminal.COMANDOS[e.id], 'falta su solución').toBeDefined()
      await abrir(page, e.id)
      await escribirComandos(page, terminal.COMANDOS[e.id]!)
      expect((await comprobar(page)).fallos).toEqual([])
      return
    }
    const codigo = solucion(e.id, e.codigoInicial)
    expect(codigo, 'falta su solución').toBeDefined()
    // Antes, el código de partida tal cual (o el hueco mal rellenado) no puede aprobar.
    if (e.codigoInicial) expect((await intentar(page, e.id, e.codigoInicial.replaceAll('___', 'zzz'))).aprobado, 'el código de partida aprueba').toBe(false)
    expect((await intentar(page, e.id, codigo!)).fallos).toEqual([])
  })
}
for (const [id, que, codigo] of variantes.TAMBIEN_VALEN) test(`${id} · también vale: ${que}`, async ({ page }) => { expect((await intentar(page, id, codigo)).fallos).toEqual([]) })
for (const [id, que, codigo] of variantes.NO_VALEN) test(`${id} · no vale: ${que}`, async ({ page }) => { expect((await intentar(page, id, codigo)).aprobado).toBe(false) })
for (const [id, que, comandos] of terminal.TAMBIEN_VALEN) test(`${id} · también vale: ${que}`, async ({ page }) => { await abrir(page, id); await escribirComandos(page, comandos); expect((await comprobar(page)).fallos).toEqual([]) })
for (const [id, que, comandos] of terminal.NO_VALEN) test(`${id} · no vale: ${que}`, async ({ page }) => { await abrir(page, id); await escribirComandos(page, comandos); expect((await comprobar(page)).aprobado).toBe(false) })
