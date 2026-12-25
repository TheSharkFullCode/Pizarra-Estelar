// Pizarra donde el profesor escribe un ejemplo letra a letra, con Play, pausa y repetir.
import { LineaCodigo } from '../../../components/LineaCodigo'
import { usePlay } from '../hooks/usePlay'

export function PizarraPlay({ lineas }: { lineas: string[] }) {
  const play = usePlay(lineas)
  return (
    <div className="pizarra-play">
      {/* El texto completo, invisible, reserva el alto para que nada salte mientras se escribe. */}
      <pre aria-hidden="true" className="pizarra-play-hueco">{lineas.join('\n')}</pre>
      <pre className="pizarra-play-texto" aria-label="Ejemplo del profesor">{play.texto.split('\n').map((l, i) => <LineaCodigo key={i} texto={l} />)}</pre>
      <div className="flex gap-2">
        {play.terminado ? null : play.reproduciendo ? <button type="button" onClick={play.pausa} className="boton-mini">⏸ Pausa</button> : <button type="button" onClick={play.play} className="boton-mini boton-mini-fuerte">▶ Ver el ejemplo</button>}
        {play.texto ? <button type="button" onClick={play.repetir} className="boton-mini">🔁 Repetir</button> : null}
      </div>
    </div>
  )
}
