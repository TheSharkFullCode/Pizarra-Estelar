// Misiones de un tema, un proyecto o el repaso: nombre, tipo y estrellas. La siguiente por hacer va señalada.
import { Link } from 'react-router'
import { tituloDe } from '../lib/temario'
import { usePartida } from '../store/partidaStore'
import type { Ejercicio } from '../types/temario'
import { EstrellasLogro } from './EstrellasLogro'

const ICONOS = { hueco: '🧩', error: '🐞' } as const

export function ListaMisiones({ ejercicios }: { ejercicios: Ejercicio[] }) {
  const logros = usePartida((s) => s.partida.logros)
  const siguiente = ejercicios.find((e) => !logros[e.id])?.id
  return (
    <ol className="misiones">
      {ejercicios.map((e, i) => (
        <li key={e.id}>
          <Link to={`/aula/${e.id}`} className={`mision ${e.id === siguiente ? 'mision-siguiente' : ''} ${logros[e.id] ? 'mision-hecha' : ''}`}>
            <span className="mision-numero">{i + 1}</span>
            <span className="min-w-0 flex-1">{tituloDe(e)}</span>
            <span aria-hidden="true">{e.modo ? ICONOS[e.modo] : e.nivel === 3 ? '🔥' : '✍️'}</span>
            <EstrellasLogro ganadas={logros[e.id]?.estrellas ?? 0} />
          </Link>
        </li>
      ))}
    </ol>
  )
}
