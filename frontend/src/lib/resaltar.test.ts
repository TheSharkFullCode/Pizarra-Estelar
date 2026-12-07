import { describe, expect, it } from 'vitest'
import { resaltar } from './resaltar'

describe('resaltar', () => {
  it('colorea palabras clave, números, textos y comentarios', () => {
    const t = resaltar('const n = 5 // cinco')
    expect(t).toContainEqual({ texto: 'const', clase: 'clave' })
    expect(t).toContainEqual({ texto: '5', clase: 'numero' })
    expect(t).toContainEqual({ texto: '// cinco', clase: 'comentario' })
  })
  it('textos entre comillas y funciones', () => {
    const t = resaltar('saludar("hola")')
    expect(t).toContainEqual({ texto: 'saludar', clase: 'funcion' })
    expect(t).toContainEqual({ texto: '"hola"', clase: 'texto' })
  })
  it('etiquetas HTML', () => {
    expect(resaltar('<h1>Hola</h1>')).toContainEqual({ texto: '<h1', clase: 'etiqueta' })
  })
  it('juntar los trozos devuelve la línea original', () => {
    const linea = '  return `Hola ${n}` + 3.5 // fin'
    expect(resaltar(linea).map((x) => x.texto).join('')).toBe(linea)
  })
})
