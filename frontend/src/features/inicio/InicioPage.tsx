// Inicio (puente de mando): bienvenida, continuar, repaso del día y selector de lenguaje.
import { Link } from 'react-router'
import { BarraProgreso } from '../../components/BarraProgreso'
import { Hud } from '../../components/Hud'
import { secciones } from '../../data/secciones'
import { TEXTOS } from '../../data/textos'
import { porcentaje, primerPendiente } from '../../lib/progreso'
import { idsCorregibles, idsDeSeccion, repasosDeHoy } from '../../lib/temario'
import { useProgreso } from '../../store/progresoStore'

export default function InicioPage() {
  const progreso = useProgreso((s) => s.progreso)
  const repasos = repasosDeHoy(progreso, new Date()).length
  const continuar = primerPendiente(idsCorregibles(), progreso)

  return (
    <div className="flex flex-col gap-8">
      <Hud className="flex flex-col gap-4 px-6 py-10 sm:px-10">
        <p className="m-0 text-xs tracking-hud-max text-acento">{TEXTOS.heroAntetitulo}</p>
        <h1 className="m-0 max-w-3xl font-titulo text-3xl leading-tight font-extrabold text-fuerte sm:text-5xl">{TEXTOS.heroTitulo}</h1>
        <p className="m-0 max-w-2xl text-lg leading-relaxed text-suave">{TEXTOS.heroTexto}</p>
        <div className="flex flex-wrap gap-3">
          {continuar ? <Link to={`/aula/${continuar}`} className="boton-neon rounded-md px-6 py-3 font-bold no-underline">Continuar donde lo dejé</Link> : null}
          <Link to="/repaso" className="rounded-md border border-acento-2 px-6 py-3 font-semibold text-acento-2 no-underline">Repaso del día · {repasos}</Link>
        </div>
      </Hud>

      <section aria-labelledby="titulo-lenguajes" className="flex flex-col gap-4">
        <h2 id="titulo-lenguajes" className="m-0 font-titulo text-sm tracking-hud-ancho text-acento">¿QUÉ QUIERES PRACTICAR HOY?</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {secciones.map((s) => {
            const valor = porcentaje(idsDeSeccion(s.id), progreso)
            return (
              <Link key={s.id} to={`/temario/${s.id}`} className="no-underline">
                <Hud className="flex h-full flex-col gap-3 p-5">
                  <span className="text-3xl" aria-hidden="true">{s.emoji}</span>
                  <span className="text-lg font-semibold text-fuerte">{s.titulo}</span>
                  <span className="flex-1 text-sm leading-normal text-suave">{s.descripcion}</span>
                  <BarraProgreso valor={valor} etiqueta={`Progreso de ${s.titulo}`} />
                  <span className="text-xs text-suave">{valor}% completado</span>
                </Hud>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
