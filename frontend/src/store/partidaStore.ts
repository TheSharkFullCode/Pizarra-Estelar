// Estado global de la partida y la cola de cosas que celebrar. Único sitio donde cambia el progreso.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { fusionarPartidas } from '../lib/fusionar-partida'
import { apuntarAcierto, apuntarExtra, apuntarFallo, apuntarJefe } from '../lib/partida'
import { leerPartida, PARTIDA_VACIA, type EventoJuego, type Partida, type Resultado } from '../types/partida'
import { almacenNavegador, CLAVES } from './persistencia'

interface PartidaStore {
  partida: Partida
  /** Cuenta a la que pertenece lo guardado en el navegador (null = sin cuenta). */
  dueno: string | null
  /** Identifica este navegador, para sumar su XP extra aparte. */
  dispositivo: string
  /** Sube con cada cosa que hace el alumno (no al unir): así se sabe que hay algo por subir. No se guarda. */
  cambios: number
  celebrar: { id: number; e: EventoJuego }[]
  acertar: (r: Resultado) => void
  fallar: () => void
  sumarExtra: (xp: number, motivo: string) => void
  vencerJefe: (mundo: string, motivo: string) => void
  /** Une lo guardado por otra pestaña de este navegador. */
  unirPestana: (guardado: string) => void
  /** Une lo que llega de la nube. Si el navegador guardaba la partida de otra cuenta, no se mezcla. */
  recibir: (nube: Partida, usuarioId: string) => void
  sacarCelebracion: () => void
  vaciarCelebraciones: () => void
}

let siguienteId = 1
const conId = (eventos: EventoJuego[]) => eventos.map((e) => ({ id: siguienteId++, e }))

export const usePartida = create<PartidaStore>()(
  persist(
    (set) => ({
      partida: PARTIDA_VACIA,
      dueno: null,
      dispositivo: crypto.randomUUID().slice(0, 8),
      cambios: 0,
      celebrar: [],
      acertar: (r) => set((s) => {
        const { partida, eventos } = apuntarAcierto(s.partida, r, new Date(), s.dispositivo)
        return { partida, cambios: s.cambios + 1, celebrar: [...s.celebrar, ...conId(eventos)] }
      }),
      fallar: () => set((s) => ({ partida: apuntarFallo(s.partida, new Date()), cambios: s.cambios + 1 })),
      sumarExtra: (xp, motivo) => set((s) => {
        const { partida, eventos } = apuntarExtra(s.partida, xp, motivo, new Date(), s.dispositivo)
        return { partida, cambios: s.cambios + 1, celebrar: [...s.celebrar, ...conId(eventos)] }
      }),
      vencerJefe: (mundo, motivo) => set((s) => {
        const { partida, eventos } = apuntarJefe(s.partida, mundo, motivo, new Date())
        return { partida, cambios: s.cambios + 1, celebrar: [...s.celebrar, ...conId(eventos)] }
      }),
      unirPestana: (guardado) => set((s) => {
        try {
          const g = (JSON.parse(guardado) as { state?: { partida?: unknown; dueno?: unknown } }).state
          return g && (g.dueno ?? null) === s.dueno ? { partida: fusionarPartidas(s.partida, leerPartida(g.partida)) } : {}
        } catch { return {} }
      }),
      recibir: (nube, usuarioId) => set((s) => ({
        partida: s.dueno !== null && s.dueno !== usuarioId ? nube : fusionarPartidas(s.partida, nube), dueno: usuarioId,
      })),
      sacarCelebracion: () => set((s) => ({ celebrar: s.celebrar.slice(1) })),
      vaciarCelebraciones: () => set({ celebrar: [] }),
    }),
    {
      name: CLAVES.partida,
      version: 2,
      storage: createJSONStorage(() => almacenNavegador),
      partialize: (s) => ({ partida: s.partida, dueno: s.dueno, dispositivo: s.dispositivo }),
      merge: (guardado, actual) => {
        const g = guardado as { partida?: unknown; dueno?: unknown; dispositivo?: unknown } | null
        return { ...actual, dispositivo: typeof g?.dispositivo === 'string' ? g.dispositivo : actual.dispositivo, partida: leerPartida(g?.partida), dueno: typeof g?.dueno === 'string' ? g.dueno : null }
      },
    },
  ),
)
