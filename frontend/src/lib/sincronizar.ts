// Convierte el progreso entre el navegador y la tabla pizarra_progreso, y une las dos versiones.
import { PROGRESO_VACIO, type Progreso, type RegistroEjercicio } from '../types/progreso'

export interface FilaProgreso {
  ejercicio_id: string
  estado: string
  nivel_repaso: number
  proximo_repaso: string | null
  actualizado: string
}

export const registroAFila = (id: string, r: RegistroEjercicio): FilaProgreso => ({
  ejercicio_id: id,
  estado: r.estado,
  nivel_repaso: r.nivelRepaso,
  proximo_repaso: r.proximoRepaso,
  actualizado: r.actualizado,
})

/** Límites que también comprueba la base de datos (ver la migración). */
const NIVEL_MAXIMO = 10
const LARGO_MAXIMO_ID = 64
const esFecha = (texto: string) => Number.isFinite(Date.parse(texto))

/** Un registro con forma válida: si no, se ignora en vez de romper la subida entera. */
export function esRegistroValido(r: RegistroEjercicio): boolean {
  return (r.estado === 'completado' || r.estado === 'repaso')
    && Number.isInteger(r.nivelRepaso) && r.nivelRepaso >= 0 && r.nivelRepaso <= NIVEL_MAXIMO
    && esFecha(r.actualizado) && (r.proximoRepaso === null || esFecha(r.proximoRepaso))
}

const idValido = (id: string) => id.length > 0 && id.length <= LARGO_MAXIMO_ID

/** Devuelve null si la fila no tiene una forma válida. */
export function filaARegistro(f: FilaProgreso): RegistroEjercicio | null {
  if (f.estado !== 'completado' && f.estado !== 'repaso') return null
  const r: RegistroEjercicio = { estado: f.estado, nivelRepaso: f.nivel_repaso, proximoRepaso: f.proximo_repaso, actualizado: f.actualizado }
  return esRegistroValido(r) && idValido(f.ejercicio_id) ? r : null
}

/** Solo los registros válidos de un progreso. */
export function soloValidos(p: Progreso): Progreso {
  const ejercicios = Object.fromEntries(Object.entries(p.ejercicios).filter(([id, r]) => idValido(id) && esRegistroValido(r)))
  return { version: 1, ejercicios }
}

/** Si el progreso del navegador es de otra cuenta, se empieza de cero para no mezclarlo. */
export const progresoDePartida = (local: Progreso, dueno: string | null, usuarioId: string): Progreso =>
  dueno && dueno !== usuarioId ? PROGRESO_VACIO : local

const masReciente = (a: RegistroEjercicio, b: RegistroEjercicio) => (new Date(a.actualizado) >= new Date(b.actualizado) ? a : b)

/** Une el progreso del navegador y el de la nube: de cada ejercicio gana el cambio más reciente. */
export function fusionarProgreso(local: Progreso, nube: Progreso): Progreso {
  const ejercicios = { ...soloValidos(nube).ejercicios }
  for (const [id, registro] of Object.entries(soloValidos(local).ejercicios)) {
    const remoto = ejercicios[id]
    ejercicios[id] = remoto ? masReciente(registro, remoto) : registro
  }
  return { version: 1, ejercicios }
}

/** Ids cuyo registro es distinto entre dos versiones del progreso (lo que hay que subir). */
export const cambiados = (antes: Progreso, despues: Progreso): string[] =>
  Object.keys(despues.ejercicios).filter((id) => JSON.stringify(antes.ejercicios[id]) !== JSON.stringify(despues.ejercicios[id]))
