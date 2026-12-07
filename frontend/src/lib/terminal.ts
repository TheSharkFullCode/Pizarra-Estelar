// Intérprete de la terminal simulada: ejecuta una línea y devuelve el nuevo estado y lo que imprime.
import { partirArgumentos } from './argumentos'
import { ejecutarNpm, responderPregunta, type PreguntaVite } from './npm-simulado'
import { borrar, crearCarpeta, crearVfs, escribirArchivo, obtener, obtenerCarpeta, resolver, rutaTexto, type Vfs } from './vfs'

export interface EstadoTerminal {
  vfs: Vfs
  historial: string[]
  proyectosCreados: string[]
  pregunta: PreguntaVite | null
}

type Comando = (estado: EstadoTerminal, args: string[]) => string[]

export const VERSION_NODE = 'v22.12.0'
/** Respuestas que cancelan una pregunta de create-vite (como Ctrl+C). */
const CANCELAR = ['q', '^c', 'ctrl+c', 'cancelar']

export function crearTerminal(rutasIniciales: string[] = []): EstadoTerminal {
  return { vfs: crearVfs(rutasIniciales), historial: [], proyectosCreados: [], pregunta: null }
}

const sinOpciones = (args: string[]) => args.filter((a) => !a.startsWith('-'))
const errores = (lista: (string | null)[]) => lista.filter((e): e is string => e !== null)

const comandos: Record<string, Comando> = {
  pwd: (e) => [rutaTexto(e.vfs.cwd)],
  ls: (e, args) => {
    const destino = sinOpciones(args)[0]
    const dir = obtenerCarpeta(e.vfs, destino ? resolver(e.vfs.cwd, destino) : e.vfs.cwd)
    if (!dir) return [`ls: no existe '${destino ?? '.'}'`]
    const nombres = Object.keys(dir.hijos).sort((a, b) => a.localeCompare(b))
    const visibles = args.includes('-a') ? nombres : nombres.filter((n) => !n.startsWith('.'))
    return visibles.length ? [visibles.join('  ')] : []
  },
  cd: (e, args) => {
    const destino = resolver(e.vfs.cwd, args[0] ?? '~')
    if (!obtenerCarpeta(e.vfs, destino)) return [`cd: no existe la carpeta '${args[0]}'`]
    e.vfs.cwd = destino
    return []
  },
  mkdir: (e, args) => {
    const padres = args.includes('-p')
    const nombres = sinOpciones(args)
    if (!nombres.length) return ['Uso: mkdir <carpeta>']
    return errores(nombres.map((n) => crearCarpeta(e.vfs, resolver(e.vfs.cwd, n), padres)))
  },
  touch: (e, args) => {
    if (!args.length) return ['Uso: touch <archivo>']
    return errores(args.map((n) => escribirArchivo(e.vfs, resolver(e.vfs.cwd, n), '', 'crear')))
  },
  rm: (e, args) => {
    const recursivo = args.some((a) => /^-[rf]*r[rf]*$/.test(a))
    const nombres = sinOpciones(args)
    if (!nombres.length) return ['Uso: rm <archivo>']
    return errores(nombres.map((n) => {
      const partes = resolver(e.vfs.cwd, n)
      const contieneActual = partes.every((p, i) => e.vfs.cwd[i] === p)
      return contieneActual ? `No se puede borrar '${n}': es la carpeta en la que estás o una de las de arriba` : borrar(e.vfs, partes, recursivo)
    }))
  },
  cat: (e, args) => {
    const nodo = obtener(e.vfs, resolver(e.vfs.cwd, args[0] ?? ''))
    if (!nodo) return [`cat: no existe '${args[0] ?? ''}'`]
    if (nodo.tipo === 'carpeta') return [`cat: '${args[0]}' es una carpeta`]
    return nodo.contenido ? nodo.contenido.split('\n') : []
  },
  echo: (e, args) => {
    const flecha = args.findIndex((a) => a === '>' || a === '>>')
    if (flecha === -1) return [args.join(' ')]
    const destino = args[flecha + 1]
    if (!destino) return ['echo: falta el archivo después de >']
    const modo = args[flecha] === '>>' ? 'anadir' : 'reemplazar'
    return errores([escribirArchivo(e.vfs, resolver(e.vfs.cwd, destino), args.slice(0, flecha).join(' '), modo)])
  },
  node: (_e, args) => (args[0] === '-v' || args[0] === '--version' ? [VERSION_NODE] : ['Aquí solo está disponible node -v']),
  npm: (e, args) => ejecutarNpm(e, args),
  clear: () => [],
}

/** Ejecuta una línea sin modificar el estado recibido (devuelve uno nuevo). */
export function ejecutar(estado: EstadoTerminal, linea: string): { estado: EstadoTerminal; salida: string[] } {
  const texto = linea.trim()
  const nuevo: EstadoTerminal = structuredClone(estado)
  if (!texto) return { estado: nuevo, salida: [] }
  nuevo.historial.push(texto)
  if (nuevo.pregunta && CANCELAR.includes(texto.toLowerCase())) {
    nuevo.pregunta = null
    return { estado: nuevo, salida: ['Cancelado.'] }
  }
  if (nuevo.pregunta) return { estado: nuevo, salida: responderPregunta(nuevo, texto) }
  const [nombre = '', ...args] = partirArgumentos(texto)
  const comando = comandos[nombre]
  const salida = comando ? comando(nuevo, args) : [`Comando no reconocido: ${nombre}`]
  return { estado: nuevo, salida }
}
