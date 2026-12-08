// Único sitio que lee y escribe en el almacenamiento del navegador (progreso, ajustes y juego).
// El progreso pasará a Supabase cuando esté el login; esta capa es la que se cambiará.
import type { StateStorage } from 'zustand/middleware'

export const CLAVES = { progreso: 'pizarra-estelar:progreso', ajustes: 'pizarra-estelar:ajustes', juego: 'pizarra-estelar:juego' } as const

export const almacenNavegador: StateStorage = {
  getItem: (clave) => {
    try { return window.localStorage.getItem(clave) } catch { return null }
  },
  setItem: (clave, valor) => {
    try { window.localStorage.setItem(clave, valor) } catch { /* sin almacenamiento disponible: se sigue en memoria */ }
  },
  removeItem: (clave) => {
    try { window.localStorage.removeItem(clave) } catch { /* nada que borrar */ }
  },
}
