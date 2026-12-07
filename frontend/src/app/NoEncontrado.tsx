// Pantalla para rutas que no existen.
import { Link } from 'react-router'
import { TEXTOS } from '../data/textos'

export function NoEncontrado() {
  return (
    <div className="py-16 text-center">
      <p className="text-lg">{TEXTOS.noEncontrado}</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  )
}
