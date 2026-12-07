// Tarjeta de un tema en el temario: título, cuántos ejercicios y tarjetas tiene, y su progreso.
import { Link } from 'react-router'
import { BarraProgreso } from '../../../components/BarraProgreso'
import { Hud } from '../../../components/Hud'
import { porcentaje } from '../../../lib/progreso'
import { idsDeTema } from '../../../lib/temario'
import { contar } from '../../../lib/texto'
import { useProgreso } from '../../../store/progresoStore'
import type { Tema } from '../../../types/temario'

export function TarjetaTema({ tema }: { tema: Tema }) {
  const valor = useProgreso((s) => porcentaje(idsDeTema(tema), s.progreso))
  return (
    <Link to={`/tema/${tema.id}`} className="no-underline">
      <Hud className="flex flex-col gap-2 p-4">
        <span className="font-semibold text-fuerte">{tema.titulo}</span>
        <span className="text-xs text-suave">{contar(tema.ejercicios.length, 'ejercicio', 'ejercicios')} · {contar(tema.teoria.length, 'tarjeta de teoría', 'tarjetas de teoría')}</span>
        <BarraProgreso valor={valor} etiqueta={`Progreso de ${tema.titulo}`} />
      </Hud>
    </Link>
  )
}
