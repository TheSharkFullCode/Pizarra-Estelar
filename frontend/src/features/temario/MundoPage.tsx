// Un mundo: camino de temas con sus estrellas, los proyectos y el jefe al final.
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Ilustracion } from '../../components/Ilustracion'
import { Planeta } from '../../components/Planeta'
import { HECHO_PARA_JEFE } from '../../data/juego'
import { JEFES } from '../../data/jefes'
import { primerPendiente, resumir } from '../../lib/partida'
import { buscarEjercicio, buscarSeccion, idsDeSeccion, idsDeTema } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'
import type { Seccion } from '../../types/temario'
import { ParadaTema } from './components/ParadaTema'

function PuertaDelJefe({ seccion, hecho }: { seccion: Seccion; hecho: number }) {
  const vencido = usePartida((s) => s.partida.jefes[seccion.id])
  const jefe = JEFES[seccion.id]
  const abierto = hecho >= HECHO_PARA_JEFE * 100
  const contenido = (
    <>
      <span className="jefe-retrato" aria-hidden="true"><Ilustracion nombre={`jefe-${seccion.id}`} className="h-full w-full object-contain" sustituto={jefe.emoji} /></span>
      <span className="flex flex-col"><b>{jefe.nombre}</b>
        <small>{vencido ? '🏆 Vencido. Puedes volver a pelear.' : abierto ? 'Ya puedes enfrentarte a él.' : `🔒 Aparece cuando tengas hecho el ${HECHO_PARA_JEFE * 100} % del mundo.`}</small></span>
    </>
  )
  return abierto ? <Link to={`/jefe/${seccion.id}`} className="jefe-puerta">{contenido}</Link> : <div className="jefe-puerta jefe-cerrado">{contenido}</div>
}

export default function MundoPage() {
  const { seccionId = 'terminal' } = useParams()
  const partida = usePartida((s) => s.partida)
  const seccion = buscarSeccion(seccionId)
  if (!seccion) return <NoEncontrado />
  const r = resumir(partida, idsDeSeccion(seccion.id))
  const siguiente = primerPendiente(partida, idsDeSeccion(seccion.id))
  const temaActual = siguiente ? buscarEjercicio(siguiente) : undefined
  let parada = 0
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <header className="mundo-cabecera">
        <Planeta mundo={seccion.id} porcentaje={r.porcentaje} tamano={104} />
        <div><h1>{seccion.titulo}</h1><p>{seccion.descripcion}</p><p className="mundo-cifras">{r.hechos} de {r.total} misiones · {r.estrellas} de {r.estrellasTotal} estrellas</p></div>
      </header>
      {seccion.modulos.map((m) => (
        <section key={m.id} aria-labelledby={`mod-${m.id}`}>
          <h2 id={`mod-${m.id}`} className="modulo-titulo">{m.emoji} {m.titulo}</h2>
          <ol className="camino">
            {m.temas.map((t) => <ParadaTema key={t.id} a={`/tema/${t.id}`} imagen={`tema-${t.id}`} titulo={t.titulo} resumen={resumir(partida, idsDeTema(t))} actual={temaActual?.temaId === t.id} orden={parada++} />)}
          </ol>
        </section>
      ))}
      {seccion.proyectos.length ? (
        <section aria-labelledby="titulo-proyectos">
          <h2 id="titulo-proyectos" className="modulo-titulo">🏗️ Proyectos</h2>
          <ol className="camino">
            {seccion.proyectos.map((p) => <ParadaTema key={p.id} a={`/proyecto/${p.id}`} imagen={p.id} titulo={p.titulo} resumen={resumir(partida, p.pasos.map((x) => x.id))} actual={temaActual?.proyectoId === p.id} orden={parada++} />)}
          </ol>
        </section>
      ) : null}
      <PuertaDelJefe seccion={seccion} hecho={r.porcentaje} />
    </div>
  )
}
