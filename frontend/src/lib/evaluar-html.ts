// Corrige los ejercicios de HTML leyendo el documento con DOMParser (sin ejecutar scripts).
import type { Comprobacion } from '../types/temario'
import type { ResultadoComprobacion } from '../types/evaluacion'

/** El navegador junta los espacios y los saltos de línea: aquí igual. */
const limpio = (texto: string | null) => (texto ?? '').replace(/\s+/g, ' ').trim()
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
  if (c.cantidad === undefined && !primero) return fallo(c.objetivo ? `Falta: ${c.objetivo}` : `No encuentro ${describir(c.selector)}`)
  if (primero && c.atributo) {
    const actual = primero.getAttribute(c.atributo)
    if (actual === null || (c.valor !== undefined && normal(actual) !== normal(c.valor))) return fallo(`${describir(c.selector)} debería tener ${c.atributo}${c.valor === undefined ? '' : `="${c.valor}"`}`)
  }
  if (primero && c.texto !== undefined && limpio(primero.textContent) !== c.texto) return fallo(`${describir(c.selector)} debería decir "${c.texto}"`)
  return { ok: true, texto: c.ok ?? c.objetivo ?? `${describir(c.selector)} correcto` }
}

const normal = (valor: string) => valor.trim().replace(/\/$/, '')

function tieneEtiqueta(doc: Document, selector: string): ResultadoComprobacion {
  const campo = doc.querySelector(selector)
  if (!campo) return { ok: false, texto: 'No encuentro el campo' }
  const id = campo.getAttribute('id')
  const label = campo.closest('label') ?? [...doc.querySelectorAll('label')].find((l) => id && l.getAttribute('for') === id)
  if (!label) return { ok: false, texto: 'El campo no tiene label. El for del label y el id del campo tienen que ser iguales' }
  return label.textContent?.trim() ? { ok: true, texto: 'El campo tiene su label' } : { ok: false, texto: 'El label está vacío: escribe qué pide el campo' }
}

function contiene(doc: Document, c: Extract<Comprobacion, { tipo: 'htmlContiene' }>): ResultadoComprobacion {
  const texto = limpio(doc.querySelector(c.selector)?.textContent ?? '')
  const falta = c.textos.find((t) => !texto.toLowerCase().includes(t.toLowerCase()))
  return falta === undefined ? { ok: true, texto: `Se leen ${c.textos.join(', ')}` } : { ok: false, texto: `No se lee «${falta}»` }
}

function botonDice(doc: Document, selector: string, texto: string): ResultadoComprobacion {
  const botones = [...(doc.querySelector(selector)?.querySelectorAll('button, input[type="submit"]') ?? [])]
  if (!botones.length) return { ok: false, texto: 'Todavía no hay ningún botón' }
  const ok = botones.some((b) => limpio(b.getAttribute('value') ?? b.textContent) === texto)
  return { ok, texto: ok ? `Hay un botón que dice «${texto}»` : `El botón tiene que decir «${texto}»` }
}

export function evaluarHtml(codigo: string, comprobaciones: Comprobacion[]): ResultadoComprobacion[] {
  const doc = new DOMParser().parseFromString(codigo, 'text/html')
  return comprobaciones.map((c) => {
    if (c.tipo === 'html') return revisarHtml(doc, c)
    if (c.tipo === 'etiquetaDe') return tieneEtiqueta(doc, c.selector)
    if (c.tipo === 'botonDice') return botonDice(doc, c.selector, c.texto)
    if (c.tipo === 'htmlContiene') return contiene(doc, c)
    return { ok: false, texto: `Comprobación ${c.tipo} no disponible en HTML` }
  })
}
