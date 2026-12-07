import { describe, expect, it } from 'vitest'
import { PROGRESO_VACIO } from '../types/progreso'
import { debidosHoy, porcentaje, primerPendiente, registrarAcierto, registrarAyuda } from './progreso'

const hoy = new Date('2026-12-07T10:00:00Z')
const enDias = (n: number) => new Date(hoy.getTime() + n * 86_400_000)

describe('progreso', () => {
  it('acertar sin ayuda lo completa', () => {
    const p = registrarAcierto(PROGRESO_VACIO, 'a', hoy, true)
    expect(p.ejercicios.a?.estado).toBe('completado')
  })
  it('necesitar al profesor lo manda al repaso de mañana', () => {
    const p = registrarAyuda(PROGRESO_VACIO, 'a', hoy)
    expect(p.ejercicios.a?.estado).toBe('repaso')
    expect(debidosHoy(p, hoy)).toEqual([])
    expect(debidosHoy(p, enDias(1))).toEqual(['a'])
  })
  it('acertar en el repaso alarga el intervalo: 1, 3, 7, 14 días y luego completado', () => {
    let p = registrarAyuda(PROGRESO_VACIO, 'a', hoy)
    p = registrarAcierto(p, 'a', enDias(1), true)
    expect(p.ejercicios.a?.proximoRepaso).toBe(enDias(4).toISOString())
    p = registrarAcierto(p, 'a', enDias(4), true)
    p = registrarAcierto(p, 'a', enDias(11), true)
    p = registrarAcierto(p, 'a', enDias(25), true)
    expect(p.ejercicios.a?.estado).toBe('completado')
  })
  it('acertar con ayuda en el repaso vuelve a empezar', () => {
    let p = registrarAyuda(PROGRESO_VACIO, 'a', hoy)
    p = registrarAcierto(p, 'a', enDias(1), true)
    p = registrarAcierto(p, 'a', enDias(4), false)
    expect(p.ejercicios.a?.nivelRepaso).toBe(0)
    expect(p.ejercicios.a?.proximoRepaso).toBe(enDias(5).toISOString())
  })
  it('no modifica el progreso recibido', () => {
    registrarAcierto(PROGRESO_VACIO, 'a', hoy, true)
    expect(PROGRESO_VACIO.ejercicios).toEqual({})
  })
  it('porcentaje: vacío, parcial y redondeo', () => {
    const p = registrarAcierto(PROGRESO_VACIO, 'a', hoy, true)
    expect(porcentaje([], p)).toBe(0)
    expect(porcentaje(['a', 'b', 'c'], p)).toBe(33)
    expect(porcentaje(['a'], p)).toBe(100)
  })
  it('primerPendiente salta los completados', () => {
    const p = registrarAcierto(PROGRESO_VACIO, 'a', hoy, true)
    expect(primerPendiente(['a', 'b'], p)).toBe('b')
    expect(primerPendiente(['a'], p)).toBeUndefined()
  })
})
