import { describe, expect, it } from 'vitest'
import { MULT_MINIMO } from '../data/juego'
import { JUEGO_VACIO, esEstadoJuego, type EstadoJuego, type ResultadoEjercicio } from '../types/juego'
import { calcularXp, indiceFondo, rachaDias, rangoDe, registrarResultado, romperCombo, sumarXpExtra, xpTotal } from './juego'

const AHORA = new Date(2026, 11, 7, 10)
const res = (r: Partial<ResultadoEjercicio> = {}): ResultadoEjercicio => ({ id: 'e1', nivel: 1, intentos: 0, pistas: 0, ayuda: false, esRepaso: false, ...r })
const conLogros = (n: number): EstadoJuego => ({ ...JUEGO_VACIO, logros: Object.fromEntries(Array.from({ length: n }, (_, i) => [`e${i}`, { xp: 10, aLaPrimera: true, fecha: '' }])) })

describe('calcularXp', () => {
  it('a la primera dobla la XP', () => expect(calcularXp(res())).toEqual({ xp: 20, multiplicador: 2, aLaPrimera: true }))
  it('nivel 2 con 1 fallo y 1 pista: 20 × 0,75', () => expect(calcularXp(res({ nivel: 2, intentos: 1, pistas: 1 })).xp).toBe(15))
  it('con Modo Profesor: la mitad', () => expect(calcularXp(res({ ayuda: true, intentos: 3 })).xp).toBe(5))
  it('muchos fallos nunca bajan del mínimo', () => expect(calcularXp(res({ intentos: 20, pistas: 9 })).multiplicador).toBe(MULT_MINIMO))
})

describe('registrarResultado', () => {
  it('no se farmea: repetir peor no suma, repetir mejor suma la diferencia', () => {
    const uno = registrarResultado(JUEGO_VACIO, res({ intentos: 4 }), AHORA).estado
    expect(xpTotal(uno)).toBe(5)
    const peor = registrarResultado(romperCombo(uno), res({ intentos: 5 }), AHORA).estado
    expect(xpTotal(peor)).toBe(5)
    const mejor = registrarResultado(uno, res({ intentos: 2 }), AHORA)
    expect(xpTotal(mejor.estado)).toBe(7)
    expect(mejor.eventos[0]).toMatchObject({ tipo: 'xp', cantidad: 2 })
  })
  it('3 aciertos a la primera: combo 3 con bonus 4 + 6 y evento de combo', () => {
    let e = JUEGO_VACIO
    let ultimos: ReturnType<typeof registrarResultado>['eventos'] = []
    for (const id of ['a', 'b', 'c']) ({ estado: e, eventos: ultimos } = registrarResultado(e, res({ id }), AHORA))
    expect(e.combo).toBe(3)
    expect(e.xpExtra).toBe(10)
    expect(xpTotal(e)).toBe(70)
    expect(ultimos).toContainEqual({ tipo: 'combo', valor: 3 })
    expect(romperCombo(e).combo).toBe(0)
  })
  it('un acierto con fallos rompe el combo', () => {
    const e = registrarResultado({ ...JUEGO_VACIO, combo: 4 }, res({ intentos: 1 }), AHORA).estado
    expect(e.combo).toBe(0)
  })
  it('repaso: XP fija y no toca los logros', () => {
    const e = registrarResultado(JUEGO_VACIO, res({ esRepaso: true }), AHORA).estado
    expect(e.logros).toEqual({})
    expect(e.xpExtra).toBe(8)
  })
  it('cruzar de 140 a 160 XP sube a Aprendiz', () => {
    const { eventos } = registrarResultado({ ...JUEGO_VACIO, xpExtra: 140 }, res(), AHORA)
    expect(eventos).toContainEqual({ tipo: 'rango', rangoId: 'aprendiz' })
  })
  it('guarda el día de hoy una sola vez', () => {
    const e = registrarResultado({ ...JUEGO_VACIO, diasActivos: ['2026-12-07'] }, res(), AHORA).estado
    expect(e.diasActivos).toEqual(['2026-12-07'])
  })
})

describe('arreglos de la revisión', () => {
  it('repetir ejercicios ya hechos a la primera no da bonus ni alarga el combo (no se farmea)', () => {
    let e = JUEGO_VACIO
    for (const id of ['a', 'b']) e = registrarResultado(e, res({ id }), AHORA).estado
    const antes = xpTotal(e)
    for (let i = 0; i < 6; i++) e = registrarResultado(e, res({ id: i % 2 ? 'a' : 'b' }), AHORA).estado
    expect(xpTotal(e)).toBe(antes)
    expect(e.combo).toBe(2)
  })
  it('el Modo Taller (autoevaluado) da la XP base, sin x2 ni combo', () => {
    const { estado } = registrarResultado({ ...JUEGO_VACIO, combo: 3 }, res({ nivel: 3, autoevaluado: true }), AHORA)
    expect(xpTotal(estado)).toBe(40)
    expect(estado.combo).toBe(3)
  })
  it('esEstadoJuego rechaza logros sin XP numérica', () => {
    expect(esEstadoJuego({ ...JUEGO_VACIO, logros: { x: {} } })).toBe(false)
    expect(esEstadoJuego({ ...JUEGO_VACIO, combo: 'mucho' })).toBe(false)
  })
})

describe('rachaDias', () => {
  it('hoy, ayer y anteayer: 3', () => expect(rachaDias(['2026-12-05', '2026-12-06', '2026-12-07'], AHORA)).toBe(3))
  it('sin hoy pero con ayer y anteayer: la racha sigue viva (2)', () => expect(rachaDias(['2026-12-05', '2026-12-06'], AHORA)).toBe(2))
  it('un hueco de un día la corta', () => expect(rachaDias(['2026-12-04', '2026-12-05', '2026-12-07'], AHORA)).toBe(1))
  it('a las 00:30 cuenta el día local', () => expect(rachaDias(['2026-12-08'], new Date(2026, 11, 8, 0, 30))).toBe(1))
})

describe('rango, fondo y XP extra', () => {
  it('rangoDe da el actual, el siguiente y el porcentaje', () => {
    expect(rangoDe(0)).toMatchObject({ actual: { id: 'novato' }, siguiente: { id: 'aprendiz' }, porcentaje: 0 })
    expect(rangoDe(75).porcentaje).toBe(50)
    expect(rangoDe(999999)).toMatchObject({ siguiente: null, porcentaje: 100 })
  })
  it('indiceFondo con 0, 5, 6 y 13 logros', () => {
    expect([0, 5, 6, 13].map((n) => indiceFondo(conLogros(n), 5))).toEqual([0, 0, 1, 2])
    expect(indiceFondo(conLogros(13), 0)).toBe(0)
  })
  it('sumarXpExtra redondea, no resta y avisa del rango', () => {
    expect(sumarXpExtra(JUEGO_VACIO, -50).estado.xpExtra).toBe(0)
    expect(sumarXpExtra(JUEGO_VACIO, 150.4).eventos).toEqual([{ tipo: 'rango', rangoId: 'aprendiz' }])
  })
  it('esEstadoJuego rechaza basura', () => {
    for (const v of [null, [], {}, 'x', { logros: [], xpExtra: 0, diasActivos: [], medallas: [] }]) expect(esEstadoJuego(v)).toBe(false)
    expect(esEstadoJuego(JUEGO_VACIO)).toBe(true)
  })
})
