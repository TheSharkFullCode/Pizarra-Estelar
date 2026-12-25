import { describe, expect, it } from 'vitest'
import { buscarEjercicio } from '../../../lib/temario'
import { evaluarJs } from './evaluarJs'

const comprobacionesDe = (id: string) => buscarEjercicio(id)?.ejercicio.comprobaciones ?? []

describe('evaluarJs con ejercicios reales del temario', () => {
  it('js-23 doble: la solución correcta pasa todo', async () => {
    const r = await evaluarJs('function doble(n) {\n  return n * 2\n}', comprobacionesDe('js-23'))
    expect(r.every((x) => x.ok)).toBe(true)
  })
  it('js-23 doble: sin return lo dice y no da la solución', async () => {
    const r = await evaluarJs('function doble(n) {\n  n * 2\n}', comprobacionesDe('js-23'))
    expect(r.find((x) => x.texto.includes('return'))?.ok).toBe(false)
    expect(r.some((x) => x.texto.includes('doble(4) tiene que dar 8 y da undefined'))).toBe(true)
  })
  it('error de sintaxis con su línea', async () => {
    const r = await evaluarJs('function doble(n) {\n  return n *\n', comprobacionesDe('js-23'))
    expect(r[0]?.texto).toContain('Línea')
    expect(r[0]?.linea).toBeGreaterThan(0)
  })
  it('js-26 arrays: compara en profundidad', async () => {
    const r = await evaluarJs('const mayorYMenor = (a, b) => [Math.min(a, b), Math.max(a, b)]', comprobacionesDe('js-26'))
    expect(r.every((x) => x.ok)).toBe(true)
  })
  it('js-18 consola y js-21 aleatorio', async () => {
    expect((await evaluarJs('for (let i = 1; i <= 5; i++) {\n console.log(i)\n}', comprobacionesDe('js-18'))).every((x) => x.ok)).toBe(true)
    expect((await evaluarJs('const dado = () => Math.floor(Math.random() * 6) + 1', comprobacionesDe('js-21'))).every((x) => x.ok)).toBe(true)
  })
  it('js-01 detecta var', async () => {
    const r = await evaluarJs('var nombre = "Oscar"', comprobacionesDe('js-01'))
    expect(r.some((x) => !x.ok)).toBe(true)
  })
  it('error al ejecutar se avisa arriba', async () => {
    const r = await evaluarJs('noExiste()', comprobacionesDe('js-23'))
    expect(r[0]?.texto).toContain('se para con un error')
    expect(r.filter((x) => x.texto.includes('noExiste'))).toHaveLength(1)
  })
})
