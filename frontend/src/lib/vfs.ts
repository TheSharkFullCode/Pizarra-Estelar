// Sistema de archivos en memoria para la terminal simulada del aula.

export type Nodo = Archivo | Carpeta
export interface Archivo { tipo: 'archivo'; contenido: string }
export interface Carpeta { tipo: 'carpeta'; hijos: Record<string, Nodo> }
export interface Vfs { raiz: Carpeta; cwd: string[] }

export const HOME = ['home', 'oscar']
const CARPETAS_DE_SIEMPRE = ['Documentos', 'Escritorio', 'proyectos']

const carpeta = (): Carpeta => ({ tipo: 'carpeta', hijos: {} })

/** Lee un hijo solo si es propio (evita nombres como __proto__ o toString). */
const hijo = (c: Carpeta, nombre: string): Nodo | undefined => (Object.hasOwn(c.hijos, nombre) ? c.hijos[nombre] : undefined)

/** Guarda un hijo como propiedad propia, aunque se llame __proto__. */
const poner = (c: Carpeta, nombre: string, nodo: Nodo) => {
  Object.defineProperty(c.hijos, nombre, { value: nodo, enumerable: true, writable: true, configurable: true })
}

export function rutaTexto(partes: string[]): string {
  return '/' + partes.join('/')
}

/** Convierte una ruta escrita por el alumno (relativa, absoluta, con ~ o ..) en partes absolutas. */
export function resolver(cwd: string[], ruta: string): string[] {
  if (ruta === '' || ruta === '~') return [...HOME]
  const base = ruta.startsWith('/') ? [] : ruta.startsWith('~/') ? [...HOME] : [...cwd]
  const resto = ruta.startsWith('~/') ? ruta.slice(2) : ruta
  for (const parte of resto.split('/').filter(Boolean)) {
    if (parte === '.') continue
    if (parte === '..') base.pop()
    else base.push(parte)
  }
  return base
}

export function obtener(vfs: Vfs, partes: string[]): Nodo | null {
  let actual: Nodo = vfs.raiz
  for (const parte of partes) {
    if (actual.tipo !== 'carpeta') return null
    const siguiente = hijo(actual, parte)
    if (!siguiente) return null
    actual = siguiente
  }
  return actual
}

export function obtenerCarpeta(vfs: Vfs, partes: string[]): Carpeta | null {
  const nodo = obtener(vfs, partes)
  return nodo?.tipo === 'carpeta' ? nodo : null
}

/** Crea una carpeta. Con `padres` crea también las intermedias (mkdir -p). Devuelve un error o null. */
export function crearCarpeta(vfs: Vfs, partes: string[], padres = false): string | null {
  let actual = vfs.raiz
  for (const [i, parte] of partes.entries()) {
    const existente = hijo(actual, parte)
    if (existente?.tipo === 'archivo') return `Ya hay un archivo llamado '${parte}'`
    if (existente) {
      actual = existente
      continue
    }
    if (i < partes.length - 1 && !padres) return `No existe la carpeta '${parte}' (usa mkdir -p)`
    const nueva = carpeta()
    poner(actual, parte, nueva)
    actual = nueva
  }
  return null
}

/** Crea o actualiza un archivo. Devuelve un error o null. */
export function escribirArchivo(vfs: Vfs, partes: string[], contenido: string, modo: 'crear' | 'reemplazar' | 'anadir'): string | null {
  const nombre = partes.at(-1)
  const padre = obtenerCarpeta(vfs, partes.slice(0, -1))
  if (!nombre || !padre) return `No existe la carpeta '${rutaTexto(partes.slice(0, -1))}'`
  const existente = hijo(padre, nombre)
  if (existente?.tipo === 'carpeta') return `'${nombre}' es una carpeta`
  if (modo === 'crear') poner(padre, nombre, existente ?? { tipo: 'archivo', contenido })
  else if (modo === 'reemplazar' || !existente) poner(padre, nombre, { tipo: 'archivo', contenido })
  else existente.contenido = existente.contenido ? `${existente.contenido}\n${contenido}` : contenido
  return null
}

/** Borra un archivo, o una carpeta si `recursivo`. Devuelve un error o null. */
export function borrar(vfs: Vfs, partes: string[], recursivo: boolean): string | null {
  const nombre = partes.at(-1)
  const padre = obtenerCarpeta(vfs, partes.slice(0, -1))
  const nodo = nombre && padre ? hijo(padre, nombre) : undefined
  if (!nombre || !padre || !nodo) return `No existe '${nombre ?? ''}'`
  if (nodo.tipo === 'carpeta' && !recursivo) return `'${nombre}' es una carpeta: usa rm -r`
  delete padre.hijos[nombre]
  return null
}

/** Crea el sistema de archivos inicial: /home/oscar con sus carpetas y las rutas del ejercicio. */
export function crearVfs(rutasIniciales: string[] = []): Vfs {
  const vfs: Vfs = { raiz: carpeta(), cwd: [...HOME] }
  crearCarpeta(vfs, HOME, true)
  for (const nombre of CARPETAS_DE_SIEMPRE) crearCarpeta(vfs, [...HOME, nombre])
  for (const ruta of rutasIniciales) {
    const partes = resolver(HOME, ruta)
    if (ruta.endsWith('/')) crearCarpeta(vfs, partes, true)
    else {
      crearCarpeta(vfs, partes.slice(0, -1), true)
      escribirArchivo(vfs, partes, '', 'crear')
    }
  }
  return vfs
}
