// Mantiene el store de sesión al día con Supabase mientras la app está abierta.
import { useEffect } from 'react'
import { useSesion } from '../../../store/sesionStore'
import { escucharSesion } from '../services/auth'
import { hayNube } from '../services/clienteSupabase'

export function useEscucharSesion() {
  const setUsuario = useSesion((s) => s.setUsuario)
  useEffect(() => {
    if (!hayNube) {
      setUsuario(null)
      return
    }
    return escucharSesion(setUsuario)
  }, [setUsuario])
}
