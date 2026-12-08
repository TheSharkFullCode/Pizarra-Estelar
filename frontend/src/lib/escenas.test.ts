import { describe, expect, it } from 'vitest'
import { ESCENAS, EJERCICIOS_POR_ESCENA } from '../data/escenas'
import { elegirEscena, esEleccionEscena, numeroDe } from './escenas'

describe('elegirEscena', () => {
  it('si el alumno elige una, se respeta siempre', () => {
    expect(elegirEscena('playa', 'cualquier-tema', 99)).toBe('playa')
  })
  it('en Auto el mismo tema da la misma escena', () => {
    expect(elegirEscena('auto', 'terminal-01', 0)).toBe(elegirEscena('auto', 'terminal-01', 0))
  })
  it('en Auto cambia cada 6 ejercicios completados y da la vuelta', () => {
    const vistas = Array.from({ length: ESCENAS.length }, (_, i) => elegirEscena('auto', 't', i * EJERCICIOS_POR_ESCENA))
    expect(new Set(vistas).size).toBe(ESCENAS.length)
    expect(elegirEscena('auto', 't', 5)).toBe(elegirEscena('auto', 't', 0))
    expect(elegirEscena('auto', 't', ESCENAS.length * EJERCICIOS_POR_ESCENA)).toBe(elegirEscena('auto', 't', 0))
  })
  it('temas distintos reparten escenas distintas', () => {
    const temas = ['terminal-01', 'terminal-02', 'html-01', 'css-01', 'js-01', 'js-03']
    expect(new Set(temas.map((t) => elegirEscena('auto', t, 0))).size).toBeGreaterThan(1)
  })
  it('numeroDe es estable y esEleccionEscena filtra basura', () => {
    expect(numeroDe('abc')).toBe(numeroDe('abc'))
    expect(esEleccionEscena('auto')).toBe(true)
    expect(esEleccionEscena('ojos')).toBe(true)
    expect(esEleccionEscena('nebulosa')).toBe(false)
  })
})
