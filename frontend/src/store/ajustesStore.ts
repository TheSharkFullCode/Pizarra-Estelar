// Ajustes visuales del alumno: modo día/noche y color de la pizarra.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { esEleccionEscena } from '../lib/escenas'
import type { EleccionEscena, Modo, TemaPizarra } from '../types/ajustes'
import { almacenNavegador, CLAVES } from './persistencia'

const MODOS: Modo[] = ['noche', 'dia']
const TEMAS: TemaPizarra[] = ['holo', 'medianoche', 'lavanda', 'salvia']

interface AjustesStore {
  modo: Modo
  temaPizarra: TemaPizarra
  escena: EleccionEscena
  alternarModo: () => void
  elegirTemaPizarra: (tema: TemaPizarra) => void
  elegirEscena: (escena: EleccionEscena) => void
}

export const useAjustes = create<AjustesStore>()(
  persist(
    (set) => ({
      modo: 'noche',
      temaPizarra: 'holo',
      escena: 'auto',
      alternarModo: () => set((s) => ({ modo: s.modo === 'noche' ? 'dia' : 'noche' })),
      elegirTemaPizarra: (temaPizarra) => set({ temaPizarra }),
      elegirEscena: (escena) => set({ escena }),
    }),
    {
      name: CLAVES.ajustes,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      merge: (guardado, actual) => {
        const g = (guardado ?? {}) as Partial<AjustesStore>
        return { ...actual, modo: MODOS.includes(g.modo as Modo) ? (g.modo as Modo) : actual.modo, temaPizarra: TEMAS.includes(g.temaPizarra as TemaPizarra) ? (g.temaPizarra as TemaPizarra) : actual.temaPizarra, escena: esEleccionEscena(g.escena) ? g.escena : actual.escena }
      },
    },
  ),
)
