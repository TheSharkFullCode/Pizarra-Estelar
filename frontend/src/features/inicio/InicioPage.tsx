// Mapa: la siguiente misión y los cinco mundos unidos por un camino.
import { Link } from 'react-router'
import { EstrellasLogro } from '../../components/EstrellasLogro'
import { Ilustracion } from '../../components/Ilustracion'
import { Nova } from '../../components/Nova'
import { Planeta } from '../../components/Planeta'
import { secciones } from '../../data/secciones'
import { primerPendiente, resumir } from '../../lib/partida'
import { buscarEjercicio, idsDeSeccion, idsDeTodo, tituloDe } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'

export default function InicioPage() {
  const partida = usePartida((s) => s.partida)
  const id = primerPendiente(partida, idsDeTodo())
  const siguiente = id ? buscarEjercicio(id) : undefined
  const total = resumir(partida, idsDeTodo())
  return (
    <div className="flex flex-col gap-8">
      <section className="portada">
        <Ilustracion nombre="portada-inicio" className="portada-fondo" sustituto={<span className="portada-nova"><Nova animo="saluda" tamano={150} /></span>} />
        <div className="portada-texto">
          <h1>{total.hechos ? 'Tu siguiente misión' : 'Empieza por una misión pequeña'}</h1>
          {siguiente ? <>
            <p><b>{tituloDe(siguiente.ejercicio)}</b><br />{siguiente.seccion.titulo} · {siguiente.titulo}</p>
            <Link to={`/aula/${siguiente.ejercicio.id}`} className="boton-neon px-7 py-3 font-bold no-underline">▶ {total.hechos ? 'Seguir' : 'Empezar'}</Link>
          </> : <><p>Has completado todas las misiones. Ahora, a por las tres estrellas en todas.</p><Link to="/reto" className="boton-neon px-7 py-3 font-bold no-underline">⚔️ Ir al reto</Link></>}
          <p className="portada-cifras"><span>{total.hechos} de {total.total} misiones</span><span className="inline-flex items-center gap-1.5">{total.estrellas} <EstrellaSuelta /> de {total.estrellasTotal}</span></p>
        </div>
      </section>
      <section aria-label="Mundos" className="mapa">
        {secciones.map((s) => {
          const r = resumir(partida, idsDeSeccion(s.id))
          const actual = siguiente?.seccion.id === s.id
          return (
            <Link key={s.id} to={`/temario/${s.id}`} className={`mapa-mundo ${actual ? 'mapa-actual' : ''}`}>
              <Planeta mundo={s.id} porcentaje={r.porcentaje} />
              <b>{s.titulo}</b>
              <span>{r.hechos} de {r.total}{partida.jefes[s.id] ? ' · 🏆' : ''}</span>
            </Link>
          )
        })}
      </section>
    </div>
  )
}

const EstrellaSuelta = () => <span className="estrella-suelta"><EstrellasLogro ganadas={3} tamano={15} /></span>
