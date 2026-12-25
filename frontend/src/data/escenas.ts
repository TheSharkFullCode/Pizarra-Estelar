// Escenas animadas que envuelven la pizarra del aula. Seis tienen su dibujo en CSS/SVG; las demás son solo ilustración.
import type { EscenaId } from '../types/ajustes'

export interface DatosEscena { id: EscenaId; nombre: string; emoji: string }

export const ESCENAS: DatosEscena[] = [
  { id: 'estrellas', nombre: 'Estrellas', emoji: '🌌' },
  { id: 'playa', nombre: 'Mar y arena', emoji: '🏝️' },
  { id: 'ojos', nombre: 'Ojos curiosos', emoji: '👀' },
  { id: 'manos', nombre: 'Manos', emoji: '🙌' },
  { id: 'oceano', nombre: 'Fondo del mar', emoji: '🫧' },
  { id: 'bosque', nombre: 'Bosque de luciérnagas', emoji: '🌲' },
  { id: 'cumbres', nombre: 'Cumbres y planetas', emoji: '🏔️' },
  { id: 'aurora', nombre: 'Aurora', emoji: '🌅' },
  { id: 'lunas', nombre: 'Playa de las lunas', emoji: '🌙' },
  { id: 'tunel', nombre: 'Túnel de la nave', emoji: '🌀' },
]

/** Cada cuántos ejercicios completados cambia la escena en modo Auto. */
export const EJERCICIOS_POR_ESCENA = 6
