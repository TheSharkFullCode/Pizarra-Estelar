// Terminal del aula: ejecuta comandos y guarda lo que se ve en la pizarra y la última salida.
import { useState } from 'react'
import { crearTerminal, ejecutar, type EstadoTerminal } from '../../../lib/terminal'
import { rutaTexto } from '../../../lib/vfs'
import type { LineaPizarra } from '../components/Pizarra'

export function useTerminalAula(rutasIniciales: string[] | undefined) {
  const [estado, setEstado] = useState<EstadoTerminal>(() => crearTerminal(rutasIniciales))
  const [pantalla, setPantalla] = useState<LineaPizarra[]>([])
  const [ultimaSalida, setUltimaSalida] = useState<string[]>([])

  const ejecutarLinea = (linea: string) => {
    if (!linea.trim()) return
    const r = ejecutar(estado, linea)
    setEstado(r.estado)
    setUltimaSalida(r.salida)
    if (linea.trim() === 'clear') {
      setPantalla([])
      return
    }
    setPantalla((p) => [...p, { texto: `$ ${linea.trim()}`, tipo: 'comando' }, ...r.salida.map((texto): LineaPizarra => ({ texto, tipo: 'salida' }))])
  }

  const reiniciar = () => {
    setEstado(crearTerminal(rutasIniciales))
    setPantalla([])
    setUltimaSalida([])
  }

  return { sesion: { estado, ultimaSalida }, pantalla, carpetaActual: rutaTexto(estado.vfs.cwd), ejecutarLinea, reiniciar }
}
