// Lee y guarda la partida en Supabase (tabla pizarra_partida, una fila por usuario).
import { leerPartida, type Partida } from '../../types/partida'
import { usePartida } from '../../store/partidaStore'
import { supabase } from '../auth/services/clienteSupabase'

const TABLA = 'pizarra_partida'

async function cargarPartida(): Promise<Partida> {
  if (!supabase) return leerPartida(null)
  const { data, error } = await supabase.from(TABLA).select('datos').maybeSingle()
  if (error) throw new Error(error.message)
  return leerPartida(data?.datos)
}

async function guardarPartida(partida: Partida, usuarioId: string): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from(TABLA).upsert({ user_id: usuarioId, datos: partida, actualizado: new Date().toISOString() }, { onConflict: 'user_id' })
  if (error) throw new Error(error.message)
}

/** Trae lo de la nube, lo une con lo de aquí y sube el resultado. */
export async function igualarConNube(usuarioId: string): Promise<void> {
  usePartida.getState().recibir(await cargarPartida(), usuarioId)
  await guardarPartida(usePartida.getState().partida, usuarioId)
}
