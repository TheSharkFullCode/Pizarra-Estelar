// Ejecuta el código JavaScript del alumno y evalúa expresiones en su mismo ámbito.
// Solo lo usa el corrector, dentro de un Web Worker con tiempo límite.

export type Pedido = { tipo: 'expresion'; expresion: string } | { tipo: 'repetir'; expresion: string; veces: number }
export type ResultadoPedido = { valor: unknown } | { error: string }
export interface Ejecucion { error?: string; consola: string[]; resultados: ResultadoPedido[] }

const quitarExport = (codigo: string) => codigo.replace(/^(\s*)export\s+(default\s+)?/gm, '$1')

function aTexto(valor: unknown): string {
  try {
    if (valor !== null && typeof valor === 'object' && !Array.isArray(valor)) return JSON.stringify(valor)
    return String(valor)
  } catch {
    return '[objeto que no se puede mostrar]'
  }
}

const mensaje = (error: unknown) => (error instanceof Error ? error.message : String(error))

export function ejecutarCodigo(codigo: string, pedidos: Pedido[]): Ejecucion {
  const consola: string[] = []
  const escribir = (...args: unknown[]) => consola.push(args.map(aTexto).join(' '))
  const consolaFalsa = { log: escribir, error: escribir, warn: escribir, info: escribir, debug: escribir, table: escribir }
  const funciones = pedidos.map((p) => `() => (${p.expresion})`).join(',\n')
  let lanzadores: (() => unknown)[]
  try {
    // El código del alumno se ejecuta a propósito: es lo que hay que corregir.
    const programa = new Function('console', `${quitarExport(codigo)}\n;return [${funciones}]`)
    lanzadores = programa(consolaFalsa) as (() => unknown)[]
  } catch (error) {
    return { error: mensaje(error), consola, resultados: pedidos.map(() => ({ error: mensaje(error) })) }
  }
  const resultados = pedidos.map((pedido, i): ResultadoPedido => {
    const lanzar = lanzadores[i]
    if (!lanzar) return { error: 'Sin resultado' }
    try {
      if (pedido.tipo === 'repetir') return { valor: Array.from({ length: pedido.veces }, () => lanzar()) }
      return { valor: lanzar() }
    } catch (error) {
      return { error: mensaje(error) }
    }
  })
  return { consola, resultados }
}
