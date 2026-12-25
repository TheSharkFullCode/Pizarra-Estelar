// Piezas del editor: lenguaje, teclado, huecos (___) resaltados y marca de la línea que falla.
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { css } from '@codemirror/lang-css'
import { html } from '@codemirror/lang-html'
import { javascript } from '@codemirror/lang-javascript'
import { bracketMatching, indentOnInput, indentUnit } from '@codemirror/language'
import { StateEffect, StateField, type Extension } from '@codemirror/state'
import { Decoration, drawSelection, EditorView, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, MatchDecorator, ViewPlugin, type DecorationSet, type ViewUpdate } from '@codemirror/view'
import type { Lenguaje } from '../../../types/temario'
import { temaEditor } from './tema-editor'

export const HUECO = '___'

const LENGUAJES: Record<Exclude<Lenguaje, 'terminal'>, () => Extension> = {
  html: () => html(), css: () => css(), js: () => javascript(), dom: () => javascript(), react: () => javascript({ jsx: true }),
}

const buscador = new MatchDecorator({ regexp: /___/g, decoration: Decoration.mark({ class: 'cm-hueco' }) })
const huecos = ViewPlugin.fromClass(class {
  decorations: DecorationSet
  constructor(vista: EditorView) { this.decorations = buscador.createDeco(vista) }
  update(u: ViewUpdate) { this.decorations = buscador.updateDeco(u, this.decorations) }
}, { decorations: (v) => v.decorations })

/** Marca una línea (empieza en 1) o quita la marca con null. */
export const marcarFallo = StateEffect.define<number | null>()
const lineaConFallo = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update: (marcas, tr) => {
    let nuevas = tr.docChanged ? Decoration.none : marcas
    for (const e of tr.effects) if (e.is(marcarFallo)) {
      const n = e.value
      nuevas = n === null || n < 1 || n > tr.state.doc.lines ? Decoration.none : Decoration.set([Decoration.line({ class: 'cm-linea-fallo' }).range(tr.state.doc.line(n).from)])
    }
    return nuevas
  },
  provide: (campo) => EditorView.decorations.from(campo),
})

export function extensionesEditor(lenguaje: Exclude<Lenguaje, 'terminal'>, alComprobar: () => void): Extension[] {
  return [
    lineNumbers(), highlightActiveLine(), highlightActiveLineGutter(), drawSelection(), history(), indentOnInput(), bracketMatching(), closeBrackets(),
    indentUnit.of('  '), EditorView.lineWrapping, huecos, lineaConFallo, temaEditor, LENGUAJES[lenguaje](),
    keymap.of([{ key: 'Mod-Enter', run: () => { alComprobar(); return true } }, ...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
    EditorView.contentAttributes.of({ 'aria-label': 'Editor de código', spellcheck: 'false' }),
  ]
}
