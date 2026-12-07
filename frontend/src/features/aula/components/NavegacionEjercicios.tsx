// Enlaces al ejercicio anterior y al siguiente (o al temario si es el último).
import { Link } from 'react-router'
import { anteriorEjercicio, siguienteEjercicio } from '../../../lib/temario'

export function NavegacionEjercicios({ id, aprobado }: { id: string; aprobado: boolean }) {
  const anterior = anteriorEjercicio(id)
  const siguiente = siguienteEjercicio(id)
  return (
    <nav aria-label="Ejercicios" className="flex flex-wrap justify-between gap-2">
      {anterior ? <Link to={`/aula/${anterior}`} className="boton-contorno border border-chip px-4 py-2 text-sm no-underline">← Anterior</Link> : <span />}
      {siguiente ? (
        <Link to={`/aula/${siguiente}`} className={`rounded-xl px-5 py-2 text-sm font-bold no-underline ${aprobado ? 'boton-neon' : 'boton-contorno border border-chip'}`}>
          {aprobado ? 'Siguiente ejercicio →' : 'Saltar →'}
        </Link>
      ) : <Link to="/temario" className="boton-neon rounded-xl px-5 py-2 text-sm font-bold no-underline">Volver al temario</Link>}
    </nav>
  )
}
