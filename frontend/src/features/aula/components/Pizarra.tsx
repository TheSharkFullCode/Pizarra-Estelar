// La pizarra de color: líneas numeradas con colores de sintaxis. Clic en una línea = editarla.
import type { ReactNode } from 'react'
import { LineaCodigo } from '../../../components/LineaCodigo'
import { TEMAS_PIZARRA } from '../../../data/temas-pizarra'
import { useAjustes } from '../../../store/ajustesStore'

export interface LineaPizarra { texto: string; tipo: 'codigo' | 'comando' | 'salida' }

interface PizarraProps {
  titulo: string
  lineas: LineaPizarra[]
  vacia: string
  editando?: number | null
  onEditar?: (indice: number) => void
  /** Líneas (empiezan en 0) donde el profesor señala un fallo. */
  conFallo?: number[]
  children?: ReactNode
}

export function Pizarra({ titulo, lineas, vacia, editando = null, onEditar, conFallo = [], children }: PizarraProps) {
  const temaId = useAjustes((s) => s.temaPizarra)
  const tema = TEMAS_PIZARRA.find((t) => t.id === temaId) ?? TEMAS_PIZARRA[0]
  return (
    <div className="hud" style={{ padding: 'var(--grosor-borde-pizarra)', background: tema?.acento }}>
      <section aria-label={titulo} className={`hud ${tema?.clase ?? ''} flex min-h-72 flex-col gap-2 px-6 py-5 font-codigo text-pizarra-codigo leading-[1.8]`} style={{ background: tema?.fondo }}>
        <div className="flex items-center justify-between font-titulo text-pequeno tracking-hud-ancho text-pizarra-suave">
          <span>{titulo}</span>
          <span className="parpadeo" style={{ color: tema?.acento }}>● EN DIRECTO</span>
        </div>
        {children ?? (lineas.length === 0 ? <p className="m-0 text-pizarra-suave">{vacia}</p> : (
          <ol className="m-0 list-none p-0">
            {lineas.map((linea, i) => (
              <li key={i} className={`flex gap-4 ${conFallo.includes(i) ? 'linea-fallo' : ''}`}>
                <span aria-hidden="true" className="w-6 shrink-0 text-right text-pizarra-suave">{i + 1}</span>
                {onEditar && linea.tipo === 'codigo' ? (
                  <button type="button" onClick={() => onEditar(i)} aria-label={`Editar línea ${i + 1}`} className={`flex-1 cursor-text rounded border-0 bg-transparent p-0 text-left font-codigo text-pizarra-codigo leading-[1.8] ${editando === i ? 'outline outline-1' : ''}`} style={{ outlineColor: tema?.acento }}>
                    <LineaCodigo texto={linea.texto} />
                  </button>
                ) : (
                  <span className={`flex-1 ${linea.tipo === 'salida' ? 'text-pizarra-suave' : ''}`}>
                    {linea.tipo === 'salida' ? linea.texto : <LineaCodigo texto={linea.texto} />}
                  </span>
                )}
                {conFallo.includes(i) ? <span role="img" aria-label="Aquí está el fallo" className="aviso-fallo shrink-0 self-center">⚠️</span> : null}
              </li>
            ))}
          </ol>
        ))}
      </section>
    </div>
  )
}
