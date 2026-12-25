// Nova, el robot profesor. Cambia de cara según lo que pasa. Usa su ilustración si está; si no, este dibujo.
import { IMAGENES_LISTAS } from '../data/imagenes'
import { Ilustracion } from './Ilustracion'

export type AnimoNova = 'saluda' | 'explica' | 'pista' | 'animo' | 'celebra' | 'duerme'

const OJOS: Record<AnimoNova, string> = {
  saluda: 'M22 31v5M42 31v5', explica: 'M22 31v5M42 31v5', pista: 'M19 34h6M42 31v5',
  animo: 'M22 32v4M42 32v4', celebra: 'M18 35q4-6 8 0M38 35q4-6 8 0', duerme: 'M18 34q4 4 8 0M38 34q4 4 8 0',
}
const BOCA: Record<AnimoNova, string> = {
  saluda: 'M27 42q5 4 10 0', explica: 'M27 42h10', pista: 'M27 42q5 4 10 0', animo: 'M28 43q4 2 8 0', celebra: 'M25 41q7 8 14 0z', duerme: 'M30 43h4',
}

export function Nova({ animo, tamano = 64 }: { animo: AnimoNova; tamano?: number }) {
  return (
    <span className={`nova nova-${animo}`} style={{ width: tamano, height: tamano }} aria-hidden="true">
      <Ilustracion nombre={IMAGENES_LISTAS.has(`profesor-${animo}`) ? `profesor-${animo}` : 'profesor-saluda'} className="h-full w-full object-contain" sustituto={
        <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none">
          <path d="M32 14V7" stroke="var(--violeta)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="5.5" r="4" fill="var(--oro)" />
          <rect x="3" y="28" width="7" height="14" rx="3.5" fill="var(--violeta)" /><rect x="54" y="28" width="7" height="14" rx="3.5" fill="var(--violeta)" />
          <rect x="8" y="14" width="48" height="42" rx="17" fill="#f1f3ff" />
          <rect x="13" y="22" width="38" height="28" rx="12" fill="#101736" />
          <path d={OJOS[animo]} stroke="var(--cian)" strokeWidth="4.5" strokeLinecap="round" />
          <path d={BOCA[animo]} stroke="var(--cian)" strokeWidth="2.5" strokeLinecap="round" fill={animo === 'celebra' ? 'var(--cian)' : 'none'} />
          <path d="M16 57q16 7 32 0" stroke="var(--magenta)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      } />
    </span>
  )
}
