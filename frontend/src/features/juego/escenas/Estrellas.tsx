// 🌌 Cielo de estrellas: estrellas que titilan, estrellas fugaces y un planeta con anillo.
import { repartir } from './azar'

const ESTRELLAS = repartir(55, 3)

export function Estrellas() {
  return (
    <>
      {ESTRELLAS.map((e) => (
        <span key={e.i} className="esc-estrella" style={{ left: `${e.x}%`, top: `${e.y}%`, width: `${e.t * 3}px`, height: `${e.t * 3}px`, animationDelay: `${e.d}s` }} />
      ))}
      <span className="esc-fugaz" style={{ top: '12%', left: '70%' }} />
      <span className="esc-fugaz esc-fugaz-2" style={{ top: '35%', left: '95%' }} />
      <div className="esc-planeta"><span className="esc-anillo" /></div>
      <span className="esc-luna-pequena" />
    </>
  )
}
