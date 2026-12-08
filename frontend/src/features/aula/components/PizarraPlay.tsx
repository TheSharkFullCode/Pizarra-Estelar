// Pizarra donde el profesor escribe un ejemplo letra a letra, con Play, pausa, repetir y velocidad.
import type { ReactNode } from 'react'
import { Boton } from '../../../components/Boton'
import { LineaCodigo } from '../../../components/LineaCodigo'
import { usePlay, VELOCIDADES_MS, type Velocidad } from '../hooks/usePlay'
import { Pizarra } from './Pizarra'

const NOMBRES_VELOCIDAD: Record<Velocidad, string> = { lenta: '🐢 Lenta', normal: 'Normal', rapida: '🐇 Rápida' }

export function PizarraPlay({ lineas, titulo, extra }: { lineas: string[]; titulo: string; extra?: ReactNode }) {
  const play = usePlay(lineas)
  return (
    <div className="flex flex-col gap-3">
      <Pizarra titulo={titulo} lineas={[]} vacia="">
        <pre className="m-0 whitespace-pre-wrap font-codigo">
          {play.texto.split('\n').map((l, i) => <LineaCodigo key={i} texto={l} />)}
          {play.terminado ? null : <span className="parpadeo text-pizarra">▌</span>}
        </pre>
      </Pizarra>
      <div className="controles-play flex flex-wrap items-center gap-2">
        {play.reproduciendo
          ? <Boton variante="neon" onClick={play.pausa}>⏸ Pausa</Boton>
          : <Boton variante="neon" onClick={play.play}>▶ Play</Boton>}
        <Boton onClick={play.repetir}>🔁 Repetir</Boton>
        <label className="flex items-center gap-2 text-sm text-suave">
          Velocidad
          <select value={play.velocidad} onChange={(e) => play.setVelocidad(e.target.value as Velocidad)} className="min-h-11 rounded-xl border border-chip bg-entrada px-2 text-texto">
            {(Object.keys(VELOCIDADES_MS) as Velocidad[]).map((v) => <option key={v} value={v}>{NOMBRES_VELOCIDAD[v]}</option>)}
          </select>
        </label>
        {extra}
      </div>
    </div>
  )
}
