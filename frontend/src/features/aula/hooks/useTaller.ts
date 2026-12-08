// Estado del Modo Taller: pasos marcados, pistas vistas y marcar el ejercicio como hecho.
import { useState } from 'react'
import { pasosDeTaller } from '../../../lib/taller'
import { useJuego } from '../../../store/juegoStore'
import { useProgreso } from '../../../store/progresoStore'
import type { Ejercicio } from '../../../types/temario'

export function useTaller(ejercicio: Ejercicio) {
  const acertar = useProgreso((s) => s.acertar)
  const yaHecho = useProgreso((s) => s.progreso.ejercicios[ejercicio.id]?.estado === 'completado')
  const pasos = pasosDeTaller(ejercicio)
  const [marcados, setMarcados] = useState<boolean[]>(() => pasos.map(() => yaHecho))
  const [pistasVistas, setPistasVistas] = useState(0)
  const [hecho, setHecho] = useState(yaHecho)

  const alternarPaso = (indice: number) => setMarcados((m) => m.map((v, i) => (i === indice ? !v : v)))
  const todosMarcados = marcados.length > 0 && marcados.every(Boolean)

  const completar = () => {
    if (!todosMarcados || hecho) return
    setHecho(true)
    acertar(ejercicio.id, true)
    useJuego.getState().registrar({ id: ejercicio.id, nivel: ejercicio.nivel, intentos: 0, pistas: pistasVistas, ayuda: false, esRepaso: false, autoevaluado: true })
  }

  return {
    pasos, marcados, todosMarcados, hecho, alternarPaso, completar,
    pistas: ejercicio.pistas.slice(0, pistasVistas),
    quedanPistas: pistasVistas < ejercicio.pistas.length,
    verPista: () => setPistasVistas((n) => Math.min(n + 1, ejercicio.pistas.length)),
  }
}
