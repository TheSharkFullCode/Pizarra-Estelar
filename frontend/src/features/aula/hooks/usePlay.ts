// Animación del profesor escribiendo el ejemplo letra a letra, con pausa, repetir y velocidad.
import { useEffect, useRef, useState } from 'react'

export const VELOCIDADES_MS = { lenta: 70, normal: 35, rapida: 12 } as const
export type Velocidad = keyof typeof VELOCIDADES_MS

const sinMovimiento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function usePlay(lineas: string[]) {
  const textoCompleto = lineas.join('\n')
  const [escritos, setEscritos] = useState(0)
  const [reproduciendo, setReproduciendo] = useState(false)
  const [velocidad, setVelocidad] = useState<Velocidad>('normal')
  const escritosRef = useRef(0)

  // El temporizador vive mientras se reproduce; cambiar la velocidad lo reinicia con el nuevo ritmo.
  useEffect(() => {
    if (!reproduciendo) return
    const id = window.setInterval(() => {
      escritosRef.current = Math.min(escritosRef.current + 1, textoCompleto.length)
      setEscritos(escritosRef.current)
      if (escritosRef.current >= textoCompleto.length) setReproduciendo(false)
    }, VELOCIDADES_MS[velocidad])
    return () => window.clearInterval(id)
  }, [reproduciendo, velocidad, textoCompleto])

  const irA = (n: number) => {
    escritosRef.current = n
    setEscritos(n)
  }

  const play = () => {
    if (sinMovimiento()) return irA(textoCompleto.length)
    if (escritosRef.current >= textoCompleto.length) irA(0)
    setReproduciendo(true)
  }

  const repetir = () => {
    setReproduciendo(false)
    irA(0)
  }

  return {
    texto: textoCompleto.slice(0, escritos),
    terminado: escritos >= textoCompleto.length,
    reproduciendo, velocidad, setVelocidad, play, repetir,
    pausa: () => setReproduciendo(false),
  }
}
