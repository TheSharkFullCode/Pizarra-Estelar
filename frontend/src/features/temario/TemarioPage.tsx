// Temario: pestañas por lenguaje, módulos con sus temas y los proyectos guiados.
import { IconoSeccion } from '../../components/LogoSeccion'
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { secciones } from '../../data/secciones'
import { buscarSeccion } from '../../lib/temario'
import { ListaProyectos } from './components/ListaProyectos'
import { TarjetaTema } from './components/TarjetaTema'

const SECCION_INICIAL = 'terminal'

export default function TemarioPage() {
  const { seccionId = SECCION_INICIAL } = useParams()
  const seccion = buscarSeccion(seccionId)
  if (!seccion) return <NoEncontrado />

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Lenguajes" className="flex flex-wrap gap-2">
        {secciones.map((s) => {
          const activa = s.id === seccion.id
          return (
            <Link key={s.id} to={`/temario/${s.id}`} aria-current={activa ? 'page' : undefined} className={`enlace-nav border px-4 py-2 text-sm font-medium no-underline ${activa ? 'border-acento text-acento' : 'border-chip text-texto'}`}>
              <IconoSeccion id={s.id} emoji={s.emoji} tamano={18} /> {s.titulo}
            </Link>
          )
        })}
      </nav>
      <h1 className="m-0 flex items-center gap-3 font-titulo text-2xl text-fuerte"><IconoSeccion id={seccion.id} emoji={seccion.emoji} tamano={40} /> {seccion.titulo}</h1>
      <p className="m-0 text-suave">{seccion.descripcion}</p>
      {seccion.modulos.map((m) => (
        <section key={m.id} aria-labelledby={`mod-${m.id}`} className="flex flex-col gap-3">
          <h2 id={`mod-${m.id}`} className="m-0 text-lg text-fuerte"><span className="font-codigo text-acento">{m.numero}</span> {m.emoji} {m.titulo}</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {m.temas.map((t) => <TarjetaTema key={t.id} tema={t} />)}
          </div>
        </section>
      ))}
      <ListaProyectos proyectos={seccion.proyectos} />
    </div>
  )
}
