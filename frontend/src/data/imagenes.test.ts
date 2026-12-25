// Comprueba que cada ilustración apuntada tiene su archivo en public/img, y al revés.
import { expect, it } from 'vitest'
import { IMAGENES_LISTAS } from './imagenes'

it('cada ilustración apuntada tiene su archivo, y al revés', () => {
  const archivos = Object.keys(import.meta.glob('/public/img/*.webp')).map((r) => r.split('/').pop()!.replace('.webp', ''))
  expect(archivos.length).toBeGreaterThan(0)
  expect(archivos.sort()).toEqual([...IMAGENES_LISTAS].sort())
})

it('cada tema y proyecto con ilustración tiene sus tres copias pequeñas', () => {
  const minis = new Set(Object.keys(import.meta.glob('/public/img/mini/*.webp')).map((r) => r.split('/').pop()))
  const faltan = [...IMAGENES_LISTAS].filter((n) => /^(tema|proyecto)-/.test(n)).flatMap((n) => [112, 168, 224].map((a) => `${n}-${a}.webp`)).filter((f) => !minis.has(f))
  expect(faltan).toEqual([])
})
