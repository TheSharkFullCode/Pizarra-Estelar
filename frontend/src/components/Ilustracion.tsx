// Pinta una ilustración por su nombre o, si todavía no existe, lo que se le pase como sustituto.
import type { ReactNode } from 'react'
import { IMAGENES_LISTAS } from '../data/imagenes'

interface IlustracionProps { nombre: string; alt?: string; className?: string; sustituto: ReactNode }

/** Anchos (px) de las copias pequeñas y redondas de los temas, para pantallas normales y de más densidad. */
const MINIS = [[112, '1x'], [168, '1.5x'], [224, '2x']] as const

/** La ilustración de un tema en su círculo: usa copias casi al tamaño en que se ve, para que salga nítida. */
export function IlustracionMini({ nombre, sustituto }: Pick<IlustracionProps, 'nombre' | 'sustituto'>) {
  if (!IMAGENES_LISTAS.has(nombre)) return sustituto
  const ruta = (ancho: number) => `/img/mini/${nombre}-${ancho}.webp`
  return <img src={ruta(224)} srcSet={MINIS.map(([a, x]) => `${ruta(a)} ${x}`).join(', ')} alt="" decoding="async" className="h-full w-full object-cover" />
}

export function Ilustracion({ nombre, alt = '', className = '', sustituto }: IlustracionProps) {
  if (!IMAGENES_LISTAS.has(nombre)) return sustituto
  return <img src={`/img/${nombre}.webp`} alt={alt} loading="lazy" decoding="async" className={className} />
}
