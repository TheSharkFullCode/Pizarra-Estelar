// 🫧 Fondo del mar: rayos de luz, burbujas que suben, peces nadando y algas que se mecen.
import { repartir } from './azar'

const BURBUJAS = repartir(22, 11)
const PECES = [
  { e: '🐠', top: '18%', dur: '26s', delay: '0s' },
  { e: '🐟', top: '58%', dur: '34s', delay: '-12s' },
  { e: '🐡', top: '78%', dur: '40s', delay: '-25s' },
  { e: '🐙', top: '36%', dur: '52s', delay: '-8s' },
]

export function Oceano() {
  return (
    <>
      <span className="esc-rayo" style={{ left: '15%' }} />
      <span className="esc-rayo" style={{ left: '45%', animationDelay: '-3s' }} />
      <span className="esc-rayo" style={{ left: '75%', animationDelay: '-6s' }} />
      {BURBUJAS.map((b) => (
        <span key={b.i} className="esc-burbuja" style={{ left: `${b.x}%`, width: `${6 + b.t * 10}px`, height: `${6 + b.t * 10}px`, animationDelay: `${-b.d * 2}s`, animationDuration: `${7 + b.t * 6}s` }} />
      ))}
      {PECES.map((p) => (
        <span key={p.e} className="esc-pez" style={{ top: p.top, animationDuration: p.dur, animationDelay: p.delay }}>{p.e}</span>
      ))}
      <span className="esc-alga" style={{ left: '4%' }} />
      <span className="esc-alga" style={{ left: '7%', height: '38%', animationDelay: '-1s' }} />
      <span className="esc-alga" style={{ right: '5%', left: 'auto', animationDelay: '-2s' }} />
    </>
  )
}
