// Cálculos del juego: XP de un acierto, rango, racha de días, combo y registrar un resultado.
import {
  COMBO_TOPE, HITOS_COMBO, HITOS_RACHA, MAX_DIAS_GUARDADOS, MULT_A_LA_PRIMERA, MULT_CON_PROFESOR, MULT_MINIMO,
  PENALIZA_FALLO, PENALIZA_PISTA, RANGOS, XP_COMBO_POR_PASO, XP_POR_NIVEL, XP_REPASO, EJERCICIOS_POR_FONDO, type Rango,
} from '../data/juego'
import type { EstadoJuego, EventoJuego, ResultadoEjercicio } from '../types/juego'

/** Fecha local 'AAAA-MM-DD' (no UTC: una sesión a las 00:30 cuenta para hoy). */
export const diaLocal = (fecha: Date): string => fecha.toLocaleDateString('sv-SE')

const desdeDia = (dia: string): Date => {
  const [a, m, d] = dia.split('-').map(Number)
  return new Date(a ?? 1970, (m ?? 1) - 1, d ?? 1)
}

export function calcularXp(r: Pick<ResultadoEjercicio, 'nivel' | 'intentos' | 'pistas' | 'ayuda' | 'autoevaluado'>) {
  const base = XP_POR_NIVEL[r.nivel]
  const aLaPrimera = !r.autoevaluado && r.intentos === 0 && r.pistas === 0 && !r.ayuda
  const multiplicador = r.ayuda
    ? MULT_CON_PROFESOR
    : aLaPrimera ? MULT_A_LA_PRIMERA : Math.max(MULT_MINIMO, 1 - PENALIZA_FALLO * r.intentos - PENALIZA_PISTA * r.pistas)
  return { xp: Math.round(base * multiplicador), multiplicador, aLaPrimera }
}

export function xpTotal(e: EstadoJuego): number {
  return Object.values(e.logros).reduce((suma, l) => suma + l.xp, 0) + e.xpExtra
}

export function rangoDe(xp: number): { actual: Rango; siguiente: Rango | null; porcentaje: number } {
  const indice = RANGOS.reduce((idx, r, i) => (xp >= r.desde ? i : idx), 0)
  const actual = RANGOS[indice] ?? RANGOS[0]!
  const siguiente = RANGOS[indice + 1] ?? null
  const porcentaje = siguiente ? Math.round(((xp - actual.desde) / (siguiente.desde - actual.desde)) * 100) : 100
  return { actual, siguiente, porcentaje }
}

/** Días seguidos con actividad acabando hoy (o ayer, si hoy aún no ha jugado: la racha sigue viva). */
export function rachaDias(dias: string[], hoy: Date): number {
  const set = new Set(dias)
  const cursor = desdeDia(diaLocal(hoy))
  if (!set.has(diaLocal(cursor))) cursor.setDate(cursor.getDate() - 1)
  let racha = 0
  while (set.has(diaLocal(cursor))) {
    racha++
    cursor.setDate(cursor.getDate() - 1)
  }
  return racha
}

/** Índice de la escena de fondo según los ejercicios distintos completados. */
export const indiceFondo = (e: EstadoJuego, totalFondos: number): number =>
  totalFondos ? Math.floor(Object.keys(e.logros).length / EJERCICIOS_POR_FONDO) % totalFondos : 0

/** Registra un acierto y devuelve el estado nuevo y lo que hay que celebrar. */
export function registrarResultado(e: EstadoJuego, r: ResultadoEjercicio, ahora: Date): { estado: EstadoJuego; eventos: EventoJuego[] } {
  const eventos: EventoJuego[] = []
  const xpAntes = xpTotal(e)
  const rachaAntes = rachaDias(e.diasActivos, ahora)
  const calc = calcularXp(r)
  const previoLogro = e.logros[r.id]
  // Repetir un ejercicio ya hecho sin mejorarlo no da XP, ni bonus, ni alarga el combo (no se farmea).
  const sinMejora = !r.esRepaso && !!previoLogro && calc.xp <= previoLogro.xp && !(calc.aLaPrimera && !previoLogro.aLaPrimera)
  const combo = r.autoevaluado || sinMejora ? (calc.aLaPrimera || r.autoevaluado ? e.combo : 0) : calc.aLaPrimera ? e.combo + 1 : 0
  const bonusCombo = combo > e.combo && combo >= 2 ? Math.min(combo, COMBO_TOPE) * XP_COMBO_POR_PASO : 0

  let logros = e.logros
  let xpExtra = e.xpExtra + bonusCombo
  if (r.esRepaso) {
    xpExtra += XP_REPASO
    eventos.push({ tipo: 'xp', cantidad: XP_REPASO + bonusCombo, multiplicador: 1, motivo: '🧠 Repaso superado' })
  } else {
    const previo = e.logros[r.id]
    const mejora = Math.max(0, calc.xp - (previo?.xp ?? 0))
    if (!previo || mejora > 0 || (calc.aLaPrimera && !previo.aLaPrimera)) {
      logros = { ...e.logros, [r.id]: { xp: Math.max(calc.xp, previo?.xp ?? 0), aLaPrimera: calc.aLaPrimera || !!previo?.aLaPrimera, fecha: ahora.toISOString() } }
    }
    const motivo = sinMejora ? '✅ Ya lo tenías: repásalo sin prisa' : calc.aLaPrimera ? '🎯 ¡A la primera!' : '✅ Ejercicio superado'
    eventos.push({ tipo: 'xp', cantidad: mejora + bonusCombo, multiplicador: calc.multiplicador, motivo })
  }

  const hoy = diaLocal(ahora)
  const diasActivos = e.diasActivos.includes(hoy) ? e.diasActivos : [...e.diasActivos, hoy].slice(-MAX_DIAS_GUARDADOS)
  const estado: EstadoJuego = { ...e, logros, xpExtra, diasActivos, combo, mejorCombo: Math.max(e.mejorCombo, combo) }

  if (combo > e.combo && HITOS_COMBO.includes(combo)) eventos.push({ tipo: 'combo', valor: combo })
  const rachaDespues = rachaDias(diasActivos, ahora)
  if (rachaDespues > rachaAntes && HITOS_RACHA.includes(rachaDespues)) eventos.push({ tipo: 'racha', dias: rachaDespues })
  const rangoAntes = rangoDe(xpAntes).actual.id
  const rangoNuevo = rangoDe(xpTotal(estado)).actual
  if (rangoNuevo.id !== rangoAntes) eventos.push({ tipo: 'rango', rangoId: rangoNuevo.id })
  return { estado, eventos }
}

/** Un fallo rompe el combo (los corazones los lleva el aula, no el juego). */
export const romperCombo = (e: EstadoJuego): EstadoJuego => (e.combo === 0 ? e : { ...e, combo: 0 })

/** Suma XP que no viene de un ejercicio (relámpago, jefe, cofre, misión). */
export function sumarXpExtra(e: EstadoJuego, cantidad: number): { estado: EstadoJuego; eventos: EventoJuego[] } {
  const antes = rangoDe(xpTotal(e)).actual.id
  const estado = { ...e, xpExtra: e.xpExtra + Math.max(0, Math.round(cantidad)) }
  const despues = rangoDe(xpTotal(estado)).actual
  return { estado, eventos: despues.id !== antes ? [{ tipo: 'rango', rangoId: despues.id }] : [] }
}
