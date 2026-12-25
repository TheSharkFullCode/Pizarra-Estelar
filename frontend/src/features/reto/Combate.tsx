// Una pelea: varias misiones seguidas en el aula, sin ayudas. Cuenta aciertos y vidas y avisa al terminar.
import { useState, type ReactNode } from 'react'
import { Boton } from '../../components/Boton'
import { buscarEjercicio } from '../../lib/temario'
import { AulaMision } from '../aula/AulaMision'

export interface Final { ganada: boolean; aLaPrimera: number; total: number }

interface CombateProps {
  misiones: string[]
  /** Fallos que aguantas en toda la pelea. Sin número, no se pierde. */
  vidas?: number
  titulo: ReactNode
  alTerminar: (f: Final) => void
}

export function Combate({ misiones, vidas, titulo, alTerminar }: CombateProps) {
  const [indice, setIndice] = useState(0)
  const [aLaPrimera, setALaPrimera] = useState(0)
  const [fallos, setFallos] = useState(0)
  const ubicacion = buscarEjercicio(misiones[indice] ?? '')
  if (!ubicacion) return null
  const ultima = indice + 1 === misiones.length
  const seguir = () => (ultima ? alTerminar({ ganada: true, aLaPrimera, total: misiones.length }) : setIndice(indice + 1))
  const fallar = () => {
    setFallos(fallos + 1)
    if (vidas !== undefined && fallos + 1 >= vidas) alTerminar({ ganada: false, aLaPrimera, total: misiones.length })
  }
  return (
    <AulaMision key={`${indice}-${ubicacion.ejercicio.id}`} ubicacion={ubicacion} combate={{
      alAcertar: (primera) => { if (primera) setALaPrimera((n) => n + 1) },
      alFallar: fallar,
      cabecera: (
        <div className="combate">
          <b>{titulo}</b>
          <span className="combate-golpes" role="img" aria-label={`Misión ${indice + 1} de ${misiones.length}`}>{misiones.map((id, i) => <i key={id} className={i < indice ? 'golpe-dado' : i === indice ? 'golpe-actual' : ''} />)}</span>
          {vidas === undefined ? null : <span role="img" aria-label={`Te quedan ${vidas - fallos} vidas`}>{'❤️'.repeat(vidas - fallos)}{'🖤'.repeat(fallos)}</span>}
        </div>
      ),
      pie: <div className="superada" role="status"><p className="m-0 flex-1"><b className="text-fuerte">¡Golpe!</b></p><Boton variante="neon" onClick={seguir} autoFocus>{ultima ? 'Ver el resultado' : 'Siguiente'} →</Boton></div>,
    }} />
  )
}
