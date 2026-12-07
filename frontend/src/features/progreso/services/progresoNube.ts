// Lee y guarda el progreso en la tabla pizarra_progreso de Supabase.
import { filaARegistro, registroAFila, soloValidos, type FilaProgreso } from '../../../lib/sincronizar'
import { PROGRESO_VACIO, type Progreso } from '../../../types/progreso'
import { supabase } from '../../auth/services/clienteSupabase'

const TABLA = 'pizarra_progreso'
const COLUMNAS = 'ejercicio_id, estado, nivel_repaso, proximo_repaso, actualizado'

export async function cargarProgreso(): Promise<Progreso> {
  if (!supabase) return PROGRESO_VACIO
  const { data, error } = await supabase.from(TABLA).select(COLUMNAS)
  if (error) throw new Error(error.message)
  const ejercicios: Progreso['ejercicios'] = {}
  for (const fila of (data ?? []) as FilaProgreso[]) {
    const registro = filaARegistro(fila)
    if (registro) ejercicios[fila.ejercicio_id] = registro
  }
  return { version: 1, ejercicios }
}

export async function guardarRegistros(progreso: Progreso, ids: string[]): Promise<void> {
  if (!supabase || !ids.length) return
  const validos = soloValidos(progreso)
  const filas = ids.flatMap((id) => {
    const registro = validos.ejercicios[id]
    return registro ? [registroAFila(id, registro)] : []
  })
  if (!filas.length) return
  const { error } = await supabase.from(TABLA).upsert(filas, { onConflict: 'user_id,ejercicio_id' })
  if (error) throw new Error(error.message)
}
