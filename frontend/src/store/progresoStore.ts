// Estado global del progreso del alumno: único sitio donde cambia.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { registrarAcierto, registrarAyuda } from '../lib/progreso'
import { esProgreso, PROGRESO_VACIO, type Progreso } from '../types/progreso'
import { almacenNavegador, CLAVES } from './persistencia'

interface ProgresoStore {
  progreso: Progreso
  acertar: (id: string, sinAyuda: boolean) => void
  pedirAyuda: (id: string) => void
  /** Cuenta a la que pertenece el progreso guardado en el navegador (null = sin cuenta). */
  dueno: string | null
  reemplazar: (progreso: Progreso, dueno: string) => void
}

export const useProgreso = create<ProgresoStore>()(
  persist(
    (set) => ({
      progreso: PROGRESO_VACIO,
      dueno: null,
      acertar: (id, sinAyuda) => set((s) => ({ progreso: registrarAcierto(s.progreso, id, new Date(), sinAyuda) })),
      pedirAyuda: (id) => set((s) => ({ progreso: registrarAyuda(s.progreso, id, new Date()) })),
      reemplazar: (progreso, dueno) => set({ progreso, dueno }),
    }),
    {
      name: CLAVES.progreso,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      // Si lo guardado no tiene la forma esperada, se empieza de cero en vez de romper la app.
      merge: (guardado, actual) => {
        const g = guardado as { progreso?: unknown; dueno?: unknown } | null
        if (!esProgreso(g?.progreso)) return actual
        return { ...actual, progreso: g.progreso, dueno: typeof g.dueno === 'string' ? g.dueno : null }
      },
    },
  ),
)
