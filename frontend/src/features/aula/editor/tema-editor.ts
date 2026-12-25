// Colores y tipografía del editor: salen de variables.css, así sigue el modo día/noche y el tema elegido.
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { EditorView } from '@codemirror/view'
import { tags as t } from '@lezer/highlight'

const colores = HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.operatorKeyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword], color: 'var(--sintaxis-clave)' },
  { tag: [t.string, t.special(t.string), t.attributeValue], color: 'var(--sintaxis-texto)' },
  { tag: [t.number, t.bool, t.null, t.unit, t.color, t.atom], color: 'var(--sintaxis-numero)' },
  { tag: [t.comment], color: 'var(--sintaxis-comentario)', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.propertyName, t.attributeName], color: 'var(--sintaxis-funcion)' },
  { tag: [t.tagName, t.className, t.typeName, t.angleBracket], color: 'var(--sintaxis-etiqueta)' },
])

const aspecto = EditorView.theme({
  '&': { height: '100%', fontSize: 'var(--tamano-codigo)', color: 'var(--texto-pizarra)', backgroundColor: 'transparent' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--fuente-codigo)', lineHeight: '1.65' },
  '.cm-content': { caretColor: 'var(--acento)', padding: '10px 0' },
  '.cm-cursor': { borderLeftColor: 'var(--acento)', borderLeftWidth: '2px' },
  '.cm-gutters': { backgroundColor: 'transparent', color: 'var(--texto-pizarra-suave)', border: 'none', paddingLeft: '6px' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--linea-activa)' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'var(--seleccion) !important' },
  '.cm-matchingBracket': { backgroundColor: 'var(--seleccion)', outline: '1px solid var(--acento)' },
  '.cm-hueco': { padding: '1px 6px', borderRadius: '6px', color: 'var(--oro)', backgroundColor: 'color-mix(in srgb, var(--oro) 18%, transparent)', outline: '1px dashed var(--oro)' },
  '.cm-linea-fallo': { backgroundColor: 'color-mix(in srgb, var(--rojo-intento) 18%, transparent)', boxShadow: 'inset 3px 0 0 var(--rojo-intento)' },
})

export const temaEditor = [aspecto, syntaxHighlighting(colores)]
