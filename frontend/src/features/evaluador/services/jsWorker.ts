// Web Worker que ejecuta el código del alumno lejos de la página (sin red y con tiempo límite).
import { ejecutarCodigo, type Ejecucion, type Pedido, type ResultadoPedido } from '../../../lib/ejecutar-codigo'

for (const api of ['fetch', 'XMLHttpRequest', 'WebSocket', 'importScripts']) Object.defineProperty(self, api, { value: undefined })

function clonable(r: ResultadoPedido): ResultadoPedido {
  if (!('valor' in r)) return r
  try {
    return { valor: structuredClone(r.valor) }
  } catch {
    return { valor: String(r.valor) }
  }
}

self.onmessage = (evento: MessageEvent<{ codigo: string; pedidos: Pedido[] }>) => {
  const ejecucion = ejecutarCodigo(evento.data.codigo, evento.data.pedidos)
  const respuesta: Ejecucion = { ...ejecucion, resultados: ejecucion.resultados.map(clonable) }
  self.postMessage(respuesta)
}

// Avisa de que ya está cargado: el tiempo límite empieza a contar desde aquí.
self.postMessage({ listo: true })
