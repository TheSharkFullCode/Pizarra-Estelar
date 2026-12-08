// Intentos, corrección y Modo Profesor de un ejercicio, y su efecto en el progreso.
import { useState } from 'react'
import { MAX_INTENTOS, TEXTOS } from '../../../data/textos'
import { esCorregible } from '../../../lib/temario'
import { useJuego } from '../../../store/juegoStore'
import { useProgreso } from '../../../store/progresoStore'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Ejercicio } from '../../../types/temario'
import { evaluarEjercicio, type EntregaAlumno } from '../../evaluador/services/evaluarEjercicio'

export type Fase = 'escribiendo' | 'corrigiendo' | 'aprobado'

export function useCorreccion(ejercicio: Ejercicio) {
  const acertar = useProgreso((s) => s.acertar)
  const pedirAyuda = useProgreso((s) => s.pedirAyuda)
  const registrarJuego = useJuego((s) => s.registrar)
  const fallarJuego = useJuego((s) => s.fallar)
  const [intentos, setIntentos] = useState(0)
  const [resultados, setResultados] = useState<ResultadoComprobacion[]>([])
  const [fase, setFase] = useState<Fase>('escribiendo')
  const [modoProfesor, setModoProfesor] = useState(false)
  const [usoAyuda, setUsoAyuda] = useState(false)
  const corregible = esCorregible(ejercicio)

  const abrirProfesor = () => {
    setModoProfesor(true)
    setUsoAyuda(true)
    if (corregible) pedirAyuda(ejercicio.id)
  }

  const registrarFallo = () => {
    setFase('escribiendo')
    setIntentos(intentos + 1)
    fallarJuego()
    if (intentos + 1 >= MAX_INTENTOS) abrirProfesor()
  }

  const entregar = async (entrega: EntregaAlumno, pistasPedidas = 0) => {
    if (fase !== 'escribiendo' || !corregible) return
    setFase('corrigiendo')
    try {
      const r = await evaluarEjercicio(ejercicio, entrega)
      setResultados(r)
      if (r.length > 0 && r.every((x) => x.ok)) {
        // Se lee ANTES de acertar: después ya no estaría en el repaso.
        const esRepaso = useProgreso.getState().progreso.ejercicios[ejercicio.id]?.estado === 'repaso'
        setFase('aprobado')
        acertar(ejercicio.id, !usoAyuda)
        registrarJuego({ id: ejercicio.id, nivel: ejercicio.nivel, intentos, pistas: pistasPedidas, ayuda: usoAyuda, esRepaso })
      } else registrarFallo()
    } catch {
      // Un fallo del corrector no cuenta como intento del alumno.
      setResultados([{ ok: false, texto: TEXTOS.errorCorrector }])
      setFase('escribiendo')
    }
  }

  const volverAIntentar = () => {
    setModoProfesor(false)
    setIntentos(0)
    setResultados([])
  }

  return { intentos, resultados, fase, modoProfesor, usoAyuda, corregible, entregar, abrirProfesor, volverAIntentar }
}
