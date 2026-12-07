import { describe, expect, it } from 'vitest'
import { crearTerminal, ejecutar } from './terminal'
import { HOME, obtener } from './vfs'

const correr = (lineas: string[], inicial: string[] = []) => {
  let estado = crearTerminal(inicial)
  let salida: string[] = []
  for (const l of lineas) ({ estado, salida } = ejecutar(estado, l))
  return { estado, salida }
}

describe('npm simulado', () => {
  it('node -v y npm -v', () => {
    expect(correr(['node -v']).salida[0]).toMatch(/^v\d+/)
    expect(correr(['npm -v']).salida[0]).toMatch(/^\d+\./)
  })
  it('create vite con plantilla crea la estructura de React', () => {
    const { estado } = correr(['npm create vite@latest peluqueria-carlos -- --template react'])
    expect(obtener(estado.vfs, [...HOME, 'peluqueria-carlos', 'src', 'App.jsx'])?.tipo).toBe('archivo')
    expect(obtener(estado.vfs, [...HOME, 'peluqueria-carlos', 'package.json'])?.tipo).toBe('archivo')
    expect(estado.proyectosCreados).toEqual(['peluqueria-carlos'])
  })
  it('sin plantilla pregunta framework y variante', () => {
    const r1 = correr(['npm create vite@latest fruteria-ana'])
    expect(r1.salida.join(' ')).toContain('framework')
    const { estado, salida } = correr(['npm create vite@latest fruteria-ana', 'React', 'JavaScript'])
    expect(salida.join(' ')).toContain('npm install')
    expect(obtener(estado.vfs, [...HOME, 'fruteria-ana', 'src', 'App.jsx'])?.tipo).toBe('archivo')
  })
  it('TypeScript crea App.tsx', () => {
    const { estado } = correr(['npm create vite@latest app -- --template react-ts'])
    expect(obtener(estado.vfs, [...HOME, 'app', 'src', 'App.tsx'])?.tipo).toBe('archivo')
  })
  it('npm install fuera de un proyecto falla y dentro crea node_modules', () => {
    expect(correr(['npm install']).salida[0]).toContain('package.json')
    const { estado } = correr(['npm create vite@latest web -- --template react', 'cd web', 'npm install'])
    expect(obtener(estado.vfs, [...HOME, 'web', 'node_modules'])?.tipo).toBe('carpeta')
  })
  it('npm run dev sin instalar avisa y tras instalar da la URL', () => {
    const base = ['npm create vite@latest web -- --template react', 'cd web']
    expect(correr([...base, 'npm run dev']).salida.join(' ')).toContain('npm install')
    expect(correr([...base, 'npm i', 'npm run dev']).salida.join(' ')).toContain('http://localhost:5173')
  })
})
