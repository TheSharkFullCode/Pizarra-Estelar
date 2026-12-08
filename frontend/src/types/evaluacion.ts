// Tipos del resultado de corregir un ejercicio.

/**
 * linea: línea del código del alumno donde está el fallo (empieza en 1).
 * comando: comando de la terminal que provocó el fallo, tal como lo escribió el alumno.
 * Con cualquiera de los dos, el aula señala esa línea en la pizarra.
 */
export interface ResultadoComprobacion { ok: boolean; texto: string; linea?: number; comando?: string }
