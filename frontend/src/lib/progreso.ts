// Cálculos del progreso: completar, mandar al repaso, intervalos de repaso y porcentajes.
import type { Progreso, RegistroEjercicio } from '../types/progreso'

/** Días hasta el siguiente repaso según cuántas veces seguidas se ha acertado. */
export const INTERVALOS_REPASO_DIAS = [1, 3, 7, 14]
const MS_DIA = 86_400_000

const sumarDias = (fecha: Date, dias: number) => new Date(fecha.getTime() + dias * MS_DIA).toISOString()

function guardar(p: Progreso, id: string, registro: RegistroEjercicio): Progreso {
  return { ...p, ejercicios: { ...p.ejercicios, [id]: registro } }
}

const enRepaso = (nivel: number, ahora: Date): RegistroEjercicio => ({
  estado: 'repaso',
  nivelRepaso: nivel,
  proximoRepaso: sumarDias(ahora, INTERVALOS_REPASO_DIAS[nivel] ?? 1),
  actualizado: ahora.toISOString(),
})

/** El alumno ha abierto el Modo Profesor: el ejercicio va al repaso de mañana. */
export function registrarAyuda(p: Progreso, id: string, ahora: Date): Progreso {
  return guardar(p, id, enRepaso(0, ahora))
}

/** El alumno ha acertado. `sinAyuda` = sin haber usado el Modo Profesor en este intento. */
export function registrarAcierto(p: Progreso, id: string, ahora: Date, sinAyuda: boolean): Progreso {
  const previo = p.ejercicios[id]
  if (!sinAyuda) return guardar(p, id, enRepaso(0, ahora))
  if (previo?.estado === 'repaso' && previo.proximoRepaso && new Date(previo.proximoRepaso) > ahora) return p
  if (previo?.estado !== 'repaso') return guardar(p, id, { estado: 'completado', nivelRepaso: 0, proximoRepaso: null, actualizado: ahora.toISOString() })
  const nivel = previo.nivelRepaso + 1
  if (nivel >= INTERVALOS_REPASO_DIAS.length) return guardar(p, id, { estado: 'completado', nivelRepaso: nivel, proximoRepaso: null, actualizado: ahora.toISOString() })
  return guardar(p, id, enRepaso(nivel, ahora))
}

/** Ejercicios del repaso cuya fecha ya ha llegado. */
export function debidosHoy(p: Progreso, ahora: Date): string[] {
  return Object.entries(p.ejercicios)
    .filter(([, r]) => r.estado === 'repaso' && r.proximoRepaso !== null && new Date(r.proximoRepaso) <= ahora)
    .map(([id]) => id)
}

/** % de ejercicios completados de una lista (entero de 0 a 100). */
export function porcentaje(ids: string[], p: Progreso): number {
  if (!ids.length) return 0
  const hechos = ids.filter((id) => p.ejercicios[id]?.estado === 'completado').length
  return Math.round((hechos / ids.length) * 100)
}

export const primerPendiente = (ids: string[], p: Progreso): string | undefined => ids.find((id) => p.ejercicios[id]?.estado !== 'completado')
