// 🌲 Bosque de luciérnagas: luna, montañas, siluetas de pinos y luciérnagas que flotan y brillan.
import { repartir } from './azar'

const LUCIERNAGAS = repartir(26, 19)
const PINOS = [4, 11, 19, 30, 70, 80, 88, 95]

export function Bosque() {
  return (
    <>
      <div className="esc-luna" />
      <svg className="esc-montes" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 L0 60 L60 25 L120 65 L190 20 L260 70 L330 30 L400 55 L400 100 Z" /></svg>
      {PINOS.map((x, i) => (
        <svg key={x} className="esc-pino" style={{ left: `${x}%`, height: `${28 + (i % 3) * 10}%` }} viewBox="0 0 40 80" aria-hidden="true"><path d="M20 0 L36 30 L28 30 L40 55 L24 55 L24 80 L16 80 L16 55 L0 55 L12 30 L4 30 Z" /></svg>
      ))}
      {LUCIERNAGAS.map((l) => (
        <span key={l.i} className="esc-luciernaga" style={{ left: `${l.x}%`, top: `${15 + l.y * 0.75}%`, animationDelay: `${-l.d}s`, animationDuration: `${5 + l.t * 5}s` }} />
      ))}
    </>
  )
}
