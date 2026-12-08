// Reto relámpago: 5 preguntas al azar de lo que ya has hecho, contestadas en la pizarra como en el aula.
import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { Boton } from '../../components/Boton'
import { Hud } from '../../components/Hud'
import { elegirReto, hechosCorregibles, MINIMO_PARA_RETO, PREGUNTAS_RETO, XP_POR_ACIERTO_RETO } from '../../lib/reto'
import { buscarEjercicio } from '../../lib/temario'
import { useJuego } from '../../store/juegoStore'
import { useProgreso } from '../../store/progresoStore'
import { AulaPizarra } from '../aula/AulaPage'
import { Celebraciones } from '../juego/components/Celebraciones'

type Fase = { tipo: 'intro' } | { tipo: 'jugando'; preguntas: string[]; indice: number; aciertos: number } | { tipo: 'fin'; total: number; aciertos: number }

function Puntos({ total, hechas, aciertos }: { total: number; hechas: number; aciertos: number }) {
  return (
    <div className="reto-marcador" aria-label={`Pregunta ${Math.min(hechas + 1, total)} de ${total}. ${aciertos} a la primera.`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`reto-punto ${i < hechas ? 'reto-punto-hecho' : i === hechas ? 'reto-punto-actual' : ''}`} />
      ))}
      <span className="reto-marcador-texto">⚡ {aciertos} a la primera</span>
    </div>
  )
}

export default function RetoPage() {
  const progreso = useProgreso((s) => s.progreso)
  const disponibles = hechosCorregibles(progreso).length
  const [fase, setFase] = useState<Fase>({ tipo: 'intro' })
  const sumarExtra = useJuego((s) => s.sumarExtra)

  const empezar = () => setFase({ tipo: 'jugando', preguntas: elegirReto(progreso), indice: 0, aciertos: 0 })
  const alAprobar = useCallback((aLaPrimera: boolean) => {
    setFase((f) => (f.tipo === 'jugando' && aLaPrimera ? { ...f, aciertos: f.aciertos + 1 } : f))
  }, [])
  const siguiente = () => {
    if (fase.tipo !== 'jugando') return
    if (fase.indice + 1 < fase.preguntas.length) return setFase({ ...fase, indice: fase.indice + 1 })
    if (fase.aciertos > 0) sumarExtra(fase.aciertos * XP_POR_ACIERTO_RETO, `⚔️ Reto: ${fase.aciertos}/${fase.preguntas.length} a la primera`)
    setFase({ tipo: 'fin', total: fase.preguntas.length, aciertos: fase.aciertos })
  }

  if (fase.tipo === 'intro') {
    const puede = disponibles >= MINIMO_PARA_RETO
    return (
      <Hud className="reto-intro flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="reto-icono" aria-hidden="true">⚔️</span>
        <h1 className="m-0 font-titulo text-3xl font-extrabold text-fuerte">¿Te atreves a poner a prueba lo que sabes?</h1>
        <p className="m-0 max-w-xl text-suave">
          {PREGUNTAS_RETO} preguntas al azar de los ejercicios que ya has hecho. Sin pistas a la vista, contestas en la pizarra.
          Cada una a la primera da <b>+{XP_POR_ACIERTO_RETO} XP</b> extra.
        </p>
        {puede
          ? <Boton variante="neon" onClick={empezar} className="px-8 py-3.5 text-base font-bold">⚔️ ¡Acepto el reto!</Boton>
          : <p className="m-0 font-semibold text-acento-2">Haz al menos {MINIMO_PARA_RETO} ejercicios para desbloquearlo (llevas {disponibles}).</p>}
        <Link to="/" className="text-sm">Ahora no</Link>
      </Hud>
    )
  }

  if (fase.tipo === 'fin') {
    const perfecto = fase.aciertos === fase.total
    return (
      <Hud className="reto-intro flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span className="reto-icono" aria-hidden="true">{perfecto ? '🏆' : fase.aciertos ? '🎖️' : '💪'}</span>
        <h1 className="m-0 font-titulo text-3xl font-extrabold text-fuerte">{perfecto ? '¡Reto perfecto!' : '¡Reto terminado!'}</h1>
        <p className="m-0 text-lg text-suave"><b className="text-fuerte">{fase.aciertos}/{fase.total}</b> a la primera{fase.aciertos ? ` · +${fase.aciertos * XP_POR_ACIERTO_RETO} XP` : ''}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Boton variante="neon" onClick={empezar}>⚔️ Otro reto</Boton>
          <Link to="/" className="boton-contorno border border-chip px-5 py-2.5 font-semibold no-underline">Volver al inicio</Link>
        </div>
        <Celebraciones />
      </Hud>
    )
  }

  const id = fase.preguntas[fase.indice]
  const ubicacion = id ? buscarEjercicio(id) : undefined
  if (!ubicacion) return null
  const ultima = fase.indice + 1 === fase.preguntas.length
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="m-0 font-titulo text-xl font-bold text-fuerte">⚔️ Reto · pregunta {fase.indice + 1} de {fase.preguntas.length}</h1>
        <Puntos total={fase.preguntas.length} hechas={fase.indice} aciertos={fase.aciertos} />
      </div>
      <AulaPizarra
        key={`${fase.indice}-${id}`}
        ubicacion={ubicacion}
        alAprobar={alAprobar}
        pie={(aprobado) => (
          <div className="flex justify-end gap-3">
            {aprobado
              ? <Boton variante="neon" onClick={siguiente}>{ultima ? '🏆 Ver resultado' : 'Siguiente pregunta →'}</Boton>
              : <Boton onClick={siguiente}>Saltar esta →</Boton>}
          </div>
        )}
      />
    </div>
  )
}
