import { describe, expect, it } from 'vitest'
import { crearTerminal, ejecutar } from './terminal'
import { evaluarTerminal } from './evaluar-terminal'

const tras = (lineas: string[], inicial: string[] = []) => {
  let estado = crearTerminal(inicial)
  const salidas: string[] = []
  for (const l of lineas) {
    const r = ejecutar(estado, l)
    estado = r.estado
    salidas.push(...r.salida)
  }
  return { estado, salidas }
}

describe('evaluarTerminal', () => {
  it('plantillaReact: vale con --template react y también eligiendo React en las preguntas de Vite', () => {
    const conFlag = tras(['npm create vite@latest peluqueria-carlos -- --template react'])
    const conPreguntas = tras(['npm create vite@latest peluqueria-carlos', 'React', 'Typescript'])
    const sinProyecto = tras(['npm create vite@latest peluqueria-carlos'])
    expect(evaluarTerminal(conFlag, [{ tipo: 'plantillaReact' }])[0]?.ok).toBe(true)
    expect(evaluarTerminal(conPreguntas, [{ tipo: 'plantillaReact' }])[0]?.ok).toBe(true)
    expect(evaluarTerminal(sinProyecto, [{ tipo: 'plantillaReact' }])[0]?.ok).toBe(false)
  })
  it('existe: busca desde la carpeta personal o desde la actual', () => {
    const s = tras(['mkdir mi-web', 'cd mi-web', 'touch index.html'])
    expect(evaluarTerminal(s, [{ tipo: 'existe', ruta: 'mi-web/index.html', es: 'archivo' }])[0]?.ok).toBe(true)
    expect(evaluarTerminal(s, [{ tipo: 'existe', ruta: 'index.html', es: 'archivo' }])[0]?.ok).toBe(true)
    expect(evaluarTerminal(s, [{ tipo: 'existe', ruta: 'mi-web', es: 'archivo' }])[0]?.ok).toBe(false)
  })
  it('cwd, salida, contenido y noExiste', () => {
    const s = tras(['echo "Hola mundo" > saludo.txt', 'cat saludo.txt'])
    const r = evaluarTerminal(s, [
      { tipo: 'cwd', ruta: '/home/oscar' },
      { tipo: 'salida', espera: 'Hola mundo' },
      { tipo: 'contenido', ruta: 'saludo.txt', espera: 'Hola mundo' },
      { tipo: 'noExiste', ruta: 'basura.txt' },
    ])
    expect(r.map((x) => x.ok)).toEqual([true, true, true, true])
  })
  it('salida: vale aunque después se escriban otros comandos', () => {
    const s = tras(['pwd', 'ls'])
    expect(evaluarTerminal(s, [{ tipo: 'salida', espera: '/home/oscar' }])[0]?.ok).toBe(true)
    expect(evaluarTerminal(tras(['ls']), [{ tipo: 'salida', espera: '/home/oscar' }])[0]?.ok).toBe(false)
  })
  it('comando y usa miran el historial', () => {
    const s = tras(['cd Documentos', 'cd ..'])
    expect(evaluarTerminal(s, [{ tipo: 'comando', patron: '^cd \\.\\.$' }, { tipo: 'usa', que: 'cd ..' }]).every((x) => x.ok)).toBe(true)
  })
  it('nombreProyecto revisa el último proyecto creado', () => {
    const bien = tras(['npm create vite@latest peluqueria-carlos -- --template react'])
    const mal = tras(['npm create vite@latest peluqueriaCarlos -- --template react'])
    const chk = { tipo: 'nombreProyecto' as const, relacionadoCon: ['pelu'], formato: 'kebab' as const }
    expect(evaluarTerminal(bien, [chk])[0]?.ok).toBe(true)
    expect(evaluarTerminal(mal, [chk])[0]?.ok).toBe(false)
    expect(evaluarTerminal(tras([]), [chk])[0]?.ok).toBe(false)
  })
})
