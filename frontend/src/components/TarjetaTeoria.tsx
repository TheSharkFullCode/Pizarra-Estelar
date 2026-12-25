// Tarjeta de teoría a bocados: qué es y el error típico a la izquierda, cómo se escribe a la derecha (ancha y baja).
import type { TarjetaTeoria as Tarjeta } from '../types/temario'
import { LineaCodigo } from './LineaCodigo'
import { TextoConCodigo } from './TextoConCodigo'

export function TarjetaTeoria({ tarjeta }: { tarjeta: Tarjeta }) {
  return (
    <div className="tarjeta-teoria">
      <div className="flex flex-col gap-1.5">
        <h3 className="m-0 text-base font-semibold text-fuerte">💡 {tarjeta.titulo}</h3>
        <p className="m-0 text-sm leading-relaxed text-profesor"><TextoConCodigo texto={tarjeta.que} /></p>
        {tarjeta.errorTipico ? <p className="m-0 text-sm text-mal">⚠️ <TextoConCodigo texto={tarjeta.errorTipico} /></p> : null}
        {tarjeta.fuente ? <a href={tarjeta.fuente} target="_blank" rel="noopener noreferrer" className="text-xs">Fuente oficial ↗</a> : null}
      </div>
      <pre className="bloque-codigo m-0 overflow-x-auto rounded-xl px-3 py-2.5 font-codigo text-sm">
        {tarjeta.sintaxis.split('\n').map((linea, i) => (
          <LineaCodigo key={i} texto={linea} />
        ))}
      </pre>
    </div>
  )
}
