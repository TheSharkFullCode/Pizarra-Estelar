// Repaso del día: los ejercicios que necesitaron al profesor y ya toca repetir.
import { Link } from 'react-router'
import { Hud } from '../../components/Hud'
import { TEXTOS } from '../../data/textos'
import { INTERVALOS_REPASO_DIAS } from '../../lib/progreso'
import { buscarEjercicio, repasosDeHoy } from '../../lib/temario'
import { useProgreso } from '../../store/progresoStore'
import { ListaEjercicios } from '../temario/components/ListaEjercicios'

export default function RepasoPage() {
  const progreso = useProgreso((s) => s.progreso)
  const ejercicios = repasosDeHoy(progreso, new Date()).flatMap((id) => buscarEjercicio(id)?.ejercicio ?? [])
  return (
    <div className="flex flex-col gap-4">
      <h1 className="m-0 font-titulo text-2xl text-fuerte">🔂 Repaso del día</h1>
      <p className="m-0 text-suave">Si lo aciertas sin ayuda, vuelve dentro de {INTERVALOS_REPASO_DIAS.join(', ')} días. Después queda superado.</p>
      {ejercicios.length ? <Hud className="p-4"><ListaEjercicios ejercicios={ejercicios} /></Hud> : <p className="m-0 text-suave">{TEXTOS.repasoVacio}</p>}
      <Link to="/reto" className="no-underline">
        <Hud className="reto-tarjeta flex flex-wrap items-center gap-4 px-6 py-5">
          <span className="reto-icono-pequeno" aria-hidden="true">⚔️</span>
          <span className="flex flex-1 flex-col gap-1">
            <span className="font-titulo text-lg font-bold text-fuerte">¿Te atreves a poner a prueba lo que sabes?</span>
            <span className="text-sm text-suave">Reto relámpago: preguntas al azar de lo que ya has hecho, con XP extra.</span>
          </span>
          <span className="boton-neon px-5 py-2.5 text-sm font-bold">Aceptar el reto <span className="flecha" aria-hidden="true">→</span></span>
        </Hud>
      </Link>
    </div>
  )
}
