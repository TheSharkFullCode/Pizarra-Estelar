// En la cabecera, siempre a la vista: rango, XP, racha de días y combo.
import { Ilustracion } from '../components/Ilustracion'
import { rachaDias, rangoDe, xpTotal } from '../lib/partida'
import { contar } from '../lib/texto'
import { usePartida } from '../store/partidaStore'

export function Jugador() {
  const partida = usePartida((s) => s.partida)
  const xp = xpTotal(partida)
  const { actual, siguiente, porcentaje } = rangoDe(xp)
  const racha = rachaDias(partida.dias, new Date())
  return (
    <div className="jugador" role="group" aria-label="Tu partida">
      <span className="jugador-emblema" aria-hidden="true"><Ilustracion nombre={`rango-${actual.id}`} className="h-9 w-9" sustituto={actual.emoji} /></span>
      <div className="jugador-rango" title={siguiente ? `Faltan ${siguiente.desde - xp} XP para ${siguiente.nombre}` : 'Rango máximo'}>
        <span><b>{actual.nombre}</b> <span key={xp} className="jugador-xp">{xp.toLocaleString('es-ES')} XP</span></span>
        <span className="jugador-barra" role="progressbar" aria-label="XP hasta el siguiente rango" aria-valuenow={porcentaje} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${porcentaje}%` }} /></span>
      </div>
      <span className="jugador-chip" title={`${contar(racha, 'día seguido', 'días seguidos')} practicando`}>🔥 {racha}</span>
      {partida.combo > 1 ? <span key={partida.combo} className="jugador-chip jugador-combo" title="Misiones seguidas a la primera">⚡ x{partida.combo}</span> : null}
    </div>
  )
}
