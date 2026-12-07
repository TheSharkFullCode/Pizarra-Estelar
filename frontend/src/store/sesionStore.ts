// Estado global de la sesión: quién ha entrado y si el progreso está guardado en la nube.
import { create } from 'zustand'
import type { EstadoNube, Usuario } from '../types/sesion'

interface SesionStore {
  usuario: Usuario | null
  comprobando: boolean
  estadoNube: EstadoNube
  intento: number
  setUsuario: (usuario: Usuario | null) => void
  setEstadoNube: (estado: EstadoNube) => void
  reintentar: () => void
}

export const useSesion = create<SesionStore>()((set) => ({
  usuario: null,
  comprobando: true,
  estadoNube: 'local',
  intento: 0,
  // Supabase vuelve a avisar del mismo usuario (al volver a la pestaña o al renovar el token): eso no cambia nada.
  setUsuario: (usuario) => set((s) => (!s.comprobando && s.usuario?.id === usuario?.id ? {} : { usuario, comprobando: false, estadoNube: usuario ? 'sincronizando' : 'local' })),
  setEstadoNube: (estadoNube) => set({ estadoNube }),
  reintentar: () => set((s) => ({ intento: s.intento + 1, estadoNube: 'sincronizando' })),
}))
