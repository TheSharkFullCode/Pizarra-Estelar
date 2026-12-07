// Temas de color de la pizarra: nombre visible y variables de variables.css que usa cada uno.
import type { TemaPizarra } from '../types/ajustes'

export interface DatosTemaPizarra { id: TemaPizarra; nombre: string; fondo: string; acento: string }

export const TEMAS_PIZARRA: DatosTemaPizarra[] = [
  { id: 'holo', nombre: 'Holo cian', fondo: 'var(--pizarra-holo)', acento: 'var(--pizarra-holo-acento)' },
  { id: 'nebulosa', nombre: 'Nebulosa', fondo: 'var(--pizarra-nebulosa)', acento: 'var(--pizarra-nebulosa-acento)' },
  { id: 'aurora', nombre: 'Aurora', fondo: 'var(--pizarra-aurora)', acento: 'var(--pizarra-aurora-acento)' },
  { id: 'grafito', nombre: 'Grafito', fondo: 'var(--pizarra-grafito)', acento: 'var(--pizarra-grafito-acento)' },
]
