// Comprueba que cada ilustración apuntada tiene su archivo en public/img, y al revés.
import { expect, it } from 'vitest'
import { IMAGENES_LISTAS } from './imagenes'

it('cada ilustración apuntada tiene su archivo, y al revés', () => {
  const archivos = Object.keys(import.meta.glob('/public/img/*.webp')).map((r) => r.split('/').pop()!.replace('.webp', ''))
  expect(archivos.length).toBeGreaterThan(0)
  expect(archivos.sort()).toEqual([...IMAGENES_LISTAS].sort())
})
