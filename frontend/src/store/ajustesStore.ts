// Ajustes visuales del alumno: modo día/noche y color de la pizarra.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Modo, TemaPizarra } from '../types/ajustes'
import { almacenNavegador, CLAVES } from './persistencia'

const MODOS: Modo[] = ['noche', 'dia']
const TEMAS: TemaPizarra[] = ['holo', 'medianoche', 'lavanda', 'salvia']

interface AjustesStore {
  modo: Modo
  temaPizarra: TemaPizarra
  alternarModo: () => void
  elegirTemaPizarra: (tema: TemaPizarra) => void
}

export const useAjustes = create<AjustesStore>()(
  persist(
    (set) => ({
      modo: 'noche',
      temaPizarra: 'holo',
      alternarModo: () => set((s) => ({ modo: s.modo === 'noche' ? 'dia' : 'noche' })),
      elegirTemaPizarra: (temaPizarra) => set({ temaPizarra }),
    }),
    {
      name: CLAVES.ajustes,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      merge: (guardado, actual) => {
        const g = (guardado ?? {}) as Partial<AjustesStore>
        return { ...actual, modo: MODOS.includes(g.modo as Modo) ? (g.modo as Modo) : actual.modo, temaPizarra: TEMAS.includes(g.temaPizarra as TemaPizarra) ? (g.temaPizarra as TemaPizarra) : actual.temaPizarra }
      },
    },
  ),
)
