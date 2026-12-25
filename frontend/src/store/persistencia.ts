// Único sitio que lee y escribe en el almacenamiento del navegador (partida, ajustes y borradores de código).
import type { StateStorage } from 'zustand/middleware'

export const CLAVES = { partida: 'pizarra-estelar:partida', ajustes: 'pizarra-estelar:ajustes', borradores: 'pizarra-estelar:borradores' } as const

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
