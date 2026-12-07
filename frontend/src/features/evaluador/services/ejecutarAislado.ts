// Lanza el código del alumno en un Web Worker y lo corta si tarda demasiado (bucles infinitos).
import { ejecutarCodigo, type Ejecucion, type Pedido } from '../../../lib/ejecutar-codigo'

/** Tiempo que puede tardar el código del alumno, contado cuando el worker ya está cargado. */
export const TIEMPO_MAXIMO_MS = 1500
/** Margen para que el navegador cargue el worker la primera vez. */
const TIEMPO_ARRANQUE_MS = 10_000

const fallo = (mensaje: string, pedidos: Pedido[]): Ejecucion => ({ error: mensaje, consola: [], resultados: pedidos.map(() => ({ error: mensaje })) })

export function ejecutarAislado(codigo: string, pedidos: Pedido[], tiempoMs = TIEMPO_MAXIMO_MS): Promise<Ejecucion> {
  if (typeof Worker === 'undefined') return Promise.resolve(ejecutarCodigo(codigo, pedidos))
  const worker = new Worker(new URL('./jsWorker.ts', import.meta.url), { type: 'module' })
  return new Promise((resolver) => {
    let temporizador = setTimeout(() => terminar(fallo('El corrector no ha podido arrancar', pedidos)), TIEMPO_ARRANQUE_MS)
    function terminar(resultado: Ejecucion) {
      clearTimeout(temporizador)
      worker.terminate()
      resolver(resultado)
    }
    worker.onmessage = (evento: MessageEvent<Ejecucion | { listo: true }>) => {
      if ('listo' in evento.data) {
        clearTimeout(temporizador)
        temporizador = setTimeout(() => terminar(fallo('Tiempo agotado: ¿hay un bucle que no termina?', pedidos)), tiempoMs)
        worker.postMessage({ codigo, pedidos })
        return
      }
      const datos = evento.data
      terminar(Array.isArray(datos.resultados) && Array.isArray(datos.consola) ? datos : fallo('El código ha enviado datos que no se esperaban', pedidos))
    }
    worker.onerror = (evento) => terminar(fallo(evento.message, pedidos))
  })
}
