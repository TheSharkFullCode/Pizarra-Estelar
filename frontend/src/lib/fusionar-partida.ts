// Une dos partidas (navegador y nube, o dos dispositivos) sin perder nada: gana siempre lo mejor o lo más reciente.
import type { Partida } from '../types/partida'
import { MAX_DIAS_GUARDADOS } from '../data/juego'

function unir<T>(a: Record<string, T>, b: Record<string, T>, elegir: (x: T, y: T) => T): Record<string, T> {
  const todo = { ...a }
  for (const [id, y] of Object.entries(b)) {
    const x = todo[id]
    todo[id] = x === undefined ? y : elegir(x, y)
  }
  return todo
}

export function fusionarPartidas(a: Partida, b: Partida): Partida {
  const reciente = a.cambiado >= b.cambiado ? a : b
  return {
    version: 2,
    logros: unir(a.logros, b.logros, (x, y) => ({
      estrellas: x.estrellas >= y.estrellas ? x.estrellas : y.estrellas, xp: Math.max(x.xp, y.xp), hecho: x.hecho >= y.hecho ? x.hecho : y.hecho,
    })),
    repasos: unir(a.repasos, b.repasos, (x, y) => (x.cambiado >= y.cambiado ? x : y)),
    xpExtra: unir(a.xpExtra, b.xpExtra, Math.max),
    dias: [...new Set([...a.dias, ...b.dias])].sort().slice(-MAX_DIAS_GUARDADOS),
    combo: reciente.combo,
    mejorCombo: Math.max(a.mejorCombo, b.mejorCombo),
    jefes: unir(a.jefes, b.jefes, (x, y) => (x <= y ? x : y)),
    cambiado: reciente.cambiado,
  }
}
