// Punto de entrada del corrector: elige cómo corregir según el lenguaje del ejercicio.
import { TEXTOS } from '../../../data/textos'
import { evaluarHtml } from '../../../lib/evaluar-html'
import { evaluarTerminal, type SesionTerminal } from '../../../lib/evaluar-terminal'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Ejercicio } from '../../../types/temario'
import { evaluarCss } from './evaluarCss'
import { evaluarJs } from './evaluarJs'

export interface EntregaAlumno { codigo: string; terminal: SesionTerminal }


export async function evaluarEjercicio(ejercicio: Ejercicio, entrega: EntregaAlumno): Promise<ResultadoComprobacion[]> {
  switch (ejercicio.lenguaje) {
    case 'terminal':
      return evaluarTerminal(entrega.terminal, ejercicio.comprobaciones)
    case 'html':
      return evaluarHtml(entrega.codigo, ejercicio.comprobaciones)
    case 'css':
      return evaluarCss(entrega.codigo, ejercicio.htmlBase ?? '', ejercicio.comprobaciones)
    case 'js':
      return evaluarJs(entrega.codigo, ejercicio.comprobaciones)
    default:
      return [{ ok: false, texto: TEXTOS.noCorregibleTodavia }]
  }
}
