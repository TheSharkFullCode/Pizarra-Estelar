// Panel con esquinas redondeadas, efecto cristal y borde degradado suave.
import type { ReactNode } from 'react'

interface HudProps {
  children: ReactNode
  className?: string
  fondo?: 'panel' | 'profesor'
}

export function Hud({ children, className = '', fondo = 'panel' }: HudProps) {
  const variante = fondo === 'profesor' ? 'hud-profesor' : ''
  return (
    <div className={`hud hud-borde h-full ${variante}`}>
      <div className={`hud hud-interior h-full ${variante} ${className}`}>{children}</div>
    </div>
  )
}
