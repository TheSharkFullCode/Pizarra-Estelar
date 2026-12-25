// Reglas de la partida: estrellas, XP, rangos, racha, combo y repasos. Funciones puras.
import { COMBO_TOPE, HITOS_COMBO, HITOS_RACHA, MAX_DIAS_GUARDADOS, MULT_ESTRELLAS, RANGOS, XP_COMBO_POR_PASO, XP_JEFE, XP_POR_NIVEL, XP_REPASO, type Rango } from '../data/juego'
import type { Estrellas, EventoJuego, Partida, Resultado } from '../types/partida'

/** Días hasta el siguiente repaso según cuántas veces seguidas se ha acertado. */
export const INTERVALOS_REPASO_DIAS = [1, 3, 7, 14]
const MS_DIA = 86_400_000

/** Fecha local 'AAAA-MM-DD' (una sesión a las 00:30 cuenta para hoy). */
export const diaLocal = (fecha: Date): string => fecha.toLocaleDateString('sv-SE')

/** ⭐⭐⭐ sin fallos ni ayudas · ⭐⭐ con 1 fallo o pista · ⭐ con más, o con el profesor. */
export function estrellasDe(r: Pick<Resultado, 'fallos' | 'pistas' | 'ayuda'>): Estrellas {
  const tropiezos = r.fallos + r.pistas
  if (r.ayuda || tropiezos > 1) return 1
  return tropiezos === 0 ? 3 : 2
}

export const xpDe = (nivel: Resultado['nivel'], estrellas: Estrellas): number => Math.round(XP_POR_NIVEL[nivel] * MULT_ESTRELLAS[estrellas])

const sumar = (numeros: number[]) => numeros.reduce((a, b) => a + b, 0)
/** Toda la XP: misiones, jefes vencidos y extras de cada dispositivo. */
export const xpTotal = (p: Partida): number =>
  sumar(Object.values(p.logros).map((l) => l.xp)) + Object.keys(p.jefes).length * XP_JEFE + sumar(Object.values(p.xpExtra))

export function rangoDe(xp: number): { actual: Rango; siguiente: Rango | null; porcentaje: number } {
  const i = RANGOS.reduce((idx, r, n) => (xp >= r.desde ? n : idx), 0)
  const actual = RANGOS[i]!
  const siguiente = RANGOS[i + 1] ?? null
  return { actual, siguiente, porcentaje: siguiente ? Math.floor(((xp - actual.desde) / (siguiente.desde - actual.desde)) * 100) : 100 }
}

/** Días seguidos con aciertos que acaban hoy (o ayer: si hoy aún no ha jugado, la racha sigue viva). */
export function rachaDias(dias: string[], hoy: Date): number {
  const hechos = new Set(dias)
  const cursor = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 12)
  if (!hechos.has(diaLocal(cursor))) cursor.setDate(cursor.getDate() - 1)
  let racha = 0
  while (hechos.has(diaLocal(cursor))) {
    racha++
    cursor.setDate(cursor.getDate() - 1)
  }
  return racha
}

/** Fecha del cambio, siempre posterior a la anterior aunque el reloj de otro equipo vaya adelantado. */
const marca = (p: Partida, ahora: Date): string => new Date(Math.max(ahora.getTime(), Date.parse(p.cambiado) + 1)).toISOString()
const conExtra = (p: Partida, xp: number, dispositivo: string) => (xp > 0 ? { ...p.xpExtra, [dispositivo]: (p.xpExtra[dispositivo] ?? 0) + xp } : p.xpExtra)

const enDias = (ahora: Date, dias: number) => new Date(ahora.getTime() + dias * MS_DIA).toISOString()

/** ¿Toca repetirlo ya? */
export const tocaRepaso = (p: Partida, id: string, ahora: Date): boolean => {
  const r = p.repasos[id]
  return !!r?.proximo && new Date(r.proximo) <= ahora
}
export const repasosPendientes = (p: Partida, ahora: Date): string[] => Object.keys(p.repasos).filter((id) => tocaRepaso(p, id, ahora))

/** Un repaso sube de nivel si sale casi solo (2 o 3 estrellas). Si no, vuelve mañana. */
function repasoTras(p: Partida, r: Resultado, ahora: Date): Partida['repasos'] {
  const cambiado = ahora.toISOString()
  const toca = tocaRepaso(p, r.id, ahora)
  if (r.ayuda || (toca && estrellasDe(r) < 2)) return { ...p.repasos, [r.id]: { nivel: 0, proximo: enDias(ahora, INTERVALOS_REPASO_DIAS[0]!), cambiado } }
  if (!toca) return p.repasos
  const nivel = (p.repasos[r.id]?.nivel ?? 0) + 1
  const dias = INTERVALOS_REPASO_DIAS[nivel]
  return { ...p.repasos, [r.id]: { nivel, proximo: dias === undefined ? null : enDias(ahora, dias), cambiado } }
}

