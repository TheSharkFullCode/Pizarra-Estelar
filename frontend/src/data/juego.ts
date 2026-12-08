// Reglas del juego: XP por nivel, bonus, rangos y cada cuántos ejercicios cambia el fondo.

export const XP_POR_NIVEL = { 1: 10, 2: 20, 3: 40 } as const
export const MULT_A_LA_PRIMERA = 2          // sin fallos, sin pistas y sin profesor
export const MULT_CON_PROFESOR = 0.5
export const PENALIZA_FALLO = 0.15          // -15 % por cada fallo
export const PENALIZA_PISTA = 0.1           // -10 % por cada pista pedida
export const MULT_MINIMO = 0.5
export const XP_REPASO = 8                  // acertar un repaso: premio a la memoria
export const XP_COMBO_POR_PASO = 2          // bonus = combo × 2, hasta COMBO_TOPE
export const COMBO_TOPE = 5
export const HITOS_COMBO = [3, 5, 10, 15, 20]
export const HITOS_RACHA = [3, 7, 14, 30, 60, 100]
export const XP_RELAMPAGO_ACIERTO = 15
export const XP_RELAMPAGO_RAPIDO = 5        // si contesta con más de 10 s de sobra
export const SEGUNDOS_RELAMPAGO = 15
export const XP_JEFE = 100
export const EJERCICIOS_POR_FONDO = 6       // cada 6 ejercicios nuevos, escena nueva
export const MAX_DIAS_GUARDADOS = 400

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
