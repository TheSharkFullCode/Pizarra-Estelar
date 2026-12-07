// Repaso del día: los ejercicios que necesitaron al profesor y ya toca repetir.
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
      <Hud className="p-4">{ejercicios.length ? <ListaEjercicios ejercicios={ejercicios} /> : <p className="m-0 text-suave">{TEXTOS.repasoVacio}</p>}</Hud>
    </div>
  )
}
