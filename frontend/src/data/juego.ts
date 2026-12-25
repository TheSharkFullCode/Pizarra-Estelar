// Reglas del juego: XP por nivel y estrellas, combos, rachas, retos y rangos.
export const XP_POR_NIVEL = { 1: 10, 2: 20, 3: 40 } as const
export const MULT_ESTRELLAS = { 1: 0.5, 2: 1, 3: 2 } as const
export const XP_REPASO = 8
export const XP_COMBO_POR_PASO = 2
export const COMBO_TOPE = 5
export const HITOS_COMBO = [3, 5, 10, 15, 20]
export const HITOS_RACHA = [3, 7, 14, 30, 60, 100]
export const MAX_DIAS_GUARDADOS = 400

/** Reto relámpago y jefes: misiones ya hechas, desde cero. */
export const MINIMO_PARA_RETO = 3
export const PREGUNTAS_RETO = 5
export const XP_ACIERTO_RETO = 5
export const GOLPES_JEFE = 5
export const VIDAS_JEFE = 3
export const XP_JEFE = 100
/** Parte del mundo que hay que tener hecha para que aparezca su jefe. */
export const HECHO_PARA_JEFE = 0.6

export interface Rango { id: string; nombre: string; emoji: string; desde: number }

/** Ordenados de menos a más XP. */
export const RANGOS: Rango[] = [
  { id: 'novato', nombre: 'Novato', emoji: '🐣', desde: 0 },
  { id: 'aprendiz', nombre: 'Aprendiz', emoji: '📘', desde: 150 },
  { id: 'explorador', nombre: 'Explorador de Carpetas', emoji: '🧭', desde: 400 },
  { id: 'hacker-terminal', nombre: 'Hacker de Terminal', emoji: '💻', desde: 800 },
  { id: 'maquetador', nombre: 'Maquetador Ninja', emoji: '🥷', desde: 1400 },
  { id: 'domador-css', nombre: 'Domador de CSS', emoji: '🎨', desde: 2200 },
  { id: 'mago-js', nombre: 'Mago de JavaScript', emoji: '🧙', desde: 3200 },
  { id: 'arquitecto-js', nombre: 'Arquitecto JS', emoji: '🏛️', desde: 4500 },
  { id: 'leyenda-react', nombre: 'Leyenda de React', emoji: '⚛️', desde: 6500 },
]
