// HUD del jugador: rango, barra de XP, racha de días y combo. Cada cambio de cifra hace un "pop".
import { useJuego } from '../../../store/juegoStore'
import { rachaDias, rangoDe, xpTotal } from '../../../lib/juego'

export function BarraJugador() {
  const juego = useJuego((s) => s.juego)
  const xp = xpTotal(juego)
  const { actual, siguiente, porcentaje } = rangoDe(xp)
  const racha = rachaDias(juego.diasActivos, new Date())
  return (
    <div className="barra-jugador" role="group" aria-label="Tu partida">
      <span className="jugador-emblema" aria-hidden="true">{actual.emoji}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="font-titulo text-base font-bold text-fuerte">{actual.nombre}</span>
          <span key={xp} className="jugador-xp font-codigo text-sm font-bold">{xp.toLocaleString('es-ES')} XP</span>
        </div>
        <div className="jugador-barra" role="progressbar" aria-label="XP hasta el siguiente rango" aria-valuenow={porcentaje} aria-valuemin={0} aria-valuemax={100}>
          <span className="jugador-relleno" style={{ width: `${porcentaje}%` }} />
        </div>
        <span className="text-xs text-suave">
          {siguiente ? <>Faltan <b>{siguiente.desde - xp} XP</b> para {siguiente.emoji} {siguiente.nombre}</> : '🏆 Rango máximo alcanzado'}
        </span>
      </div>
      <span className={`jugador-chip ${racha > 0 ? 'jugador-chip-racha' : ''}`} title="Días seguidos practicando">🔥 {racha} {racha === 1 ? 'día' : 'días'}</span>
      <span key={`c${juego.combo}`} className={`jugador-chip ${juego.combo >= 2 ? 'jugador-chip-combo' : ''}`} title="Aciertos seguidos a la primera">⚡ x{juego.combo}</span>
    </div>
  )
}
