// Un tema: la teoría en tarjetas, de una en una, y sus misiones.
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Ilustracion } from '../../components/Ilustracion'
import { ListaMisiones } from '../../components/ListaMisiones'
import { TarjetaTeoria } from '../../components/TarjetaTeoria'
import { primerPendiente } from '../../lib/partida'
import { buscarTema, idsDeTema } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'
import type { Tema } from '../../types/temario'
import { PizarraPlay } from '../aula/components/PizarraPlay'

function Teoria({ tema }: { tema: Tema }) {
  const [vista, setVista] = useState(0)
  const tarjeta = tema.teoria[vista]
  const pestanas = [...tema.teoria.map((t) => t.titulo), '▶ Ejemplo']
  return (
    <section aria-label="Teoría" className="teoria">
      <div role="tablist" aria-label="Tarjetas de teoría" className="teoria-pestanas">
        {pestanas.map((titulo, i) => <button key={titulo} type="button" role="tab" aria-selected={vista === i} onClick={() => setVista(i)}>{titulo.replace(/[¿?]/g, '').replace(/^Qué (es|son) /, '')}</button>)}
      </div>
      {tarjeta ? <TarjetaTeoria tarjeta={tarjeta} /> : <PizarraPlay lineas={tema.ejemploInicial} />}
    </section>
  )
}

export default function TemaPage() {
  const { temaId = '' } = useParams()
  const partida = usePartida((s) => s.partida)
  const encontrado = buscarTema(temaId)
  if (!encontrado) return <NoEncontrado />
  const { tema, seccion } = encontrado
  const siguiente = primerPendiente(partida, idsDeTema(tema)) ?? tema.ejercicios[0]?.id
  return (
    <div key={temaId} className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <header className="tema-cabecera">
        <Ilustracion nombre={`tema-${tema.id}`} className="tema-imagen" sustituto={null} />
        <div className="flex min-w-0 flex-1 flex-col gap-1"><Link to={`/temario/${seccion.id}`} className="volver-tema">← {seccion.titulo}</Link><h1>{tema.titulo}</h1></div>
        {siguiente ? <Link to={`/aula/${siguiente}`} className="boton-neon px-6 py-2.5 font-bold no-underline">▶ Jugar</Link> : null}
      </header>
      <Teoria tema={tema} />
      <section aria-label="Misiones"><h2 className="modulo-titulo">Misiones</h2><ListaMisiones ejercicios={tema.ejercicios} /></section>
    </div>
  )
}
