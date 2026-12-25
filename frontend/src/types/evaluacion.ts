// Tipos del resultado de corregir un ejercicio.

/**
 * linea: línea del código del alumno donde está el fallo (empieza en 1); el editor la marca.
 * comando: comando de la terminal que provocó el fallo, tal como lo escribió el alumno.
 * aviso: falta algo por escribir; no cuenta como fallo.
 * general: el fallo es de todo el código (no se puede ejecutar), no de un objetivo concreto.
 */
export interface ResultadoComprobacion { ok: boolean; texto: string; linea?: number; comando?: string; general?: boolean; aviso?: boolean }
