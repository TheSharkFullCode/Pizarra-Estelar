// Pinta una ilustración por su nombre o, si todavía no existe, lo que se le pase como sustituto.
import type { ReactNode } from 'react'
import { IMAGENES_LISTAS } from '../data/imagenes'

interface IlustracionProps { nombre: string; alt?: string; className?: string; sustituto: ReactNode }

export function Ilustracion({ nombre, alt = '', className = '', sustituto }: IlustracionProps) {
  if (!IMAGENES_LISTAS.has(nombre)) return sustituto
  return <img src={`/img/${nombre}.webp`} alt={alt} loading="lazy" decoding="async" className={className} />
}
