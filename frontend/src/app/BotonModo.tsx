// Botón para cambiar entre modo noche (espacio) y modo día (cuaderno).
import { useAjustes } from '../store/ajustesStore'

export function BotonModo() {
  const modo = useAjustes((s) => s.modo)
  const alternarModo = useAjustes((s) => s.alternarModo)
  const texto = modo === 'noche' ? '☀ Modo día' : '☾ Modo noche'
  return (
    <button type="button" onClick={alternarModo} className="enlace-nav min-h-11 cursor-pointer border border-chip bg-panel px-4 text-sm font-medium text-texto">
      {texto}
    </button>
  )
}