const avisosDeSubida = (antes: Partida, despues: Partida, ahora: Date): EventoJuego[] => {
  const avisos: EventoJuego[] = []
  if (despues.combo > antes.combo && HITOS_COMBO.includes(despues.combo)) avisos.push({ tipo: 'combo', valor: despues.combo })
  const racha = rachaDias(despues.dias, ahora)
  if (racha > rachaDias(antes.dias, ahora) && HITOS_RACHA.includes(racha)) avisos.push({ tipo: 'racha', dias: racha })
  const rango = rangoDe(xpTotal(despues)).actual.id
  if (rango !== rangoDe(xpTotal(antes)).actual.id) avisos.push({ tipo: 'rango', rangoId: rango })
  return avisos
}

/** Apunta un ejercicio aprobado. Aprobado es aprobado: cuenta como hecho aunque haya ayudado el profesor. */
export function apuntarAcierto(p: Partida, r: Resultado, ahora: Date, dispositivo = 'local'): { partida: Partida; eventos: EventoJuego[] } {
  const estrellas = estrellasDe(r)
  const xp = xpDe(r.nivel, estrellas)
  const previo = p.logros[r.id]
  const esRepaso = tocaRepaso(p, r.id, ahora) && estrellas >= 2
  const mejora = Math.max(0, xp - (previo?.xp ?? 0))
  // Repetir algo ya sacado con la misma nota no da XP ni alarga el combo; tampoco lo rompe.
  const cuenta = mejora > 0 || esRepaso
  const combo = estrellas < 3 ? 0 : cuenta ? p.combo + 1 : p.combo
  const bonus = combo > p.combo && combo >= 2 ? Math.min(combo, COMBO_TOPE) * XP_COMBO_POR_PASO : 0
  const extra = bonus + (esRepaso ? XP_REPASO : 0)
  const hoy = diaLocal(ahora)
  const partida: Partida = {
    ...p,
    logros: { ...p.logros, [r.id]: { estrellas: Math.max(estrellas, previo?.estrellas ?? 1) as Estrellas, xp: Math.max(xp, previo?.xp ?? 0), hecho: ahora.toISOString() } },
    repasos: repasoTras(p, r, ahora),
    xpExtra: conExtra(p, extra, dispositivo),
    dias: p.dias.includes(hoy) ? p.dias : [...p.dias, hoy].slice(-MAX_DIAS_GUARDADOS),
    combo, mejorCombo: Math.max(p.mejorCombo, combo),
    cambiado: marca(p, ahora),
  }
  const motivo = esRepaso ? '🧠 Repaso superado' : !cuenta ? '✅ Ya lo tenías' : estrellas === 3 ? '🎯 ¡A la primera!' : previo ? '📈 ¡Lo has mejorado!' : '✅ Misión superada'
  return { partida, eventos: [{ tipo: 'xp', cantidad: mejora + extra, estrellas, motivo }, ...avisosDeSubida(p, partida, ahora)] }
}

export const apuntarFallo = (p: Partida, ahora: Date): Partida => (p.combo === 0 ? p : { ...p, combo: 0, cambiado: marca(p, ahora) })

/** XP del reto. */
export function apuntarExtra(p: Partida, xp: number, motivo: string, ahora: Date, dispositivo = 'local'): { partida: Partida; eventos: EventoJuego[] } {
  const partida: Partida = { ...p, xpExtra: conExtra(p, xp, dispositivo), cambiado: marca(p, ahora) }
  return { partida, eventos: [{ tipo: 'xp', cantidad: xp, motivo }, ...avisosDeSubida(p, partida, ahora)] }
}

/** Jefe vencido. Su XP sale de la lista de jefes: volver a vencerlo no la repite. */
export function apuntarJefe(p: Partida, mundo: string, motivo: string, ahora: Date): { partida: Partida; eventos: EventoJuego[] } {
  const partida: Partida = { ...p, jefes: { ...p.jefes, [mundo]: p.jefes[mundo] ?? ahora.toISOString() }, cambiado: marca(p, ahora) }
  return { partida, eventos: [{ tipo: 'xp', cantidad: p.jefes[mundo] ? 0 : XP_JEFE, motivo }, ...avisosDeSubida(p, partida, ahora)] }
}

export interface Resumen { hechos: number; total: number; porcentaje: number; estrellas: number; estrellasTotal: number }

/** Lo hecho dentro de una lista de ejercicios. Única función que saca estas cifras. */
export function resumir(p: Partida, ids: string[]): Resumen {
  const logros = ids.flatMap((id) => p.logros[id] ?? [])
  return {
    hechos: logros.length, total: ids.length,
    porcentaje: ids.length ? Math.floor((logros.length / ids.length) * 100) : 0,
    estrellas: logros.reduce((s, l) => s + l.estrellas, 0), estrellasTotal: ids.length * 3,
  }
}

export const primerPendiente = (p: Partida, ids: string[]): string | undefined => ids.find((id) => !p.logros[id])
