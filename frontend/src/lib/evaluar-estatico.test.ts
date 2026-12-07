import { describe, expect, it } from 'vitest'
import { analizarJs, evaluarEstatico } from './evaluar-estatico'

describe('analizarJs', () => {
  it('encuentra declaraciones de primer nivel y su tipo', () => {
    const a = analizarJs('const a = 1\nlet b = 2\nfunction c() {}\nexport const d = []')
    expect(a.declaraciones).toEqual({ a: 'const', b: 'let', c: 'function', d: 'const' })
  })
  it('da la línea del error de sintaxis', () => {
    expect(analizarJs('const a = \nfunction (').error?.linea).toBe(2)
  })
  it('acepta JSX', () => {
    expect(analizarJs('function App() { return <h1>Hola</h1> }').error).toBeUndefined()
  })
})

describe('evaluarEstatico', () => {
  it('usa, noUsa, existeVariable y existeComponente', () => {
    const codigo = 'const nombre = "Oscar"\nfunction Titulo() { return <h1>x</h1> }'
    const r = evaluarEstatico(codigo, [
      { tipo: 'usa', que: 'const' },
      { tipo: 'noUsa', que: 'var ', mal: 'Usa const' },
      { tipo: 'existeVariable', nombre: 'nombre', declaradaCon: 'const' },
      { tipo: 'existeVariable', nombre: 'nombre', declaradaCon: 'let' },
      { tipo: 'existeComponente', nombre: 'Titulo' },
    ])
    expect(r.map((x) => x?.ok)).toEqual([true, true, true, false, true])
  })
  it('devuelve null para lo que no es estático', () => {
    expect(evaluarEstatico('', [{ tipo: 'test', llamada: 'x', espera: 1 }])).toEqual([null])
  })
})
