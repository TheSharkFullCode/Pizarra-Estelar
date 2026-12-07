// Traduce los errores de inicio de sesión a mensajes claros en español.

const MENSAJES: [RegExp, string][] = [
  [/invalid login credentials/i, 'Email o contraseña incorrectos.'],
  [/email not confirmed/i, 'Tienes que confirmar tu email antes de entrar.'],
  [/fetch|network|failed to/i, 'No hay conexión con el servidor. Revisa tu internet.'],
  [/rate limit|too many/i, 'Demasiados intentos. Espera un momento y vuelve a probar.'],
]

export function mensajeDeError(error: string): string {
  return MENSAJES.find(([patron]) => patron.test(error))?.[1] ?? 'No se pudo iniciar sesión. Inténtalo de nuevo.'
}

export function validarAcceso(email: string, contrasena: string): string | null {
  if (!email.trim() || !contrasena) return 'Escribe tu email y tu contraseña.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Ese email no parece válido.'
  return null
}
