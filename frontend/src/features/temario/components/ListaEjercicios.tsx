// Lista de ejercicios con su estado (hecho, a repasar o pendiente) y enlace al aula.
import { Link } from 'react-router'
import { useProgreso } from '../../../store/progresoStore'
import type { Ejercicio } from '../../../types/temario'

const ESTADOS = {
  completado: { marca: '✓', texto: 'hecho', color: 'var(--bien)' },
  repaso: { marca: '↻', texto: 'a repasar', color: 'var(--acento-2)' },
  pendiente: { marca: '○', texto: 'pendiente', color: 'var(--texto-suave)' },
} as const

export function ListaEjercicios({ ejercicios }: { ejercicios: Pick<Ejercicio, 'id' | 'enunciado' | 'nivel'>[] }) {
  const registros = useProgreso((s) => s.progreso.ejercicios)
  return (
    <ol className="m-0 flex list-none flex-col gap-1 p-0">
      {ejercicios.map((e) => {
        const estado = ESTADOS[registros[e.id]?.estado ?? 'pendiente']
        return (
          <li key={e.id}>
            <Link to={`/aula/${e.id}`} className="flex items-start gap-3 rounded-xl px-3 py-2 text-sm text-texto no-underline transition-colors hover:bg-[var(--fondo-enlace-hover)] hover:text-fuerte">
              <span role="img" aria-label={estado.texto} style={{ color: estado.color }} className="w-4 shrink-0 font-bold">{estado.marca}</span>
              <span className="flex-1">{e.enunciado}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
