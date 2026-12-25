// Dentro del iframe: hace las acciones de cada comprobación (escribir, pulsar) y mira qué se ve.
import type { AccionDom, Comprobacion } from '../types/temario'
import { elemento, elementos, limpiarMemoria, montar, registro, type Trabajo } from './montar'

export interface Hallazgo { ok: boolean; texto: string }

/** Deja que React pinte y lance sus efectos. */
const respirar = () => new Promise<void>((r) => setTimeout(() => setTimeout(r)))

function escribir(campo: Element, valor: string) {
  const dueno = campo instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : campo instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(dueno, 'value')?.set?.call(campo, valor)
  campo.dispatchEvent(new Event('input', { bubbles: true }))
  campo.dispatchEvent(new Event('change', { bubbles: true }))
}

async function actuar(acciones: AccionDom[] = []): Promise<string | null> {
  for (const a of acciones) {
    const selector = 'escribir' in a ? a.en : 'click' in a ? a.click : a.clickTodos
    const encontrados = elementos(selector)
    if (!encontrados.length) return `No encuentro «${selector}» en la página`
    if ('escribir' in a) escribir(encontrados[0]!, a.escribir)
    else for (const e of 'click' in a ? encontrados.slice(0, 1) : encontrados) (e as HTMLElement).click()
    await respirar()
  }
  return null
}

const nombre = (selector: string) => (selector === 'title' ? 'El título de la pestaña' : `«${selector}»`)
const leer = (e: Element) => (e.textContent ?? '').replace(/\s+/g, ' ').trim()

function mirar(c: { selector: string; texto?: string; cantidad?: number; valor?: string; clase?: string }): string | null {
  const lista = elementos(c.selector)
  const primero = elemento(c.selector)
  if (c.cantidad !== undefined) return lista.length === c.cantidad ? null : `Tiene que haber ${c.cantidad} ${nombre(c.selector)} y hay ${lista.length}`
  if (!primero) return `No encuentro ${nombre(c.selector)} en la página`
  if (c.texto !== undefined && leer(primero) !== c.texto) return `${nombre(c.selector)} tiene que decir «${c.texto}» y dice «${leer(primero) || 'nada'}»`
  if (c.valor !== undefined && (primero as HTMLInputElement).value !== c.valor) return `${nombre(c.selector)} tiene que valer «${c.valor}» y vale «${(primero as HTMLInputElement).value ?? ''}»`
  if (c.clase !== undefined && !primero.classList.contains(c.clase)) return `A ${nombre(c.selector)} le falta la clase «${c.clase}»`
  return null
}

const contexto = (acciones: AccionDom[] = []) => (acciones.length ? 'Después de usar la página: ' : '')

async function comprobarUna(t: Trabajo, c: Comprobacion): Promise<Hallazgo | null> {
  if (c.tipo === 'sinAvisoKey') {
    const falta = registro.avisos.some((a) => a.includes('unique "key"') || a.includes("unique 'key'"))
    return { ok: !falta, texto: falta ? 'React avisa: a cada elemento de la lista le falta su key' : 'Cada elemento tiene su key' }
  }
  if (c.tipo === 'consola') {
    const ok = c.espera.length === registro.consola.length && c.espera.every((l, i) => l === registro.consola[i])
    return { ok, texto: ok ? 'La consola muestra lo que toca' : `La consola tiene que mostrar «${c.espera.join(' / ')}» y muestra «${registro.consola.join(' / ') || 'nada'}»` }
  }
  if (c.tipo !== 'react' && c.tipo !== 'dom' && c.tipo !== 'reactTrasRecargar') return null
  limpiarMemoria()
  const acciones = c.tipo === 'reactTrasRecargar' ? c.accionesAntes : c.acciones
  const componente = c.tipo === 'dom' ? undefined : c.componente
  const props = c.tipo === 'react' ? c.props : undefined
  montar(t, componente, props)
  await respirar()
  let fallo = registro.error ?? (await actuar(acciones))
  if (!fallo && c.tipo === 'reactTrasRecargar') {
    montar(t, componente, props)
    await respirar()
  }
  fallo = registro.error ?? fallo ?? mirar(c)
  return fallo === null ? { ok: true, texto: c.ok ?? '' } : { ok: false, texto: registro.error ? fallo : (c.mal ?? contexto(acciones) + fallo) }
}

export async function comprobarTodo(t: Trabajo, comprobaciones: Comprobacion[]): Promise<(Hallazgo | null)[]> {
  registro.avisos = []
  const salida: (Hallazgo | null)[] = []
  for (const c of comprobaciones) salida.push(await comprobarUna(t, c))
  return salida
}
