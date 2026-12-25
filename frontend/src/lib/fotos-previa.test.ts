import { expect, it } from 'vitest'
import { ponerFotos } from './fotos-previa'

const fotos = { 'nova.webp': 'data:n' }
it('pone la foto con comillas dobles, simples, sin comillas o con ./', () => {
  for (const c of ['<img src="nova.webp">', "<img src='nova.webp'>", '<img src=nova.webp>', '<img src="./nova.webp">']) expect(ponerFotos(c, fotos)).toBe('<img src="data:n">')
})
it('no toca otras imágenes ni otros atributos', () => {
  for (const c of ['<img src="gato.webp">', '<img scr="nova.webp">', '<p>nova.webp</p>']) expect(ponerFotos(c, fotos)).toBe(c)
})
