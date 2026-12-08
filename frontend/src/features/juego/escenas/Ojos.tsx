// 👀 Ojos curiosos: parpadean y sus pupilas siguen al ratón (variables --mx y --my que pone EscenaAula).
import { repartir } from './azar'

// Solo en los bordes, para no tapar la pizarra.
const OJOS = repartir(9, 7).map((o) => ({ ...o, x: o.i % 2 ? 2 + o.x * 0.06 : 92 + o.x * 0.05 }))

export function Ojos() {
  return (
    <>
      {OJOS.map((o) => (
        <div key={o.i} className="esc-par-ojos" style={{ left: `${o.x}%`, top: `${4 + o.y * 0.88}%`, transform: `scale(${0.7 + o.t * 0.4})` }}>
          {[0, 1].map((n) => (
            <span key={n} className="esc-ojo" style={{ animationDelay: `${o.d}s` }}><span className="esc-pupila" /></span>
          ))}
        </div>
      ))}
    </>
  )
}
