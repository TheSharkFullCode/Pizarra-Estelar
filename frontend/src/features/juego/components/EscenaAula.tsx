// Escena animada de fondo del aula. Reacciona: fiesta al acertar y susto al fallar.
import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import { ESCENAS } from '../../../data/escenas'
import { elegirEscena } from '../../../lib/escenas'
import { useAjustes } from '../../../store/ajustesStore'
import { usePartida } from '../../../store/partidaStore'
import { Ilustracion } from '../../../components/Ilustracion'
import type { EscenaId } from '../../../types/ajustes'
import { Bosque } from '../escenas/Bosque'
import { Estrellas } from '../escenas/Estrellas'
import { ManosDelante, MarcoManos } from '../escenas/Manos'
import { Oceano } from '../escenas/Oceano'
import { Ojos } from '../escenas/Ojos'
import { Playa } from '../escenas/Playa'

/** Dibujo de cada escena si falta su ilustración. Sin dibujo propio, las estrellas. */
const FONDOS: Partial<Record<EscenaId, () => ReactNode>> = {
  estrellas: Estrellas, playa: Playa, ojos: Ojos, manos: MarcoManos, oceano: Oceano, bosque: Bosque,
}

interface EscenaAulaProps {
  /** Tema o proyecto del ejercicio: en Auto, cada uno tiene su escena. */
  temaClave: string
  fiesta?: boolean
  fallos?: number
  children: ReactNode
}

export function EscenaAula({ temaClave, fiesta = false, fallos = 0, children }: EscenaAulaProps) {
  const eleccion = useAjustes((s) => s.escena)
  const completados = usePartida((s) => Object.keys(s.partida.logros).length)
  const id = elegirEscena(eleccion, temaClave, completados)
  const Fondo = FONDOS[id] ?? Estrellas
  const nombre = ESCENAS.find((e) => e.id === id)?.nombre ?? id
  const ref = useRef<HTMLElement>(null)

  // Un susto corto cada vez que se suma un fallo (clase CSS que se pone y se quita, sin volver a pintar).
  useEffect(() => {
    const caja = ref.current
    if (fallos === 0 || !caja) return
    caja.classList.add('escena-susto')
    caja.classList.remove('escena-susto')
    void caja.offsetWidth // reinicia la animación si llegan dos fallos seguidos
    caja.classList.add('escena-susto')
    const t = window.setTimeout(() => caja.classList.remove('escena-susto'), 700)
    return () => {
      window.clearTimeout(t)
      caja.classList.remove('escena-susto')
    }
  }, [fallos])

  // Las pupilas siguen al ratón sin volver a pintar React (solo variables CSS).
  // Se agrupan en un fotograma y solo se tocan en el fondo (no en la pizarra).
  const fondo = useRef<HTMLDivElement>(null)
  const fotograma = useRef(0)
  const mover = (e: PointerEvent<HTMLElement>) => {
    const { clientX, clientY } = e
    if (fotograma.current) return
    fotograma.current = window.requestAnimationFrame(() => {
      fotograma.current = 0
      const caja = ref.current?.getBoundingClientRect()
      if (!caja || !fondo.current) return
      fondo.current.style.setProperty('--mx', String(((clientX - caja.left) / caja.width - 0.5) * 2))
      fondo.current.style.setProperty('--my', String(((clientY - caja.top) / caja.height - 0.5) * 2))
    })
  }
  useEffect(() => () => window.cancelAnimationFrame(fotograma.current), [])

  return (
    <section ref={ref} aria-label={`Escena: ${nombre}`} data-escena={id} onPointerMove={id === 'ojos' ? mover : undefined}
      className={`escena escena-${id} ${fiesta ? 'escena-fiesta' : ''}`}>
      <div ref={fondo} className="escena-fondo" aria-hidden="true"><Ilustracion nombre={`escena-${id}`} className="h-full w-full object-cover" sustituto={<Fondo />} /></div>
      <div className="escena-contenido">{children}</div>
      {id === 'manos' ? <div className="escena-delante" aria-hidden="true"><ManosDelante /></div> : null}
    </section>
  )
}
