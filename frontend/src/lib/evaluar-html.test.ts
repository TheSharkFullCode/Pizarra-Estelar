// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { evaluarHtml } from './evaluar-html'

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
