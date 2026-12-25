// Sistema de archivos en memoria de la terminal PowerShell simulada. Como en Windows, no distingue mayúsculas al buscar.

export type Nodo = Archivo | Carpeta
export interface Archivo { tipo: 'archivo'; contenido: string }
export interface Carpeta { tipo: 'carpeta'; hijos: Record<string, Nodo> }
export interface Vfs { raiz: Carpeta; cwd: string[] }

export const HOME = ['C:', 'Users', 'Oscar']
const CARPETAS_DE_SIEMPRE = ['Documentos', 'Escritorio', 'proyectos']

const carpeta = (): Carpeta => ({ tipo: 'carpeta', hijos: {} })

/** Nombre real de un hijo, escrito como se creó, aunque se busque con otras mayúsculas. */
const nombreReal = (c: Carpeta, nombre: string): string | undefined =>
  Object.hasOwn(c.hijos, nombre) ? nombre : Object.keys(c.hijos).find((k) => k.toLowerCase() === nombre.toLowerCase())

const hijo = (c: Carpeta, nombre: string): Nodo | undefined => {
  const real = nombreReal(c, nombre)
  return real === undefined ? undefined : c.hijos[real]
}

/** Guarda un hijo como propiedad propia, aunque se llame __proto__. */
const poner = (c: Carpeta, nombre: string, nodo: Nodo) => {
  Object.defineProperty(c.hijos, nombreReal(c, nombre) ?? nombre, { value: nodo, enumerable: true, writable: true, configurable: true })
}

export const rutaTexto = (partes: string[]): string => (partes.length <= 1 ? 'C:\\' : partes.join('\\'))

/** Convierte una ruta escrita por el alumno (relativa, absoluta, con ~, ..,  \ o /) en partes absolutas. */
export function resolver(cwd: string[], ruta: string): string[] {
  const trozos = ruta.replace(/\\/g, '/').split('/')
  const absoluta = /^[a-z]:$/i.test(trozos[0] ?? '')
  const base = absoluta || ruta.startsWith('/') || ruta.startsWith('\\') ? ['C:'] : trozos[0] === '~' ? [...HOME] : [...cwd]
  const resto = absoluta || trozos[0] === '~' ? trozos.slice(1) : trozos
  for (const parte of resto) {
    if (parte === '' || parte === '.') continue
    if (parte === '..') { if (base.length > 1) base.pop() } else base.push(parte)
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

/** La misma ruta con las mayúsculas con las que se creó cada carpeta. */
export function rutaReal(vfs: Vfs, partes: string[]): string[] {
  let actual: Nodo | undefined = vfs.raiz
  return partes.map((parte) => {
    if (actual?.tipo !== 'carpeta') return parte
    const real: string = nombreReal(actual, parte) ?? parte
    actual = actual.hijos[real]
    return real
  })
}

/** Crea una carpeta y las intermedias que falten (como mkdir en PowerShell). Devuelve un error o null. */
export function crearCarpeta(vfs: Vfs, partes: string[], siExiste: 'error' | 'vale' = 'error'): string | null {
  let actual = vfs.raiz
  let creadas = 0
  for (const parte of partes) {
    const existente = hijo(actual, parte)
    if (existente?.tipo === 'archivo') return `Ya existe un elemento con el nombre especificado: ${rutaTexto(partes)}`
    if (existente) { actual = existente; continue }
    const nueva = carpeta()
    poner(actual, parte, nueva)
    actual = nueva
    creadas++
  }
  return creadas === 0 && siExiste === 'error' ? `Ya existe un elemento con el nombre especificado: ${rutaTexto(partes)}` : null
}

/** Crea o actualiza un archivo. Devuelve un error o null. */
export function escribirArchivo(vfs: Vfs, partes: string[], contenido: string, modo: 'crear' | 'reemplazar' | 'anadir'): string | null {
  const nombre = partes.at(-1)
  const padre = obtenerCarpeta(vfs, partes.slice(0, -1))
  if (!nombre || !padre) return `No se encuentra una parte de la ruta de acceso '${rutaTexto(partes)}'. ¿Has creado antes la carpeta?`
  const existente = hijo(padre, nombre)
  if (existente?.tipo === 'carpeta') return `Acceso denegado: '${rutaTexto(partes)}' es una carpeta.`
  if (modo === 'crear' && existente) return `El archivo '${rutaTexto(partes)}' ya existe.`
  if (modo !== 'anadir' || !existente) poner(padre, nombre, { tipo: 'archivo', contenido })
  else existente.contenido = existente.contenido ? `${existente.contenido}\n${contenido}` : contenido
  return null
}

/** Borra un archivo, o una carpeta con contenido si `recursivo`. Devuelve un error o null. */
export function borrar(vfs: Vfs, partes: string[], recursivo: boolean): string | null {
  const padre = obtenerCarpeta(vfs, partes.slice(0, -1))
  const real = padre ? nombreReal(padre, partes.at(-1) ?? '') : undefined
  const nodo = padre && real !== undefined ? padre.hijos[real] : undefined
  if (!padre || real === undefined || !nodo) return `No se encuentra la ruta de acceso '${rutaTexto(partes)}' porque no existe.`
  if (nodo.tipo === 'carpeta' && Object.keys(nodo.hijos).length > 0 && !recursivo) return `La carpeta '${real}' tiene cosas dentro. Para borrarla con todo, añade -Recurse.`
  delete padre.hijos[real]
  return null
}

/** Sistema de archivos inicial: C:\Users\Oscar con sus carpetas y las rutas del ejercicio. */
export function crearVfs(rutasIniciales: string[] = []): Vfs {
  const vfs: Vfs = { raiz: carpeta(), cwd: [...HOME] }
  for (const nombre of CARPETAS_DE_SIEMPRE) crearCarpeta(vfs, [...HOME, nombre])
  for (const ruta of rutasIniciales) {
    const partes = resolver(HOME, ruta)
    crearCarpeta(vfs, ruta.endsWith('/') ? partes : partes.slice(0, -1), 'vale')
    if (!ruta.endsWith('/')) escribirArchivo(vfs, partes, '', 'reemplazar')
  }
  return vfs
}
