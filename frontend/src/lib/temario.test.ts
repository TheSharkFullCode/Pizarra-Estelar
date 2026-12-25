import { describe, expect, it } from 'vitest'
import { objetivosDe } from './objetivos'
import { buscarEjercicio, existeTarjeta, siguienteEjercicio, todasLasUbicaciones } from './temario'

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
  it('toda misión tiene un nombre corto y sus pasos', () => {
    const malas = todasLasUbicaciones().filter(({ ejercicio: e }) => !e.titulo || e.titulo.length > 34 || !e.pasos?.length || e.pasos.some((p) => p.length > 170))
    expect(malas.map((u) => u.ejercicio.id)).toEqual([])
  })
  it('los objetivos se entienden: ninguno sale vacío ni repetido', () => {
    const malas = todasLasUbicaciones().filter(({ ejercicio: e }) => { const o = objetivosDe(e).map((x) => x.texto); return o.some((x) => !x.trim() || x.includes('undefined')) || new Set(o).size !== o.length })
    expect(malas.map((u) => `${u.ejercicio.id}: ${objetivosDe(u.ejercicio).map((x) => x.texto).join(' | ')}`)).toEqual([])
  })
  it('un hueco tiene ___ y las demás misiones no', () => {
    const malas = todasLasUbicaciones().filter(({ ejercicio: e }) => (e.modo === 'hueco') !== !!e.codigoInicial?.includes('___'))
    expect(malas.map((u) => u.ejercicio.id)).toEqual([])
  })
  it('busca, avanza y retrocede', () => {
    expect(buscarEjercicio('js-23')?.titulo).toBe('Funciones y return')
    expect(siguienteEjercicio('term-01')).toBe('term-02')
    expect(buscarEjercicio('todo-03')?.proyectoId).toBe('proyecto-lista-tareas')
  })
})
