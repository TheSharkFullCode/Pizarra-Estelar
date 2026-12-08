// Botones para elegir el color de la pizarra.
import { TEMAS_PIZARRA } from '../../../data/temas-pizarra'
import { useAjustes } from '../../../store/ajustesStore'

export function SelectorPizarra() {
  const actual = useAjustes((s) => s.temaPizarra)
  const elegir = useAjustes((s) => s.elegirTemaPizarra)
  return (
    <div role="group" aria-label="Color de la pizarra" className="flex flex-wrap gap-2">
      {TEMAS_PIZARRA.map((t) => (
        <button key={t.id} type="button" onClick={() => elegir(t.id)} aria-pressed={actual === t.id} className={`${t.clase} min-h-11 cursor-pointer rounded-xl px-3 text-xs font-semibold text-pizarra`} style={{ background: t.fondo, border: actual === t.id ? `2px solid ${t.acento}` : '1px solid var(--borde-chip)' }}>
          {t.nombre}
        </button>
      ))}
    </div>
  )
}
