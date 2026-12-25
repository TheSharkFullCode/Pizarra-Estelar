// Editor de código (CodeMirror): varias líneas, Tab, deshacer, cierre de paréntesis y colores.
import { EditorState } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { useEffect, useRef } from 'react'
import type { Lenguaje } from '../../../types/temario'
import { extensionesEditor, HUECO, marcarFallo } from './extensiones'

/** Dónde empieza el cursor: el hueco elegido, la línea vacía que espera el código o el final. */
function seleccionInicial(codigo: string): { anchor: number; head?: number } {
  const hueco = codigo.indexOf(HUECO)
  if (hueco >= 0) return { anchor: hueco, head: hueco + HUECO.length }
  const vacia = /^[ ]{2,}$/m.exec(codigo)
  return { anchor: vacia ? vacia.index + vacia[0].length : codigo.length }
}

interface EditorProps {
  lenguaje: Exclude<Lenguaje, 'terminal'>
  /** Código con el que empieza. Para cargar otro, se cambia la key del componente. */
  inicial: string
  alCambiar: (codigo: string) => void
  alComprobar: () => void
  lineaFallo?: number
}

export function Editor({ lenguaje, inicial, alCambiar, alComprobar, lineaFallo }: EditorProps) {
  const caja = useRef<HTMLDivElement>(null)
  const vista = useRef<EditorView | null>(null)
  // El editor se crea una vez; así siempre llama a las funciones más recientes.
  const avisos = useRef({ alCambiar, alComprobar })
  useEffect(() => { avisos.current = { alCambiar, alComprobar } })
  const arranque = useRef({ lenguaje, inicial })

  useEffect(() => {
    if (!caja.current) return
    const { lenguaje: idioma, inicial: codigo } = arranque.current
    const editor = new EditorView({
      parent: caja.current,
      state: EditorState.create({
        doc: codigo,
        selection: seleccionInicial(codigo),
        extensions: [
          extensionesEditor(idioma, () => avisos.current.alComprobar()),
          EditorView.updateListener.of((u) => { if (u.docChanged) avisos.current.alCambiar(u.state.doc.toString()) }),
        ],
      }),
    })
    vista.current = editor
    editor.focus()
    return () => {
      editor.destroy()
      vista.current = null
    }
  }, [])

  useEffect(() => {
    vista.current?.dispatch({ effects: marcarFallo.of(lineaFallo ?? null) })
  }, [lineaFallo])

  return <div ref={caja} className="h-full min-h-0 overflow-hidden" />
}
