// Tipos de los ajustes visuales.

export type Modo = 'noche' | 'dia'
export type TemaPizarra = 'holo' | 'medianoche' | 'lavanda' | 'salvia'
export type EscenaId = 'estrellas' | 'playa' | 'ojos' | 'manos' | 'oceano' | 'bosque'
/** 'auto': la escena cambia sola según el tema y lo que llevas hecho. */
export type EleccionEscena = 'auto' | EscenaId
