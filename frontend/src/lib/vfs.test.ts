import { describe, expect, it } from 'vitest'
import { crearVfs, obtener, resolver, rutaTexto, HOME } from './vfs'

describe('vfs', () => {
  it('empieza en /home/oscar con las carpetas de siempre', () => {
    const vfs = crearVfs()
    expect(rutaTexto(vfs.cwd)).toBe('/home/oscar')
    expect(obtener(vfs, [...HOME, 'Documentos'])?.tipo).toBe('carpeta')
  })
  it('crea las rutas iniciales del ejercicio, carpetas y archivos', () => {
    const vfs = crearVfs(['web/css/', 'web/index.html'])
    expect(obtener(vfs, [...HOME, 'web', 'css'])?.tipo).toBe('carpeta')
    expect(obtener(vfs, [...HOME, 'web', 'index.html'])?.tipo).toBe('archivo')
  })
  it('resuelve .., ~ y rutas absolutas', () => {
    expect(resolver(HOME, '..')).toEqual(['home'])
    expect(resolver(['tmp'], '~')).toEqual(HOME)
    expect(resolver(HOME, '/etc/x')).toEqual(['etc', 'x'])
    expect(resolver(HOME, './a/../b')).toEqual([...HOME, 'b'])
  })
})
