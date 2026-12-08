// Estado de un ejercicio en el aula: une el input con las líneas de código o la terminal y la corrección.
import { useState } from 'react'
import { MAX_INTENTOS, TEXTOS } from '../../../data/textos'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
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

/** Índice de la línea de la pizarra donde está cada fallo (o undefined si no se puede señalar). */
function lineasDelFallo(resultados: ResultadoComprobacion[], pizarra: LineaPizarra[], esTerminal: boolean): (number | undefined)[] {
  return resultados.map((r) => {
    if (r.ok) return undefined
    if (esTerminal) {
      if (!r.comando) return undefined
      const buscado = `$ ${r.comando.trim()}`
      const i = pizarra.findLastIndex((l) => l.tipo === 'comando' && l.texto === buscado)
      return i >= 0 ? i : undefined
    }
    return r.linea && r.linea <= pizarra.length ? r.linea - 1 : undefined
  })
}

export function useAula(ejercicio: Ejercicio) {
  const esTerminal = ejercicio.lenguaje === 'terminal'
  const codigo = useLineasCodigo(ejercicio.codigoInicial)
  const terminal = useTerminalAula(ejercicio.vfsInicial)
  const correccion = useCorreccion(ejercicio)
  const [entrada, setEntrada] = useState('')
  const [pistasPedidas, setPistasPedidas] = useState(0)
  /** Pistas pedidas con el botón (las que salen solas al fallar no cuentan dos veces). */
  const [pistasBoton, setPistasBoton] = useState(0)
  /** Cambios en la pizarra: las marcas de fallo solo valen para la pizarra que se entregó. */
  const [cambios, setCambios] = useState(0)
  const [cambiosEntregados, setCambiosEntregados] = useState(0)
  const cambiar = () => setCambios((n) => n + 1)

  const enviarLinea = () => {
    if (esTerminal) terminal.ejecutarLinea(entrada)
    else codigo.guardar(entrada)
    setEntrada('')
    cambiar()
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
    setPistasBoton(0)
    cambiar()
    codigo.reiniciar()
    terminal.reiniciar()
  }

  const { intentos, fase, modoProfesor, usoAyuda, corregible } = correccion
  // Pistas: salen solas con cada fallo o cuando el alumno las pide; pedirlas no gasta intentos.
  const totalPistas = ejercicio.pistas.length
  const nivelPista = Math.min(Math.max(intentos, pistasPedidas), totalPistas)
  const lineasPizarra = esTerminal ? terminal.pantalla : codigo.lineas.map((texto): LineaPizarra => ({ texto, tipo: 'codigo' }))
  const lineaDeFallo = cambios === cambiosEntregados ? lineasDelFallo(correccion.resultados, lineasPizarra, esTerminal) : correccion.resultados.map(() => undefined)
  return {
    ...correccion,
    esTerminal,
    carpetaActual: terminal.carpetaActual,
    lineasPizarra,
    /** Para cada resultado, la línea de la pizarra que señala (empieza en 0). */
    lineaDeFallo,
    lineasConFallo: lineaDeFallo.filter((i): i is number => i !== undefined),
    entrada, setEntrada, editando: codigo.editando,
    mensaje: elegirMensaje(fase, modoProfesor, intentos, usoAyuda, esTerminal, corregible),
    pista: nivelPista > 0 && fase !== 'aprobado' ? ejercicio.pistas[nivelPista - 1] : undefined,
    quedanPistas: fase !== 'aprobado' && !modoProfesor && nivelPista < totalPistas,
    verPista: () => {
      if (nivelPista >= totalPistas) return
      setPistasPedidas(nivelPista + 1)
      setPistasBoton((n) => n + 1)
    },
    enviarLinea, editarLinea,
    editarUltima: () => editarLinea(codigo.lineas.length - 1),
    borrarUltima: () => { codigo.borrarUltima(); cambiar() },
    reiniciarTerminal: () => { terminal.reiniciar(); cambiar() },
    entregar: () => {
      setCambiosEntregados(cambios)
      return correccion.entregar({ codigo: codigo.lineas.join('\n'), terminal: terminal.sesion }, pistasBoton)
    },
    volverAIntentar,
  }
}

export type EstadoAula = ReturnType<typeof useAula>
