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
  reiniciar: () => void
}

export const useProgreso = create<ProgresoStore>()(
  persist(
    (set) => ({
      progreso: PROGRESO_VACIO,
      acertar: (id, sinAyuda) => set((s) => ({ progreso: registrarAcierto(s.progreso, id, new Date(), sinAyuda) })),
      pedirAyuda: (id) => set((s) => ({ progreso: registrarAyuda(s.progreso, id, new Date()) })),
      reiniciar: () => set({ progreso: PROGRESO_VACIO }),
    }),
    {
      name: CLAVES.progreso,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      // Si lo guardado no tiene la forma esperada, se empieza de cero en vez de romper la app.
      merge: (guardado, actual) => (esProgreso((guardado as { progreso?: unknown } | null)?.progreso) ? { ...actual, ...(guardado as Partial<ProgresoStore>) } : actual),
    },
  ),
)
