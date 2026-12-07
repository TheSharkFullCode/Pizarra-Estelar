// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { buscarEjercicio } from '../../../lib/temario'
import { useProgreso } from '../../../store/progresoStore'
import { PROGRESO_VACIO } from '../../../types/progreso'
import { useAula } from './useAula'

const ejercicio = (id: string) => {
  const u = buscarEjercicio(id)
  if (!u) throw new Error(`falta ${id}`)
  return u.ejercicio
}

async function escribirYEntregar(r: { current: ReturnType<typeof useAula> }, lineas: string[]) {
  for (const l of lineas) {
    act(() => r.current.setEntrada(l))
    act(() => r.current.enviarLinea())
  }
  await act(() => r.current.entregar())
}

describe('useAula', () => {
  beforeEach(() => useProgreso.setState({ progreso: PROGRESO_VACIO }))

  it('3 fallos abren el Modo Profesor y mandan el ejercicio al repaso', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) { n * 2 }'])
    await act(() => result.current.entregar())
    expect(result.current.modoProfesor).toBe(false)
    expect(result.current.pista).toBeDefined()
    await act(() => result.current.entregar())
    expect(result.current.modoProfesor).toBe(true)
    expect(useProgreso.getState().progreso.ejercicios['js-23']?.estado).toBe('repaso')
  })

  it('acertar sin ayuda lo completa', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) {', '  return n * 2', '}'])
    expect(result.current.fase).toBe('aprobado')
    expect(useProgreso.getState().progreso.ejercicios['js-23']?.estado).toBe('completado')
  })

  it('editar una línea la sustituye y ↑ sin líneas no rompe nada', () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    act(() => result.current.editarUltima())
    expect(result.current.editando).toBeNull()
    act(() => result.current.setEntrada('a'))
    act(() => result.current.enviarLinea())
    act(() => result.current.editarLinea(0))
    act(() => result.current.setEntrada('b'))
    act(() => result.current.enviarLinea())
    expect(result.current.lineasPizarra.map((l) => l.texto)).toEqual(['b'])
  })

  it('volver a intentar limpia la pizarra y los intentos', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    act(() => result.current.abrirProfesor())
    act(() => result.current.volverAIntentar())
    expect(result.current.modoProfesor).toBe(false)
    expect(result.current.intentos).toBe(0)
    expect(result.current.lineasPizarra).toEqual([])
  })

  it('Ver pista enseña las pistas desde el intento 0 sin gastar intentos', () => {
    const ej = ejercicio('term-01')
    const { result } = renderHook(() => useAula(ej))
    expect(result.current.pista).toBeUndefined()
    expect(result.current.quedanPistas).toBe(true)
    act(() => result.current.verPista())
    expect(result.current.pista).toBe(ej.pistas[0])
    expect(result.current.intentos).toBe(0)
    for (let i = 0; i < ej.pistas.length + 2; i++) act(() => result.current.verPista())
    expect(result.current.pista).toBe(ej.pistas.at(-1))
    expect(result.current.quedanPistas).toBe(false)
  })

  it('en la terminal cada comando sube con su salida', () => {
    const { result } = renderHook(() => useAula(ejercicio('term-01')))
    act(() => result.current.setEntrada('pwd'))
    act(() => result.current.enviarLinea())
    expect(result.current.lineasPizarra.map((l) => l.texto)).toEqual(['$ pwd', '/home/oscar'])
  })
})
