// Estado global del juego (XP, combos, racha) y la cola de cosas que celebrar. Único sitio donde cambia.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { registrarResultado, romperCombo, sumarXpExtra } from '../lib/juego'
import { esEstadoJuego, JUEGO_VACIO, type EstadoJuego, type EventoJuego, type ResultadoEjercicio } from '../types/juego'
import { almacenNavegador, CLAVES } from './persistencia'

interface JuegoStore {
  juego: EstadoJuego
  /** Cola para Celebraciones.tsx (no se guarda). Cada evento lleva un id para animarse aunque se repita. */
  celebrar: { id: number; e: EventoJuego }[]
  registrar: (r: ResultadoEjercicio) => void
  fallar: () => void
  /** XP que no viene de un ejercicio (p. ej. el reto). */
  sumarExtra: (xp: number, motivo: string) => void
  sacarCelebracion: () => void
  vaciarCelebraciones: () => void
}

let siguienteId = 1
const conId = (eventos: EventoJuego[]) => eventos.map((e) => ({ id: siguienteId++, e }))

export const useJuego = create<JuegoStore>()(
  persist(
    (set) => ({
      juego: JUEGO_VACIO,
      celebrar: [],
      registrar: (r) => set((s) => {
        const { estado, eventos } = registrarResultado(s.juego, r, new Date())
        return { juego: estado, celebrar: [...s.celebrar, ...conId(eventos)] }
      }),
      fallar: () => set((s) => ({ juego: romperCombo(s.juego) })),
      sumarExtra: (xp, motivo) => set((s) => {
        const { estado, eventos } = sumarXpExtra(s.juego, xp)
        const cantidad = Math.max(0, Math.round(xp))
        return { juego: estado, celebrar: [...s.celebrar, ...conId([{ tipo: 'xp', cantidad, multiplicador: 1, motivo }, ...eventos])] }
      }),
      sacarCelebracion: () => set((s) => ({ celebrar: s.celebrar.slice(1) })),
      vaciarCelebraciones: () => set({ celebrar: [] }),
    }),
    {
      name: CLAVES.juego,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      partialize: (s) => ({ juego: s.juego }),
      // Si lo guardado no tiene la forma esperada, se empieza de cero en vez de romper la app.
      merge: (guardado, actual) => {
        const g = guardado as { juego?: unknown } | null
        return esEstadoJuego(g?.juego) ? { ...actual, juego: { ...JUEGO_VACIO, ...g.juego } } : actual
      },
    },
  ),
)
