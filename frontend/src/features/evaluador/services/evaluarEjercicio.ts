// Punto de entrada del corrector: elige cómo corregir según el lenguaje del ejercicio.
import { evaluarHtml } from '../../../lib/evaluar-html'
import { evaluarTerminal, type SesionTerminal } from '../../../lib/evaluar-terminal'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Ejercicio } from '../../../types/temario'
import { evaluarCss } from './evaluarCss'
import { evaluarJs } from './evaluarJs'
import { evaluarPagina } from './evaluarPagina'

export interface EntregaAlumno { codigo: string; terminal: SesionTerminal }

/** Lo que falta por escribir antes de poder corregir. */
function falta(ejercicio: Ejercicio, entrega: EntregaAlumno): string | null {
  if (ejercicio.lenguaje === 'terminal') return entrega.terminal.estado.historial.length ? null : 'Escribe un comando en la terminal y pulsa Enter.'
  if (entrega.codigo.includes('___')) return 'Queda un hueco por rellenar: cambia ___ por lo que falta.'
  return entrega.codigo.trim() ? null : 'Todavía no has escrito nada.'
}

export async function evaluarEjercicio(ejercicio: Ejercicio, entrega: EntregaAlumno): Promise<ResultadoComprobacion[]> {
  const aviso = falta(ejercicio, entrega)
  if (aviso) return [{ ok: false, texto: aviso, general: true, aviso: true }]
  switch (ejercicio.lenguaje) {
    case 'terminal':
      return evaluarTerminal(entrega.terminal, ejercicio.comprobaciones)
    case 'html':
      return evaluarHtml(entrega.codigo, ejercicio.comprobaciones)
    case 'css':
      return evaluarCss(entrega.codigo, ejercicio.htmlBase ?? '', ejercicio.comprobaciones)
    case 'js':
      return evaluarJs(entrega.codigo, ejercicio.comprobaciones)
    case 'dom':
    case 'react':
      return evaluarPagina(ejercicio, entrega.codigo)
  }
}
