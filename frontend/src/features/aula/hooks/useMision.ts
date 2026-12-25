// Une todo lo de una misión: el código (con su borrador), la terminal y la corrección.
import { useEffect, useState } from 'react'
import { useBorradores, type Borrador } from '../../../store/borradoresStore'
import type { Ejercicio } from '../../../types/temario'
import { useCorreccion } from './useCorreccion'
import { useTerminal } from './useTerminal'

export interface OpcionesMision {
  /** Reto y jefes: se empieza siempre de cero y sin guardar borrador. */
  desdeCero?: boolean
  alFallar?: () => void
}

/** Lo que había a medias. Lo ya aprobado no tiene borrador: se empieza en blanco. */
function loQueHabia(ejercicio: Ejercicio, desdeCero: boolean): Borrador {
  const nuevo = { codigo: ejercicio.codigoInicial ?? '', fallos: 0, pistas: 0, ayuda: false }
  return desdeCero ? nuevo : useBorradores.getState().borradores[ejercicio.id] ?? nuevo
}

export function useMision(ejercicio: Ejercicio, { desdeCero = false, alFallar }: OpcionesMision = {}) {
  const guardar = useBorradores((s) => s.guardar)
  const borrar = useBorradores((s) => s.borrar)
  const [previo] = useState(() => loQueHabia(ejercicio, desdeCero))
  const [codigo, setCodigo] = useState(previo.codigo)
  /** Cambia para montar un editor nuevo con el código de partida. */
  const [version, setVersion] = useState(0)
  const terminal = useTerminal(ejercicio.vfsInicial)
  const correccion = useCorreccion(ejercicio, previo, alFallar)
  const { fase, fallos, pistas, ayuda } = correccion
  const partida = ejercicio.codigoInicial ?? ''

  // El borrador guarda también las ayudas gastadas; al aprobar se borra, para que repetir sea repetir de verdad.
  useEffect(() => {
    if (desdeCero) return
    if (fase === 'aprobado') borrar(ejercicio.id)
    else if (codigo !== partida || fallos || pistas || ayuda) guardar(ejercicio.id, { codigo, fallos, pistas, ayuda })
  }, [desdeCero, fase, codigo, partida, fallos, pistas, ayuda, ejercicio.id, guardar, borrar])

  const empezarDeNuevo = () => {
    setCodigo(partida)
    setVersion((v) => v + 1)
    terminal.reiniciar()
    correccion.limpiarMarcas()
  }

  return {
    ...correccion, ejercicio, terminal, codigo, version,
    esTerminal: ejercicio.lenguaje === 'terminal',
    cambiarCodigo: (nuevo: string) => {
      setCodigo(nuevo)
      if (fase !== 'aprobado') correccion.limpiarMarcas()
    },
    comprobar: () => void correccion.comprobar({ codigo, terminal: terminal.sesion }),
    empezarDeNuevo,
    repetir: () => { empezarDeNuevo(); correccion.repetir() },
    lineaFallo: correccion.resultados.find((r) => r.linea)?.linea,
  }
}

export type Mision = ReturnType<typeof useMision>
