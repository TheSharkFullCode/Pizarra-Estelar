// Pinta una línea de código con colores de sintaxis (como texto, nunca como HTML).
import { resaltar, type ClaseSintaxis } from '../lib/resaltar'

const COLORES: Record<ClaseSintaxis, string> = {
  clave: 'var(--sintaxis-clave)',
  texto: 'var(--sintaxis-texto)',
  numero: 'var(--sintaxis-numero)',
  comentario: 'var(--sintaxis-comentario)',
  funcion: 'var(--sintaxis-funcion)',
  etiqueta: 'var(--sintaxis-etiqueta)',
  normal: 'var(--texto-pizarra)',
}

export function LineaCodigo({ texto }: { texto: string }) {
  return (
    <span className="block min-h-[1.5em] whitespace-pre-wrap break-words">
      {resaltar(texto).map((trozo, i) => (
        <span key={i} style={{ color: COLORES[trozo.clase] }}>{trozo.texto}</span>
      ))}
    </span>
  )
}
