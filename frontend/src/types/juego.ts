// Forma del estado del juego: logros por ejercicio, XP extra, días activos, combo y medallas (versionado).

export interface LogroEjercicio {
  xp: number            // mejor XP conseguida en este ejercicio
  aLaPrimera: boolean   // alguna vez lo sacó sin fallos, sin pistas y sin profesor
  fecha: string         // ISO del mejor resultado
}

export interface EstadoJuego {
  version: 1
  logros: Record<string, LogroEjercicio>
  xpExtra: number                 // XP que no es de un ejercicio: repasos, combos, relámpago, jefes, cofres, misiones
  diasActivos: string[]           // 'AAAA-MM-DD' (hora local) en que acertó algo; máx. 400
  combo: number                   // aciertos seguidos a la primera
  mejorCombo: number
  medallas: string[]              // ids de data/medallas.ts
  relampagosHechos: string[]      // ids de tema con su relámpago ya jugado
  ultimoCofre: string | null      // 'AAAA-MM-DD' del último cofre abierto
}

export const JUEGO_VACIO: EstadoJuego = {
  version: 1, logros: {}, xpExtra: 0, diasActivos: [], combo: 0, mejorCombo: 0, medallas: [], relampagosHechos: [], ultimoCofre: null,
}

/** Lo que el aula le cuenta al juego cuando el alumno acierta un ejercicio. */
export interface ResultadoEjercicio {
  id: string
  nivel: 1 | 2 | 3
  intentos: number   // fallos antes de acertar
  pistas: number     // pistas pedidas con el botón "Ver pista"
  ayuda: boolean     // usó el Modo Profesor
  esRepaso: boolean  // el ejercicio estaba en el repaso
  autoevaluado?: boolean // Modo Taller: lo marca el alumno, sin corrector (sin bonus ni combo)
}

/** Lo que pasa en el juego y la interfaz celebra. */
export type EventoJuego =
  | { tipo: 'xp'; cantidad: number; multiplicador: number; motivo: string }
  | { tipo: 'combo'; valor: number }
  | { tipo: 'rango'; rangoId: string }
  | { tipo: 'medalla'; medallaId: string }
  | { tipo: 'racha'; dias: number }

/** Comprueba que lo leído del navegador tiene forma de estado de juego. */
export function esEstadoJuego(v: unknown): v is EstadoJuego {
  if (typeof v !== 'object' || v === null) return false
  const e = v as Partial<EstadoJuego>
  const numero = (n: unknown) => typeof n === 'number' && Number.isFinite(n)
  const textos = (a: unknown) => Array.isArray(a) && a.every((x) => typeof x === 'string')
  return typeof e.logros === 'object' && e.logros !== null && !Array.isArray(e.logros)
    && Object.values(e.logros).every((l) => typeof l === 'object' && l !== null && numero((l as Partial<LogroEjercicio>).xp))
    && numero(e.xpExtra) && numero(e.combo ?? 0) && numero(e.mejorCombo ?? 0)
    && textos(e.diasActivos) && textos(e.medallas)
}
