// Dentro del iframe aislado: ejecuta el código del alumno y monta su componente o su página.
import * as React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { flushSync } from 'react-dom'

export interface Trabajo { lenguaje: 'react' | 'dom'; codigo: string; htmlBase: string }
type Exportado = Record<string, unknown>

const TIEMPO_BUCLE_MS = 1000
const memoria = new Map<string, string>()
/** localStorage de mentira: el iframe no tiene acceso al del navegador. */
const almacen = {
  getItem: (k: string) => memoria.get(String(k)) ?? null,
  setItem: (k: string, v: unknown) => void memoria.set(String(k), String(v)),
  removeItem: (k: string) => void memoria.delete(String(k)),
  clear: () => memoria.clear(),
}

for (const nombre of ['localStorage', 'sessionStorage']) Object.defineProperty(window, nombre, { value: almacen, configurable: true })

/** Lo que el alumno escucha en document o window se quita al volver a montar, para que no se acumule. */
let escuchas: (() => void)[] = []
let apuntando = false
for (const destino of [document, window]) {
  const original = destino.addEventListener.bind(destino) as (t: string, f: EventListenerOrEventListenerObject, o?: AddEventListenerOptions | boolean) => void
  destino.addEventListener = (t: string, f: EventListenerOrEventListenerObject, o?: AddEventListenerOptions | boolean) => {
    original(t, f, o)
    if (apuntando) escuchas.push(() => destino.removeEventListener(t, f, o))
  }
}

export const registro = { consola: [] as string[], avisos: [] as string[], error: null as string | null }
let raiz: Root | null = null
let caja: HTMLElement

const texto = (v: unknown): string => {
  if (typeof v === 'string') return v
  try { return typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v) } catch { return '[objeto]' }
}
const anotar = (...args: unknown[]) => void registro.consola.push(args.map(texto).join(' '))
const consolaAlumno = { log: anotar, info: anotar, warn: anotar, error: anotar, table: anotar, debug: anotar }

// React avisa de las key que faltan por console.error.
console.error = (...args: unknown[]) => void registro.avisos.push(args.map(texto).join(' '))
window.addEventListener('error', (e) => { registro.error ??= e.message.replace(/^Uncaught /, '') })
// Un formulario sin preventDefault recargaría la página: aquí se corta y se avisa.
window.addEventListener('submit', (e) => {
  if (!e.defaultPrevented) registro.error ??= 'El formulario ha recargado la página: falta preventDefault'
  e.preventDefault()
})

/** Los bucles llevan una llamada a este vigilante (la pone lib/proteger-bucles.ts). */
function crearVigilante() {
  const inicio = Date.now()
  return () => { if (Date.now() - inicio > TIEMPO_BUCLE_MS) throw new Error('Tiempo agotado: ¿hay un bucle que no termina?') }
}

const modulo = (nombre: string): unknown => (nombre === 'react' ? React : nombre === 'react-dom/client' ? { createRoot } : { default: '' })

function ejecutar(t: Trabajo, nombres: string[]): Exportado {
  const exportado: Exportado = {}
  const recoger = nombres.map((n) => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(', ')
  // Ejecutar el código del alumno es justo lo que hace este iframe, aislado y sin red.
  const programa = new Function('React', 'require', 'exports', 'console', 'localStorage', 'sessionStorage', 'alert', '__vigilar', `${t.codigo}\n;return { ${recoger} }`)
  const locales = programa(React, modulo, exportado, consolaAlumno, almacen, almacen, anotar, vigilarSiempre()) as Exportado
  return { ...locales, ...exportado }
}
/** Cada evento empieza a contar de nuevo: un componente puede estar abierto mucho rato. */
function vigilarSiempre() {
  let actual = crearVigilante()
  let limpio = true
  return () => {
    if (limpio) { limpio = false; actual = crearVigilante(); setTimeout(() => { limpio = true }) }
    actual()
  }
}

export function desmontar() {
  const anterior = raiz
  raiz = null
  if (anterior) flushSync(() => anterior.unmount())
  document.body.replaceChildren()
  escuchas.forEach((quitar) => quitar())
  escuchas = []
  window.onload = null
}

export function limpiarMemoria() { memoria.clear() }
export const elemento = (selector: string): Element | null => (selector === 'title' ? tituloComoElemento() : caja.querySelector(selector))
export const elementos = (selector: string): Element[] => (selector === 'title' ? [tituloComoElemento()] : [...caja.querySelectorAll(selector)])
const tituloComoElemento = () => Object.assign(document.createElement('span'), { textContent: document.title })

export function montar(t: Trabajo, componente = 'App', props: Record<string, unknown> = {}): void {
  desmontar()
  registro.consola = []
  registro.error = null
  document.title = ''
  caja = document.createElement('div')
  caja.id = 'raiz'
  document.body.append(caja)
  try {
    if (t.lenguaje === 'dom') {
      const plantilla = new DOMParser().parseFromString(t.htmlBase, 'text/html')
      caja.append(...plantilla.body.childNodes)
      apuntando = true
      ejecutar(t, [])
      apuntando = false
      // La página ya estaba cargada: se avisa otra vez para quien espere a DOMContentLoaded o load.
      document.dispatchEvent(new Event('DOMContentLoaded'))
      window.dispatchEvent(new Event('load'))
      return
    }
    const exportado = ejecutar(t, [componente])
    const Componente = (exportado[componente] ?? (componente === 'App' ? exportado.default : undefined)) as React.ComponentType | undefined
    if (typeof Componente !== 'function') throw new Error(`No encuentro el componente ${componente}. ¿Se llama exactamente así?`)
    raiz = createRoot(caja, { onUncaughtError: (e) => { registro.error ??= e instanceof Error ? e.message : String(e) } })
    const actual = raiz
    flushSync(() => actual.render(React.createElement(Componente, props)))
  } catch (e) {
    registro.error ??= e instanceof Error ? e.message : String(e)
  } finally {
    apuntando = false
  }
}
