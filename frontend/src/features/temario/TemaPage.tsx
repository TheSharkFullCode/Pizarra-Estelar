// Tema: primero el ejemplo animado, luego la teoría a bocados y después los ejercicios.
import { IconoSeccion } from '../../components/LogoSeccion'
import { Link, useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Hud } from '../../components/Hud'
import { TarjetaTeoria } from '../../components/TarjetaTeoria'
import { buscarTema } from '../../lib/temario'
import type { Seccion, Tema as TemaDatos } from '../../types/temario'
import { PizarraPlay } from '../aula/components/PizarraPlay'
import { ListaEjercicios } from './components/ListaEjercicios'

function Tema({ tema, seccion }: { tema: TemaDatos; seccion: Seccion }) {
  const primero = tema.ejercicios[0]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link to={`/temario/${seccion.id}`} className="text-xs tracking-hud uppercase no-underline"><IconoSeccion id={seccion.id} emoji={seccion.emoji} tamano={16} /> {seccion.titulo}</Link>
        <h1 className="m-0 font-titulo text-2xl text-fuerte">{tema.titulo}</h1>
      </div>
      <section aria-label="Ejemplo" className="flex flex-col gap-3">
        <h2 className="m-0 text-sm tracking-hud-ancho text-acento">1 · MIRA EL EJEMPLO</h2>
        <PizarraPlay titulo="PIZARRA · EJEMPLO" lineas={tema.ejemploInicial} />
      </section>
      <section aria-label="Teoría" className="flex flex-col gap-3">
        <h2 className="m-0 text-sm tracking-hud-ancho text-acento">2 · LA TEORÍA, A BOCADOS</h2>
        <div className="grid gap-4 md:grid-cols-2">{tema.teoria.map((t) => <TarjetaTeoria key={t.id} tarjeta={t} />)}</div>
      </section>
      <section aria-label="Ejercicios" className="flex flex-col gap-3">
        <h2 className="m-0 text-sm tracking-hud-ancho text-acento">3 · A PICO Y PALA</h2>
        <Hud className="p-4"><ListaEjercicios ejercicios={tema.ejercicios} /></Hud>
        {primero ? <Link to={`/aula/${primero.id}`} className="boton-neon self-start rounded-xl px-6 py-3 font-bold no-underline">Empezar ejercicios</Link> : null}
      </section>
    </div>
  )
}

export default function TemaPage() {
  const { temaId = '' } = useParams()
  const encontrado = buscarTema(temaId)
  if (!encontrado) return <NoEncontrado />
  return <Tema key={temaId} tema={encontrado.tema} seccion={encontrado.seccion} />
}
