// Corrige los ejercicios de terminal mirando el sistema de archivos, el historial y todo lo que ha mostrado la terminal en la sesión.
import type { Comprobacion } from '../types/temario'
import type { ResultadoComprobacion } from '../types/evaluacion'
import { revisarNombreProyecto, sugerirNombre } from './nombre-proyecto'
import type { EstadoTerminal } from './terminal'
import { HOME, obtener, obtenerCarpeta, resolver, rutaTexto } from './vfs'

/** salidas: todas las líneas que ha mostrado la terminal desde que se abrió o se reinició (clear no las borra). */
export interface SesionTerminal { estado: EstadoTerminal; salidas: string[] }

const res = (ok: boolean, bien: string, mal: string): ResultadoComprobacion => ({ ok, texto: ok ? bien : mal })

/** Carpetas de proyecto (con package.json) que hay en la carpeta personal o en la actual. */
function carpetasDeProyecto(estado: EstadoTerminal): string[][] {
  const bases = [HOME, estado.vfs.cwd]
  return bases.flatMap((base) => Object.keys(obtenerCarpeta(estado.vfs, base)?.hijos ?? {})
    .map((nombre) => [...base, nombre])
    .filter((carpeta) => obtener(estado.vfs, [...carpeta, 'package.json'])?.tipo === 'archivo'))
}

/** Busca la ruta desde la carpeta personal, desde la actual y, si no está, dentro de cada proyecto
 *  (así "src/App.jsx" vale aunque el alumno no haya entrado con cd en el proyecto que acaba de crear). */
function buscar(estado: EstadoTerminal, ruta: string) {
  for (const base of [HOME, estado.vfs.cwd, ...carpetasDeProyecto(estado)]) {
    const nodo = obtener(estado.vfs, resolver(base, ruta))
    if (nodo) return nodo
  }
  return null
}

/** El comando se busca en la línea entera y en cada orden suelta (cd a; code .). */
const escrito = (estado: EstadoTerminal, patron: RegExp) => estado.historial.find((l) => patron.test(l)) ?? estado.ordenes.find((o) => patron.test(o))

const enCarpeta = (estado: EstadoTerminal, ruta: string) =>
  rutaTexto(estado.vfs.cwd).toLowerCase() === rutaTexto(resolver(HOME, ruta)).toLowerCase()

/** Si se pedía un .jsx/.js y solo hay su versión TypeScript, se eligió la variante equivocada. */
function revisarExiste(estado: EstadoTerminal, ruta: string, es: 'archivo' | 'carpeta'): ResultadoComprobacion {
  const nodo = buscar(estado, ruta)
  if (nodo?.tipo === es) return { ok: true, texto: `Existe ${es === 'carpeta' ? 'la carpeta' : 'el archivo'} ${ruta}` }
  if (nodo) return { ok: false, texto: `${ruta} existe, pero no es ${es === 'carpeta' ? 'una carpeta' : 'un archivo'}` }
  const versionTs = /\.jsx?$/.test(ruta) ? ruta.replace(/\.js(x?)$/, '.ts$1') : null
  if (versionTs && buscar(estado, versionTs)) {
    const comando = estado.historial.findLast((l) => l.trim().toLowerCase() === 'typescript')
    return { ok: false, texto: `El proyecto tiene ${versionTs}: elegiste TypeScript y aquí se pide JavaScript`, ...(comando ? { comando } : {}) }
  }
  return { ok: false, texto: `No encuentro ${ruta}` }
}

function revisarNombre(estado: EstadoTerminal, relacionadoCon: string[]): ResultadoComprobacion {
  const nombre = estado.proyectosCreados.at(-1)
  if (!nombre) return { ok: false, texto: 'Todavía no has creado ningún proyecto con npm create vite@latest' }
  const { relacionado, formatoValido } = revisarNombreProyecto(nombre, relacionadoCon)
  if (!formatoValido) return { ok: false, texto: `"${nombre}" no vale para npm: solo minúsculas, números y guiones (por ejemplo, ${sugerirNombre(nombre)})` }
  return res(relacionado, `Buen nombre: "${nombre}" dice de qué va el proyecto`, `"${nombre}" no recuerda al encargo. Piensa un nombre que diga de qué va`)
}

