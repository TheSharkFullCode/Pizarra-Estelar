// Los comandos de PowerShell que entiende la terminal del aula, con sus alias reales de Windows.
import type { Orden } from './argumentos'
import { ejecutarNpm } from './npm-simulado'
import type { EstadoTerminal } from './terminal'
import { borrar, crearCarpeta, escribirArchivo, obtener, obtenerCarpeta, resolver, rutaReal, rutaTexto } from './vfs'

type Comando = (estado: EstadoTerminal, orden: Orden) => string[]

export const VERSION_NODE = 'v22.12.0'
/** Devuelve el error y apunta que la orden ha fallado. */
function mal(e: EstadoTerminal, ...lineas: string[]): string[] {
  e.fallo = true
  return lineas
}
function errores(e: EstadoTerminal, lista: (string | null)[]): string[] {
  const fallos = lista.filter((x): x is string => x !== null)
  return fallos.length ? mal(e, ...fallos) : []
}
const rutaDe = (e: EstadoTerminal, ruta: string) => resolver(e.vfs.cwd, ruta)

/** PowerShell separa varias rutas con comas; con espacios da error (es el fallo típico al venir de Linux). */
function rutas(orden: Orden, ejemplo: string): { lista: string[]; error?: string } {
  if (orden.listas.length > 1) {
    const sobra = orden.listas[1]![0]
    return { lista: [], error: `No se encuentra ningún parámetro de posición que acepte el argumento '${sobra}'. En PowerShell, varias cosas van separadas por comas: ${ejemplo}` }
  }
  return { lista: orden.listas[0] ?? [] }
}

const dondeEstoy: Comando = (e) => [rutaTexto(e.vfs.cwd)]

const listar: Comando = (e, o) => {
  const destino = o.listas[0]?.[0]
  const partes = destino ? rutaDe(e, destino) : e.vfs.cwd
  const dir = obtenerCarpeta(e.vfs, partes)
  if (!dir) return mal(e, `No se encuentra la ruta de acceso '${rutaTexto(partes)}' porque no existe.`)
  const nombres = Object.entries(dir.hijos).sort(([a, x], [b, y]) => (x.tipo === y.tipo ? a.localeCompare(b) : x.tipo === 'carpeta' ? -1 : 1))
  return nombres.length ? nombres.map(([n, nodo]) => `${nodo.tipo === 'carpeta' ? 'd-----' : '-a----'}   ${n}`) : []
}

const entrar: Comando = (e, o) => {
  const destino = rutaDe(e, o.listas[0]?.[0] ?? '~')
  if (!obtenerCarpeta(e.vfs, destino)) return mal(e, `No se encuentra la ruta de acceso '${rutaTexto(destino)}' porque no existe.`)
  e.vfs.cwd = rutaReal(e.vfs, destino)
  return []
}

const crearCarpetas: Comando = (e, o) => {
  const { lista, error } = rutas(o, 'mkdir css, js')
  if (error) return mal(e, error)
  if (!lista.length) return mal(e, 'Falta el nombre: mkdir nombre-de-la-carpeta')
  return errores(e, lista.map((r) => crearCarpeta(e.vfs, rutaDe(e, r))))
}

const nuevoElemento: Comando = (e, o) => {
  const { lista, error } = rutas(o, 'New-Item a.txt, b.txt')
  if (error) return mal(e, error)
  const nombre = o.opciones.name
  const destinos = nombre ? [`${lista[0] ?? '.'}/${nombre}`] : lista
  if (!destinos.length) return mal(e, 'Falta el nombre: New-Item nombre-del-archivo')
  const tipo = (o.opciones.itemtype ?? o.opciones.type ?? 'File').toLowerCase()
  if (tipo === 'directory') return errores(e, destinos.map((r) => crearCarpeta(e.vfs, rutaDe(e, r))))
  if (tipo !== 'file') return mal(e, `El tipo '${tipo}' no vale aquí. Usa File o Directory.`)
  return errores(e, destinos.map((r) => escribirArchivo(e.vfs, rutaDe(e, r), o.opciones.value ?? '', 'force' in o.opciones ? 'reemplazar' : 'crear')))
}

const quitar: Comando = (e, o) => {
  if ('rf' in o.opciones || 'fr' in o.opciones) return mal(e, "No se encuentra ningún parámetro que coincida con 'rf'. En PowerShell es: Remove-Item carpeta -Recurse")
  const { lista, error } = rutas(o, 'Remove-Item a.txt, b.txt')
  if (error) return mal(e, error)
  if (!lista.length) return mal(e, 'Falta qué borrar: Remove-Item archivo')
  const recursivo = Object.keys(o.opciones).some((k) => 'recurse'.startsWith(k))
  return errores(e, lista.map((r) => {
    const partes = rutaDe(e, r)
    const contieneActual = partes.every((p, i) => e.vfs.cwd[i]?.toLowerCase() === p.toLowerCase())
    return contieneActual ? `No se puede quitar '${r}': es la carpeta en la que estás o una de las de arriba.` : borrar(e.vfs, partes, recursivo)
  }))
}

