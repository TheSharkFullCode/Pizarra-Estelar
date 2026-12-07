import { describe, expect, it } from 'vitest'
import { crearTerminal, ejecutar } from './terminal'
import { HOME, obtener } from './vfs'

const correr = (lineas: string[], inicial: string[] = []) => {
  let estado = crearTerminal(inicial)
  let salida: string[] = []
  for (const l of lineas) ({ estado, salida } = ejecutar(estado, l))
  return { estado, salida }
}

describe('terminal', () => {
  it('pwd muestra la carpeta actual', () => {
    expect(correr(['pwd']).salida).toEqual(['/home/oscar'])
  })
  it('cd entra y cd .. vuelve', () => {
    expect(correr(['cd Documentos', 'pwd']).salida).toEqual(['/home/oscar/Documentos'])
    expect(correr(['cd Documentos', 'cd ..', 'pwd']).salida).toEqual(['/home/oscar'])
  })
  it('cd a una carpeta que no existe avisa', () => {
    expect(correr(['cd nada']).salida[0]).toContain('no existe')
  })
  it('mkdir con varias carpetas y -p', () => {
    const { estado } = correr(['mkdir a b', 'mkdir -p web/css/temas'])
    expect(obtener(estado.vfs, [...HOME, 'b'])?.tipo).toBe('carpeta')
    expect(obtener(estado.vfs, [...HOME, 'web', 'css', 'temas'])?.tipo).toBe('carpeta')
  })
  it('mkdir sin -p falla si falta la carpeta de arriba', () => {
    expect(correr(['mkdir x/y']).salida[0]).toContain('No existe')
  })
  it('touch crea archivos en rutas', () => {
    const { estado } = correr(['mkdir css', 'touch index.html css/estilos.css'])
    expect(obtener(estado.vfs, [...HOME, 'css', 'estilos.css'])?.tipo).toBe('archivo')
  })
  it('ls lista ordenado', () => {
    expect(correr(['ls']).salida).toEqual(['Documentos  Escritorio  proyectos'])
  })
  it('echo > escribe, >> añade y cat lee', () => {
    expect(correr(['echo "Hola mundo" > s.txt', 'cat s.txt']).salida).toEqual(['Hola mundo'])
    expect(correr(['echo a > s.txt', 'echo b >> s.txt', 'cat s.txt']).salida).toEqual(['a', 'b'])
  })
  it('rm borra archivos y rm -r carpetas', () => {
    const { estado } = correr(['rm basura.txt', 'mkdir v', 'rm -r v'], ['basura.txt'])
    expect(obtener(estado.vfs, [...HOME, 'basura.txt'])).toBeNull()
    expect(obtener(estado.vfs, [...HOME, 'v'])).toBeNull()
  })
  it('rm de una carpeta sin -r avisa', () => {
    expect(correr(['mkdir v', 'rm v']).salida[0]).toContain('-r')
  })
  it('comando desconocido', () => {
    expect(correr(['hola']).salida[0]).toContain('no reconocido')
  })
  it('guarda el historial', () => {
    expect(correr(['pwd', 'ls']).estado.historial).toEqual(['pwd', 'ls'])
  })
})
