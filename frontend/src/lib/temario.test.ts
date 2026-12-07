import { describe, expect, it } from 'vitest'
import { anteriorEjercicio, buscarEjercicio, existeTarjeta, siguienteEjercicio, todasLasUbicaciones } from './temario'

describe('temario', () => {
  it('cada ejercicio tiene id único', () => {
    const ids = todasLasUbicaciones().map((u) => u.ejercicio.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('todas las tarjetas de teoría que se citan existen', () => {
    const faltan = todasLasUbicaciones().flatMap((u) => u.ejercicio.teoriaIds.filter((id) => !existeTarjeta(id)).map((id) => `${u.ejercicio.id} → ${id}`))
    expect(faltan).toEqual([])
  })
  it('todo ejercicio tiene ejemplo del profesor y al menos una comprobación', () => {
    const malos = todasLasUbicaciones().filter((u) => !u.ejercicio.ejemploProfesor.length || !u.ejercicio.comprobaciones.length)
    expect(malos.map((u) => u.ejercicio.id)).toEqual([])
  })
  it('busca, avanza y retrocede', () => {
    expect(buscarEjercicio('js-23')?.titulo).toBe('Funciones y return')
    expect(siguienteEjercicio('term-01')).toBe('term-02')
    expect(anteriorEjercicio('term-01')).toBeUndefined()
    expect(buscarEjercicio('todo-03')?.paso?.titulo).toContain('Paso 3')
  })
})
