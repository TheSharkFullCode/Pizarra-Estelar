// Proyecto guiado: el encargo y los pasos para construirlo.
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Ilustracion } from '../../components/Ilustracion'
import { ListaMisiones } from '../../components/ListaMisiones'
import { Nova } from '../../components/Nova'
import { primerPendiente } from '../../lib/partida'
import { buscarProyecto } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'

export default function ProyectoPage() {
  const { proyectoId = '' } = useParams()
  const partida = usePartida((s) => s.partida)
  const proyecto = buscarProyecto(proyectoId)
  if (!proyecto) return <NoEncontrado />
  const siguiente = primerPendiente(partida, proyecto.pasos.map((p) => p.id)) ?? proyecto.pasos[0]?.id
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <header className="tema-cabecera">
        <Ilustracion nombre={proyecto.id} className="tema-imagen" sustituto={null} />
        <div className="flex min-w-0 flex-1 flex-col gap-1"><Link to="/temario/react" className="volver-tema">← React</Link><h1>{proyecto.emoji} {proyecto.titulo}</h1></div>
        {siguiente ? <Link to={`/aula/${siguiente}`} className="boton-neon px-6 py-2.5 font-bold no-underline">▶ Jugar</Link> : null}
      </header>
      <div className="nova-caja"><Nova animo="explica" tamano={90} /><p>{proyecto.sugerenciaProfesor}</p></div>
      <ListaMisiones ejercicios={proyecto.pasos} />
    </div>
  )
}
