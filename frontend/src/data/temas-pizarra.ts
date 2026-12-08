// Temas de color de la pizarra: nombre visible, variables de variables.css que usa cada uno
// y la clase de global.css que fija sus colores de texto (Holo cian sigue el modo día/noche).
import type { TemaPizarra } from '../types/ajustes'

export interface DatosTemaPizarra { id: TemaPizarra; nombre: string; fondo: string; acento: string; clase: string }

export const TEMAS_PIZARRA: DatosTemaPizarra[] = [
  { id: 'holo', nombre: 'Holo cian', fondo: 'var(--pizarra-holo)', acento: 'var(--pizarra-holo-acento)', clase: '' },
  { id: 'medianoche', nombre: 'Medianoche', fondo: 'var(--pizarra-medianoche)', acento: 'var(--pizarra-medianoche-acento)', clase: 'pizarra-medianoche' },
  { id: 'lavanda', nombre: 'Lavanda', fondo: 'var(--pizarra-lavanda)', acento: 'var(--pizarra-lavanda-acento)', clase: 'pizarra-lavanda' },
  { id: 'salvia', nombre: 'Salvia', fondo: 'var(--pizarra-salvia)', acento: 'var(--pizarra-salvia-acento)', clase: 'pizarra-salvia' },
]
