// Simula npm en la terminal del aula: create vite (con o sin preguntas), install y run dev/build.
import { archivosPlantillaVite, FRAMEWORKS_VITE, PUERTO_VITE, VARIANTES_REACT } from '../data/plantilla-vite'
import type { EstadoTerminal } from './terminal'
import { sugerirNombre as aPaquete } from './nombre-proyecto'
import { crearCarpeta, escribirArchivo, obtener, resolver, rutaTexto } from './vfs'

export interface PreguntaVite { paso: 'framework' | 'variante'; nombre: string }

export const VERSION_NPM = '10.9.0'
const PAQUETES_INSTALADOS = 152

function crearProyecto(estado: EstadoTerminal, nombre: string, conTypeScript: boolean): string[] {
  const carpeta = resolver(estado.vfs.cwd, nombre)
  if (obtener(estado.vfs, carpeta)) return [`La carpeta '${nombre}' ya existe.`]
  crearCarpeta(estado.vfs, carpeta, 'vale')
  for (const [ruta, contenido] of Object.entries(archivosPlantillaVite(aPaquete(nombre), conTypeScript))) {
    const partes = [...carpeta, ...ruta.split('/')]
    crearCarpeta(estado.vfs, partes.slice(0, -1), 'vale')
    escribirArchivo(estado.vfs, partes, contenido, 'reemplazar')
  }
  estado.proyectosCreados.push(nombre)
  const aviso = aPaquete(nombre) !== nombre ? [`◇ Package name: ${aPaquete(nombre)}  (npm solo acepta minúsculas y guiones)`] : []
  return [...aviso, `Scaffolding project in ${rutaTexto(carpeta)}...`, 'Done. Now run:', `  cd ${nombre}`, '  npm install', '  npm run dev']
}

function crearConVite(estado: EstadoTerminal, args: string[]): string[] {
  const nombre = args.find((a, i) => i > 0 && !a.startsWith('-') && args[i - 1] !== '--template')
  if (!nombre) return ['Escribe el nombre del proyecto: npm create vite@latest <nombre>']
  const plantilla = args[args.indexOf('--template') + 1]
  if (args.includes('--template') && plantilla) {
    if (plantilla !== 'react' && plantilla !== 'react-ts') return [`Esta terminal solo tiene las plantillas react y react-ts.`]
    return crearProyecto(estado, nombre, plantilla === 'react-ts')
  }
  estado.pregunta = { paso: 'framework', nombre }
  return ['◆ Select a framework:', `  ${FRAMEWORKS_VITE.join(' · ')}`, '  (escribe React)']
}

/** Procesa la respuesta a una pregunta de create-vite. */
export function responderPregunta(estado: EstadoTerminal, respuesta: string): string[] {
  const pregunta = estado.pregunta
  if (!pregunta) return []
  const elegido = respuesta.trim().toLowerCase()
  if (pregunta.paso === 'framework') {
    if (elegido !== 'react') return ['En este ejercicio usamos React. Escribe React.']
    estado.pregunta = { paso: 'variante', nombre: pregunta.nombre }
    return ['◇ Select a framework: React', '◆ Select a variant:', `  ${VARIANTES_REACT.join(' · ')}`]
  }
  if (elegido !== 'javascript' && elegido !== 'typescript') return ['Escribe JavaScript o TypeScript.']
  estado.pregunta = null
  return [`◇ Select a variant: ${elegido === 'typescript' ? 'TypeScript' : 'JavaScript'}`, ...crearProyecto(estado, pregunta.nombre, elegido === 'typescript')]
}

function enProyecto(estado: EstadoTerminal): boolean {
  return obtener(estado.vfs, [...estado.vfs.cwd, 'package.json'])?.tipo === 'archivo'
}

const SIN_PACKAGE = ['npm error enoent Could not read package.json', 'Entra primero en la carpeta del proyecto (cd nombre).']

export function ejecutarNpm(estado: EstadoTerminal, args: string[]): string[] {
  const [orden, ...resto] = args
  if (orden === '-v' || orden === '--version') return [VERSION_NPM]
  if (orden === 'create' && (resto[0] ?? '').startsWith('vite')) return crearConVite(estado, resto)
  if (orden === 'install' || orden === 'i') {
    if (!enProyecto(estado)) return SIN_PACKAGE
    crearCarpeta(estado.vfs, [...estado.vfs.cwd, 'node_modules'], 'vale')
    return [`added ${PAQUETES_INSTALADOS} packages in 3s`]
  }
  if (orden === 'run') {
    if (!enProyecto(estado)) return SIN_PACKAGE
    if (!obtener(estado.vfs, [...estado.vfs.cwd, 'node_modules'])) return ["'vite' no se reconoce como un comando interno o externo.", 'Te falta instalar los paquetes: npm install']
    if (resto[0] === 'dev') return ['VITE v8.4.1  ready in 412 ms', `➜  Local:   http://localhost:${PUERTO_VITE}/`]
    if (resto[0] === 'build') {
      crearCarpeta(estado.vfs, [...estado.vfs.cwd, 'dist'], 'vale')
      return ['vite v8.4.1 building for production...', '✓ built in 1.2s']
    }
    return [`npm error Missing script: "${resto[0] ?? ''}"`]
  }
  return ['Aquí están disponibles: npm -v, npm create vite@latest, npm install y npm run dev/build']
}
