// Terminal del aula: ejecuta comandos, guarda lo que se ve y permite volver a los anteriores con ↑ y ↓.
import { useState } from 'react'
import { limpiaPantalla } from '../../../lib/comandos-powershell'
import { crearTerminal, ejecutar, indicador, type EstadoTerminal } from '../../../lib/terminal'

export interface LineaTerminal { texto: string; indicador?: string }

export function useTerminal(rutasIniciales: string[] | undefined) {
  const [estado, setEstado] = useState<EstadoTerminal>(() => crearTerminal(rutasIniciales))
  const [pantalla, setPantalla] = useState<LineaTerminal[]>([])
  const [salidas, setSalidas] = useState<string[]>([])

  const escribir = (linea: string) => {
    const antes = indicador(estado)
    if (!linea.trim()) return setPantalla((p) => [...p, { texto: '', indicador: antes }])
    const r = ejecutar(estado, linea)
    setEstado(r.estado)
    setSalidas((s) => [...s, ...r.salida])
    setPantalla((p) => (limpiaPantalla(linea) ? [] : [...p, { texto: linea.trim(), indicador: antes }, ...r.salida.map((texto) => ({ texto }))]))
  }
  const reiniciar = () => {
    setEstado(crearTerminal(rutasIniciales))
    setPantalla([])
    setSalidas([])
  }
  return { sesion: { estado, salidas }, estado, pantalla, indicador: indicador(estado), escribir, reiniciar }
}
