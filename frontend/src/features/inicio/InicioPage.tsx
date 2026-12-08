// Inicio (puente de mando): bienvenida, continuar, repaso del día y selector de lenguaje.
import { Link } from 'react-router'
import { BarraProgreso } from '../../components/BarraProgreso'
import { Hud } from '../../components/Hud'
import { LogoSeccion } from '../../components/LogoSeccion'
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
        <p className="m-0 text-xs font-semibold tracking-hud-max text-acento">{TEXTOS.heroAntetitulo}</p>
        <h1 className="m-0 max-w-3xl font-titulo text-3xl leading-tight font-extrabold text-fuerte sm:text-5xl">{TEXTOS.heroTitulo}</h1>
        <p className="m-0 max-w-2xl text-lg leading-relaxed text-suave">{TEXTOS.heroTexto}</p>
        <div className="flex flex-wrap gap-3">
          {continuar ? <Link to={`/aula/${continuar}`} className="boton-neon px-7 py-3.5 text-base font-bold no-underline"><span aria-hidden="true">▶</span> Continuar donde lo dejé <span className="flecha" aria-hidden="true">→</span></Link> : null}
          <Link to={repasos ? '/repaso' : '/reto'} className="boton-contorno border border-acento-2 px-6 py-3.5 font-semibold text-acento-2 no-underline hover:text-acento-2">
            {repasos ? `🔁 Repaso del día · ${repasos}` : '⚔️ Reto: pon a prueba lo que sabes'}
          </Link>
        </div>
      </Hud>

      <section aria-labelledby="titulo-lenguajes" className="flex flex-col gap-4">
        <h2 id="titulo-lenguajes" className="m-0 font-titulo text-xl font-semibold text-fuerte">¿Qué quieres practicar hoy?</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {secciones.map((s) => {
            const valor = porcentaje(idsDeSeccion(s.id), progreso)
            return (
              <Link key={s.id} to={`/temario/${s.id}`} className="no-underline">
                <Hud className="tarjeta-lenguaje relative flex h-full flex-col gap-3 overflow-hidden p-5">
                  <LogoSeccion id={s.id} tamano={170} className="logo-marca-agua" />
                  <LogoSeccion id={s.id} tamano={58} className="logo-tarjeta" />
                  <span className="font-titulo text-lg font-semibold text-fuerte">{s.titulo}</span>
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
