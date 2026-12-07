// Estado de un ejercicio en el aula: une el input con las líneas de código o la terminal y la corrección.
import { useState } from 'react'
import { MAX_INTENTOS, TEXTOS } from '../../../data/textos'
import type { Ejercicio } from '../../../types/temario'
import type { LineaPizarra } from '../components/Pizarra'
import { useCorreccion, type Fase } from './useCorreccion'
import { useLineasCodigo } from './useLineasCodigo'
import { useTerminalAula } from './useTerminalAula'

function elegirMensaje(fase: Fase, modoProfesor: boolean, intentos: number, usoAyuda: boolean, esTerminal: boolean, corregible: boolean): string {
  if (fase === 'aprobado') return TEXTOS.mensajeAprobado
  if (modoProfesor) return TEXTOS.mensajeProfesor
  const quedan = MAX_INTENTOS - intentos
  if (intentos > 0) return `Revisa lo que falla. Te ${quedan === 1 ? 'queda 1 intento' : `quedan ${quedan} intentos`}.`
  if (usoAyuda) return TEXTOS.mensajeVuelta
  if (!corregible) return TEXTOS.noCorregibleTodavia
  return esTerminal ? TEXTOS.mensajeInicialTerminal : TEXTOS.mensajeInicial
}

export function useAula(ejercicio: Ejercicio) {
  const esTerminal = ejercicio.lenguaje === 'terminal'
  const codigo = useLineasCodigo(ejercicio.codigoInicial)
  const terminal = useTerminalAula(ejercicio.vfsInicial)
  const correccion = useCorreccion(ejercicio)
  const [entrada, setEntrada] = useState('')
  const [pistasPedidas, setPistasPedidas] = useState(0)

  const enviarLinea = () => {
    if (esTerminal) terminal.ejecutarLinea(entrada)
    else codigo.guardar(entrada)
    setEntrada('')
  }

  const editarLinea = (indice: number) => {
    const linea = codigo.lineas[indice]
    if (esTerminal || linea === undefined) return
    codigo.setEditando(indice)
    setEntrada(linea)
  }

  const volverAIntentar = () => {
    correccion.volverAIntentar()
    setPistasPedidas(0)
    codigo.reiniciar()
    terminal.reiniciar()
  }

  const { intentos, fase, modoProfesor, usoAyuda, corregible } = correccion
  // Pistas: salen solas con cada fallo o cuando el alumno las pide; pedirlas no gasta intentos.
  const totalPistas = ejercicio.pistas.length
  const nivelPista = Math.min(Math.max(intentos, pistasPedidas), totalPistas)
  return {
    ...correccion,
    esTerminal,
    carpetaActual: terminal.carpetaActual,
    lineasPizarra: esTerminal ? terminal.pantalla : codigo.lineas.map((texto): LineaPizarra => ({ texto, tipo: 'codigo' })),
    entrada, setEntrada, editando: codigo.editando,
    mensaje: elegirMensaje(fase, modoProfesor, intentos, usoAyuda, esTerminal, corregible),
    pista: nivelPista > 0 && fase !== 'aprobado' ? ejercicio.pistas[nivelPista - 1] : undefined,
    quedanPistas: fase !== 'aprobado' && !modoProfesor && nivelPista < totalPistas,
    verPista: () => setPistasPedidas(Math.min(nivelPista + 1, totalPistas)),
    enviarLinea, editarLinea,
    editarUltima: () => editarLinea(codigo.lineas.length - 1),
    borrarUltima: codigo.borrarUltima,
    reiniciarTerminal: terminal.reiniciar,
    entregar: () => correccion.entregar({ codigo: codigo.lineas.join('\n'), terminal: terminal.sesion }),
    volverAIntentar,
  }
}

export type EstadoAula = ReturnType<typeof useAula>
