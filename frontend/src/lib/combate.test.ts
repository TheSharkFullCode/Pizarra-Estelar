import { expect, it } from 'vitest'
import { PARTIDA_VACIA, type Partida } from '../types/partida'
import { elegirJefe, elegirReto } from './combate'

const logro = { estrellas: 3 as const, xp: 20, hecho: '2026-12-25T10:00:00Z' }
const partida: Partida = { ...PARTIDA_VACIA, logros: Object.fromEntries(['term-01', 'term-02', 'js-23', 'js-24', 'js-25', 'js-26', 'js-27', 'pelu-02', 'ya-no-existe'].map((id) => [id, logro])) }

it('el reto solo elige misiones hechas, distintas, que existen y que no son de un proyecto', () => {
  const r = elegirReto(partida)
  expect(new Set(r).size).toBe(5)
  expect(r).not.toContain('pelu-02')
  expect(r).not.toContain('ya-no-existe')
})
it('el jefe solo elige las de su mundo', () => {
  expect(elegirJefe(partida, 'terminal').sort()).toEqual(['term-01', 'term-02'])
})
