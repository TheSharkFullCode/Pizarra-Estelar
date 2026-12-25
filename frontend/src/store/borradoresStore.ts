// Misiones a medias: el código y las ayudas gastadas. Si sales o recargas, sigue donde lo dejaste. Al aprobar, se borra.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { almacenNavegador, CLAVES } from './persistencia'

const MAXIMO_GUARDADOS = 60

export interface Borrador { codigo: string; fallos: number; pistas: number; ayuda: boolean }

interface BorradoresStore {
  borradores: Record<string, Borrador>
  guardar: (id: string, borrador: Borrador) => void
  borrar: (id: string) => void
}

const esBorrador = (v: unknown): v is Borrador => {
  const b = v as Partial<Borrador> | null
  return typeof b?.codigo === 'string' && typeof b.fallos === 'number' && typeof b.pistas === 'number' && typeof b.ayuda === 'boolean'
}

export const useBorradores = create<BorradoresStore>()(
  persist(
    (set) => ({
      borradores: {},
      guardar: (id, borrador) => set((s) => {
        const resto = Object.entries(s.borradores).filter(([k]) => k !== id)
        return { borradores: Object.fromEntries([...resto, [id, borrador]].slice(-MAXIMO_GUARDADOS)) }
      }),
      borrar: (id) => set((s) => ({ borradores: Object.fromEntries(Object.entries(s.borradores).filter(([k]) => k !== id)) })),
    }),
    {
      name: CLAVES.borradores,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      merge: (guardado, actual) => {
        const b = (guardado as { borradores?: unknown } | null)?.borradores
        return { ...actual, borradores: typeof b === 'object' && b !== null ? Object.fromEntries(Object.entries(b).filter((x): x is [string, Borrador] => esBorrador(x[1]))) : {} }
      },
    },
  ),
)
