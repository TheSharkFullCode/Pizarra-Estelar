// Tarjeta de teoría a bocados: qué es, cómo se escribe y el error típico.
import type { TarjetaTeoria as Tarjeta } from '../types/temario'
import { Hud } from './Hud'
import { LineaCodigo } from './LineaCodigo'

export function TarjetaTeoria({ tarjeta }: { tarjeta: Tarjeta }) {
  return (
    <Hud fondo="profesor" className="flex flex-col gap-2 p-5">
      <h3 className="m-0 text-lg font-semibold text-fuerte">💡 {tarjeta.titulo}</h3>
      <p className="m-0 leading-relaxed" style={{ color: 'var(--texto-profesor)' }}>{tarjeta.que}</p>
      <pre className="m-0 overflow-x-auto rounded-xl p-3 font-codigo text-sm" style={{ background: 'var(--pizarra-holo)', border: '1px solid var(--linea)' }}>
        {tarjeta.sintaxis.split('\n').map((linea, i) => (
          <LineaCodigo key={i} texto={linea} />
        ))}
      </pre>
      {tarjeta.errorTipico ? <p className="m-0 text-sm text-mal">⚠️ {tarjeta.errorTipico}</p> : null}
    </Hud>
  )
}
