// Pantalla para rutas que no existen.
import { Link } from 'react-router'
import { Ilustracion } from '../components/Ilustracion'
import { Nova } from '../components/Nova'
import { TEXTOS } from '../data/textos'

export function NoEncontrado() {
  return (
    <div className="vacio">
      <Ilustracion nombre="error-perdido" className="portada-pagina" sustituto={<Nova animo="animo" tamano={110} />} />
      <p><b>{TEXTOS.noEncontrado}</b></p>
      <Link to="/">Volver al mapa</Link>
    </div>
  )
}
