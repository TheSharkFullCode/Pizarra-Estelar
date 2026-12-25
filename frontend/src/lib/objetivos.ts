// Convierte las comprobaciones de una misión en objetivos que se entienden, sin dar la solución.
import type { AccionDom, Comprobacion, Ejercicio } from '../types/temario'
import { mostrarValor } from './formato'

const NOMBRES: Record<string, string> = { '${': 'un template literal con ${ }', '?': 'el operador ternario', '=>': 'una arrow function', '...': 'los tres puntos (...)', sumar: 'una suma' }

const pintar = (selector: string) => (/^[a-z][a-z0-9]*$/.test(selector) ? `un ${selector}` : selector)

function acciones(lista: AccionDom[] | undefined): string {
  if (!lista?.length) return ''
  const partes = lista.map((a) => ('escribir' in a ? (a.escribir.trim() ? `escribes «${a.escribir.trim()}»` : 'escribes solo espacios') : 'pulsas'))
  const pulsaciones = partes.filter((p) => p === 'pulsas').length
  const escritas = partes.filter((p) => p !== 'pulsas')
  const veces = pulsaciones > 1 ? `pulsas ${pulsaciones} veces` : pulsaciones ? 'pulsas' : ''
  return `Si ${[...escritas, veces].filter(Boolean).join(' y ')}: `
}

const props = (c: { componente?: string; props?: Record<string, unknown> }) =>
  c.componente && c.props ? `Con ${Object.entries(c.props).map(([k, v]) => `${k} = ${mostrarValor(v)}`).join(', ')}: ` : ''

function seVe(c: { selector: string; texto?: string; cantidad?: number; valor?: string; clase?: string }): string {
  if (c.selector === 'title') return `el título de la pestaña dice «${c.texto ?? ''}»`
  if (c.cantidad !== undefined) return c.cantidad === 0 ? `no se ve ${pintar(c.selector)}` : `se ${c.cantidad === 1 ? 've' : 'ven'} ${c.cantidad} × ${c.selector}`
  if (c.valor !== undefined) return c.valor === '' ? `${pintar(c.selector)} queda vacío` : `${pintar(c.selector)} contiene «${c.valor}»`
  if (c.clase !== undefined) return `${pintar(c.selector)} tiene la clase ${c.clase}`
  if (c.texto !== undefined) return `${pintar(c.selector)} dice «${c.texto}»`
  return `se ve ${pintar(c.selector)}`
}

const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

function describir(c: Comprobacion): string {
  switch (c.tipo) {
    case 'existeFuncion': return `Existe la función ${c.nombre}`
    case 'existeVariable': return `Existe ${c.nombre}${c.declaradaCon ? `, creada con ${c.declaradaCon}` : ''}`
    case 'existeComponente': return `Existe el componente ${c.nombre}`
    case 'usa': return `Usas ${NOMBRES[c.que] ?? c.que.replace(/^\.(?=\w)/, '')}`
    case 'noUsa': return `Sin ${c.que.trim().replace(/^\./, '')}`
    case 'test': return `${c.llamada} da ${mostrarValor(c.espera)}`
    case 'rango': return `${c.llamada} da siempre un entero del ${c.min} al ${c.max}`
    case 'valor': return `${c.variable} vale ${mostrarValor(c.espera)}`
    case 'consola': return `La consola muestra: ${c.espera.join(' · ')}`
    case 'existe': return `Existe ${c.es === 'carpeta' ? 'la carpeta' : 'el archivo'} ${c.ruta}`
    case 'noExiste': return `Ya no existe ${c.ruta}`
    case 'cwd': return c.ruta === '~' ? 'Terminas en tu carpeta personal' : `Terminas dentro de ${c.ruta}`
    case 'contenido': return `${c.ruta} contiene «${c.espera}»`
    case 'salida': return `La terminal muestra ${c.espera}`
    case 'abiertoEnCode': return `VS Code abre la carpeta ${c.ruta}`
    case 'botonDice': return `Un botón que dice «${c.texto}»`
    case 'comando': return 'Usas el comando que toca'
    case 'noComando': return c.ok
    case 'nombreProyecto': return 'El nombre recuerda al encargo y npm lo acepta'
    case 'plantillaReact': return 'El proyecto es de React'
    case 'html': return c.texto !== undefined ? `${mayuscula(pintar(c.selector))} que dice «${c.texto}»` : `Está ${pintar(c.selector)}`
    case 'css': return `${c.propiedad} correcto en ${c.selector}`
    case 'cssCentrado': return `${c.selector} está en el centro de la página`
    case 'etiquetaDe': return 'El campo tiene su label'
    case 'htmlContiene': return `Se lee: ${c.textos.join(', ')}`
    case 'dom': return mayuscula(acciones(c.acciones) + seVe(c))
    case 'react': return mayuscula(props(c) + acciones(c.acciones) + seVe(c))
    case 'reactTrasRecargar': return `Al recargar la página, ${seVe(c)}`
    case 'sinAvisoKey': return 'Cada elemento de la lista tiene su key'
  }
}

/** Con más pruebas que estas, se juntan en un solo objetivo para que la lista no sea eterna. */
const PRUEBAS_SUELTAS = 4

/** Un objetivo de la lista y las comprobaciones que lo cumplen (sus posiciones). */
export interface Objetivo { texto: string; indices: number[] }

export function objetivosDe(e: Ejercicio): Objetivo[] {
  const pruebas = e.comprobaciones.flatMap((c, i) => (c.tipo === 'test' && !c.objetivo ? [i] : []))
  const juntas = pruebas.length > PRUEBAS_SUELTAS ? pruebas : []
  return e.comprobaciones.flatMap((c, i): Objetivo[] => {
    if (!juntas.includes(i)) return [{ texto: c.objetivo ?? describir(c), indices: [i] }]
    return i === juntas[0] ? [{ texto: `Da lo correcto en las ${juntas.length} pruebas`, indices: juntas }] : []
  })
}

export interface Ejemplo { entra: string; sale: string }

/** Hasta dos ejemplos de «si entra esto, sale esto», sacados de los propios tests: siempre son verdad. */
export function ejemplosDe(e: Ejercicio): Ejemplo[] {
  return e.comprobaciones.flatMap((c) => (c.tipo === 'test' && !c.objetivo ? [{ entra: c.llamada, sale: mostrarValor(c.espera) }] : [])).slice(0, 2)
}
