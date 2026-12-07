// Modo Taller: React se practica en el archivo del alumno siguiendo pasos que él mismo marca.
import type { AccionDom, Comprobacion, Ejercicio } from '../types/temario'

export const esTaller = (e: Ejercicio): boolean => e.lenguaje === 'react'

/** Una etiqueta simple se escribe como <h1>; un selector CSS, entre comillas. */
const etiqueta = (selector: string) => (/^[a-z][a-z0-9]*$/.test(selector) ? `<${selector}>` : `«${selector}»`)

function describirAcciones(acciones: AccionDom[] | undefined): string {
  if (!acciones?.length) return ''
  const partes = acciones.map((a) => {
    if ('escribir' in a) return `escribes «${a.escribir}» en ${a.en}`
    if ('click' in a) return `pulsas ${a.click}`
    return `pulsas todos los ${a.clickTodos}`
  })
  return `Si ${partes.join(' y ')} → `
}

function describirProps(componente: string | undefined, props: Record<string, unknown> | undefined): string {
  if (!componente) return ''
  const atributos = Object.entries(props ?? {}).map(([k, v]) => (typeof v === 'string' ? ` ${k}="${v}"` : ` ${k}={${JSON.stringify(v)}}`)).join('')
  return `Con <${componente}${atributos} />: `
}

function describirResultado(c: { selector: string; texto?: string; cantidad?: number; valor?: string; clase?: string }): string {
  if (c.cantidad !== undefined) return c.cantidad === 0 ? `no se ve ${etiqueta(c.selector)}` : `hay ${c.cantidad} × ${etiqueta(c.selector)}`
  if (c.valor !== undefined) return `${etiqueta(c.selector)} vale «${c.valor}»`
  if (c.clase !== undefined) return `${etiqueta(c.selector)} tiene la clase «${c.clase}»`
  if (c.texto !== undefined) return `${etiqueta(c.selector)} muestra «${c.texto}»`
  return `se ve ${etiqueta(c.selector)}`
}

function describir(c: Comprobacion): string | null {
  switch (c.tipo) {
    case 'existeComponente': return `Crea el componente ${c.nombre}`
    case 'react': return describirProps(c.componente, c.props) + describirAcciones(c.acciones) + describirResultado(c)
    case 'reactTrasRecargar': return `${describirAcciones(c.accionesAntes)}al recargar la página, ${describirResultado(c)}`
    case 'sinAvisoKey': return 'Cada elemento de la lista tiene su key'
    case 'consola': return `En la consola sale «${c.espera.join(' / ')}»`
    case 'usa': return c.ok ?? `Usas ${c.que}`
    case 'noUsa': return c.mal
    default: return null
  }
}

/** Los pasos que el alumno marca: los escritos a mano o los que salen de las comprobaciones. */
export function pasosDeTaller(e: Ejercicio): string[] {
  const pasos = e.pasosTaller?.length ? e.pasosTaller : e.comprobaciones.map(describir).filter((p): p is string => p !== null)
  const unicos = [...new Set(pasos)]
  // Si no sale ningún paso, el propio enunciado es el paso: así nunca se completa sin marcar nada.
  return unicos.length ? unicos : [e.enunciado]
}
