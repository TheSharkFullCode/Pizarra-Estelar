// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { buscarEjercicio } from '../../../lib/temario'
import { useJuego } from '../../../store/juegoStore'
import { useProgreso } from '../../../store/progresoStore'
import { JUEGO_VACIO } from '../../../types/juego'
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
  beforeEach(() => {
    useProgreso.setState({ progreso: PROGRESO_VACIO })
    useJuego.setState({ juego: JUEGO_VACIO, celebrar: [] })
  })

  it('juego: acertar a la primera da XP doble, suma combo y deja algo que celebrar', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) {', '  return n * 2', '}'])
    const { juego, celebrar } = useJuego.getState()
    expect(juego.logros['js-23']).toMatchObject({ aLaPrimera: true })
    expect(juego.logros['js-23']?.xp).toBe(2 * ({ 1: 10, 2: 20, 3: 40 } as const)[ejercicio('js-23').nivel])
    expect(juego.combo).toBe(1)
    expect(celebrar[0]?.e).toMatchObject({ tipo: 'xp', motivo: '🎯 ¡A la primera!' })
  })

  it('la marca del fallo desaparece en cuanto se cambia la pizarra', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) {', '  return n *', '}'])
    expect(result.current.lineasConFallo.length).toBe(1)
    act(() => result.current.borrarUltima())
    expect(result.current.lineasConFallo).toEqual([])
  })

  it('una pista pedida con el botón cuenta una sola vez', async () => {
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) { n * 2 }'])
    act(() => result.current.verPista())
    act(() => result.current.borrarUltima())
    await escribirYEntregar(result, ['function doble(n) {', '  return n * 2', '}'])
    // 1 fallo (-15 %) + 1 pista (-10 %) = 0,75 × 10 → 8
    expect(useJuego.getState().juego.logros['js-23']?.xp).toBe(8)
  })

  it('juego: fallar rompe el combo y acertar después da menos XP', async () => {
    useJuego.setState({ juego: { ...JUEGO_VACIO, combo: 4 }, celebrar: [] })
    const { result } = renderHook(() => useAula(ejercicio('js-23')))
    await escribirYEntregar(result, ['function doble(n) { n * 2 }'])
    expect(useJuego.getState().juego.combo).toBe(0)
    act(() => result.current.borrarUltima())
    await escribirYEntregar(result, ['function doble(n) {', '  return n * 2', '}'])
    const base = ({ 1: 10, 2: 20, 3: 40 } as const)[ejercicio('js-23').nivel]
    expect(useJuego.getState().juego.logros['js-23']?.xp).toBeLessThan(base)
  })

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
