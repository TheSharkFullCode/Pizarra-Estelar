import { expect, it } from 'vitest'
import { contar } from './texto'

it('contar usa singular con 1 y plural con el resto', () => {
  expect(contar(1, 'ejercicio', 'ejercicios')).toBe('1 ejercicio')
  expect(contar(0, 'ejercicio', 'ejercicios')).toBe('0 ejercicios')
  expect(contar(3, 'tarjeta', 'tarjetas')).toBe('3 tarjetas')
})
