// En la cabecera: dónde se guarda el progreso y el botón para salir.
import { cerrarSesion } from '../features/auth/services/auth'
import { useSesion } from '../store/sesionStore'
import type { EstadoNube } from '../types/sesion'

const TEXTOS_NUBE: Record<EstadoNube, string> = {
  local: '💾 Guardado en este navegador',
  sincronizando: '☁️ Guardando…',
  'al-dia': '☁️ Guardado en la nube',
  error: '⚠️ No se pudo guardar en la nube: se guarda en este navegador',
}

export function EstadoSesion() {
  const usuario = useSesion((s) => s.usuario)
  const estadoNube = useSesion((s) => s.estadoNube)
  const reintentar = useSesion((s) => s.reintentar)
  if (!usuario) return null
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-suave">
      <span role="status" className="text-sm font-semibold text-fuerte">{TEXTOS_NUBE[estadoNube]}</span>
      {estadoNube === 'error' ? (
        <button type="button" onClick={reintentar} className="enlace-nav min-h-11 cursor-pointer border border-chip bg-transparent px-4 text-acento">Reintentar</button>
      ) : null}
      <button type="button" onClick={() => void cerrarSesion()} className="boton-salir" title={`Cerrar la sesión de ${usuario.email}`}>
        <span className="boton-salir-texto">🚪 Salir</span>
        <span className="boton-salir-correo">{usuario.email}</span>
      </button>
    </div>
  )
}
