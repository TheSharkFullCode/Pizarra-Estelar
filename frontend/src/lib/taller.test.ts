import { describe, expect, it } from 'vitest'
import { buscarEjercicio } from './temario'
import { esTaller, pasosDeTaller } from './taller'

const ej = (id: string) => {
  const u = buscarEjercicio(id)
  if (!u) throw new Error(id)
  return u.ejercicio
}

describe('Modo Taller', () => {
  it('React va en Modo Taller; JS y terminal no', () => {
    expect(esTaller(ej('react-01'))).toBe(true)
    expect(esTaller(ej('todo-03'))).toBe(true)
    expect(esTaller(ej('js-23'))).toBe(false)
    expect(esTaller(ej('todo-01'))).toBe(false)
  })
  it('convierte las comprobaciones en pasos que se entienden', () => {
    const pasos = pasosDeTaller(ej('react-01'))
    expect(pasos).toContain('Crea el componente Titulo')
    expect(pasos).toContain('Con <Titulo />: <h1> muestra «Peluquería Carlos»')
  })
  it('describe las acciones: escribir y pulsar', () => {
    const pasos = pasosDeTaller(ej('react-21'))
    expect(pasos[0]).toBe('Si escribes «Carlos» en input → <p> muestra «Hola, Carlos»')
  })
  it('props, cantidad, clase, recarga y key', () => {
    expect(pasosDeTaller(ej('react-05'))[0]).toBe('Con <Saludo nombre="Carlos" />: <p> muestra «Hola Carlos»')
    expect(pasosDeTaller(ej('react-15'))).toContain('Cada elemento de la lista tiene su key')
    expect(pasosDeTaller(ej('react-25'))[0]).toContain('al recargar')
    expect(pasosDeTaller(ej('todo-06'))[0]).toContain('tiene la clase «hecha»')
  })
  it('los pasos escritos a mano tienen prioridad', () => {
    const e = { ...ej('react-01'), pasosTaller: ['Uno', 'Dos'] }
    expect(pasosDeTaller(e)).toEqual(['Uno', 'Dos'])
  })
  it('no repite pasos iguales', () => {
    const pasos = pasosDeTaller(ej('todo-04'))
    expect(new Set(pasos).size).toBe(pasos.length)
  })
})

describe('Modo Taller tras la revisión', () => {
  it('todos los ejercicios de React tienen al menos un paso', async () => {
    const { todasLasUbicaciones } = await import('./temario')
    const sinPasos = todasLasUbicaciones().filter((u) => esTaller(u.ejercicio) && pasosDeTaller(u.ejercicio).length === 0)
    expect(sinPasos.map((u) => u.ejercicio.id)).toEqual([])
  })
  it('la consola también es un paso', () => {
    expect(pasosDeTaller(ej('react-09'))).toContain('En la consola sale «Hola desde la peluquería»')
  })
  it('los selectores que no son una etiqueta no se escriben como JSX', () => {
    expect(pasosDeTaller(ej('todo-06'))[0]).toContain('«li:first-child» tiene la clase «hecha»')
  })
})
