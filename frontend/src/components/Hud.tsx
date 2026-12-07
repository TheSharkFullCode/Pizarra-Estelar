// Panel con esquinas redondeadas, efecto cristal y borde degradado suave.
import type { ReactNode } from 'react'

interface HudProps {
  children: ReactNode
  className?: string
  fondo?: 'panel' | 'profesor'
}

export function Hud({ children, className = '', fondo = 'panel' }: HudProps) {
  const estiloFondo = fondo === 'profesor' ? { background: 'var(--panel-profesor)' } : undefined
  const borde = fondo === 'profesor' ? { background: 'var(--degradado-profesor)' } : undefined
  return (
    <div className="hud hud-borde h-full" style={borde}>
      <div className={`hud hud-interior h-full ${className}`} style={estiloFondo}>{children}</div>
    </div>
  )
}
