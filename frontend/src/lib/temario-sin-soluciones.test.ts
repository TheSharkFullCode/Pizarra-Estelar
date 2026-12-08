// @vitest-environment jsdom
// Regla del proyecto: el ejemplo del profesor y las tarjetas de teoría se parecen al ejercicio, pero nunca lo resuelven.
// Este test entrega cada ejemplo y cada sintaxis de teoría como si fuera la respuesta del alumno: si aprueba, hay una fuga.
import { describe, expect, it } from 'vitest'
import { evaluarEjercicio } from '../features/evaluador/services/evaluarEjercicio'
import { buscarEjercicio, tarjetasDe, todasLasUbicaciones } from './temario'
import { crearTerminal, ejecutar } from './terminal'

/** Ejercicios cuyo contenido ES el comando que se enseña (no se puede explicar sin enseñarlo). */
const PERMITIDAS = ['term-01 ← teoría pwd', 'vite-01 ← teoría node-npm']

const sesion = (lineas: string[], inicial?: string[]) => {
  let estado = crearTerminal(inicial ?? [])
  const salidas: string[] = []
  for (const l of lineas) {
    const r = ejecutar(estado, l)
    estado = r.estado
    salidas.push(...r.salida)
  }
  return { estado, salidas }
}

const entregar = (id: string, lineas: string[]) => {
  const e = buscarEjercicio(id)!.ejercicio
  const sinComentarios = lineas.map((l) => l.replace(/\s+#.*$/, ''))
  return evaluarEjercicio(e, { codigo: [e.codigoInicial ?? '', ...lineas].filter(Boolean).join('\n'), terminal: sesion(e.lenguaje === 'terminal' ? sinComentarios : [], e.vfsInicial) })
}

describe('el profesor nunca da la solución', () => {
  it('ningún ejemplo ni tarjeta de teoría aprueba su ejercicio', async () => {
    const fugas: string[] = []
    for (const { ejercicio: e } of todasLasUbicaciones()) {
      if (!['terminal', 'html', 'css', 'js'].includes(e.lenguaje)) continue
      const fuentes: [string, string[]][] = [['ejemplo', e.ejemploProfesor.filter((l) => !/^\s*(#|\/\/)/.test(l))]]
      for (const t of tarjetasDe(e.teoriaIds)) if (t.sintaxis) fuentes.push([`teoría ${t.id}`, t.sintaxis.split('\n')])
      for (const [nombre, lineas] of fuentes) {
        if (!lineas.length) continue
        const r = await entregar(e.id, lineas)
        if (r.length && r.every((x) => x.ok)) fugas.push(`${e.id} ← ${nombre}`)
      }
    }
    expect(fugas).toEqual(PERMITIDAS)
  }, 120_000)

  it('term-03 se sigue pudiendo aprobar entrando en Documentos y volviendo', async () => {
    const r = await entregar('term-03', ['cd Documentos', 'cd ..'])
    expect(r.every((x) => x.ok)).toBe(true)
  })
})
