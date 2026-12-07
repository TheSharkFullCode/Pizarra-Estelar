// Botón de la marca: neón (acción principal), contorno (secundaria) o profesor (Enséñame).
import type { ButtonHTMLAttributes } from 'react'

type Variante = 'neon' | 'contorno' | 'profesor'

const ESTILOS: Record<Variante, string> = {
  neon: 'boton-neon font-bold tracking-wide',
  contorno: 'boton-contorno justify-center border border-chip text-texto bg-transparent hover:border-acento',
  profesor: 'boton-contorno justify-center border border-acento-2 text-acento-2 bg-transparent',
}

export function Boton({ variante = 'contorno', className = '', type = 'button', ...resto }: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante }) {
  return (
    <button
      type={type}
      className={`min-h-11 cursor-pointer rounded-full px-5 font-texto text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${ESTILOS[variante]} ${className}`}
      {...resto}
    />
  )
}
