import { useId } from 'react'

// Logos propios (SVG dibujado aquí) de cada lenguaje: HTML </>, CSS { }, JS amarillo, terminal >_ y React ⚛.
interface DatosLogo { fondo: [string, string]; texto: string; color: string; tamano: number; x: number; y: number; ancla: 'middle' | 'end'; fuente: string }

const LOGOS: Record<string, DatosLogo> = {
  terminal: { fondo: ['#1e293b', '#0f172a'], texto: '>_', color: '#4ade80', tamano: 30, x: 32, y: 42, ancla: 'middle', fuente: 'ui-monospace, monospace' },
  html: { fondo: ['#f97316', '#e34c26'], texto: '</>', color: '#ffffff', tamano: 26, x: 32, y: 41, ancla: 'middle', fuente: 'ui-monospace, monospace' },
  css: { fondo: ['#3b82f6', '#1d4ed8'], texto: '{ }', color: '#ffffff', tamano: 30, x: 32, y: 42, ancla: 'middle', fuente: 'ui-monospace, monospace' },
  js: { fondo: ['#facc15', '#eab308'], texto: 'JS', color: '#111827', tamano: 28, x: 58, y: 57, ancla: 'end', fuente: 'system-ui, sans-serif' },
  react: { fondo: ['#0e7490', '#0f172a'], texto: '⚛', color: '#67e8f9', tamano: 38, x: 32, y: 45, ancla: 'middle', fuente: 'system-ui, sans-serif' },
}

interface LogoSeccionProps {
  id: string
  /** Lado en píxeles. */
  tamano?: number
  className?: string
}

/** Si el lenguaje no tiene logo propio, devuelve null (quien lo usa pone su emoji). */
export function LogoSeccion({ id, tamano = 24, className = '' }: LogoSeccionProps) {
  const unico = useId()
  const l = LOGOS[id]
  if (!l) return null
  const grad = `logo-${id}-${unico.replace(/:/g, '')}`
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 64 64" className={`logo-seccion ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l.fondo[0]} /><stop offset="1" stopColor={l.fondo[1]} /></linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="14" fill={`url(#${grad})`} />
      <rect x="1" y="1" width="62" height="62" rx="14" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
      <text x={l.x} y={l.y} textAnchor={l.ancla} fontFamily={l.fuente} fontWeight="800" fontSize={l.tamano} fill={l.color} letterSpacing={id === 'js' ? '-1' : '0'}>{l.texto}</text>
    </svg>
  )
}

/** Logo del lenguaje o, si no tiene, su emoji. */
export function IconoSeccion({ id, emoji, tamano = 20, className = '' }: { id: string; emoji: string; tamano?: number; className?: string }) {
  return LOGOS[id] ? <LogoSeccion id={id} tamano={tamano} className={`align-[-0.2em] ${className}`} /> : <span aria-hidden="true" className={className}>{emoji}</span>
}
