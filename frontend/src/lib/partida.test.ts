import { describe, expect, it } from 'vitest'
import { leerPartida, PARTIDA_VACIA, type Partida, type Resultado } from '../types/partida'
import { fusionarPartidas } from './fusionar-partida'
import { apuntarAcierto, apuntarExtra, apuntarFallo, apuntarJefe, estrellasDe, primerPendiente, rachaDias, rangoDe, repasosPendientes, resumir, xpTotal } from './partida'

const HOY = new Date(2026, 11, 25, 12)
const mas = (dias: number) => new Date(HOY.getTime() + dias * 86_400_000)
const r = (id: string, extra: Partial<Resultado> = {}): Resultado => ({ id, nivel: 1, fallos: 0, pistas: 0, ayuda: false, ...extra })
const hacer = (p: Partida, res: Resultado, fecha = HOY) => apuntarAcierto(p, res, fecha).partida

describe('estrellas', () => {
  it('3 a la primera, 2 con un tropiezo, 1 con más o con el profesor', () => {
    expect(estrellasDe(r('a'))).toBe(3)
    expect(estrellasDe(r('a', { fallos: 1 }))).toBe(2)
    expect(estrellasDe(r('a', { pistas: 1 }))).toBe(2)
    expect(estrellasDe(r('a', { fallos: 1, pistas: 1 }))).toBe(1)
    expect(estrellasDe(r('a', { ayuda: true }))).toBe(1)
  })
})

describe('progreso', () => {
  it('aprobar con ayuda del profesor cuenta como hecho y además manda al repaso', () => {
    const p = hacer(PARTIDA_VACIA, r('a', { ayuda: true }))
    expect(resumir(p, ['a', 'b'])).toEqual({ hechos: 1, total: 2, porcentaje: 50, estrellas: 1, estrellasTotal: 6 })
    expect(primerPendiente(p, ['a', 'b'])).toBe('b')
    expect(repasosPendientes(p, HOY)).toEqual([])
    expect(repasosPendientes(p, mas(2))).toEqual(['a'])
  })
  it('repetir algo hecho con peor nota no baja las estrellas ni la XP', () => {
    const bien = hacer(PARTIDA_VACIA, r('a'))
    const peor = hacer(bien, r('a', { fallos: 2 }))
    expect(peor.logros.a).toMatchObject({ estrellas: 3, xp: 20 })
  })
  it('mejorar suma solo la diferencia; repetir igual no da XP', () => {
    const una = hacer(PARTIDA_VACIA, r('a', { fallos: 3 }))
    expect(xpTotal(una)).toBe(5)
    const tres = apuntarAcierto(una, r('a'), HOY)
    expect(tres.eventos[0]).toMatchObject({ tipo: 'xp', cantidad: 15 })
    const otra = apuntarAcierto(tres.partida, r('a'), HOY)
    expect(otra.eventos[0]).toMatchObject({ cantidad: 0 })
    expect(otra.partida.combo).toBe(tres.partida.combo)
  })
  it('el repaso avanza 1 → 3 → 7 → 14 días y termina', () => {
    let p = hacer(PARTIDA_VACIA, r('a', { ayuda: true }))
    let dia = 0
    for (const salto of [1, 3, 7, 14]) {
      dia += salto
      expect(repasosPendientes(p, mas(dia - 0.5))).toEqual([])
      expect(repasosPendientes(p, mas(dia))).toEqual(['a'])
      p = hacer(p, r('a'), mas(dia))
    }
    expect(repasosPendientes(p, mas(400))).toEqual([])
  })
})

it('un repaso con muchos tropiezos no se da por superado: vuelve mañana y sin XP de repaso', () => {
  const p = hacer(PARTIDA_VACIA, r('a', { ayuda: true }))
  const mal = apuntarAcierto(p, r('a', { fallos: 2 }), mas(2)).partida
  expect(xpTotal(mal)).toBe(xpTotal(p))
  expect(repasosPendientes(mal, mas(2.5))).toEqual([])
  expect(repasosPendientes(mal, mas(3))).toEqual(['a'])
})

