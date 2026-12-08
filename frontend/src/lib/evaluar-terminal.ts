// Corrige los ejercicios de terminal mirando el sistema de archivos, el historial y todo lo que ha mostrado la terminal en la sesión.
import type { Comprobacion } from '../types/temario'
import type { ResultadoComprobacion } from '../types/evaluacion'
import { revisarNombreProyecto, sugerirNombre } from './nombre-proyecto'
import type { EstadoTerminal } from './terminal'
import { HOME, obtener, resolver, rutaTexto } from './vfs'

/** salidas: todas las líneas que ha mostrado la terminal desde que se abrió o se reinició (clear no las borra). */
export interface SesionTerminal { estado: EstadoTerminal; salidas: string[] }

const res = (ok: boolean, bien: string, mal: string): ResultadoComprobacion => ({ ok, texto: ok ? bien : mal })

/** Busca la ruta desde la carpeta personal y, si no está, desde la carpeta actual. */
function buscar(estado: EstadoTerminal, ruta: string) {
  return obtener(estado.vfs, resolver(HOME, ruta)) ?? obtener(estado.vfs, resolver(estado.vfs.cwd, ruta))
}

function revisarNombre(estado: EstadoTerminal, relacionadoCon: string[]): ResultadoComprobacion {
  const nombre = estado.proyectosCreados.at(-1)
  if (!nombre) return { ok: false, texto: 'Todavía no has creado ningún proyecto con npm create vite@latest' }
  const { relacionado, formatoValido } = revisarNombreProyecto(nombre, relacionadoCon)
  if (!formatoValido) return { ok: false, texto: `"${nombre}" no vale para npm: solo minúsculas, números y guiones (ej. ${sugerirNombre(nombre)})` }
  return res(relacionado, `Buen nombre: "${nombre}" dice de qué va el proyecto`, `"${nombre}" no recuerda al encargo. Piensa un nombre que diga de qué va`)
}

export function evaluarTerminal(sesion: SesionTerminal, comprobaciones: Comprobacion[]): ResultadoComprobacion[] {
  const { estado, salidas } = sesion
  return comprobaciones.map((c) => {
    switch (c.tipo) {
      case 'existe': {
        const nodo = buscar(estado, c.ruta)
        const ok = nodo?.tipo === c.es
        return res(ok, `Existe ${c.es === 'carpeta' ? 'la carpeta' : 'el archivo'} ${c.ruta}`, nodo ? `${c.ruta} existe, pero no es ${c.es === 'carpeta' ? 'una carpeta' : 'un archivo'}` : `No encuentro ${c.ruta}`)
      }
      case 'noExiste':
        return res(!buscar(estado, c.ruta), `${c.ruta} ya no está`, `${c.ruta} sigue ahí`)
      case 'cwd':
        return res(rutaTexto(estado.vfs.cwd) === c.ruta, `Estás en ${c.ruta}`, `Estás en ${rutaTexto(estado.vfs.cwd)} y tienes que acabar en ${c.ruta}`)
      case 'contenido': {
        const nodo = buscar(estado, c.ruta)
        const ok = nodo?.tipo === 'archivo' && nodo.contenido === c.espera
        return res(ok, `${c.ruta} tiene el texto correcto`, `${c.ruta} debería contener "${c.espera}"`)
      }
      case 'salida':
        return res(salidas.join('\n').includes(c.espera), `La terminal ha mostrado ${c.espera}`, `La terminal todavía no ha mostrado ${c.espera}: escribe el comando que lo enseña`)
      case 'comando': {
        const patron = new RegExp(c.patron)
        return res(estado.historial.some((linea) => patron.test(linea)), c.ok ?? 'Has usado el comando correcto', c.mal ?? 'Te falta un comando: mira el enunciado')
      }
      case 'usa':
        return res(estado.historial.some((l) => l.includes(c.que)), c.ok ?? `Usas ${c.que}`, c.mal ?? `Te falta usar ${c.que}`)
      case 'plantillaReact':
        // La terminal solo crea proyectos de React, así que basta con que se haya creado uno (con --template o con las preguntas).
        return res(estado.proyectosCreados.length > 0, 'Has elegido la plantilla de React', 'Te falta elegir la plantilla de React: con --template react o escribiendo React cuando Vite pregunte')
      case 'nombreProyecto':
        return revisarNombre(estado, c.relacionadoCon)
      default:
        return { ok: false, texto: `Comprobación ${c.tipo} no disponible en la terminal` }
    }
  })
}
