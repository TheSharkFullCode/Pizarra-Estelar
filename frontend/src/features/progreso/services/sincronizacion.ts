// Une el progreso del navegador con el de la nube y sube lo que la nube no tiene.
import { cambiados, fusionarProgreso, progresoDePartida } from '../../../lib/sincronizar'
import type { Progreso } from '../../../types/progreso'
import { cargarProgreso, guardarRegistros } from './progresoNube'

interface Local { progreso: Progreso; dueno: string | null }

/** Devuelve el progreso unido; antes de devolverlo, sube a la nube lo que solo estaba en el navegador. */
export async function sincronizarConNube(local: Local, usuarioId: string, aplicar: (unido: Progreso) => void): Promise<void> {
  const nube = await cargarProgreso()
  const unido = fusionarProgreso(progresoDePartida(local.progreso, local.dueno, usuarioId), nube)
  aplicar(unido)
  await guardarRegistros(unido, cambiados(nube, unido))
}
