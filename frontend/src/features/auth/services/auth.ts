// Inicio y cierre de sesión con Supabase (login cerrado: no hay registro desde la app).
import type { Usuario } from '../../../types/sesion'
import { supabase } from './clienteSupabase'
import { mensajeDeError } from './mensajes'

/** Devuelve null si ha ido bien, o el mensaje de error para el alumno. */
export async function iniciarSesion(email: string, contrasena: string): Promise<string | null> {
  if (!supabase) return null
  try {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: contrasena })
    return error ? mensajeDeError(error.message) : null
  } catch (error) {
    return mensajeDeError(String(error))
  }
}

export async function cerrarSesion(): Promise<void> {
  await supabase?.auth.signOut()
}

/** Avisa de la sesión actual y de cada cambio. Devuelve la función para dejar de escuchar. */
export function escucharSesion(alCambiar: (usuario: Usuario | null) => void): () => void {
  if (!supabase) return () => undefined
  const aUsuario = (u: { id: string; email?: string } | null | undefined): Usuario | null => (u ? { id: u.id, email: u.email ?? '' } : null)
  void supabase.auth.getSession().then(({ data }) => alCambiar(aUsuario(data.session?.user)))
  const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => alCambiar(aUsuario(sesion?.user)))
  return () => data.subscription.unsubscribe()
}
