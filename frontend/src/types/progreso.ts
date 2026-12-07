// Forma del progreso guardado del alumno (versionado para poder migrarlo).

export type EstadoEjercicio = 'completado' | 'repaso'

export interface RegistroEjercicio {
  estado: EstadoEjercicio
  nivelRepaso: number          // cuántas veces seguidas lo ha acertado en el repaso
  proximoRepaso: string | null // fecha ISO; null si está completado
  actualizado: string          // fecha ISO
}

export interface Progreso {
  version: 1
  ejercicios: Record<string, RegistroEjercicio>
}

export const PROGRESO_VACIO: Progreso = { version: 1, ejercicios: {} }

/** Comprueba que un valor leído del almacenamiento tiene forma de progreso. */
export function esProgreso(valor: unknown): valor is Progreso {
  if (typeof valor !== 'object' || valor === null) return false
  const ejercicios = (valor as { ejercicios?: unknown }).ejercicios
  return typeof ejercicios === 'object' && ejercicios !== null && !Array.isArray(ejercicios)
}
