// Corrige DOM y React ejecutando el código de verdad en el iframe aislado.
import { enEspanol } from '../../../lib/errores-es'
import { analizarJs, evaluarEstatico } from '../../../lib/evaluar-estatico'
import { prepararParaMarco } from '../../../lib/proteger-bucles'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Ejercicio } from '../../../types/temario'
import { comprobarEnMarco } from './marco'

export async function evaluarPagina(e: Ejercicio, codigo: string): Promise<ResultadoComprobacion[]> {
  const sintaxis = analizarJs(codigo).error
  if (sintaxis) return [{ ok: false, texto: sintaxis.linea ? `Línea ${sintaxis.linea}: ${sintaxis.mensaje}` : sintaxis.mensaje, ...(sintaxis.linea ? { linea: sintaxis.linea } : {}), general: true }]
  const estaticos = evaluarEstatico(codigo, e.comprobaciones)
  const hallazgos = await comprobarEnMarco({ lenguaje: e.lenguaje === 'dom' ? 'dom' : 'react', codigo: prepararParaMarco(codigo), htmlBase: e.htmlBase ?? '' }, e.comprobaciones)
  return e.comprobaciones.map((c, i) => {
    const h = estaticos[i] ?? hallazgos[i] ?? { ok: false, texto: `Comprobación ${c.tipo} no disponible` }
    return { ...h, texto: h.ok ? h.texto : enEspanol(h.texto) }
  })
}
