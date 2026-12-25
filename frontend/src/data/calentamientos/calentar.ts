// Atajo para escribir misiones cortas de calentamiento: completar un hueco (___) o arreglar un código que falla.
import type { Comprobacion, Ejercicio, Lenguaje } from '../../types/temario'

export interface Calentamiento {
  id: string
  modo: 'hueco' | 'error'
  titulo: string
  pasos: string[]
  codigo: string
  comprobaciones: Comprobacion[]
  pista: string
  teoria: string[]
  htmlBase?: string
}

export const calentar = (lenguaje: Lenguaje, c: Calentamiento): Ejercicio => ({
  id: c.id, titulo: c.titulo, pasos: c.pasos, modo: c.modo, nivel: 1, lenguaje, enunciado: c.pasos[0] ?? c.titulo,
  codigoInicial: c.codigo, pistas: [c.pista], comprobaciones: c.comprobaciones, teoriaIds: c.teoria,
  ejemploProfesor: [], ...(c.htmlBase ? { htmlBase: c.htmlBase } : {}),
})

export type Calentamientos = Record<string, Calentamiento[]>
