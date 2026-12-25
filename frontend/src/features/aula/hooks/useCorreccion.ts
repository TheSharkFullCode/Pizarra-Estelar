// Corrección de una misión: fallos, resultados, pistas, clase del profesor y lo que se apunta en la partida.
import { useState } from 'react'
import { MAX_INTENTOS, TEXTOS } from '../../../data/textos'
import { usePartida } from '../../../store/partidaStore'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Estrellas } from '../../../types/partida'
import type { Ejercicio } from '../../../types/temario'
import { estrellasDe } from '../../../lib/partida'
import { evaluarEjercicio, type EntregaAlumno } from '../../evaluador/services/evaluarEjercicio'

export type Fase = 'escribiendo' | 'corrigiendo' | 'aprobado'

interface Ayudas { fallos: number; pistas: number; ayuda: boolean }

export function useCorreccion(ejercicio: Ejercicio, previas: Ayudas, alFallar?: () => void) {
  const acertar = usePartida((s) => s.acertar)
  const fallarPartida = usePartida((s) => s.fallar)
  const [fase, setFase] = useState<Fase>('escribiendo')
  const [resultados, setResultados] = useState<ResultadoComprobacion[]>([])
  const [fallos, setFallos] = useState(previas.fallos)
  const [pistas, setPistas] = useState(previas.pistas)
  const [ayuda, setAyuda] = useState(previas.ayuda)
  const [clase, setClase] = useState(false)
  const [estrellas, setEstrellas] = useState<Estrellas | null>(null)

  const abrirClase = () => { setClase(true); setAyuda(true) }

  const comprobar = async (entrega: EntregaAlumno) => {
    if (fase !== 'escribiendo') return
    setFase('corrigiendo')
    try {
      const r = await evaluarEjercicio(ejercicio, entrega)
      setResultados(r)
      // Dejar un hueco sin rellenar o no escribir nada no es un fallo: solo se avisa.
      if (r.some((x) => x.aviso)) return setFase('escribiendo')
      if (r.length > 0 && r.every((x) => x.ok)) {
        const resultado = { id: ejercicio.id, nivel: ejercicio.nivel, fallos, pistas, ayuda }
        setEstrellas(estrellasDe(resultado))
        setFase('aprobado')
        return acertar(resultado)
      }
      setFase('escribiendo')
      setFallos(fallos + 1)
      fallarPartida()
      alFallar?.()
      if ((fallos + 1) % MAX_INTENTOS === 0 && !alFallar) abrirClase()
    } catch {
      setResultados([{ ok: false, texto: TEXTOS.errorCorrector, general: true }])
      setFase('escribiendo')
    }
  }

  const repetir = () => {
    setFase('escribiendo'); setResultados([]); setFallos(0); setPistas(0); setAyuda(false); setEstrellas(null)
  }

  return {
    fase, resultados, fallos, pistas, ayuda, clase, estrellas, comprobar, abrirClase, repetir,
    cerrarClase: () => setClase(false),
    limpiarMarcas: () => setResultados((r) => (r.length ? [] : r)),
    pistasVistas: ejercicio.pistas.slice(0, pistas),
    quedanPistas: pistas < ejercicio.pistas.length,
    pedirPista: () => setPistas((n) => Math.min(n + 1, ejercicio.pistas.length)),
  }
}
