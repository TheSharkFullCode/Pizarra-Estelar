// Carga las imágenes de ejemplo de HTML como data:, solo si el código usa alguna.
import { useEffect, useState } from 'react'
import { FOTOS } from '../../../lib/fotos-previa'

async function comoTexto(url: string): Promise<string> {
  const respuesta = await fetch(url)
  if (!respuesta.ok) throw new Error(url)
  const archivo = await respuesta.blob()
  return new Promise((bien, mal) => {
    const lector = new FileReader()
    lector.onload = () => bien(String(lector.result))
    lector.onerror = () => mal(lector.error)
    lector.readAsDataURL(archivo)
  })
}

export function useFotos(codigo: string): Record<string, string> {
  const [cargadas, setCargadas] = useState<Record<string, string>>({})
  const falta = Object.keys(FOTOS).find((n) => codigo.includes(n) && !(n in cargadas))
  useEffect(() => {
    if (!falta) return
    let activo = true
    const guardar = (dato: string) => activo && setCargadas((c) => ({ ...c, [falta]: dato }))
    comoTexto(FOTOS[falta]!).then(guardar, () => guardar(''))
    return () => { activo = false }
  }, [falta])
  return cargadas
}
