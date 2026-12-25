// Animación del profesor escribiendo el ejemplo letra a letra, con pausa y repetir.
import { useEffect, useRef, useState } from 'react'

const MS_POR_LETRA = 30

const sinMovimiento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function usePlay(lineas: string[]) {
  const textoCompleto = lineas.join('\n')
  const [escritos, setEscritos] = useState(0)
  const [reproduciendo, setReproduciendo] = useState(false)
  const escritosRef = useRef(0)

  useEffect(() => {
    if (!reproduciendo) return
    const id = window.setInterval(() => {
      escritosRef.current = Math.min(escritosRef.current + 1, textoCompleto.length)
      setEscritos(escritosRef.current)
      if (escritosRef.current >= textoCompleto.length) setReproduciendo(false)
    }, MS_POR_LETRA)
    return () => window.clearInterval(id)
  }, [reproduciendo, textoCompleto])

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
    irA(0)
    play()
  }

  return {
    texto: textoCompleto.slice(0, escritos),
    terminado: escritos >= textoCompleto.length,
    reproduciendo, play, repetir,
    pausa: () => setReproduciendo(false),
  }
}
