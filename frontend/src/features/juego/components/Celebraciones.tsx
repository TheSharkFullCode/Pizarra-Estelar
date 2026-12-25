// Muestra uno a uno lo que hay que celebrar (XP, combo, racha, rango) sin quitar el foco del input.
import { useEffect } from 'react'
import { RANGOS } from '../../../data/juego'
import { usePartida } from '../../../store/partidaStore'
import { Ilustracion } from '../../../components/Ilustracion'
import type { EventoJuego } from '../../../types/partida'
import { Confeti } from './Confeti'

const DURACION: Record<EventoJuego['tipo'], number> = { xp: 1900, combo: 1900, racha: 2600, rango: 4200 }

function Contenido({ e }: { e: EventoJuego }) {
  switch (e.tipo) {
    case 'xp':
      return (
        <div className="celebra-xp">
          <span className="celebra-xp-cifra">+{e.cantidad} XP</span>
          <span className="celebra-xp-motivo">{e.motivo}</span>
        </div>
      )
    case 'combo':
      return <div className="celebra-combo">⚡ COMBO x{e.valor}</div>
    case 'racha':
      return <div className="celebra-toast">🔥 ¡{e.dias} días seguidos!</div>
    case 'rango': {
      const r = RANGOS.find((x) => x.id === e.rangoId)
      return (
        <div className="celebra-rango">
          <span className="celebra-rango-titulo">¡SUBES DE RANGO!</span>
          <span className="celebra-rango-emoji"><Ilustracion nombre={`rango-${r?.id ?? ''}`} className="h-40 w-40" sustituto={r?.emoji} /></span>
          <span className="celebra-rango-nombre">{r?.nombre}</span>
        </div>
      )
    }
  }
}

const texto = (e: EventoJuego) =>
  e.tipo === 'xp' ? `Ganas ${e.cantidad} XP. ${e.motivo}` : e.tipo === 'combo' ? `Combo de ${e.valor}` : e.tipo === 'racha' ? `${e.dias} días seguidos` : 'Subes de rango'

export function Celebraciones() {
  const siguiente = usePartida((s) => s.celebrar[0])
  const sacar = usePartida((s) => s.sacarCelebracion)
  const vaciar = usePartida((s) => s.vaciarCelebraciones)
  const actual = siguiente?.e
  useEffect(() => {
    if (!siguiente) return
    const t = window.setTimeout(sacar, DURACION[siguiente.e.tipo])
    return () => window.clearTimeout(t)
  }, [siguiente, sacar])
  // Al salir del aula no se guardan celebraciones para más tarde.
  useEffect(() => vaciar, [vaciar])
  const conConfeti = actual && (actual.tipo === 'rango' || actual.tipo === 'combo' || (actual.tipo === 'xp' && actual.cantidad > 0))
  return (
    <div className="celebraciones" aria-live="polite">
      <span className="sr-only">{actual ? texto(actual) : ''}</span>
      {actual ? (
        <div key={siguiente?.id} className="celebracion" aria-hidden="true">
          {conConfeti ? <Confeti piezas={actual.tipo === 'rango' ? 140 : 60} semilla={actual.tipo.length + (actual.tipo === 'xp' ? actual.cantidad : 0)} /> : null}
          <Contenido e={actual} />
        </div>
      ) : null}
    </div>
  )
}
