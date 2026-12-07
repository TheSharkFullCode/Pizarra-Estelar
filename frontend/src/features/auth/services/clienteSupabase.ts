// Cliente de Supabase. Si faltan las variables de entorno, la app funciona en modo local (sin login).
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const clave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// La sesión se guarda en sessionStorage: se borra al cerrar la pestaña (ver ADR-004).
export const supabase: SupabaseClient | null = url && clave
  ? createClient(url, clave, { auth: { storage: window.sessionStorage, persistSession: true, autoRefreshToken: true } })
  : null

export const hayNube = supabase !== null
