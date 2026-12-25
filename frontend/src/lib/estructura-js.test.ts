import { describe, expect, it } from 'vitest'
import { usaEnCodigo } from './estructura-js'
import { enEspanol } from './errores-es'
import { analizarJs } from './evaluar-estatico'
import { protegerBucles } from './proteger-bucles'

describe('usaEnCodigo mira la estructura, no el texto', () => {
  it('da igual cómo pongas los espacios', () => {
    expect(usaEnCodigo('const {ram,marca}=o', 'desestructurar')).toBe(true)
    expect(usaEnCodigo('const d = (n)=>n', '=>')).toBe(true)
    expect(usaEnCodigo('const t = <li key={ id }>x</li>', 'key={id}')).toBe(true)
  })
  it('no cuela una palabra parecida, un comentario ni un texto', () => {
    expect(usaEnCodigo('const profe = 1', 'for…of')).toBe(false)
    expect(usaEnCodigo('const x = s?.a', '?')).toBe(false)
    expect(usaEnCodigo('// return\nconst a = 1', 'return')).toBe(false)
    expect(usaEnCodigo('const a = "sort"', 'sort')).toBe(false)
    expect(usaEnCodigo('a === b', '==')).toBe(false)
  })
  it('sumar vale de cualquier forma, y restar no es sumar', () => {
    for (const c of ['c++', 'c += 1', 'c = c + 1', 'c = 1 + c']) expect(usaEnCodigo(c, 'sumar'), c).toBe(true)
    for (const c of ['c--', 'c = 2', 'c = a + b']) expect(usaEnCodigo(c, 'sumar'), c).toBe(false)
  })
  it('métodos y objetos', () => {
    expect(usaEnCodigo('l.map((x) => x)', '.map')).toBe(true)
    expect(usaEnCodigo('Math.max(...l)', 'Math.max')).toBe(true)
    expect(usaEnCodigo('Math.min(...l)', 'Math.max')).toBe(false)
  })
})
describe('errores en español', () => {
  it('traduce los más comunes', () => {
    expect(enEspanol('ReferenceError: nombre is not defined')).toContain('«nombre» no existe')
    expect(enEspanol('Assignment to constant variable.')).toContain('const')
    expect(enEspanol("Cannot read properties of null (reading 'value')")).toContain('«value»')
    expect(analizarJs('const a = (1').error?.mensaje).toContain('no encaja')
  })
  it('import() no está permitido', () => { expect(analizarJs('import("x")').error).toBeDefined() })
})
it('todo bucle lleva su vigilante, con llaves o sin ellas', () => {
  expect(protegerBucles('while (true) {}\nfor (const a of b) c(a)').match(/__vigilar\(\)/g)).toHaveLength(2)
})
