import { describe, expect, it } from 'vitest'
import type { Progreso } from '../types/progreso'
import { elegirReto, hechosCorregibles } from './reto'
import { buscarEjercicio } from './temario'

const conHechos = (ids: string[]): Progreso => ({ ejercicios: Object.fromEntries(ids.map((id) => [id, { estado: 'completado', nivelRepaso: 0, proximoRepaso: null, actualizado: '2026-12-08T10:00:00Z' }])) } as Progreso)

describe('reto', () => {
  it('solo usa ejercicios hechos y con corrector (nada sin hacer, nada de Taller)', () => {
    const p = conHechos(['term-01', 'html-02', 'js-01', 'react-21', 'no-existe'])
    expect(hechosCorregibles(p).sort()).toEqual(['html-02', 'js-01', 'term-01'])
    for (const id of elegirReto(p)) expect(['term-01', 'html-02', 'js-01']).toContain(id)
  })
  it('no repite preguntas y como mucho saca n', () => {
    const p = conHechos(['term-01', 'term-02', 'term-03', 'html-02', 'js-01', 'js-36', 'vite-01'])
    const reto = elegirReto(p, 5)
    expect(reto).toHaveLength(5)
    expect(new Set(reto).size).toBe(5)
  })
  it('sale en orden distinto según el azar', () => {
    const p = conHechos(['term-01', 'term-02', 'term-03', 'html-02', 'js-01'])
    expect(elegirReto(p, 5, () => 0)).not.toEqual(elegirReto(p, 5, () => 0.99))
  })
  it('los ids del test existen en el temario', () => {
    for (const id of ['term-01', 'term-02', 'term-03', 'html-02', 'js-01', 'js-36', 'vite-01', 'react-21']) expect(buscarEjercicio(id)).toBeDefined()
  })
})
