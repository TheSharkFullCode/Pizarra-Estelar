// Cabecera del ejercicio: migas de pan (lenguaje › tema) con su nivel, enunciado con ✅ al cumplirlo e intentos.
import { Link } from 'react-router'
import { MAX_INTENTOS } from '../../../data/textos'
import type { UbicacionEjercicio } from '../../../lib/temario'

const NIVELES = { 1: 'básico', 2: 'medio', 3: 'reto' } as const

interface CabeceraProps { ubicacion: UbicacionEjercicio; intentos?: number; cumplido?: boolean }

export function CabeceraEjercicio({ ubicacion, intentos, cumplido = false }: CabeceraProps) {
  const { ejercicio, seccion, titulo, temaId, proyectoId, paso } = ubicacion
  const enlace = temaId ? `/tema/${temaId}` : `/proyecto/${proyectoId ?? ''}`
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex flex-col gap-2">
        <nav aria-label="Estás en" className="flex flex-wrap items-center gap-2 text-xs">
          <Link to={`/temario/${seccion.id}`} className="miga">
            <span aria-hidden="true">{seccion.emoji}</span>{seccion.titulo}
          </Link>
          <span aria-hidden="true" className="text-suave">›</span>
          <Link to={enlace} className="miga">
            <span aria-hidden="true">{temaId ? '📚' : '🏗️'}</span>{titulo}
          </Link>
          <span className={`nivel nivel-${ejercicio.nivel}`}>Nivel {NIVELES[ejercicio.nivel]}</span>
        </nav>
        {paso ? <p className="m-0 text-sm text-suave">{paso.titulo} — {paso.objetivo}</p> : null}
        <h1 className="m-0 font-titulo text-xl leading-snug font-semibold text-fuerte sm:text-2xl">
          {ejercicio.enunciado}
          {cumplido ? <span role="img" aria-label="Ejercicio cumplido" className="check-cumplido ml-2">✅</span> : null}
        </h1>
      </div>
      {intentos === undefined ? null : <div role="img" aria-label={`Intentos usados: ${intentos} de ${MAX_INTENTOS}`} className="flex items-center gap-2 text-sm text-suave">
        Intentos
        {Array.from({ length: MAX_INTENTOS }, (_, i) => (
          <span key={i} className={`h-3.5 w-3.5 rotate-45 ${i < intentos ? 'bg-intento' : 'bg-acento'}`} />
        ))}
      </div>}
    </div>
  )
}
