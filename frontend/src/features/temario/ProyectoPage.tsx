// Proyecto guiado: lo que propone el profesor y los pasos para construirlo.
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Hud } from '../../components/Hud'
import { buscarProyecto } from '../../lib/temario'
import { ListaEjercicios } from './components/ListaEjercicios'

export default function ProyectoPage() {
  const { proyectoId = '' } = useParams()
  const proyecto = buscarProyecto(proyectoId)
  if (!proyecto) return <NoEncontrado />
  const primero = proyecto.pasos[0]
  const pasos = proyecto.pasos.map((p) => ({ id: p.id, nivel: p.nivel, enunciado: `${p.titulo} — ${p.objetivo}` }))

  return (
    <div className="flex flex-col gap-6">
      <Link to="/temario/react" className="text-xs tracking-hud uppercase no-underline">⚛️ React · Proyectos</Link>
      <h1 className="m-0 font-titulo text-2xl text-fuerte">{proyecto.emoji} {proyecto.titulo}</h1>
      <Hud fondo="profesor" className="flex flex-col gap-2 p-5">
        <span className="font-titulo text-xs tracking-hud text-acento-2">EL PROFESOR TE PROPONE</span>
        <p className="m-0 leading-relaxed" style={{ color: 'var(--texto-profesor)' }}>{proyecto.sugerenciaProfesor}</p>
        <p className="m-0 text-sm text-suave">Practicas: {proyecto.practicas.join(' · ')}</p>
      </Hud>
      <Hud className="p-4"><ListaEjercicios ejercicios={pasos} /></Hud>
      {primero ? <Link to={`/aula/${primero.id}`} className="boton-neon self-start rounded-md px-6 py-3 font-bold no-underline">Empezar el proyecto</Link> : null}
    </div>
  )
}
