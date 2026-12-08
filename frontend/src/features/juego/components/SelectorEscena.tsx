// Botones para elegir la escena del aula: Auto (cambia sola) o una fija.
import { ESCENAS } from '../../../data/escenas'
import { useAjustes } from '../../../store/ajustesStore'
import type { EleccionEscena } from '../../../types/ajustes'

const OPCIONES: { id: EleccionEscena; emoji: string; nombre: string }[] = [{ id: 'auto', emoji: '✨', nombre: 'Auto' }, ...ESCENAS]

export function SelectorEscena() {
  const actual = useAjustes((s) => s.escena)
  const elegir = useAjustes((s) => s.elegirEscena)
  return (
    <div role="group" aria-label="Escena del aula" className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-suave">🎬 Escena</span>
      {OPCIONES.map((o) => (
        <button key={o.id} type="button" onClick={() => elegir(o.id)} aria-pressed={actual === o.id} title={o.nombre} aria-label={o.nombre}
          className={`boton-escena ${o.id === 'auto' ? 'px-3 text-xs font-semibold' : 'w-11 text-lg'}`}>
          <span aria-hidden="true">{o.emoji}</span>{o.id === 'auto' ? ' Auto' : null}
        </button>
      ))}
    </div>
  )
}
