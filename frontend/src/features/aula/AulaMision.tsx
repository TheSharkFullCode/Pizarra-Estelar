// El aula: misión a la izquierda, mesa de trabajo a la derecha y la escena de fondo. La usan las misiones, el reto y los jefes.
import { useEffect, useRef, type ReactNode } from 'react'
import { siguienteEjercicio, type UbicacionEjercicio } from '../../lib/temario'
import { Celebraciones } from '../juego/components/Celebraciones'
import { EscenaAula } from '../juego/components/EscenaAula'
import { ClaseProfesor } from './components/ClaseProfesor'
import { MisionSuperada } from './components/MisionSuperada'
import { PanelMision } from './components/PanelMision'
import { Taller } from './components/Taller'
import { useMision } from './hooks/useMision'

/** En un combate no hay pistas ni borradores, y quien lo lleva decide qué pasa al acertar y al fallar. */
export interface Combate { alAcertar: (aLaPrimera: boolean) => void; alFallar: () => void; pie: ReactNode; cabecera: ReactNode }

function loSiguiente(u: UbicacionEjercicio): { a: string; texto: string } {
  const id = siguienteEjercicio(u.ejercicio.id)
  return id ? { a: `/aula/${id}`, texto: 'Siguiente misión' } : { a: '/', texto: 'Volver al mapa' }
}

export function AulaMision({ ubicacion, combate }: { ubicacion: UbicacionEjercicio; combate?: Combate }) {
  const mision = useMision(ubicacion.ejercicio, combate ? { desdeCero: true, alFallar: combate.alFallar } : {})
  const aprobado = mision.fase === 'aprobado'
  const avisado = useRef(false)
  const alAcertar = combate?.alAcertar
  useEffect(() => {
    if (!aprobado || avisado.current) return
    avisado.current = true
    alAcertar?.(mision.fallos === 0)
  }, [aprobado, alAcertar, mision.fallos])

  return (
    <EscenaAula temaClave={ubicacion.temaId ?? ubicacion.proyectoId ?? ubicacion.seccion.id} fiesta={aprobado} fallos={mision.fallos}>
      {combate?.cabecera}
      <div className="aula">
        <PanelMision ubicacion={ubicacion} mision={mision} sinAyudas={!!combate} />
        <Taller mision={mision} pie={combate ? combate.pie : <MisionSuperada estrellas={mision.estrellas ?? 1} siguiente={loSiguiente(ubicacion)} alRepetir={mision.repetir} />} />
      </div>
      {mision.clase ? <ClaseProfesor ejercicio={ubicacion.ejercicio} alCerrar={mision.cerrarClase} /> : null}
      <Celebraciones />
    </EscenaAula>
  )
}
