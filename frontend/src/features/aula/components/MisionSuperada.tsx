// Lo que sale al aprobar: estrellas ganadas y el botón para seguir (con Enter también).
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { EstrellasLogro } from '../../../components/EstrellasLogro'
import type { Estrellas } from '../../../types/partida'

const FRASES: Record<Estrellas, string> = { 3: '¡Perfecto, a la primera!', 2: '¡Bien! Repítela sin ayuda y ganas otra estrella.', 1: '¡Superada! Repítela otro día y gana más estrellas.' }

interface Props { estrellas: Estrellas; siguiente: { a: string; texto: string }; alRepetir: () => void }

export function MisionSuperada({ estrellas, siguiente, alRepetir }: Props) {
  const enlace = useRef<HTMLAnchorElement>(null)
  useEffect(() => { enlace.current?.focus() }, [])
  return (
    <div className="superada" role="status">
      <EstrellasLogro ganadas={estrellas} tamano={34} animar />
      <p className="m-0 min-w-0 flex-1"><b className="text-fuerte">Misión superada</b><br /><span className="text-sm text-suave">{FRASES[estrellas]}</span></p>
      <button type="button" onClick={alRepetir} className="boton-mini">↺ Repetir</button>
      <Link ref={enlace} to={siguiente.a} className="boton-neon px-5 py-2.5 text-sm font-bold no-underline">{siguiente.texto} <span className="flecha" aria-hidden="true">→</span></Link>
    </div>
  )
}
