// Proyectos guiados de una sección, con lo que propone el profesor.
import { Link } from 'react-router'
import { Hud } from '../../../components/Hud'
import { contar } from '../../../lib/texto'
import type { Proyecto } from '../../../types/temario'

export function ListaProyectos({ proyectos }: { proyectos: Proyecto[] }) {
  if (!proyectos.length) return null
  return (
    <section aria-labelledby="titulo-proyectos" className="flex flex-col gap-3">
      <h2 id="titulo-proyectos" className="m-0 text-lg text-fuerte">🏗️ Proyectos guiados</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {proyectos.map((p) => (
          <Link key={p.id} to={`/proyecto/${p.id}`} className="no-underline">
            <Hud fondo="profesor" className="flex flex-col gap-2 p-5">
              <span className="text-lg font-semibold text-fuerte">{p.emoji} {p.titulo}</span>
              <span className="text-sm leading-normal" style={{ color: 'var(--texto-profesor)' }}>{p.sugerenciaProfesor}</span>
              <span className="text-xs text-suave">{contar(p.pasos.length, 'paso', 'pasos')} · {p.practicas.join(' · ')}</span>
            </Hud>
          </Link>
        ))}
      </div>
    </section>
  )
}
