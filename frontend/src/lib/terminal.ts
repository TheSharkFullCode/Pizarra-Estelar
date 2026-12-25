// Terminal PowerShell simulada: ejecuta una línea y devuelve el nuevo estado y lo que imprime.
import { partirLinea } from './argumentos'
import { ejecutarOrden } from './comandos-powershell'
import { responderPregunta, type PreguntaVite } from './npm-simulado'
import { crearVfs, rutaTexto, type Vfs } from './vfs'

export interface EstadoTerminal {
  vfs: Vfs
  historial: string[]
  proyectosCreados: string[]
  pregunta: PreguntaVite | null
  /** Cada orden por separado y sin comillas, aunque se escriban varias en una línea. */
  ordenes: string[]
  /** La última orden ha dado error: && no sigue. */
  fallo: boolean
  /** Última carpeta abierta con code . */
  abiertoEnCode: string | null
}

/** Respuestas que cancelan una pregunta de create-vite (como Ctrl+C). */
const CANCELAR = ['q', '^c', 'ctrl+c', 'cancelar']

export const crearTerminal = (rutasIniciales: string[] = []): EstadoTerminal =>
  ({ vfs: crearVfs(rutasIniciales), historial: [], proyectosCreados: [], pregunta: null, ordenes: [], fallo: false, abiertoEnCode: null })

/** Lo que se ve antes del cursor: PS C:\Users\Oscar> */
export const indicador = (estado: EstadoTerminal): string => (estado.pregunta ? '?' : `PS ${rutaTexto(estado.vfs.cwd)}>`)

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
  const salida: string[] = []
  for (const orden of partirLinea(texto)) {
    if (orden.siVaBien && nuevo.fallo) continue
    nuevo.fallo = false
    nuevo.ordenes.push([orden.nombre, ...orden.palabras].join(' '))
    salida.push(...ejecutarOrden(nuevo, orden))
  }
  return { estado: nuevo, salida }
}
