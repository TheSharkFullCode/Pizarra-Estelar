// Entrada del iframe aislado del aula. Recibe código por mensajes, lo pinta o lo comprueba y contesta.
import type { Comprobacion } from '../types/temario'
import { comprobarTodo } from './comprobar'
import { limpiarMemoria, montar, registro, type Trabajo } from './montar'

type Encargo = { id: number; trabajo: Trabajo } & ({ accion: 'pintar'; componente?: string; props?: Record<string, unknown> } | { accion: 'comprobar'; comprobaciones: Comprobacion[] })

const contestar = (datos: object) => window.parent.postMessage({ marco: true, ...datos }, '*')

window.addEventListener('message', (evento: MessageEvent<Encargo>) => {
  if (evento.source !== window.parent) return
  const encargo = evento.data
  if (encargo.accion === 'pintar') {
    limpiarMemoria()
    montar(encargo.trabajo, encargo.componente, encargo.props)
    setTimeout(() => contestar({ id: encargo.id, error: registro.error }), 0)
    return
  }
  void comprobarTodo(encargo.trabajo, encargo.comprobaciones).then((hallazgos) => contestar({ id: encargo.id, hallazgos }))
})

// Se avisa con la página ya cargada, para que el load del navegador no se mezcle con el que se simula.
window.addEventListener('load', () => contestar({ listo: true }), { once: true })
