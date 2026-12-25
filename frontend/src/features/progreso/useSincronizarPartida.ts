// Mantiene la partida igual en el navegador y en la nube: al entrar la une y, con cada cambio, la vuelve a unir y la sube.
import { useEffect } from 'react'
import { usePartida } from '../../store/partidaStore'
import { CLAVES } from '../../store/persistencia'
import { useSesion } from '../../store/sesionStore'
import { igualarConNube } from './partidaNube'

const ESPERA_MS = 700
/** Si falla, se reintenta solo, cada vez con más calma. */
const REINTENTOS_MS = [4_000, 15_000, 60_000]

export function useSincronizarPartida() {
  const usuarioId = useSesion((s) => s.usuario?.id)
  const intento = useSesion((s) => s.intento)

  // Dos pestañas abiertas: cada una une lo que guarda la otra.
  useEffect(() => {
    const otraPestana = (e: StorageEvent) => { if (e.key === CLAVES.partida && e.newValue) usePartida.getState().unirPestana(e.newValue) }
    window.addEventListener('storage', otraPestana)
    return () => window.removeEventListener('storage', otraPestana)
  }, [])

  useEffect(() => {
    if (!usuarioId) return
    const avisar = useSesion.getState().setEstadoNube
    let activo = true
    let subiendo = false
    let fallidos = 0
    let espera: number | undefined

    const programar = (ms: number) => {
      window.clearTimeout(espera)
      espera = window.setTimeout(() => void sincronizar(), ms)
    }
    /** Si llega un cambio mientras se sube, repite al acabar: nada se queda sin subir. */
    async function sincronizar() {
      if (subiendo || !usuarioId) return
      subiendo = true
      avisar('sincronizando')
      try {
        let subidos: number
        do {
          subidos = usePartida.getState().cambios
          await igualarConNube(usuarioId)
        } while (activo && usePartida.getState().cambios !== subidos)
        fallidos = 0
        if (activo) avisar('al-dia')
      } catch {
        if (activo) {
          avisar('error')
          programar(REINTENTOS_MS[Math.min(fallidos++, REINTENTOS_MS.length - 1)]!)
        }
      } finally {
        subiendo = false
      }
    }

    const dejarDeEscuchar = usePartida.subscribe((ahora, antes) => { if (ahora.cambios !== antes.cambios && !subiendo) programar(ESPERA_MS) })
    // Al volver a la pestaña se trae lo que hayas hecho en otro dispositivo.
    const alVolver = () => { if (document.visibilityState === 'visible') void sincronizar() }
    window.addEventListener('online', alVolver)
    document.addEventListener('visibilitychange', alVolver)
    void sincronizar()
    return () => {
      activo = false
      window.clearTimeout(espera)
      dejarDeEscuchar()
      window.removeEventListener('online', alVolver)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [usuarioId, intento])
}
