import { describe, expect, it } from 'vitest'
import type { Progreso, RegistroEjercicio } from '../types/progreso'
import { cambiados, filaARegistro, fusionarProgreso, registroAFila } from './sincronizar'

const reg = (actualizado: string, estado: RegistroEjercicio['estado'] = 'completado'): RegistroEjercicio => ({ estado, nivelRepaso: 0, proximoRepaso: null, actualizado })
const prog = (ejercicios: Record<string, RegistroEjercicio>): Progreso => ({ version: 1, ejercicios })

describe('sincronizar', () => {
  it('fila de la nube ↔ registro', () => {
    const r: RegistroEjercicio = { estado: 'repaso', nivelRepaso: 2, proximoRepaso: '2026-12-10T10:00:00.000Z', actualizado: '2026-12-07T10:00:00.000Z' }
    const fila = registroAFila('js-23', r)
    expect(fila).toEqual({ ejercicio_id: 'js-23', estado: 'repaso', nivel_repaso: 2, proximo_repaso: r.proximoRepaso, actualizado: r.actualizado })
    expect(filaARegistro(fila)).toEqual(r)
  })
  it('descarta filas con estado desconocido', () => {
    expect(filaARegistro({ ejercicio_id: 'a', estado: 'raro', nivel_repaso: 0, proximo_repaso: null, actualizado: '2026-12-07T10:00:00Z' })).toBeNull()
  })
  it('fusionar: gana el registro más reciente y se juntan los dos lados', () => {
    const local = prog({ a: reg('2026-12-07T10:00:00Z'), b: reg('2026-12-01T10:00:00Z') })
    const nube = prog({ b: reg('2026-12-05T10:00:00Z', 'repaso'), c: reg('2026-12-02T10:00:00Z') })
    const r = fusionarProgreso(local, nube)
    expect(Object.keys(r.ejercicios).sort()).toEqual(['a', 'b', 'c'])
    expect(r.ejercicios.b?.estado).toBe('repaso')
  })
  it('cambiados: lo que hay que subir', () => {
    const antes = prog({ a: reg('2026-12-01T10:00:00Z') })
    const despues = prog({ a: reg('2026-12-01T10:00:00Z'), b: reg('2026-12-02T10:00:00Z') })
    expect(cambiados(antes, despues)).toEqual(['b'])
    expect(cambiados(despues, despues)).toEqual([])
  })
})

describe('sincronizar tras la revisión', () => {
  it('#2 descarta registros inválidos al fusionar y al leer de la nube', async () => {
    const { esRegistroValido } = await import('./sincronizar')
    expect(esRegistroValido(reg('2026-12-07T10:00:00Z'))).toBe(true)
    expect(esRegistroValido({ ...reg('no es fecha') })).toBe(false)
    expect(esRegistroValido({ ...reg('2026-12-07T10:00:00Z'), nivelRepaso: 99 })).toBe(false)
    const local = prog({ bueno: reg('2026-12-07T10:00:00Z'), malo: reg('fecha rota') })
    expect(Object.keys(fusionarProgreso(local, prog({})).ejercicios)).toEqual(['bueno'])
    expect(filaARegistro({ ejercicio_id: 'a', estado: 'completado', nivel_repaso: 0, proximo_repaso: null, actualizado: 'x' })).toBeNull()
  })
  it('#3 el progreso de otra cuenta no se mezcla', async () => {
    const { progresoDePartida } = await import('./sincronizar')
    const local = prog({ a: reg('2026-12-07T10:00:00Z') })
    expect(progresoDePartida(local, 'otro', 'yo').ejercicios).toEqual({})
    expect(progresoDePartida(local, 'yo', 'yo')).toBe(local)
    expect(progresoDePartida(local, null, 'yo')).toBe(local)
  })
})
