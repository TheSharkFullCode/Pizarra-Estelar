// Corrige ejercicios de CSS pintando el HTML base en un iframe sin scripts y leyendo los estilos calculados.
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Comprobacion } from '../../../types/temario'

const ANCHO_LIENZO = 800
const ALTO_LIENZO = 600

function crearLienzo(css: string, htmlBase: string): Promise<HTMLIFrameElement> {
  const iframe = document.createElement('iframe')
  iframe.setAttribute('sandbox', 'allow-same-origin')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.style.cssText = `position:fixed;left:-10000px;top:0;width:${ANCHO_LIENZO}px;height:${ALTO_LIENZO}px;border:0;visibility:hidden`
  // Se escapa </style para que el CSS del alumno no pueda meter HTML en el lienzo.
  iframe.srcdoc = `<!doctype html><html><head><style>${css.replace(/<\/style/gi, '<\\/style')}</style></head><body>${htmlBase}</body></html>`
  return new Promise((resolver) => {
    iframe.onload = () => resolver(iframe)
    document.body.appendChild(iframe)
  })
}

export async function evaluarCss(css: string, htmlBase: string, comprobaciones: Comprobacion[]): Promise<ResultadoComprobacion[]> {
  const iframe = await crearLienzo(css, htmlBase)
  try {
    return medir(iframe, comprobaciones)
  } finally {
    iframe.remove()
  }
}

function medir(iframe: HTMLIFrameElement, comprobaciones: Comprobacion[]): ResultadoComprobacion[] {
  const doc = iframe.contentDocument
  const vista = iframe.contentWindow
  return comprobaciones.map((c): ResultadoComprobacion => {
    if (c.tipo === 'cssCentrado') {
      const caja = doc?.querySelector(c.selector)
      const estilo = caja && vista ? vista.getComputedStyle(caja) : null
      const izquierda = parseFloat(estilo?.marginLeft ?? '0')
      const ok = izquierda > 0 && Math.abs(izquierda - parseFloat(estilo?.marginRight ?? '0')) < 1
      return { ok, texto: ok ? `${c.selector} está en el centro de la página` : `${c.selector} no está centrada en la página: revisa sus márgenes de los lados` }
    }
    if (c.tipo !== 'css') return { ok: false, texto: `Comprobación ${c.tipo} no disponible en CSS` }
    const elemento = doc?.querySelector(c.selector)
    if (!elemento || !vista) return { ok: false, texto: `No encuentro ${c.selector}` }
    const actual = vista.getComputedStyle(elemento).getPropertyValue(c.propiedad).trim()
    return actual === c.espera
      ? { ok: true, texto: c.ok ?? c.objetivo ?? `${c.propiedad} correcto en ${c.selector}` }
      : { ok: false, texto: c.mal ?? `En ${c.selector}, ${c.propiedad} vale ahora «${actual || 'nada'}» y no es lo que se pide` }
  })
}
