import { describe, expect, it } from 'vitest'
import { ejecutarCodigo } from './ejecutar-codigo'

describe('ejecutarCodigo', () => {
  it('evalúa expresiones con las funciones del alumno', () => {
    const r = ejecutarCodigo('function doble(n) { return n * 2 }', [{ tipo: 'expresion', expresion: 'doble(4)' }])
    expect(r.resultados[0]).toEqual({ valor: 8 })
  })
  it('ve variables const y let del alumno', () => {
    const r = ejecutarCodigo('let contador = 0\ncontador++', [{ tipo: 'expresion', expresion: 'contador' }])
    expect(r.resultados[0]).toEqual({ valor: 1 })
  })
  it('captura console.log en texto', () => {
    const r = ejecutarCodigo('console.log("a", 1)\nconsole.log([1, 2])', [])
    expect(r.consola).toEqual(['a 1', '1,2'])
  })
  it('informa del error de la expresión sin romper las demás', () => {
    const r = ejecutarCodigo('const x = 1', [{ tipo: 'expresion', expresion: 'noExiste()' }, { tipo: 'expresion', expresion: 'x' }])
    expect(JSON.stringify(r.resultados[0])).toContain('noExiste')
    expect(r.resultados[1]).toEqual({ valor: 1 })
  })
  it('informa del error del código del alumno', () => {
    expect(ejecutarCodigo('throw new Error("ups")', []).error).toContain('ups')
  })
  it('repite expresiones para comprobar aleatorios', () => {
    const r = ejecutarCodigo('const dado = () => 3', [{ tipo: 'repetir', expresion: 'dado()', veces: 5 }])
    expect(r.resultados[0]).toEqual({ valor: [3, 3, 3, 3, 3] })
  })
  it('quita los export para poder ejecutar archivos de datos', () => {
    const r = ejecutarCodigo('export const lista = [1]', [{ tipo: 'expresion', expresion: 'lista.length' }])
    expect(r.resultados[0]).toEqual({ valor: 1 })
  })
})
