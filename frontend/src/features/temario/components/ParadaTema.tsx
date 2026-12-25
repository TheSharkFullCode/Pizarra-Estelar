// Una parada del camino: el tema, cuánto llevas y sus estrellas.
import { Link } from 'react-router'
import { Ilustracion } from '../../../components/Ilustracion'
import type { Resumen } from '../../../lib/partida'

/** Desvío de cada parada para que el camino haga curvas. */
const CURVA = [0, 44, 70, 44, 0, -44, -70, -44]

interface ParadaProps { a: string; titulo: string; imagen: string; resumen: Resumen; actual: boolean; orden: number }

export function ParadaTema({ a, titulo, imagen, resumen, actual, orden }: ParadaProps) {
  const completa = resumen.hechos === resumen.total
  return (
    <li style={{ '--desvio': `${CURVA[orden % CURVA.length]}px` } as React.CSSProperties}>
      <Link to={a} className={`parada ${completa ? 'parada-completa' : ''} ${actual ? 'parada-actual' : ''}`}>
        <span className="parada-boton" style={{ '--hecho': `${resumen.porcentaje}%` } as React.CSSProperties}>
          <Ilustracion nombre={imagen} className="h-full w-full object-cover" sustituto={<span aria-hidden="true">{completa ? '✓' : actual ? '▶' : resumen.hechos ? '★' : '☆'}</span>} />
        </span>
        <span className="parada-texto"><b>{titulo}</b><small>{resumen.hechos} de {resumen.total} · {resumen.estrellas}/{resumen.estrellasTotal} ★</small></span>
      </Link>
    </li>
  )
}
