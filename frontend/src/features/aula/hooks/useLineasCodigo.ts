// Líneas de código del alumno en la pizarra: añadir, editar una línea y borrar la última.
import { useState } from 'react'

export function useLineasCodigo(codigoInicial: string | undefined) {
  const iniciales = () => (codigoInicial ? codigoInicial.replace(/\n$/, '').split('\n') : [])
  const [lineas, setLineas] = useState<string[]>(iniciales)
  const [editando, setEditando] = useState<number | null>(null)

  /** Añade la línea, o sustituye la que se está editando. */
  const guardar = (texto: string) => {
    if (editando !== null) setLineas((ls) => ls.map((l, i) => (i === editando ? texto : l)))
    else setLineas((ls) => [...ls, texto])
    setEditando(null)
  }

  const borrarUltima = () => {
    setEditando(null)
    setLineas((ls) => ls.slice(0, -1))
  }

  const reiniciar = () => {
    setEditando(null)
    setLineas(iniciales())
  }

  return { lineas, editando, setEditando, guardar, borrarUltima, reiniciar }
}
