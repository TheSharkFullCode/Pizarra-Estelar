// Los jefes de cada mundo: aparecen al final y se vencen resolviendo misiones ya hechas, sin ayudas.
import type { Seccion } from '../types/temario'

export const JEFES: Record<Seccion['id'], { nombre: string; emoji: string }> = {
  terminal: { nombre: 'El pulpo de las carpetas perdidas', emoji: '🐙' },
  html: { nombre: 'El gólem mal encajado', emoji: '🗿' },
  css: { nombre: 'El monstruo de la pintura', emoji: '👹' },
  js: { nombre: 'El robot atrapado en su bucle', emoji: '🤖' },
  react: { nombre: 'El kraken de los componentes', emoji: '🦑' },
}
