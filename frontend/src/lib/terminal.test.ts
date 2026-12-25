import { describe, expect, it } from 'vitest'
import { crearTerminal, ejecutar, indicador } from './terminal'
import { HOME, obtener } from './vfs'

const correr = (lineas: string[], inicial: string[] = []) => {
  let estado = crearTerminal(inicial)
  let salida: string[] = []
  for (const l of lineas) ({ estado, salida } = ejecutar(estado, l))
  return { estado, salida }
}
const tipo = (r: ReturnType<typeof correr>, ...ruta: string[]) => obtener(r.estado.vfs, [...HOME, ...ruta])?.tipo

describe('terminal PowerShell', () => {
  it('enseña la ruta de Windows en el indicador y con pwd', () => {
    const r = correr(['cd proyectos'])
    expect(indicador(r.estado)).toBe('PS C:\\Users\\Oscar\\proyectos>')
    expect(correr(['pwd']).salida).toEqual(['C:\\Users\\Oscar'])
  })
  it('no distingue mayúsculas y respeta el nombre real; vale \\ y /', () => {
    expect(correr(['CD documentos', 'pwd']).salida).toEqual(['C:\\Users\\Oscar\\Documentos'])
    expect(correr(['cd .\\Documentos\\', 'cd ..', 'pwd']).salida).toEqual(['C:\\Users\\Oscar'])
    expect(correr(['cd C:\\Users\\oscar\\Escritorio', 'pwd']).salida).toEqual(['C:\\Users\\Oscar\\Escritorio'])
    expect(correr(['cd /', 'cd ..', 'pwd']).salida).toEqual(['C:\\'])
  })
  it('mkdir crea varias con comas y las intermedias; con espacios avisa', () => {
    const r = correr(['mkdir a, b', 'mkdir web/css/temas'])
    expect(tipo(r, 'b')).toBe('carpeta')
    expect(tipo(r, 'web', 'css', 'temas')).toBe('carpeta')
    expect(correr(['mkdir a b']).salida[0]).toContain('comas')
    expect(correr(['mkdir a', 'mkdir a']).salida[0]).toContain('Ya existe')
  })
  it('New-Item: archivos, carpetas, -Name, -Value y atajo ni', () => {
    const r = correr(['New-Item -ItemType Directory css', 'ni css/a.css, css/b.css', 'New-Item -Path . -Name hola.txt -Value "Buenas"', 'cat hola.txt'])
    expect(tipo(r, 'css', 'b.css')).toBe('archivo')
    expect(r.salida).toEqual(['Buenas'])
    expect(correr(['ni nada/a.txt']).salida[0]).toContain('¿Has creado antes la carpeta?')
    expect(correr(['ni a.txt', 'ni a.txt']).salida[0]).toContain('ya existe')
  })
  it('touch no existe en PowerShell y dice qué usar', () => {
    const { salida } = correr(['touch a.txt'])
    expect(salida[0]).toContain('no se reconoce')
    expect(salida[1]).toContain('New-Item')
  })
  it('echo escribe, > guarda y >> añade', () => {
    expect(correr(['echo "Hola mundo" > s.txt', 'type s.txt']).salida).toEqual(['Hola mundo'])
    expect(correr(['echo a > s.txt', 'echo b >> s.txt', 'gc s.txt']).salida).toEqual(['a', 'b'])
    expect(correr(['echo "uno > dos"']).salida).toEqual(['uno > dos'])
  })
  it('borra con rm, del y Remove-Item; una carpeta llena pide -Recurse', () => {
    expect(tipo(correr(['del basura.txt'], ['basura.txt']), 'basura.txt')).toBeUndefined()
    expect(correr(['rm v'], ['v/a.txt']).salida[0]).toContain('-Recurse')
    expect(tipo(correr(['rm v -r'], ['v/a.txt']), 'v')).toBeUndefined()
    expect(correr(['rm v -rf'], ['v/a.txt']).salida[0]).toContain('-Recurse')
    for (const ruta of ['.', '..', '~', '\\']) expect(correr([`rm ${ruta} -Recurse`]).salida[0]).toContain('No se puede quitar')
  })
  it('varios comandos en una línea con ; y con &&', () => {
    expect(correr(['mkdir a; cd a; pwd']).salida).toEqual(['C:\\Users\\Oscar\\a'])
    expect(correr(['mkdir a && cd a && pwd']).salida).toEqual(['C:\\Users\\Oscar\\a'])
  })
  it('&& se para si algo falla; ; sigue', () => {
    expect(tipo(correr(['cd nada && mkdir b']), 'b')).toBeUndefined()
    expect(tipo(correr(['cd nada; mkdir b']), 'b')).toBe('carpeta')
  })
  it('cd.. y cd\\ pegados también valen, como en Windows', () => {
    expect(correr(['cd proyectos', 'cd..', 'pwd']).salida).toEqual(['C:\\Users\\Oscar'])
    expect(correr(['cd\\', 'pwd']).salida).toEqual(['C:\\'])
  })
  it('code . apunta qué carpeta se ha abierto y el historial se guarda', () => {
    const { estado } = correr(['cd proyectos', 'code .'])
    expect(estado.abiertoEnCode).toBe('C:\\Users\\Oscar\\proyectos')
    expect(estado.historial).toEqual(['cd proyectos', 'code .'])
  })
  it('nombres como __proto__ no rompen nada', () => {
    expect(tipo(correr(['mkdir __proto__/x', 'mkdir toString']), 'toString')).toBe('carpeta')
    expect(correr(['cat constructor']).salida[0]).toContain('no existe')
  })
  it('una pregunta de create-vite se puede cancelar con q', () => {
    const { estado, salida } = correr(['npm create vite@latest web', 'q', 'pwd'])
    expect(estado.pregunta).toBeNull()
    expect(salida).toEqual(['C:\\Users\\Oscar'])
  })
})
