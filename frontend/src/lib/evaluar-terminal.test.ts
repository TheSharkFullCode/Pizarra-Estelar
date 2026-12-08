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
  it('señala el comando que escribió mal el archivo y avisa de las mayúsculas', () => {
    const s = tras(['touch saludo.txt', 'echo "hola mundo"> saludo.txt', 'cat saludo.txt'])
    const [r] = evaluarTerminal(s, [{ tipo: 'contenido', ruta: 'saludo.txt', espera: 'Hola mundo' }])
    expect(r).toMatchObject({ ok: false, comando: 'echo "hola mundo"> saludo.txt' })
    expect(r?.texto).toMatch(/mayúsculas/)
  })
  it('señala el npm create cuando el nombre del proyecto no vale', () => {
    const s = tras(['npm create vite@latest mi-app -- --template react'])
    const [r] = evaluarTerminal(s, [{ tipo: 'nombreProyecto', relacionadoCon: ['pelu'], formato: 'kebab' }])
    expect(r).toMatchObject({ ok: false, comando: 'npm create vite@latest mi-app -- --template react' })
  })
  it('busca los archivos dentro del proyecto aunque no hayas entrado con cd (vite-06)', () => {
    const s = tras(['npm create vite@latest fruteria', 'React', 'javascript'])
    expect(evaluarTerminal(s, [{ tipo: 'existe', ruta: 'src/App.jsx', es: 'archivo' }])[0]?.ok).toBe(true)
  })
  it('si eliges TypeScript cuando se pide JavaScript, lo dice y señala la respuesta', () => {
    const s = tras(['npm create vite@latest fruteria', 'React', 'TypeScript'])
    const [r] = evaluarTerminal(s, [{ tipo: 'existe', ruta: 'src/App.jsx', es: 'archivo' }])
    expect(r).toMatchObject({ ok: false, comando: 'TypeScript' })
    expect(r?.texto).toMatch(/TypeScript/)
  })
  it('no confunde a.txt con data.txt al señalar', () => {
    const s = tras(['echo x > data.txt'])
    const [r] = evaluarTerminal(s, [{ tipo: 'contenido', ruta: 'a.txt', espera: 'hola' }])
    expect(r?.comando).toBeUndefined()
  })
  it('si falta un comando no hay nada que señalar', () => {
    const [r] = evaluarTerminal(tras(['ls']), [{ tipo: 'usa', que: 'mkdir' }])
    expect(r?.comando).toBeUndefined()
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
