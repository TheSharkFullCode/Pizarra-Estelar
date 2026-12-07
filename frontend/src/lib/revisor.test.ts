// Tests de los fallos encontrados por la revisión independiente (deben seguir en verde).
import { describe, expect, it } from 'vitest'
import { PROGRESO_VACIO } from '../types/progreso'
import { ejecutarCodigo } from './ejecutar-codigo'
import { evaluarEstatico } from './evaluar-estatico'
import { evaluarTerminal } from './evaluar-terminal'
import { registrarAcierto, registrarAyuda } from './progreso'
import { crearTerminal, ejecutar } from './terminal'
import { HOME, obtener } from './vfs'

const correr = (lineas: string[]) => {
  let estado = crearTerminal()
  let salida: string[] = []
  const salidas: string[] = []
  for (const l of lineas) {
    ({ estado, salida } = ejecutar(estado, l))
    salidas.push(...salida)
  }
  return { estado, salida, salidas }
}
const hoy = new Date('2026-12-07T10:00:00Z')

describe('hallazgos del revisor', () => {
  it('#3 el repaso no sube de nivel si aún no toca', () => {
    let p = registrarAyuda(PROGRESO_VACIO, 'a', hoy)
    p = registrarAcierto(p, 'a', hoy, true)
    expect(p.ejercicios.a?.nivelRepaso).toBe(0)
  })
  it('#5 nombres como __proto__ o toString no rompen la terminal', () => {
    expect(() => correr(['mkdir -p __proto__/x'])).not.toThrow()
    const { estado } = correr(['mkdir toString', 'mkdir constructor'])
    expect(obtener(estado.vfs, [...HOME, 'toString'])?.tipo).toBe('carpeta')
    expect(correr(['cat constructor']).salida[0]).toContain('no existe')
  })
  it('#6 rm no borra la carpeta actual ni las de arriba', () => {
    for (const ruta of ['.', '..', '~', '/']) {
      const { estado, salida } = correr([`rm -r ${ruta}`])
      expect(salida[0]).toContain('No se puede borrar')
      expect(obtener(estado.vfs, HOME)?.tipo).toBe('carpeta')
    }
  })
  it('#6 ls sin carpeta no dice undefined', () => {
    expect(correr(['mkdir a', 'cd a', 'cd ..', 'ls']).salida[0]).not.toContain('undefined')
  })
  it('#7 una pregunta de create-vite se puede cancelar con q', () => {
    const { estado, salida } = correr(['npm create vite@latest web', 'q', 'pwd'])
    expect(estado.pregunta).toBeNull()
    expect(salida).toEqual(['/home/oscar'])
  })
  it('#10 console.error, warn e info funcionan y un objeto circular no rompe', () => {
    const r = ejecutarCodigo('console.error("e")\nconsole.warn("w")\nconsole.info("i")\nconst o = {}\no.o = o\nconsole.log(o)', [])
    expect(r.error).toBeUndefined()
    expect(r.consola.slice(0, 3)).toEqual(['e', 'w', 'i'])
  })
  it('#13 la sugerencia de nombre siempre es válida', () => {
    const s = correr(['npm create vite@latest MiApp! -- --template react'])
    const r = evaluarTerminal(s, [{ tipo: 'nombreProyecto', relacionadoCon: ['app'], formato: 'kebab' }])
    expect(r[0]?.texto).toContain('miapp)')
  })
  it('#14 "usa" no cuenta lo que está en comentarios', () => {
    const r = evaluarEstatico('function doble(n) {\n  // return\n  n * 2\n}', [{ tipo: 'usa', que: 'return' }])
    expect(r[0]?.ok).toBe(false)
  })
})
