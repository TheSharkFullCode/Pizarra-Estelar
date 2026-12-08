// Qué escena toca: la elegida por el alumno o, en Auto, una por tema que avanza con lo completado.
import { EJERCICIOS_POR_ESCENA, ESCENAS } from '../data/escenas'
import type { EleccionEscena, EscenaId } from '../types/ajustes'

/** Número estable a partir de un texto (el mismo tema da siempre el mismo número). */
export function numeroDe(texto: string): number {
  let h = 0
  for (const c of texto) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h
}

export function elegirEscena(eleccion: EleccionEscena, temaClave: string, completados: number): EscenaId {
  if (eleccion !== 'auto') return eleccion
  const indice = (numeroDe(temaClave) + Math.floor(completados / EJERCICIOS_POR_ESCENA)) % ESCENAS.length
  return ESCENAS[indice]?.id ?? 'estrellas'
}

export const esEleccionEscena = (v: unknown): v is EleccionEscena => v === 'auto' || ESCENAS.some((e) => e.id === v)
