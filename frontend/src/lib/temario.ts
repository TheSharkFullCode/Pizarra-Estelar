// Consultas sobre el temario: buscar ejercicios, su contexto, el siguiente y las tarjetas de teoría.
import { secciones } from '../data/secciones'
import type { Progreso } from '../types/progreso'
import type { Ejercicio, Seccion, TarjetaTeoria, Tema } from '../types/temario'
import { debidosHoy } from './progreso'
import { esTaller } from './taller'

export interface UbicacionEjercicio {
  ejercicio: Ejercicio
  seccion: Seccion
  titulo: string         // tema o proyecto al que pertenece
  temaId?: string
  proyectoId?: string
  paso?: { titulo: string; objetivo: string }
}

function indexar(): UbicacionEjercicio[] {
  const lista: UbicacionEjercicio[] = []
  for (const seccion of secciones) {
    for (const modulo of seccion.modulos) for (const tema of modulo.temas) {
      for (const ejercicio of tema.ejercicios) lista.push({ ejercicio, seccion, titulo: tema.titulo, temaId: tema.id })
    }
    for (const proyecto of seccion.proyectos) for (const paso of proyecto.pasos) {
      lista.push({ ejercicio: paso, seccion, titulo: proyecto.titulo, proyectoId: proyecto.id, paso: { titulo: paso.titulo, objetivo: paso.objetivo } })
    }
  }
  return lista
}

const ubicaciones = indexar()
const porId = new Map(ubicaciones.map((u) => [u.ejercicio.id, u]))
const tarjetas = new Map<string, TarjetaTeoria>(
  secciones.flatMap((s) => s.modulos.flatMap((m) => m.temas.flatMap((t) => t.teoria))).map((t) => [t.id, t]),
)

export const todasLasUbicaciones = (): UbicacionEjercicio[] => ubicaciones
export const buscarEjercicio = (id: string): UbicacionEjercicio | undefined => porId.get(id)
export const buscarSeccion = (id: string): Seccion | undefined => secciones.find((s) => s.id === id)
export const buscarProyecto = (id: string) => secciones.flatMap((s) => s.proyectos).find((p) => p.id === id)

export function buscarTema(id: string): { tema: Tema; seccion: Seccion } | undefined {
  for (const seccion of secciones) for (const modulo of seccion.modulos) {
    const tema = modulo.temas.find((t) => t.id === id)
    if (tema) return { tema, seccion }
  }
  return undefined
}

export const tarjetasDe = (ids: string[]): TarjetaTeoria[] => ids.flatMap((id) => tarjetas.get(id) ?? [])
export const existeTarjeta = (id: string): boolean => tarjetas.has(id)

/** El ejercicio que va después dentro del mismo tema o proyecto (o el primero del siguiente). */
export function siguienteEjercicio(id: string): string | undefined {
  const i = ubicaciones.findIndex((u) => u.ejercicio.id === id)
  return i === -1 ? undefined : ubicaciones[i + 1]?.ejercicio.id
}

export function anteriorEjercicio(id: string): string | undefined {
  const i = ubicaciones.findIndex((u) => u.ejercicio.id === id)
  return i <= 0 ? undefined : ubicaciones[i - 1]?.ejercicio.id
}

/** Lenguajes que el profesor ya sabe corregir en la pizarra. React va en Modo Taller; DOM, en la siguiente fase. */
const CORREGIBLES = new Set<Ejercicio['lenguaje']>(['terminal', 'html', 'css', 'js'])
export const esCorregible = (e: Ejercicio): boolean => CORREGIBLES.has(e.lenguaje)

/** Ejercicios del repaso de hoy que siguen existiendo en el temario. */
export const repasosDeHoy = (p: Progreso, ahora: Date): string[] => debidosHoy(p, ahora).filter((id) => porId.has(id))

/** Ids que se pueden hacer ya (pizarra corregida o Modo Taller), en orden, para "Continuar donde lo dejé". */
export const idsCorregibles = (): string[] => ubicaciones.filter((u) => esCorregible(u.ejercicio) || esTaller(u.ejercicio)).map((u) => u.ejercicio.id)

export const idsDeSeccion = (seccionId: string): string[] => ubicaciones.filter((u) => u.seccion.id === seccionId).map((u) => u.ejercicio.id)
export const idsDeTema = (tema: Tema): string[] => tema.ejercicios.map((e) => e.id)