/** Último comando que escribió en el archivo con > o >> (para señalarlo en la pizarra). */
function comandoQueEscribio(historial: string[], ruta: string): string | undefined {
  const archivo = ruta.split('/').at(-1) ?? ruta
  return historial.findLast((l) => new RegExp(`>>?\\s*(?:\\S*/)?${archivo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`).test(l))
}

/** Último npm create vite (para señalarlo si el nombre no vale). */
const comandoCrearVite = (historial: string[]) => historial.findLast((l) => l.startsWith('npm create vite'))

function revisarContenido(estado: EstadoTerminal, ruta: string, espera: string): ResultadoComprobacion {
  const nodo = buscar(estado, ruta)
  if (nodo?.tipo === 'archivo' && nodo.contenido === espera) return { ok: true, texto: `${ruta} tiene el texto correcto` }
  const comando = comandoQueEscribio(estado.historial, ruta)
  const donde = comando ? { comando } : {}
  if (nodo?.tipo !== 'archivo') return { ok: false, texto: `${ruta} debería contener "${espera}"`, ...donde }
  if (nodo.contenido.toLowerCase() === espera.toLowerCase()) return { ok: false, texto: `${ruta} contiene "${nodo.contenido}": casi, fíjate en las mayúsculas`, ...donde }
  return { ok: false, texto: `${ruta} contiene "${nodo.contenido}" y debería contener "${espera}"`, ...donde }
}

export function evaluarTerminal(sesion: SesionTerminal, comprobaciones: Comprobacion[]): ResultadoComprobacion[] {
  const { estado, salidas } = sesion
  return comprobaciones.map((c) => {
    switch (c.tipo) {
      case 'existe':
        return revisarExiste(estado, c.ruta, c.es)
      case 'noExiste':
        // Aquí no se mira dentro de otros proyectos: solo donde el alumno pudo borrar.
        return res(!(obtener(estado.vfs, resolver(HOME, c.ruta)) ?? obtener(estado.vfs, resolver(estado.vfs.cwd, c.ruta))), `${c.ruta} ya no está`, `${c.ruta} sigue ahí`)
      case 'cwd':
        return res(enCarpeta(estado, c.ruta), `Estás en ${rutaTexto(estado.vfs.cwd)}`, `Estás en ${rutaTexto(estado.vfs.cwd)} y tienes que acabar en ${rutaTexto(resolver(HOME, c.ruta))}`)
      case 'contenido':
        return revisarContenido(estado, c.ruta, c.espera)
      case 'salida':
        return res(salidas.join('\n').includes(c.espera), `La terminal ha mostrado ${c.espera}`, `La terminal todavía no ha mostrado ${c.espera}: escribe el comando que lo enseña`)
      case 'comando': {
        const patron = new RegExp(c.patron, 'i')
        return res(escrito(estado, patron) !== undefined, c.ok ?? 'Has usado el comando correcto', c.mal ?? 'Te falta un comando: mira el enunciado')
      }
      case 'abiertoEnCode': {
        const pedida = rutaTexto(resolver(HOME, c.ruta))
        const abierta = estado.abiertoEnCode
        return res(abierta?.toLowerCase() === pedida.toLowerCase(), `VS Code ha abierto ${pedida}`, abierta ? `VS Code ha abierto ${abierta}, y tenía que abrir ${pedida}` : 'Todavía no has abierto VS Code')
      }
      case 'noComando': {
        const patron = new RegExp(c.patron, 'i')
        const comando = escrito(estado, patron)
        return comando ? { ok: false, texto: c.mal, comando } : { ok: true, texto: c.ok }
      }
      case 'usa':
        return res(estado.historial.some((l) => l.includes(c.que)), c.ok ?? `Usas ${c.que}`, c.mal ?? `Te falta usar ${c.que}`)
      case 'plantillaReact':
        // La terminal solo crea proyectos de React, así que basta con que se haya creado uno (con --template o con las preguntas).
        return res(estado.proyectosCreados.length > 0, 'Has elegido la plantilla de React', 'Te falta elegir la plantilla de React: con --template react o escribiendo React cuando Vite pregunte')
      case 'nombreProyecto': {
        const r = revisarNombre(estado, c.relacionadoCon)
        const comando = r.ok ? undefined : comandoCrearVite(estado.historial)
        return comando ? { ...r, comando } : r
      }
      default:
        return { ok: false, texto: `Comprobación ${c.tipo} no disponible en la terminal` }
    }
  })
}
