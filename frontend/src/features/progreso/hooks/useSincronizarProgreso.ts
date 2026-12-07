// Al entrar (o al reintentar): une el progreso con la nube. Después, sube cada cambio.
import { useEffect } from 'react'
import { cambiados } from '../../../lib/sincronizar'
import { useProgreso } from '../../../store/progresoStore'
import { useSesion } from '../../../store/sesionStore'
import { guardarRegistros } from '../services/progresoNube'
import { sincronizarConNube } from '../services/sincronizacion'

/** Reintenta solo si hubo un fallo: al volver la conexión o al volver a la pestaña. */
function useReintentoAutomatico() {
  const reintentar = useSesion((s) => s.reintentar)
  useEffect(() => {
    const siHayError = () => {
      if (useSesion.getState().estadoNube === 'error') reintentar()
    }
    window.addEventListener('online', siHayError)
    window.addEventListener('focus', siHayError)
    return () => {
      window.removeEventListener('online', siHayError)
      window.removeEventListener('focus', siHayError)
    }
  }, [reintentar])
}

export function useSincronizarProgreso() {
  const usuarioId = useSesion((s) => s.usuario?.id)
  const intento = useSesion((s) => s.intento)
  const setEstadoNube = useSesion((s) => s.setEstadoNube)
  useReintentoAutomatico()

  useEffect(() => {
    if (!usuarioId) return
    let activo = true
    let listo = false
    // Tras un fallo, el estado se queda en "error" hasta el siguiente reintento (que vuelve a unir todo).
    const fallo = () => activo && setEstadoNube('error')
    const dejarDeEscuchar = useProgreso.subscribe((estado, anterior) => {
      const ids = listo ? cambiados(anterior.progreso, estado.progreso) : []
      if (!ids.length) return
      setEstadoNube('sincronizando')
      guardarRegistros(estado.progreso, ids).then(() => activo && useSesion.getState().estadoNube !== 'error' && setEstadoNube('al-dia')).catch(fallo)
    })
    sincronizarConNube(useProgreso.getState(), usuarioId, (unido) => useProgreso.getState().reemplazar(unido, usuarioId))
      .then(() => activo && setEstadoNube('al-dia'))
      .catch(fallo)
      .finally(() => { listo = true })
    return () => {
      activo = false
      dejarDeEscuchar()
    }
  }, [usuarioId, intento, setEstadoNube])
}