const leer: Comando = (e, o) => {
  const ruta = o.listas[0]?.[0]
  if (!ruta) return mal(e, 'Falta el archivo: Get-Content archivo.txt')
  const nodo = obtener(e.vfs, rutaDe(e, ruta))
  if (!nodo) return mal(e, `No se encuentra la ruta de acceso '${rutaTexto(rutaDe(e, ruta))}' porque no existe.`)
  if (nodo.tipo === 'carpeta') return mal(e, `Acceso denegado: '${ruta}' es una carpeta.`)
  return nodo.contenido ? nodo.contenido.split('\n') : []
}

const escribir: Comando = (e, o) => {
  const flecha = o.palabras.findIndex((p) => p === '>' || p === '>>')
  // Sin >, PowerShell escribe cada argumento en su línea.
  if (flecha === -1) return o.listas.flat()
  const destino = o.palabras[flecha + 1]
  if (!destino) return mal(e, 'Falta el archivo después de >')
  return errores(e, [escribirArchivo(e.vfs, rutaDe(e, destino), o.palabras.slice(0, flecha).join('\n'), o.palabras[flecha] === '>>' ? 'anadir' : 'reemplazar')])
}

/** cd.. y cd\ pegados: en Windows también valen. */
const subir: Comando = (e) => { e.vfs.cwd = resolver(e.vfs.cwd, '..'); return [] }
const irALaRaiz: Comando = (e) => { e.vfs.cwd = ['C:']; return [] }

const abrirCode: Comando = (e, o) => {
  if (!o.listas.length) return ['Escribe code . para abrir en VS Code la carpeta en la que estás.']
  e.abiertoEnCode = rutaTexto(rutaDe(e, o.listas[0]![0]!))
  return [`VS Code ha abierto ${e.abiertoEnCode}`]
}

const tabla: [Comando, string[]][] = [
  [dondeEstoy, ['Get-Location', 'pwd', 'gl']],
  [listar, ['Get-ChildItem', 'ls', 'dir', 'gci']],
  [entrar, ['Set-Location', 'cd', 'chdir', 'sl']],
  [subir, ['cd..']],
  [irALaRaiz, ['cd\\', 'cd/']],
  [crearCarpetas, ['mkdir', 'md']],
  [nuevoElemento, ['New-Item', 'ni']],
  [quitar, ['Remove-Item', 'rm', 'del', 'ri', 'rd', 'rmdir', 'erase']],
  [leer, ['Get-Content', 'cat', 'type', 'gc']],
  [escribir, ['Write-Output', 'echo', 'write']],
  [() => [], ['Clear-Host', 'cls', 'clear']],
  [abrirCode, ['code']],
  [(_e, o) => (['-v', '--version'].includes(o.palabras[0] ?? '') ? [VERSION_NODE] : ['Aquí solo está disponible node -v']), ['node']],
  [(e, o) => { const s = ejecutarNpm(e, o.palabras); e.fallo = /^npm error|no se reconoce|ya existe/.test(s[0] ?? ''); return s }, ['npm']],
]
const COMANDOS = new Map(tabla.flatMap(([c, nombres]) => nombres.map((n) => [n.toLowerCase(), c] as const)))

/** Comandos de Linux que no existen en PowerShell: se dice cuál se usa en su lugar. */
const DE_LINUX: Record<string, string> = {
  touch: 'En PowerShell los archivos se crean con New-Item (o su atajo ni).',
  nano: 'Para editar archivos, abre VS Code con code .',
  sudo: 'En Windows no hace falta para crear proyectos.',
}

export function ejecutarOrden(estado: EstadoTerminal, orden: Orden): string[] {
  const comando = COMANDOS.get(orden.nombre.toLowerCase())
  if (comando) return comando(estado, orden)
  const ayuda = DE_LINUX[orden.nombre.toLowerCase()]
  return mal(estado, `${orden.nombre} : El término '${orden.nombre}' no se reconoce como nombre de un cmdlet, función o programa.`, ...(ayuda ? [`💡 ${ayuda}`] : ['Comprueba si lo has escrito bien.']))
}

export const limpiaPantalla = (linea: string) => ['cls', 'clear', 'clear-host'].includes(linea.trim().toLowerCase())
