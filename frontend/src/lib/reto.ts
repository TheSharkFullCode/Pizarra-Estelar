// Reto relámpago: preguntas al azar sacadas SOLO de los ejercicios que el alumno ya ha hecho (y que se corrigen solos).
import type { Progreso } from '../types/progreso'
import { buscarEjercicio, esCorregible } from './temario'

export const PREGUNTAS_RETO = 5
/** Con menos ejercicios hechos el reto no tiene gracia (siempre saldrían los mismos). */
export const MINIMO_PARA_RETO = 3
/** XP extra por cada pregunta del reto acertada a la primera. */
export const XP_POR_ACIERTO_RETO = 5

/** Ids de ejercicios hechos (completados o en repaso) que tienen corrector. */
export function hechosCorregibles(p: Progreso): string[] {
  return Object.keys(p.ejercicios).filter((id) => {
    const e = buscarEjercicio(id)?.ejercicio
    return e !== undefined && esCorregible(e)
  })
}

/** Baraja y elige hasta `n` ejercicios distintos. `azar` se puede fijar en los tests. */
export function elegirReto(p: Progreso, n = PREGUNTAS_RETO, azar: () => number = Math.random): string[] {
  const ids = [...hechosCorregibles(p)]
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j]!, ids[i]!]
  }
  return ids.slice(0, n)
}