describe('juego', () => {
  it('combo sube a la primera, se rompe al fallar y da bonus', () => {
    let p = hacer(hacer(PARTIDA_VACIA, r('a')), r('b'))
    expect(p.combo).toBe(2)
    expect(p.xpExtra).toEqual({ local: 4 })
    p = apuntarFallo(p, HOY)
    expect(p.combo).toBe(0)
    expect(p.mejorCombo).toBe(2)
  })
  it('la racha cuenta días seguidos y aguanta si hoy aún no has jugado', () => {
    expect(rachaDias(['2026-12-23', '2026-12-24', '2026-12-25'], HOY)).toBe(3)
    expect(rachaDias(['2026-12-23', '2026-12-24'], HOY)).toBe(2)
    expect(rachaDias(['2026-12-22'], HOY)).toBe(0)
  })
  it('subir de rango se celebra y vencer a un jefe queda apuntado', () => {
    expect(apuntarExtra(PARTIDA_VACIA, 150, 'reto', HOY).eventos).toContainEqual({ tipo: 'rango', rangoId: 'aprendiz' })
    const una = apuntarJefe(PARTIDA_VACIA, 'html', 'jefe', HOY)
    const otra = apuntarJefe(una.partida, 'html', 'jefe', HOY)
    expect(una.eventos[0]).toMatchObject({ cantidad: 100 })
    expect(otra.eventos[0]).toMatchObject({ cantidad: 0 })
    expect(xpTotal(otra.partida)).toBe(100)
    expect(rangoDe(149).actual.id).toBe('novato')
  })
})

describe('guardar y unir', () => {
  it('la XP de jefes, combos y retos de dos dispositivos se suma, y unir otra vez no la repite', () => {
    const base = apuntarExtra(PARTIDA_VACIA, 50, 'reto', HOY, 'pc').partida
    const pc = apuntarJefe(base, 'html', 'j', HOY).partida
    const movil = apuntarExtra(apuntarJefe(base, 'css', 'j', HOY).partida, 10, 'reto', HOY, 'movil').partida
    const u = fusionarPartidas(pc, movil)
    expect(xpTotal(u)).toBe(260)
    expect(xpTotal(fusionarPartidas(u, pc))).toBe(260)
  })
  it('un reloj adelantado en otro equipo no hace que un cambio nuevo parezca viejo', () => {
    const adelantada = { ...PARTIDA_VACIA, cambiado: mas(1).toISOString() }
    expect(hacer(adelantada, r('a')).cambiado > adelantada.cambiado).toBe(true)
  })
  it('dos dispositivos: se queda todo, lo mejor de cada uno, y repetir la unión no cambia nada', () => {
    const pc = hacer(hacer(PARTIDA_VACIA, r('a')), r('b', { fallos: 3 }))
    const movil = hacer(hacer(PARTIDA_VACIA, r('b')), r('c'), mas(1))
    const u = fusionarPartidas(pc, movil)
    expect(Object.keys(u.logros).sort()).toEqual(['a', 'b', 'c'])
    expect(u.logros.b?.estrellas).toBe(3)
    expect(u.dias).toHaveLength(2)
    expect(fusionarPartidas(u, movil)).toEqual(u)
    expect(fusionarPartidas(movil, pc)).toEqual(u)
  })
  it('un dato dañado no borra el resto', () => {
    const p = hacer(PARTIDA_VACIA, r('a'))
    const leida = leerPartida({ ...p, logros: { ...p.logros, malo: { estrellas: 9 } }, xpExtra: 'x' })
    expect(Object.keys(leida.logros)).toEqual(['a'])
    expect(leida.xpExtra).toEqual({})
    expect(leerPartida('basura')).toEqual(PARTIDA_VACIA)
  })
})
