// Vidas del ejercicio: un corazón por intento; el que se pierde se rompe.
import { MAX_INTENTOS } from '../../../data/textos'

export function Corazones({ fallos }: { fallos: number }) {
  const vivas = Math.max(0, MAX_INTENTOS - fallos)
  return (
    <div role="img" aria-label={`Vidas: ${vivas} de ${MAX_INTENTOS}. Intentos usados: ${fallos} de ${MAX_INTENTOS}`} className="flex items-center gap-1.5 text-sm text-suave">
      <span className="mr-1">Vidas</span>
      {Array.from({ length: MAX_INTENTOS }, (_, i) => {
        const perdida = i >= vivas
        return <span key={`${i}-${perdida}`} className={`corazon ${perdida ? 'corazon-roto' : 'corazon-vivo'}`}>{perdida ? '🖤' : '❤️'}</span>
      })}
    </div>
  )
}
