// Cabecera del ejercicio: dónde estás, nivel, enunciado e intentos.
import { Link } from 'react-router'
import { MAX_INTENTOS } from '../../../data/textos'
import type { UbicacionEjercicio } from '../../../lib/temario'

const NIVELES = { 1: 'básico', 2: 'medio', 3: 'reto' } as const

export function CabeceraEjercicio({ ubicacion, intentos }: { ubicacion: UbicacionEjercicio; intentos?: number }) {
  const { ejercicio, seccion, titulo, temaId, proyectoId, paso } = ubicacion
  const enlace = temaId ? `/tema/${temaId}` : `/proyecto/${proyectoId ?? ''}`
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="flex flex-col gap-1">
        <nav aria-label="Estás en" className="text-xs tracking-hud text-acento uppercase">
          <Link to={`/temario/${seccion.id}`} className="text-acento no-underline">{seccion.emoji} {seccion.titulo}</Link>
          {' · '}
          <Link to={enlace} className="text-acento no-underline">{titulo}</Link>
          {' · nivel '}{NIVELES[ejercicio.nivel]}
        </nav>
        {paso ? <p className="m-0 text-sm text-suave">{paso.titulo} — {paso.objetivo}</p> : null}
        <h1 className="m-0 font-titulo text-xl leading-snug font-semibold text-fuerte sm:text-2xl">{ejercicio.enunciado}</h1>
      </div>
      {intentos === undefined ? null : <div role="img" aria-label={`Intentos usados: ${intentos} de ${MAX_INTENTOS}`} className="flex items-center gap-2 text-sm text-suave">
        Intentos
        {Array.from({ length: MAX_INTENTOS }, (_, i) => (
          <span key={i} className="h-3.5 w-3.5 rotate-45" style={{ background: i < intentos ? 'var(--rojo-intento)' : 'var(--acento)' }} />
        ))}
      </div>}
    </div>
  )
}
