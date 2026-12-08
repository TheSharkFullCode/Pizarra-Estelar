// Confeti hecho a mano (sin librerías): piezas de colores que caen girando. Se quita con reduced-motion.
import { azar } from '../escenas/azar'

const COLORES = ['var(--cian)', 'var(--violeta)', 'var(--magenta)', 'var(--azul)', 'var(--oro)', 'var(--verde-juego)']

export function Confeti({ piezas = 70, semilla = 1 }: { piezas?: number; semilla?: number }) {
  return (
    <div className="confeti" aria-hidden="true">
      {Array.from({ length: piezas }, (_, i) => (
        <span key={i} className="confeti-pieza" style={{
          left: `${azar(i, semilla) * 100}%`,
          background: COLORES[i % COLORES.length],
          animationDelay: `${azar(i, semilla + 1) * 0.5}s`,
          animationDuration: `${1.8 + azar(i, semilla + 2) * 1.6}s`,
          ['--giro' as string]: `${azar(i, semilla + 3) * 720 - 360}deg`,
          ['--deriva' as string]: `${azar(i, semilla + 4) * 160 - 80}px`,
          width: `${6 + azar(i, semilla + 5) * 6}px`,
          borderRadius: i % 3 === 0 ? '50%' : '2px',
        }} />
      ))}
    </div>
  )
}
