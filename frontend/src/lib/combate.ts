// Reto relámpago y jefes: eligen al azar misiones que el alumno ya ha hecho.
import { GOLPES_JEFE, PREGUNTAS_RETO } from '../data/juego'
import type { Partida } from '../types/partida'
import { buscarEjercicio, idsDeSeccion, idsDeTodo } from './temario'

function barajar(ids: string[], azar: () => number): string[] {
  const lista = [...ids]
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1))
    ;[lista[i], lista[j]] = [lista[j]!, lista[i]!]
  }
  return lista
}

/** Misiones ya hechas (de un mundo o de todos). Los pasos de proyecto no entran: son largos. */
export const hechas = (p: Partida, mundo?: string): string[] =>
  (mundo ? idsDeSeccion(mundo) : idsDeTodo()).filter((id) => p.logros[id] && buscarEjercicio(id)?.temaId)

export const elegirReto = (p: Partida, azar: () => number = Math.random): string[] => barajar(hechas(p), azar).slice(0, PREGUNTAS_RETO)
export const elegirJefe = (p: Partida, mundo: string, azar: () => number = Math.random): string[] => barajar(hechas(p, mundo), azar).slice(0, GOLPES_JEFE)
