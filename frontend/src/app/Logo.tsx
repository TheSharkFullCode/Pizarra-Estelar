// Logo de la cabecera: nombre grande con degradado en movimiento sobre un cielo de estrellas que titilan.
import { TEXTOS } from '../data/textos'

// Estrellas fijas (posición en %, tamaño y retraso) para que el dibujo sea siempre el mismo.
const ESTRELLAS = [
  [4, 30, 1.6, 0], [12, 70, 1.1, 1.2], [21, 18, 1.3, 0.6], [30, 82, 1.8, 2.1], [38, 40, 1, 1.6], [47, 12, 1.5, 0.3],
  [55, 76, 1.2, 2.4], [63, 28, 1.7, 0.9], [71, 64, 1.1, 1.8], [79, 14, 1.4, 2.7], [86, 52, 1.9, 0.4], [94, 26, 1.2, 1.4],
] as const

export function Logo() {
  return (
    <span className="logo-app">
      <svg className="logo-cielo" viewBox="0 0 300 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {ESTRELLAS.map(([x, y, r, d], i) => (
          <circle key={i} cx={x * 3} cy={y * 0.9} r={r * 0.9} className="logo-estrella" style={{ animationDelay: `${d}s` }} />
        ))}
      </svg>
      <span className="logo-fugaz" aria-hidden="true" />
      <span className="logo-nombre">
        <span className="logo-chispa" aria-hidden="true">✦</span>
        <span className="titulo-degradado logo-texto font-titulo">{TEXTOS.marca}</span>
      </span>
      <span className="logo-lema">{TEXTOS.lema}</span>
    </span>
  )
}
