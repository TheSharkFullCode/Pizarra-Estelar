// Botón de la marca: neón (acción principal), contorno (secundaria) o profesor (Enséñame).
import type { ButtonHTMLAttributes } from 'react'

type Variante = 'neon' | 'contorno' | 'profesor'

const ESTILOS: Record<Variante, string> = {
  neon: 'boton-neon font-bold tracking-wide',
  contorno: 'border border-chip text-texto bg-transparent',
  profesor: 'border border-acento-2 text-acento-2 bg-transparent',
}

export function Boton({ variante = 'contorno', className = '', type = 'button', ...resto }: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante }) {
  return (
    <button
      type={type}
      className={`min-h-11 cursor-pointer rounded-md px-5 font-texto text-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 ${ESTILOS[variante]} ${className}`}
      {...resto}
    />
  )
}
