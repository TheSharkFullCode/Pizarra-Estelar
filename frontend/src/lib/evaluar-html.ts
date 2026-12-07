// Corrige los ejercicios de HTML leyendo el documento con DOMParser (sin ejecutar scripts).
import type { Comprobacion } from '../types/temario'
import type { ResultadoComprobacion } from '../types/evaluacion'

const describir = (selector: string) => `<${selector}>`

function revisarHtml(doc: Document, c: Extract<Comprobacion, { tipo: 'html' }>): ResultadoComprobacion {
  let elementos: Element[]
  try {
    elementos = [...doc.querySelectorAll(c.selector)]
  } catch {
    return { ok: false, texto: `No se pudo comprobar ${c.selector}` }
  }
  const primero = elementos[0]
  const fallo = (texto: string) => ({ ok: false, texto: c.mal ?? texto })
  if (c.cantidad !== undefined && elementos.length !== c.cantidad) return fallo(`Busco ${c.cantidad} × ${describir(c.selector)} y hay ${elementos.length}`)
  if (c.cantidad === undefined && !primero) return fallo(`No encuentro ${describir(c.selector)}`)
  if (primero && c.atributo) {
    const actual = primero.getAttribute(c.atributo)
    if (actual === null || (c.valor !== undefined && actual !== c.valor)) return fallo(`${describir(c.selector)} debería tener ${c.atributo}${c.valor === undefined ? '' : `="${c.valor}"`}`)
  }
  if (primero && c.texto !== undefined && primero.textContent?.trim() !== c.texto) return fallo(`${describir(c.selector)} debería decir "${c.texto}"`)
  return { ok: true, texto: c.ok ?? `${describir(c.selector)} correcto` }
}

export function evaluarHtml(codigo: string, comprobaciones: Comprobacion[]): ResultadoComprobacion[] {
  const doc = new DOMParser().parseFromString(codigo, 'text/html')
  return comprobaciones.map((c) => (c.tipo === 'html' ? revisarHtml(doc, c) : { ok: false, texto: `Comprobación ${c.tipo} no disponible en HTML` }))
}
