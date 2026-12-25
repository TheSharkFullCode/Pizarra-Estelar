// Forma de la partida guardada: estrellas, XP, repasos, racha y combo. Un solo documento para el navegador y la nube.

export type Estrellas = 1 | 2 | 3

export interface Logro {
  estrellas: Estrellas        // las mejores conseguidas
  xp: number                  // la mejor XP conseguida
  hecho: string               // fecha ISO del último acierto
}

export interface Repaso {
  nivel: number               // veces seguidas acertado en el repaso
  proximo: string             // fecha ISO en que toca repetirlo
}

export interface Partida {
  version: 2
  logros: Record<string, Logro>
  /** null = repaso superado (se guarda para que otro navegador no lo resucite). */
  repasos: Record<string, (Repaso | { nivel: number; proximo: null }) & { cambiado: string }>
  /** XP de combos, repasos y retos, apuntada por dispositivo para que al unir no se pierda la de ninguno. */
  xpExtra: Record<string, number>
  dias: string[]              // 'AAAA-MM-DD' (hora local) con algún acierto
  combo: number
  mejorCombo: number
  jefes: Record<string, string>  // mundo vencido → fecha ISO
  cambiado: string            // fecha ISO del último cambio
}

export const PARTIDA_VACIA: Partida = {
  version: 2, logros: {}, repasos: {}, xpExtra: {}, dias: [], combo: 0, mejorCombo: 0, jefes: {}, cambiado: '1970-01-01T00:00:00.000Z',
}

/** Lo que el aula cuenta cuando el alumno aprueba. */
export interface Resultado {
  id: string
  nivel: 1 | 2 | 3
  fallos: number
  pistas: number
  ayuda: boolean
}

export type EventoJuego =
  | { tipo: 'xp'; cantidad: number; estrellas?: Estrellas; motivo: string }
  | { tipo: 'combo'; valor: number }
  | { tipo: 'racha'; dias: number }
  | { tipo: 'rango'; rangoId: string }

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const esNumero = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0
const esFecha = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v))

const esLogro = (v: unknown): v is Logro => esObjeto(v) && [1, 2, 3].includes(v.estrellas as number) && esNumero(v.xp) && esFecha(v.hecho)
const esRepaso = (v: unknown) => esObjeto(v) && esNumero(v.nivel) && (v.proximo === null || esFecha(v.proximo)) && esFecha(v.cambiado)

const soloBuenos = <T>(v: unknown, vale: (x: unknown) => boolean): Record<string, T> =>
  esObjeto(v) ? (Object.fromEntries(Object.entries(v).filter(([, x]) => vale(x))) as Record<string, T>) : {}

/** Lee algo guardado: conserva lo que está bien y descarta lo dañado, en vez de perder toda la partida. */
export function leerPartida(v: unknown): Partida {
  if (!esObjeto(v)) return PARTIDA_VACIA
  return {
    version: 2,
    logros: soloBuenos(v.logros, esLogro),
    repasos: soloBuenos(v.repasos, esRepaso),
    xpExtra: soloBuenos(v.xpExtra, esNumero),
    dias: Array.isArray(v.dias) ? v.dias.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) : [],
    combo: esNumero(v.combo) ? v.combo : 0,
    mejorCombo: esNumero(v.mejorCombo) ? v.mejorCombo : 0,
    jefes: soloBuenos(v.jefes, esFecha),
    cambiado: esFecha(v.cambiado) ? v.cambiado : PARTIDA_VACIA.cambiado,
  }
}
