// Pantalla de antes y de después de una pelea.
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Celebraciones } from '../juego/components/Celebraciones'

interface PantallaProps { dibujo: ReactNode; titulo: string; texto: ReactNode; accion?: ReactNode; volver?: { a: string; texto: string } }

export function PantallaCombate({ dibujo, titulo, texto, accion, volver = { a: '/', texto: 'Volver al mapa' } }: PantallaProps) {
  return (
    <div className="pantalla-combate">
      <span className="combate-dibujo" aria-hidden="true">{dibujo}</span>
      <h1>{titulo}</h1>
      <p>{texto}</p>
      {accion}
      <Link to={volver.a}>{volver.texto}</Link>
      <Celebraciones />
    </div>
  )
}
