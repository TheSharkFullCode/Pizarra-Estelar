import { describe, expect, it } from 'vitest'
import { sonIguales } from './igualdad'
import { mostrarValor } from './formato'

describe('sonIguales', () => {
  it('compara primitivos sin conversiones', () => {
    expect(sonIguales(5, 5)).toBe(true)
    expect(sonIguales(5, '5')).toBe(false)
    expect(sonIguales(Number.NaN, Number.NaN)).toBe(true)
  })
  it('compara arrays y objetos en profundidad', () => {
    expect(sonIguales([3, 8], [3, 8])).toBe(true)
    expect(sonIguales([3, 8], [8, 3])).toBe(false)
    expect(sonIguales({ a: 1, b: [1] }, { b: [1], a: 1 })).toBe(true)
    expect(sonIguales({ a: 1 }, { a: 1, b: undefined })).toBe(false)
  })
  it('null y undefined no son iguales a objetos', () => {
    expect(sonIguales(null, {})).toBe(false)
    expect(sonIguales(undefined, null)).toBe(false)
  })
})

describe('mostrarValor', () => {
  it('pone comillas a los textos y muestra arrays y objetos', () => {
    expect(mostrarValor('hola')).toBe('"hola"')
    expect(mostrarValor([1, 2])).toBe('[1, 2]')
    expect(mostrarValor({ a: 'x' })).toBe('{ a: "x" }')
    expect(mostrarValor(undefined)).toBe('undefined')
  })
})
