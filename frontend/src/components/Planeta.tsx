// Un mundo del mapa: su ilustración o, si no está, un planeta dibujado con los colores del lenguaje. El anillo es el progreso.
import { Ilustracion } from './Ilustracion'
import { LogoSeccion } from './LogoSeccion'

const RADIO = 47
const VUELTA = 2 * Math.PI * RADIO

export function Planeta({ mundo, porcentaje, tamano = 132 }: { mundo: string; porcentaje: number; tamano?: number }) {
  return (
    <span className={`planeta planeta-${mundo}`} style={{ width: tamano, height: tamano }} aria-hidden="true">
      <span className="planeta-cuerpo">
        <Ilustracion nombre={`mundo-${mundo}`} className="h-full w-full object-cover" sustituto={<><i className="planeta-franja" /><i className="planeta-franja planeta-franja-2" /><LogoSeccion id={mundo} tamano={Math.round(tamano * 0.4)} /></>} />
      </span>
      <svg viewBox="0 0 100 100" className="planeta-anillo">
        <circle cx="50" cy="50" r={RADIO} />
        <circle cx="50" cy="50" r={RADIO} className="planeta-anillo-hecho" strokeDasharray={`${(porcentaje / 100) * VUELTA} ${VUELTA}`} />
      </svg>
    </span>
  )
}
