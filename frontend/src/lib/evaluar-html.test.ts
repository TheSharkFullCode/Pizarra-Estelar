// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { evaluarHtml } from './evaluar-html'

import { it as prueba } from 'vitest'
prueba('un texto partido en dos líneas vale igual, y el botón tiene que decir lo que se pide', () => {
  expect(evaluarHtml('<h2>Sobre\n  mí</h2>', [{ tipo: 'html', selector: 'h2', texto: 'Sobre mí' }])[0]?.ok).toBe(true)
  const boton = [{ tipo: 'botonDice' as const, selector: 'form', texto: 'Enviar' }]
  expect(evaluarHtml('<form><button>Cancelar</button></form>', boton)[0]?.ok).toBe(false)
  expect(evaluarHtml('<form><input type="submit" value="Enviar"></form>', boton)[0]?.ok).toBe(true)
})

describe('evaluarHtml', () => {
  const codigo = '<!DOCTYPE html><html><head><title>Mi primera web</title></head><body><h1> Hola </h1><p>a</p><p>b</p><a href="x" target="_blank">MDN</a></body></html>'
  it('texto, cantidad y atributos', () => {
    const r = evaluarHtml(codigo, [
      { tipo: 'html', selector: 'title', texto: 'Mi primera web' },
      { tipo: 'html', selector: 'body h1', texto: 'Hola' },
      { tipo: 'html', selector: 'p', cantidad: 2 },
      { tipo: 'html', selector: 'a', atributo: 'target', valor: '_blank' },
      { tipo: 'html', selector: 'form' },
      { tipo: 'html', selector: 'a', atributo: 'rel' },
    ])
    expect(r.map((x) => x.ok)).toEqual([true, true, true, true, false, false])
  })
  it('un selector inválido no rompe la corrección', () => {
    expect(evaluarHtml('<p></p>', [{ tipo: 'html', selector: '[[' }])[0]?.ok).toBe(false)
  })
})
