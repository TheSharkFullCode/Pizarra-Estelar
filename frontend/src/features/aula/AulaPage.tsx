// Pantalla del aula: pizarra corregida (terminal, HTML, CSS, JS) o Modo Taller (React).
import { useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { useEffect, useRef, type ReactNode } from 'react'
import { TEXTOS } from '../../data/textos'
import { esTaller } from '../../lib/taller'
import { buscarEjercicio, type UbicacionEjercicio } from '../../lib/temario'
import { CabeceraEjercicio } from './components/CabeceraEjercicio'
import { EntradaLinea } from './components/EntradaLinea'
import { ModoProfesor } from './components/ModoProfesor'
import { NavegacionEjercicios } from './components/NavegacionEjercicios'
import { PanelProfesor } from './components/PanelProfesor'
import { Pizarra } from './components/Pizarra'
import { SelectorPizarra } from './components/SelectorPizarra'
import { Taller } from './components/Taller'
import { useAula } from './hooks/useAula'
import { useTaller } from './hooks/useTaller'
import { BarraJugador } from '../juego/components/BarraJugador'
import { Celebraciones } from '../juego/components/Celebraciones'
import { EscenaAula } from '../juego/components/EscenaAula'
import { SelectorEscena } from '../juego/components/SelectorEscena'

const claveTema = (u: UbicacionEjercicio) => u.temaId ?? u.proyectoId ?? u.seccion.id

interface AulaPizarraProps {
  ubicacion: UbicacionEjercicio
  /** Sustituye a la navegación anterior/siguiente (lo usa el reto). */
  pie?: (aprobado: boolean) => ReactNode
  /** Se llama una vez al aprobar: aLaPrimera = sin fallos ni Modo Profesor. */
  alAprobar?: (aLaPrimera: boolean) => void
}

export function AulaPizarra({ ubicacion, pie, alAprobar }: AulaPizarraProps) {
  const { ejercicio } = ubicacion
  const aula = useAula(ejercicio)
  const aprobado = aula.fase === 'aprobado'
  const avisado = useRef(false)
  useEffect(() => {
    if (!aprobado || avisado.current) return
    avisado.current = true
    alAprobar?.(aula.intentos === 0 && !aula.usoAyuda)
  }, [aprobado, alAprobar, aula.intentos, aula.usoAyuda])
  return (
    <div className="flex flex-col gap-5">
      <BarraJugador />
      <div className="flex flex-wrap items-center justify-between gap-3">
        {aula.modoProfesor ? <span /> : <SelectorPizarra />}
        <SelectorEscena />
      </div>
      <CabeceraEjercicio ubicacion={ubicacion} intentos={aula.intentos} cumplido={aula.fase === 'aprobado'} />
      {ejercicio.htmlBase ? <p className="m-0 text-sm text-suave">HTML de partida: <code className="font-codigo text-acento">{ejercicio.htmlBase}</code></p> : null}
      <EscenaAula temaClave={claveTema(ubicacion)} fiesta={aula.fase === 'aprobado'} fallos={aula.intentos}>
        {aula.modoProfesor ? <ModoProfesor ejercicio={ejercicio} onVolver={aula.volverAIntentar} /> : (
          <>
            <Pizarra
              titulo={aula.esTerminal ? `TERMINAL · ${aula.carpetaActual}` : `PIZARRA · ${ejercicio.archivo ?? 'TU CÓDIGO'}`}
              lineas={aula.lineasPizarra}
              conFallo={aula.lineasConFallo}
              vacia={aula.esTerminal ? TEXTOS.terminalVacia : TEXTOS.pizarraVacia}
              editando={aula.editando}
              onEditar={aula.esTerminal ? undefined : aula.editarLinea}
            />
            {aula.fase === 'aprobado' ? null : <div className="escena-cristal"><EntradaLinea aula={aula} /></div>}
          </>
        )}
      </EscenaAula>
      <PanelProfesor aula={aula} />
      {pie ? pie(aprobado) : <NavegacionEjercicios id={ejercicio.id} aprobado={aprobado} />}
      <Celebraciones />
    </div>
  )
}

function AulaTaller({ ubicacion }: { ubicacion: UbicacionEjercicio }) {
  const taller = useTaller(ubicacion.ejercicio)
  return (
    <div className="flex flex-col gap-5">
      <BarraJugador />
      <div className="flex justify-end"><SelectorEscena /></div>
      <CabeceraEjercicio ubicacion={ubicacion} cumplido={taller.hecho} />
      <EscenaAula temaClave={claveTema(ubicacion)} fiesta={taller.hecho}>
        <Taller ejercicio={ubicacion.ejercicio} taller={taller} />
      </EscenaAula>
      <NavegacionEjercicios id={ubicacion.ejercicio.id} aprobado={taller.hecho} />
      <Celebraciones />
    </div>
  )
}

export default function AulaPage() {
  const { ejercicioId = '' } = useParams()
  const ubicacion = buscarEjercicio(ejercicioId)
  if (!ubicacion) return <NoEncontrado />
  return esTaller(ubicacion.ejercicio) ? <AulaTaller key={ejercicioId} ubicacion={ubicacion} /> : <AulaPizarra key={ejercicioId} ubicacion={ubicacion} />
}
