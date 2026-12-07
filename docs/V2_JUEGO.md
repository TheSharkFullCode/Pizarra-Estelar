# 🎮 Pizarra Estelar v2 — Modo Juego (rama `v2-juego`)

<p align="center">🎖️ &nbsp; ❤️ &nbsp; 🔥 &nbsp; ⚡ &nbsp; 👾 &nbsp; 🏝️ &nbsp; ✨</p>

> **Para la IA que lo implemente:** este documento es **orientativo**. El código es una propuesta revisada contra la estructura real del proyecto (rutas, tipos y stores existentes), pero **la responsable de que funcione eres tú**. Usa tu criterio, sigue `docs/METODO.md` y `docs/CEREBRO.md`, adapta lo que haga falta y **no rompas nada de la v1**. Los fallos no se perdonan: cada fase con sus tests en verde, `npm run check`, `npm run e2e` y capturas antes/después.

---

## ✨ 0. Qué es y cómo se trabaja

**Objetivo:** que aprender código en Pizarra Estelar sea **adictivo**. XP, rangos, corazones, rachas, combos, preguntas relámpago, jefes finales, medallas, fondos que cambian, un profesor con personalidad y mensajes sorpresa.

**Rama de prueba.** Todo va en una rama aparte. `main` (la v1) no se toca hasta que Oscar diga "pásala a definitiva". Desde la raíz `Pizarra-Estelar`, en PowerShell, cada comando por separado:

```
git checkout -b v2-juego
```
```
git push -u origin v2-juego
```

Para volver a la v1 en cualquier momento: `git checkout main`. Para pasar la v2 a definitiva (solo con el "vale" de Oscar): `git checkout main`, `git merge v2-juego`, `git push`.

> ⚠️ **Vercel:** si el proyecto está en Vercel, cada push a `v2-juego` crea un despliegue de *Preview* con su propia URL. Producción sigue siendo `main`. Así se prueba la v2 en el móvil sin tocar la v1.

### 🧭 Principios (no negociables)

| Principio | Cómo se aplica aquí |
|---|---|
| **Una cifra, una función** | XP total, rango, racha y fondo actual se **calculan** en `lib/juego.ts` a partir del estado; no se guardan dos veces |
| **Lógica pura con tests** | Todo cálculo va en `lib/juego.ts` / `lib/frases.ts` con su `.test.ts` (entorno `node`) |
| **El estado cambia en un sitio** | `store/juegoStore.ts` (zustand + `persistencia.ts`, clave `pizarra-estelar:juego`, `version: 1`) |
| **Contenido en `data/`** | Rangos, frases, preguntas, jefes, medallas, fondos y consejos son archivos de datos |
| **No se farmea** | Repetir un ejercicio ya hecho no vuelve a dar su XP completa (se guarda el **mejor** resultado) |
| **Accesible** | `prefers-reduced-motion` quita confeti y animaciones; todo con teclado; los popups no roban el foco mientras escribes |
| **Sin dependencias nuevas** | Confeti, sonidos y temporizadores hechos a mano (cada uno < 60 líneas) |
| **Sin imágenes con copyright** | Los fondos son **escenas propias en CSS** (o fotos libres de Unsplash con crédito). Nada de personajes ni capturas de videojuegos comerciales |

### 🗺️ Plan por fases (1 fase = 1 commit en `v2-juego`)

| Fase | Qué | Archivos nuevos principales | Commit |
|---|---|---|---|
| 1 | Motor del juego: tipos, datos y cálculos puros | `types/juego.ts` · `data/juego.ts` · `lib/juego.ts` (+test) | `feat(juego): motor de XP, rangos, rachas y combos` |
| 2 | Store y conexión con el aula | `store/juegoStore.ts` · cambios en `useCorreccion`, `useAula`, `useTaller` | `feat(juego): el aula da XP y combos` |
| 3 | HUD del jugador, corazones y celebraciones | `features/juego/components/*` · `components/Confeti.tsx` | `feat(juego): HUD, corazones y confeti` |
| 4 | Profesor con personalidad | `data/frasesProfesor.ts` · `lib/frases.ts` (+test) | `feat(juego): el profesor tiene personalidad` |
| 5 | Preguntas relámpago ⚡ | `data/relampago.ts` · `Relampago.tsx` · `useCuentaAtras.ts` | `feat(juego): preguntas relámpago` |
| 6 | Jefes finales 👾 y medallas 🏅 | `data/jefes.ts` · `data/medallas.ts` · `MedallasPage.tsx` | `feat(juego): jefes finales y medallas` |
| 7 | Fondos que cambian 🏝️ | `data/fondos.ts` · `styles/escenas.css` · `FondoEscena.tsx` | `feat(juego): escenas de fondo` |
| 8 | Mensajes sorpresa, cofre diario y misiones | `data/consejos.ts` · `MensajeSorpresa.tsx` · `CofreDiario.tsx` · `Misiones.tsx` | `feat(juego): sorpresas, cofre y misiones` |
| 9 | Docs, revisión y prueba completa | `docs/*` | `docs(juego): v2 documentada` |

Cada fase: ticket en el CEREBRO → test en rojo → código → `npm run check` → `npm run e2e` → capturas → docs → commit → Oscar dice "hecho".

---

## 🧱 Fase 1 · Motor del juego (solo lógica pura)

### 1.1 `frontend/src/types/juego.ts` (nuevo)

```ts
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
  return typeof e.logros === 'object' && e.logros !== null && !Array.isArray(e.logros)
    && typeof e.xpExtra === 'number' && Array.isArray(e.diasActivos) && Array.isArray(e.medallas)
}
```

### 1.2 `frontend/src/data/juego.ts` (nuevo)

```ts
// Reglas del juego: XP por nivel, bonus, rangos y cada cuántos ejercicios cambia el fondo.

export const XP_POR_NIVEL = { 1: 10, 2: 20, 3: 40 } as const
export const MULT_A_LA_PRIMERA = 2          // sin fallos, sin pistas y sin profesor
export const MULT_CON_PROFESOR = 0.5
export const PENALIZA_FALLO = 0.15          // -15 % por cada fallo
export const PENALIZA_PISTA = 0.1           // -10 % por cada pista pedida
export const MULT_MINIMO = 0.5
export const XP_REPASO = 8                  // acertar un repaso: premio a la memoria
export const XP_COMBO_POR_PASO = 2          // bonus = combo × 2, hasta COMBO_TOPE
export const COMBO_TOPE = 5
export const HITOS_COMBO = [3, 5, 10, 15, 20]
export const HITOS_RACHA = [3, 7, 14, 30, 60, 100]
export const XP_RELAMPAGO_ACIERTO = 15
export const XP_RELAMPAGO_RAPIDO = 5        // si contesta con más de 10 s de sobra
export const SEGUNDOS_RELAMPAGO = 15
export const XP_JEFE = 100
export const EJERCICIOS_POR_FONDO = 6       // cada 6 ejercicios nuevos, escena nueva
export const MAX_DIAS_GUARDADOS = 400

export interface Rango { id: string; nombre: string; emoji: string; desde: number }

/** Ordenados de menos a más XP. */
export const RANGOS: Rango[] = [
  { id: 'novato', nombre: 'Novato', emoji: '🐣', desde: 0 },
  { id: 'aprendiz', nombre: 'Aprendiz', emoji: '📘', desde: 150 },
  { id: 'explorador', nombre: 'Explorador de Carpetas', emoji: '🧭', desde: 400 },
  { id: 'hacker-terminal', nombre: 'Hacker de Terminal', emoji: '💻', desde: 800 },
  { id: 'maquetador', nombre: 'Maquetador Ninja', emoji: '🥷', desde: 1400 },
  { id: 'domador-css', nombre: 'Domador de CSS', emoji: '🎨', desde: 2200 },
  { id: 'mago-js', nombre: 'Mago de JavaScript', emoji: '🧙', desde: 3200 },
  { id: 'arquitecto-js', nombre: 'Arquitecto JS', emoji: '🏛️', desde: 4500 },
  { id: 'leyenda-react', nombre: 'Leyenda de React', emoji: '⚛️', desde: 6500 },
]
```

> 🔧 Ajusta los umbrales de `RANGOS` cuando sepas cuánta XP total da el temario (`sum(XP_POR_NIVEL × 2)` de todos los ejercicios). La idea: subir de rango **cada 1-2 sesiones** al principio y algo más despacio después.

### 1.3 `frontend/src/lib/juego.ts` (nuevo)

```ts
// Cálculos del juego: XP de un acierto, rango, racha de días, combo y registrar un resultado.
import {
  COMBO_TOPE, HITOS_COMBO, HITOS_RACHA, MAX_DIAS_GUARDADOS, MULT_A_LA_PRIMERA, MULT_CON_PROFESOR, MULT_MINIMO,
  PENALIZA_FALLO, PENALIZA_PISTA, RANGOS, XP_COMBO_POR_PASO, XP_POR_NIVEL, XP_REPASO, EJERCICIOS_POR_FONDO, type Rango,
} from '../data/juego'
import type { EstadoJuego, EventoJuego, ResultadoEjercicio } from '../types/juego'

/** Fecha local 'AAAA-MM-DD' (no UTC: una sesión a las 00:30 cuenta para hoy). */
export const diaLocal = (fecha: Date): string => fecha.toLocaleDateString('sv-SE')

const desdeDia = (dia: string): Date => {
  const [a, m, d] = dia.split('-').map(Number)
  return new Date(a ?? 1970, (m ?? 1) - 1, d ?? 1)
}

export function calcularXp(r: Pick<ResultadoEjercicio, 'nivel' | 'intentos' | 'pistas' | 'ayuda'>) {
  const base = XP_POR_NIVEL[r.nivel]
  const aLaPrimera = r.intentos === 0 && r.pistas === 0 && !r.ayuda
  const multiplicador = r.ayuda
    ? MULT_CON_PROFESOR
    : aLaPrimera ? MULT_A_LA_PRIMERA : Math.max(MULT_MINIMO, 1 - PENALIZA_FALLO * r.intentos - PENALIZA_PISTA * r.pistas)
  return { xp: Math.round(base * multiplicador), multiplicador, aLaPrimera }
}

export function xpTotal(e: EstadoJuego): number {
  return Object.values(e.logros).reduce((suma, l) => suma + l.xp, 0) + e.xpExtra
}

export function rangoDe(xp: number): { actual: Rango; siguiente: Rango | null; porcentaje: number } {
  const indice = RANGOS.reduce((idx, r, i) => (xp >= r.desde ? i : idx), 0)
  const actual = RANGOS[indice] ?? RANGOS[0]!
  const siguiente = RANGOS[indice + 1] ?? null
  const porcentaje = siguiente ? Math.round(((xp - actual.desde) / (siguiente.desde - actual.desde)) * 100) : 100
  return { actual, siguiente, porcentaje }
}

/** Días seguidos con actividad acabando hoy (o ayer, si hoy aún no ha jugado: la racha sigue viva). */
export function rachaDias(dias: string[], hoy: Date): number {
  const set = new Set(dias)
  const cursor = desdeDia(diaLocal(hoy))
  if (!set.has(diaLocal(cursor))) cursor.setDate(cursor.getDate() - 1)
  let racha = 0
  while (set.has(diaLocal(cursor))) {
    racha++
    cursor.setDate(cursor.getDate() - 1)
  }
  return racha
}

/** Índice de la escena de fondo según los ejercicios distintos completados. */
export const indiceFondo = (e: EstadoJuego, totalFondos: number): number =>
  totalFondos ? Math.floor(Object.keys(e.logros).length / EJERCICIOS_POR_FONDO) % totalFondos : 0

/** Registra un acierto y devuelve el estado nuevo y lo que hay que celebrar. */
export function registrarResultado(e: EstadoJuego, r: ResultadoEjercicio, ahora: Date): { estado: EstadoJuego; eventos: EventoJuego[] } {
  const eventos: EventoJuego[] = []
  const xpAntes = xpTotal(e)
  const rachaAntes = rachaDias(e.diasActivos, ahora)
  const calc = calcularXp(r)
  const combo = calc.aLaPrimera ? e.combo + 1 : 0
  const bonusCombo = combo >= 2 ? Math.min(combo, COMBO_TOPE) * XP_COMBO_POR_PASO : 0

  let logros = e.logros
  let xpExtra = e.xpExtra + bonusCombo
  if (r.esRepaso) {
    xpExtra += XP_REPASO
    eventos.push({ tipo: 'xp', cantidad: XP_REPASO + bonusCombo, multiplicador: 1, motivo: '🧠 Repaso superado' })
  } else {
    const previo = e.logros[r.id]
    const mejora = Math.max(0, calc.xp - (previo?.xp ?? 0))
    if (!previo || mejora > 0 || (calc.aLaPrimera && !previo.aLaPrimera)) {
      logros = { ...e.logros, [r.id]: { xp: Math.max(calc.xp, previo?.xp ?? 0), aLaPrimera: calc.aLaPrimera || !!previo?.aLaPrimera, fecha: ahora.toISOString() } }
    }
    eventos.push({ tipo: 'xp', cantidad: mejora + bonusCombo, multiplicador: calc.multiplicador, motivo: calc.aLaPrimera ? '🎯 ¡A la primera!' : '✅ Ejercicio superado' })
  }

  const hoy = diaLocal(ahora)
  const diasActivos = e.diasActivos.includes(hoy) ? e.diasActivos : [...e.diasActivos, hoy].slice(-MAX_DIAS_GUARDADOS)
  const estado: EstadoJuego = { ...e, logros, xpExtra, diasActivos, combo, mejorCombo: Math.max(e.mejorCombo, combo) }

  if (HITOS_COMBO.includes(combo)) eventos.push({ tipo: 'combo', valor: combo })
  const rachaDespues = rachaDias(diasActivos, ahora)
  if (rachaDespues > rachaAntes && HITOS_RACHA.includes(rachaDespues)) eventos.push({ tipo: 'racha', dias: rachaDespues })
  const rangoAntes = rangoDe(xpAntes).actual.id
  const rangoNuevo = rangoDe(xpTotal(estado)).actual
  if (rangoNuevo.id !== rangoAntes) eventos.push({ tipo: 'rango', rangoId: rangoNuevo.id })
  return { estado, eventos }
}

/** Un fallo rompe el combo (los corazones los lleva el aula, no el juego). */
export const romperCombo = (e: EstadoJuego): EstadoJuego => (e.combo === 0 ? e : { ...e, combo: 0 })

/** Suma XP que no viene de un ejercicio (relámpago, jefe, cofre, misión). */
export function sumarXpExtra(e: EstadoJuego, cantidad: number): { estado: EstadoJuego; eventos: EventoJuego[] } {
  const antes = rangoDe(xpTotal(e)).actual.id
  const estado = { ...e, xpExtra: e.xpExtra + Math.max(0, Math.round(cantidad)) }
  const despues = rangoDe(xpTotal(estado)).actual
  return { estado, eventos: despues.id !== antes ? [{ tipo: 'rango', rangoId: despues.id }] : [] }
}
```

### 1.4 `frontend/src/lib/juego.test.ts` (nuevo, entorno `node`)

Casos mínimos, todos con fechas fijas (`new Date(2026, 11, 7, 10)`):

| Test | Espera |
|---|---|
| `calcularXp` nivel 1 a la primera | `xp: 20`, `multiplicador: 2`, `aLaPrimera: true` |
| nivel 2 con 1 fallo y 1 pista | `xp: 15` (20 × 0,75) |
| con Modo Profesor | `xp: 5` en nivel 1 |
| muchos fallos | nunca baja de `MULT_MINIMO` |
| repetir un ejercicio con peor resultado | `xpTotal` no cambia (no se farmea) |
| repetirlo mejor (de 10 a 20) | suma solo la diferencia: 10 |
| 3 aciertos seguidos a la primera | `combo: 3`, evento `combo` 3, bonus 4 + 6 |
| un fallo en medio | `romperCombo` → `combo: 0` |
| `rachaDias` hoy + ayer + anteayer | 3 |
| `rachaDias` sin hoy pero con ayer y anteayer | 2 (la racha sigue viva) |
| hueco de un día | la racha empieza de nuevo |
| cruzar de 140 a 160 XP | evento `rango` `aprendiz` |
| `indiceFondo` con 0, 5, 6 y 13 logros | 0, 0, 1, 2 |
| `esEstadoJuego` con basura (`null`, `[]`, `{}`) | `false` |

---

## 🔌 Fase 2 · Store y conexión con el aula

### 2.1 `frontend/src/store/persistencia.ts` (cambio pequeño)

```ts
export const CLAVES = { progreso: 'pizarra-estelar:progreso', ajustes: 'pizarra-estelar:ajustes', juego: 'pizarra-estelar:juego' } as const
```

### 2.2 `frontend/src/store/juegoStore.ts` (nuevo)

```ts
// Estado global del juego (XP, combos, medallas…) y la cola de cosas que celebrar. Único sitio donde cambia.
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { registrarResultado, romperCombo, sumarXpExtra } from '../lib/juego'
import { esEstadoJuego, JUEGO_VACIO, type EstadoJuego, type EventoJuego, type ResultadoEjercicio } from '../types/juego'
import { almacenNavegador, CLAVES } from './persistencia'

interface JuegoStore {
  juego: EstadoJuego
  celebrar: EventoJuego[]                  // cola para Celebraciones.tsx (no se guarda)
  registrar: (r: ResultadoEjercicio) => void
  fallar: () => void
  sumarExtra: (xp: number, motivo: string) => void
  ganarMedalla: (id: string) => void
  marcarRelampago: (temaId: string) => void
  abrirCofre: (dia: string, xp: number) => void
  sacarCelebracion: () => void
}

export const useJuego = create<JuegoStore>()(
  persist(
    (set) => ({
      juego: JUEGO_VACIO,
      celebrar: [],
      registrar: (r) => set((s) => {
        const { estado, eventos } = registrarResultado(s.juego, r, new Date())
        return { juego: estado, celebrar: [...s.celebrar, ...eventos] }
      }),
      fallar: () => set((s) => ({ juego: romperCombo(s.juego) })),
      sumarExtra: (xp, motivo) => set((s) => {
        const { estado, eventos } = sumarXpExtra(s.juego, xp)
        return { juego: estado, celebrar: [...s.celebrar, { tipo: 'xp', cantidad: xp, multiplicador: 1, motivo }, ...eventos] }
      }),
      ganarMedalla: (id) => set((s) => (s.juego.medallas.includes(id) ? {} : {
        juego: { ...s.juego, medallas: [...s.juego.medallas, id] },
        celebrar: [...s.celebrar, { tipo: 'medalla', medallaId: id }],
      })),
      marcarRelampago: (temaId) => set((s) => ({ juego: { ...s.juego, relampagosHechos: [...new Set([...s.juego.relampagosHechos, temaId])] } })),
      abrirCofre: (dia, xp) => set((s) => {
        if (s.juego.ultimoCofre === dia) return {}
        const { estado, eventos } = sumarXpExtra({ ...s.juego, ultimoCofre: dia }, xp)
        return { juego: estado, celebrar: [...s.celebrar, { tipo: 'xp', cantidad: xp, multiplicador: 1, motivo: '🎁 Cofre del día' }, ...eventos] }
      }),
      sacarCelebracion: () => set((s) => ({ celebrar: s.celebrar.slice(1) })),
    }),
    {
      name: CLAVES.juego,
      version: 1,
      storage: createJSONStorage(() => almacenNavegador),
      partialize: (s) => ({ juego: s.juego }),   // la cola de celebraciones no se guarda
      merge: (guardado, actual) => {
        const g = guardado as { juego?: unknown } | null
        return esEstadoJuego(g?.juego) ? { ...actual, juego: { ...JUEGO_VACIO, ...g.juego } } : actual
      },
    },
  ),
)
```

> ☁️ **Nube (opcional, fase posterior):** de momento el juego vive en el navegador. Si Oscar lo quiere en todos sus dispositivos: tabla `pizarra_juego (user_id pk, estado jsonb, actualizado)` con RLS y la plantilla del manual, y el mismo patrón que `features/progreso` (carga al entrar y sube cada cambio). **Riesgo alto:** pide el "vale".

### 2.3 `frontend/src/features/aula/hooks/useCorreccion.ts` (cambio)

Qué cambia: `entregar` recibe cuántas pistas pidió el alumno; al acertar avisa al juego, y al fallar rompe el combo.

```ts
import { useJuego } from '../../../store/juegoStore'
// …
  const registrarJuego = useJuego((s) => s.registrar)
  const fallarJuego = useJuego((s) => s.fallar)
// …
  const registrarFallo = () => {
    setFase('escribiendo')
    setIntentos(intentos + 1)
    fallarJuego()
    if (intentos + 1 >= MAX_INTENTOS) abrirProfesor()
  }

  const entregar = async (entrega: EntregaAlumno, pistasPedidas = 0) => {
    if (fase !== 'escribiendo' || !corregible) return
    setFase('corrigiendo')
    try {
      const r = await evaluarEjercicio(ejercicio, entrega)
      setResultados(r)
      if (r.length > 0 && r.every((x) => x.ok)) {
        // Se lee ANTES de acertar: después ya no estaría en el repaso.
        const esRepaso = useProgreso.getState().progreso.ejercicios[ejercicio.id]?.estado === 'repaso'
        setFase('aprobado')
        acertar(ejercicio.id, !usoAyuda)
        registrarJuego({ id: ejercicio.id, nivel: ejercicio.nivel, intentos, pistas: pistasPedidas, ayuda: usoAyuda, esRepaso })
      } else registrarFallo()
    } catch { /* igual que ahora: un fallo del corrector no cuenta */ }
  }
```

> ⚠️ Un fallo del **corrector** (el `catch`) **no** rompe el combo. Test que lo vigile.

### 2.4 `frontend/src/features/aula/hooks/useAula.ts` (cambio de 1 línea)

```ts
entregar: () => correccion.entregar({ codigo: codigo.lineas.join('\n'), terminal: terminal.sesion }, pistasPedidas),
```

Y exportar también `pistasPedidas` y `usoAyuda` (ya está en `...correccion`) para el profesor de la fase 4.

### 2.5 `frontend/src/features/aula/hooks/useTaller.ts` (cambio)

En `completar()`, después de `acertar(ejercicio.id, true)`:

```ts
useJuego.getState().registrar({ id: ejercicio.id, nivel: ejercicio.nivel, intentos: 0, pistas: pistasVistas, ayuda: false, esRepaso: false })
```

### 2.6 Tests de la fase

- `useAula.test.ts` (ya es jsdom): acertar `js-23` a la primera → `useJuego.getState().juego.logros['js-23'].xp` es 40 (nivel 2 × 2). Resetea `useJuego` en `beforeEach` con `useJuego.setState({ juego: JUEGO_VACIO, celebrar: [] })`.
- Fallar y luego acertar → `combo` 0 y XP < 40.
- Pedir 1 pista y acertar → multiplicador 0,9.

---

## 🖥️ Fase 3 · HUD del jugador, corazones y celebraciones

### 3.1 Estructura nueva

```
frontend/src/features/juego/
├── components/
│   ├── BarraJugador.tsx      ← rango, barra de XP, racha 🔥 y combo ⚡ (en la cabecera)
│   ├── Corazones.tsx         ← ❤️❤️🖤 en vez de los rombos de intentos
│   ├── Celebraciones.tsx     ← lee la cola del store y enseña toasts / subida de rango
│   └── ToastXp.tsx           ← "+40 XP ×2 · ¡A la primera!"
└── hooks/
    └── useJugador.ts         ← XP, rango, racha y combo ya calculados para la interfaz
frontend/src/components/Confeti.tsx   ← compartido (jefes, rangos, medallas)
```

### 3.2 `features/juego/hooks/useJugador.ts`

```ts
// Datos del jugador listos para pintar: XP total, rango, racha y combo.
import { rachaDias, rangoDe, xpTotal } from '../../../lib/juego'
import { useJuego } from '../../../store/juegoStore'

export function useJugador() {
  const juego = useJuego((s) => s.juego)
  const xp = xpTotal(juego)
  return { xp, ...rangoDe(xp), racha: rachaDias(juego.diasActivos, new Date()), combo: juego.combo, mejorCombo: juego.mejorCombo }
}
```

### 3.3 `features/juego/components/BarraJugador.tsx`

```tsx
// HUD del jugador en la cabecera: rango con su barra de XP, racha de días y combo actual.
import { useJugador } from '../hooks/useJugador'

export function BarraJugador() {
  const j = useJugador()
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-full border border-chip bg-panel px-4 py-2 text-sm" aria-label="Tu nivel">
      <span className="font-titulo font-semibold text-fuerte">{j.actual.emoji} {j.actual.nombre}</span>
      <div className="flex min-w-36 flex-1 flex-col gap-1">
        <div role="progressbar" aria-label={`XP hasta ${j.siguiente?.nombre ?? 'el máximo'}`} aria-valuenow={j.porcentaje} aria-valuemin={0} aria-valuemax={100} className="barra-fondo h-2 overflow-hidden rounded-full">
          <div className="barra-relleno barra-xp h-full rounded-full" style={{ width: `${j.porcentaje}%` }} />
        </div>
        <span className="text-xs text-suave">{j.xp} XP{j.siguiente ? ` · ${j.siguiente.desde - j.xp} para ${j.siguiente.emoji}` : ' · ¡rango máximo!'}</span>
      </div>
      <span title="Días seguidos practicando" className={j.racha > 0 ? 'racha-viva' : 'text-suave'}>🔥 {j.racha}</span>
      {j.combo >= 2 ? <span className="combo-activo font-bold text-acento-2" aria-live="polite">⚡ ×{j.combo}</span> : null}
    </div>
  )
}
```

**Dónde:** `app/Layout.tsx`, justo debajo del `<header>` y antes de `<EstadoSesion />`. No se enseña en la pantalla de login (`pideLogin`).

### 3.4 `features/juego/components/Corazones.tsx`

```tsx
// Vidas del ejercicio: un corazón por intento que queda; el que se pierde se rompe con animación.
import { MAX_INTENTOS } from '../../../data/textos'

export function Corazones({ intentos }: { intentos: number }) {
  const quedan = Math.max(0, MAX_INTENTOS - intentos)
  return (
    <div role="img" aria-label={`Te quedan ${quedan} de ${MAX_INTENTOS} vidas`} className="flex items-center gap-1 text-xl">
      {Array.from({ length: MAX_INTENTOS }, (_, i) => (
        <span key={i} aria-hidden="true" className={i < quedan ? 'corazon' : 'corazon corazon-roto'}>{i < quedan ? '❤️' : '🖤'}</span>
      ))}
    </div>
  )
}
```

**Dónde:** en `features/aula/components/CabeceraEjercicio.tsx`, sustituye el bloque `Intentos` + rombos por `<Corazones intentos={intentos} />` (solo si `intentos !== undefined`). En `data/textos.ts`, cambia los mensajes de fallo: "Te quedan 2 vidas ❤️❤️" en vez de "quedan 2 intentos".

### 3.5 `components/Confeti.tsx` (sin dependencias)

```tsx
// Confeti en canvas durante ~1,8 s. No pinta nada si el sistema pide menos movimiento.
import { useEffect, useRef } from 'react'

const PIEZAS = 140
const DURACION_MS = 1800

export function Confeti({ disparo }: { disparo: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || disparo === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const css = getComputedStyle(document.documentElement)
    const colores = ['--cian', '--violeta', '--magenta', '--bien', '--acento-2'].map((v) => css.getPropertyValue(v).trim() || '#38e1ff')
    const piezas = Array.from({ length: PIEZAS }, () => ({
      x: canvas.width / 2, y: canvas.height / 3,
      vx: (Math.random() - 0.5) * 16, vy: Math.random() * -14 - 4,
      giro: Math.random() * Math.PI, tam: 6 + Math.random() * 6,
      color: colores[Math.floor(Math.random() * colores.length)] ?? '#38e1ff',
    }))
    const inicio = performance.now()
    let marco = 0
    const pintar = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of piezas) {
        p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.giro += 0.2
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.giro)
        ctx.fillStyle = p.color; ctx.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam / 2)
        ctx.restore()
      }
      if (t - inicio < DURACION_MS) marco = requestAnimationFrame(pintar)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    marco = requestAnimationFrame(pintar)
    return () => cancelAnimationFrame(marco)
  }, [disparo])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50" />
}
```

`disparo` es un número que sube cada vez que hay que lanzar confeti (así se puede repetir).

### 3.6 `features/juego/components/Celebraciones.tsx`

```tsx
// Saca de una en una las celebraciones del juego: toast de XP, combo, racha, medalla o subida de rango (con confeti).
import { useEffect, useState } from 'react'
import { Confeti } from '../../../components/Confeti'
import { RANGOS } from '../../../data/juego'
import { MEDALLAS } from '../../../data/medallas'
import { useJuego } from '../../../store/juegoStore'
import type { EventoJuego } from '../../../types/juego'

const DURACION_TOAST_MS = 2600

function texto(e: EventoJuego): { titulo: string; detalle: string; grande: boolean } {
  switch (e.tipo) {
    case 'xp': return { titulo: `+${e.cantidad} XP${e.multiplicador > 1 ? ` ×${e.multiplicador}` : ''}`, detalle: e.motivo, grande: false }
    case 'combo': return { titulo: `⚡ COMBO ×${e.valor}`, detalle: '¡No hay quien te pare!', grande: false }
    case 'racha': return { titulo: `🔥 ${e.dias} días seguidos`, detalle: 'La constancia es tu superpoder.', grande: true }
    case 'medalla': {
      const m = MEDALLAS.find((x) => x.id === e.medallaId)
      return { titulo: `${m?.emoji ?? '🏅'} ¡Medalla!`, detalle: m?.nombre ?? e.medallaId, grande: true }
    }
    case 'rango': {
      const r = RANGOS.find((x) => x.id === e.rangoId)
      return { titulo: `${r?.emoji ?? '🎖️'} ¡Nuevo rango!`, detalle: r?.nombre ?? e.rangoId, grande: true }
    }
  }
}

export function Celebraciones() {
  const actual = useJuego((s) => s.celebrar[0])
  const sacar = useJuego((s) => s.sacarCelebracion)
  const [disparo, setDisparo] = useState(0)

  useEffect(() => {
    if (!actual) return
    if (actual.tipo === 'xp' && actual.cantidad === 0) { sacar(); return }
    if (texto(actual).grande) setDisparo((n) => n + 1)
    const t = window.setTimeout(sacar, DURACION_TOAST_MS)
    return () => window.clearTimeout(t)
  }, [actual, sacar])

  const t = actual ? texto(actual) : null
  return (
    <>
      <Confeti disparo={disparo} />
      {t ? (
        <div role="status" aria-live="polite" className={`toast-juego ${t.grande ? 'toast-grande' : ''}`} onClick={sacar}>
          <strong className="font-titulo text-lg">{t.titulo}</strong>
          <span className="text-sm">{t.detalle}</span>
        </div>
      ) : null}
    </>
  )
}
```

**Dónde:** una sola vez, en `app/Layout.tsx`, al final del `div` principal.

> 🔧 Este archivo importa `data/medallas.ts` (fase 6). En la fase 3, crea `MEDALLAS` como `[]` provisional para que compile.

### 3.7 `styles/global.css` (añadir al final; colores solo desde variables)

```css
/* ---------- Modo juego ---------- */
.barra-xp { transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.racha-viva { display: inline-block; animation: llama 1.4s ease-in-out infinite; }
@keyframes llama { 0%, 100% { transform: scale(1) rotate(-3deg); } 50% { transform: scale(1.12) rotate(3deg); } }
.combo-activo { animation: latido 0.9s ease-in-out infinite; }
.corazon { display: inline-block; animation: latido 1.6s ease-in-out infinite; }
.corazon-roto { animation: romper 0.5s ease-out both; opacity: 0.55; }
@keyframes latido { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.18); } 30% { transform: scale(1); } }
@keyframes romper { 0% { transform: scale(1.3) rotate(0); } 60% { transform: scale(0.8) rotate(-15deg); } 100% { transform: scale(1) rotate(0); } }

.toast-juego {
  position: fixed; left: 50%; bottom: 2rem; z-index: 60;
  display: flex; flex-direction: column; align-items: center; gap: 0.15rem;
  padding: 0.85rem 1.6rem; border-radius: 999px; cursor: pointer;
  background: var(--degradado-boton); color: var(--texto-boton); box-shadow: var(--sombra-boton-hover);
  animation: toast-entra 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.toast-grande { bottom: 40%; padding: 1.5rem 2.5rem; border-radius: var(--radio-panel); }
.toast-grande strong { font-size: 1.6rem; }
@keyframes toast-entra { from { opacity: 0; transform: translate(-50%, 24px) scale(0.9); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }

@media (prefers-reduced-motion: reduce) {
  .racha-viva, .combo-activo, .corazon, .corazon-roto, .toast-juego { animation: none !important; }
}
```

### 3.8 Comprobación visual
Capturas en noche y día, PC y móvil: Inicio con la barra de jugador, el aula con 3, 2, 1 y 0 corazones, el toast de XP y la subida de rango con confeti.

---

## 🧑‍🏫 Fase 4 · Profesor con personalidad

### 4.1 `frontend/src/data/frasesProfesor.ts` (nuevo)

```ts
// Lo que dice el profesor según cómo vaya el ejercicio. Cortas, con chispa y nunca humillantes.
export const FRASES_PROFESOR = {
  aciertoPrimera: [
    '¡Brutal! Ni una pista. 🔥', '¡A la primera! Eso es tener las manos calientes.', 'Limpio, rápido y sin ayuda. Así se hace.',
    '¿Seguro que no eres tú el profesor? 😎', 'Perfecto. Siguiente, que estás en racha.', '¡Clavado! XP doble para ti.',
  ],
  aciertoTrasFallos: [
    'Costó, pero cayó. Eso también es aprender. 💪', 'Lo sacaste. El error de antes ya no lo vuelves a cometer.',
    'Bien peleado. Los mejores fallan y lo arreglan.', 'Ahí está. Insistir siempre gana.',
  ],
  aciertoConAyuda: [
    'Hecho. Mañana te lo vuelvo a poner y lo sacarás solo. 😉', 'Bien. Ahora a fijarlo en el repaso.',
  ],
  fallo2Vidas: ['Casi. Lee el FALLO: te dice exactamente qué mirar.', 'Uy, por poco. Respira y vuelve.', 'Te quedan 2 vidas. Ni una más regalada. 😏'],
  fallo1Vida: ['Última vida. ❤️ Despacio y con cabeza.', '¿Pides una pista o te la juegas? Tú decides. 🎲', 'Una vida. Este es el momento de los valientes.'],
  combo: ['¡COMBO! No pares ahora.', 'Estás en llamas. 🔥🔥', 'Esto ya es vicio del bueno.'],
  vuelta: ['¡De vuelta! Tienes 3 vidas nuevas. ❤️❤️❤️', 'Ahora que lo has visto, demuéstralo tú.'],
  inicio: ['Hoy escribes tú. Yo solo miro. 👀', 'Vamos a por XP.', 'Teclado listo. Adelante.'],
} as const

export type MomentoProfesor = keyof typeof FRASES_PROFESOR
```

### 4.2 `frontend/src/lib/frases.ts` (nuevo, con test)

```ts
// Elige una frase de una lista de forma estable: la misma "semilla" da siempre la misma frase (no parpadea al repintar).

/** Hash de texto sencillo (djb2): estable entre ejecuciones. */
export function hashTexto(texto: string): number {
  let h = 5381
  for (let i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0
  return h
}

export function elegirFrase(lista: readonly string[], semilla: string): string {
  if (!lista.length) return ''
  return lista[hashTexto(semilla) % lista.length] ?? lista[0] ?? ''
}
```

Test: misma semilla → misma frase; lista vacía → `''`; 100 semillas distintas usan al menos 3 frases de 6.

### 4.3 Conectarlo: `features/aula/hooks/useAula.ts` → `elegirMensaje`

Sustituye los textos fijos por momentos del profesor. La semilla incluye ejercicio, intentos y fase para que la frase cambie al cambiar la situación y no al repintar:

```ts
import { FRASES_PROFESOR, type MomentoProfesor } from '../../../data/frasesProfesor'
import { elegirFrase } from '../../../lib/frases'

function momento(fase: Fase, intentos: number, pistas: number, usoAyuda: boolean): MomentoProfesor | null {
  if (fase === 'aprobado') return usoAyuda ? 'aciertoConAyuda' : intentos === 0 && pistas === 0 ? 'aciertoPrimera' : 'aciertoTrasFallos'
  if (intentos === MAX_INTENTOS - 1) return 'fallo1Vida'
  if (intentos > 0) return 'fallo2Vidas'
  return null
}
// En el return de useAula:
// const m = momento(fase, intentos, pistasPedidas, usoAyuda)
// mensaje: m ? elegirFrase(FRASES_PROFESOR[m], `${ejercicio.id}:${fase}:${intentos}`) : elegirMensaje(…lo de ahora…)
```

Regla: el Modo Profesor y los mensajes de error del corrector **no cambian** (son información, no personalidad).

---

## ⚡ Fase 5 · Preguntas relámpago ("¿Te acuerdas?")

**Cuándo salen:** al aprobar el **último ejercicio de un tema**, si ese tema tiene preguntas y aún no se ha jugado su relámpago. Son 3 preguntas de 15 s cada una, con 4 opciones. Cada acierto da +15 XP, y +5 extra si contesta con más de 10 s de sobra.

### 5.1 Tipo (en `types/juego.ts`)

```ts
export interface PreguntaRelampago {
  id: string
  temaId: string
  pregunta: string
  opciones: [string, string, string, string]
  correcta: 0 | 1 | 2 | 3
  explicacion: string     // 1 frase, se enseña al responder
}
```

### 5.2 `frontend/src/data/relampago.ts` (nuevo, ejemplos reales del temario)

```ts
// Preguntas relámpago por tema: 15 segundos, 4 opciones, de memoria.
import type { PreguntaRelampago } from '../types/juego'

export const PREGUNTAS_RELAMPAGO: PreguntaRelampago[] = [
  { id: 'rel-pwd', temaId: 'terminal-moverse', pregunta: '¿Qué comando te dice en qué carpeta estás?', opciones: ['ls', 'pwd', 'cd', 'where'], correcta: 1, explicacion: 'pwd = print working directory.' },
  { id: 'rel-cd-arriba', temaId: 'terminal-moverse', pregunta: '¿Cómo subes a la carpeta de arriba?', opciones: ['cd /', 'cd ~', 'cd ..', 'cd -up'], correcta: 2, explicacion: 'Los dos puntos son "la carpeta padre".' },
  { id: 'rel-ls-a', temaId: 'terminal-moverse', pregunta: '¿Qué opción de ls enseña los archivos ocultos?', opciones: ['-h', '-a', '-o', '-x'], correcta: 1, explicacion: '-a = all, incluye los que empiezan por punto.' },
  { id: 'rel-mkdir', temaId: 'terminal-crear', pregunta: '¿Qué comando crea una carpeta?', opciones: ['touch', 'mkdir', 'new', 'md -f'], correcta: 1, explicacion: 'mkdir = make directory.' },
  { id: 'rel-mkdir-p', temaId: 'terminal-crear', pregunta: '¿Qué hace mkdir -p web/css?', opciones: ['Borra web', 'Crea web y css dentro', 'Da error', 'Crea un archivo'], correcta: 1, explicacion: '-p crea también las carpetas intermedias.' },
  { id: 'rel-redir', temaId: 'terminal-crear', pregunta: 'echo "hola" > a.txt ¿qué hace si a.txt ya tenía texto?', opciones: ['Lo añade al final', 'Lo borra y escribe hola', 'Da error', 'No hace nada'], correcta: 1, explicacion: '> sobrescribe; >> añade al final.' },
  { id: 'rel-suma-texto', temaId: '<id-del-tema-de-tipos-js>', pregunta: '¿Qué devuelve \'5\' + 1?', opciones: ['6', '"51"', 'NaN', 'Error'], correcta: 1, explicacion: 'Con un texto, + concatena.' },
  { id: 'rel-resta-texto', temaId: '<id-del-tema-de-tipos-js>', pregunta: '¿Qué devuelve \'5\' - 1?', opciones: ['4', '"51"', 'NaN', '"4"'], correcta: 0, explicacion: 'La resta convierte el texto en número.' },
  { id: 'rel-const', temaId: '<id-del-tema-de-variables-js>', pregunta: '¿Qué pasa si reasignas una const?', opciones: ['Nada', 'Cambia el valor', 'TypeError', 'Se vuelve let'], correcta: 2, explicacion: 'const no se puede reasignar.' },
]
```

> 🔧 Sustituye los `<id-del-tema-…>` por los ids reales de `data/js/01-fundamentos.ts` y añade 3-6 preguntas por tema. Un test en `lib/temario.test.ts` comprueba que cada `temaId` existe y que no hay ids repetidos.

### 5.3 `features/juego/hooks/useCuentaAtras.ts`

```ts
// Cuenta atrás en segundos. Se para en 0 y se reinicia al cambiar `clave`.
import { useEffect, useState } from 'react'

export function useCuentaAtras(segundos: number, activa: boolean, clave: string) {
  const [quedan, setQuedan] = useState(segundos)
  useEffect(() => { setQuedan(segundos) }, [clave, segundos])
  useEffect(() => {
    if (!activa || quedan <= 0) return
    const t = window.setTimeout(() => setQuedan((q) => q - 1), 1000)
    return () => window.clearTimeout(t)
  }, [activa, quedan])
  return quedan
}
```

> 🔧 Si ESLint (`react-hooks`) avisa del `setQuedan` dentro del primer efecto, quita ese efecto y monta el contador de cada pregunta en un subcomponente con `key={p.id}`: React lo reinicia solo.

### 5.4 `features/juego/components/Relampago.tsx`

Modal (`role="dialog"`, `aria-modal="true"`, foco en la primera opción, Escape = saltar):

```tsx
// Reto relámpago: N preguntas de 15 s con 4 opciones. Al acabar, avisa con cuántas acertó y cuántas rápido.
import { useState } from 'react'
import { SEGUNDOS_RELAMPAGO } from '../../../data/juego'
import type { PreguntaRelampago } from '../../../types/juego'
import { useCuentaAtras } from '../hooks/useCuentaAtras'

interface Props { preguntas: PreguntaRelampago[]; onTerminar: (aciertos: number, rapidas: number) => void }

export function Relampago({ preguntas, onTerminar }: Props) {
  const [indice, setIndice] = useState(0)
  const [elegida, setElegida] = useState<number | null>(null)
  const [cuenta, setCuenta] = useState({ aciertos: 0, rapidas: 0 })
  const p = preguntas[indice]
  const quedan = useCuentaAtras(SEGUNDOS_RELAMPAGO, elegida === null, p?.id ?? '')
  if (!p) return null
  const resuelta = elegida !== null || quedan === 0

  const responder = (i: number) => {
    if (resuelta) return
    setElegida(i)
    if (i === p.correcta) setCuenta((c) => ({ aciertos: c.aciertos + 1, rapidas: c.rapidas + (quedan > 10 ? 1 : 0) }))
  }
  const siguiente = () => {
    if (indice + 1 >= preguntas.length) { onTerminar(cuenta.aciertos, cuenta.rapidas); return }
    setIndice(indice + 1); setElegida(null)
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="titulo-relampago" className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4">
      <div className="hud-borde hud w-full max-w-xl"><div className="hud-interior hud flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <h2 id="titulo-relampago" className="m-0 font-titulo text-xl text-fuerte">⚡ ¿Te acuerdas? {indice + 1}/{preguntas.length}</h2>
          <span className={`font-codigo text-2xl ${quedan <= 5 ? 'text-mal' : 'text-acento'}`} aria-live="off">{quedan}s</span>
        </div>
        <div className="barra-fondo h-1.5 rounded-full"><div className="barra-relleno h-full rounded-full" style={{ width: `${(quedan / SEGUNDOS_RELAMPAGO) * 100}%`, transition: 'width 1s linear' }} /></div>
        <p className="m-0 text-lg text-fuerte">{p.pregunta}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {p.opciones.map((o, i) => {
            const estado = !resuelta ? '' : i === p.correcta ? 'border-bien text-bien' : i === elegida ? 'border-mal text-mal' : 'opacity-60'
            return <button key={i} type="button" onClick={() => responder(i)} disabled={resuelta} autoFocus={i === 0} className={`boton-contorno min-h-12 justify-start rounded-xl border border-chip px-4 font-codigo text-sm text-texto ${estado}`}>{o}</button>
          })}
        </div>
        {resuelta ? <p role="status" className="m-0 text-sm text-suave">{quedan === 0 && elegida === null ? '⏰ ¡Tiempo! ' : ''}{p.explicacion}</p> : null}
        {resuelta ? <button type="button" onClick={siguiente} className="boton-neon self-end px-6 py-2.5 font-bold">{indice + 1 >= preguntas.length ? 'Terminar' : 'Siguiente →'}</button> : null}
      </div></div>
    </div>
  )
}
```

### 5.5 Dónde se lanza

- `lib/temario.ts` → nueva función con su test:
  ```ts
  /** Id del tema si este ejercicio es el último de su tema; si no, undefined. */
  export function temaQueTermina(id: string): string | undefined {
    const u = porId.get(id)
    if (!u?.temaId) return undefined
    return siguienteEjercicio(id) && porId.get(siguienteEjercicio(id)!)?.temaId === u.temaId ? undefined : u.temaId
  }
  ```
- `features/aula/AulaPage.tsx` → en `AulaPizarra`:
  ```tsx
  const temaFin = aula.fase === 'aprobado' ? temaQueTermina(ejercicio.id) : undefined
  const hechos = useJuego((s) => s.juego.relampagosHechos)
  const preguntas = temaFin && !hechos.includes(temaFin) ? PREGUNTAS_RELAMPAGO.filter((p) => p.temaId === temaFin).slice(0, 3) : []
  // …al final del JSX:
  {preguntas.length ? <Relampago preguntas={preguntas} onTerminar={(a, r) => {
    useJuego.getState().marcarRelampago(temaFin!)
    useJuego.getState().sumarExtra(a * XP_RELAMPAGO_ACIERTO + r * XP_RELAMPAGO_RAPIDO, `⚡ Relámpago: ${a}/${preguntas.length}`)
  }} /> : null}
  ```
  Baraja las preguntas con `elegirFrase`/hash del día si quieres que varíen; no uses `Math.random` en el render.

**Extra (opcional y muy adictivo):** ruta `/relampago`, un **Modo Contrarreloj** de 60 s con preguntas de los temas ya completados. Cada acierto suma 1 punto y se guarda el récord personal (`mejorRelampago` en `EstadoJuego`, con migración `version: 2` y test). Va en el menú como "⚡ Reto".

---

## 👾 Fase 6 · Jefes finales y medallas

### 6.1 Tipo y datos: `frontend/src/data/jefes.ts`

Un jefe es un **ejercicio más** (mismo tipo `Ejercicio`, nivel 3), con nombre, emoji y frase de jefe. Así se corrige con los correctores que ya existen.

```ts
// Jefes finales: un reto grande por módulo que se desbloquea al completar el módulo entero.
import type { Ejercicio } from '../types/temario'

export interface JefeFinal { moduloId: string; nombre: string; emoji: string; frase: string; ejercicio: Ejercicio }

export const JEFES: JefeFinal[] = [
  {
    moduloId: 'terminal', nombre: 'El Guardián de las Carpetas', emoji: '🗿',
    frase: 'Nadie entra en mi servidor sin una estructura perfecta…',
    ejercicio: {
      id: 'jefe-terminal', nivel: 3, lenguaje: 'terminal',
      enunciado: 'Crea la carpeta tienda-online con index.html, css/estilos.css y js/app.js dentro, escribe "Hola tienda" en index.html y termina dentro de tienda-online.',
      pistas: ['mkdir -p crea varias carpetas de golpe.', 'echo "texto" > archivo escribe dentro.', 'Acaba con cd para quedarte dentro.'],
      comprobaciones: [
        { tipo: 'existe', ruta: 'tienda-online/index.html', es: 'archivo' },
        { tipo: 'existe', ruta: 'tienda-online/css/estilos.css', es: 'archivo' },
        { tipo: 'existe', ruta: 'tienda-online/js/app.js', es: 'archivo' },
        { tipo: 'contenido', ruta: 'tienda-online/index.html', espera: 'Hola tienda' },
        { tipo: 'cwd', ruta: '/home/oscar/tienda-online' },
      ],
      ejemploProfesor: ['mkdir -p blog/img', 'touch blog/index.html', 'echo "Hola blog" > blog/index.html', 'cd blog'],
      teoriaIds: ['mkdir', 'touch', 'echo-cat', 'cd'],
    },
  },
  {
    moduloId: '<id-modulo-funciones-js>', nombre: 'La Calculadora Maldita', emoji: '🧮',
    frase: 'Mis funciones nunca devuelven lo que esperas… ¿o sí?',
    ejercicio: {
      id: 'jefe-funciones', nivel: 3, lenguaje: 'js',
      enunciado: 'Crea la función precioFinal(precio, descuento) que devuelve el precio con el descuento aplicado (descuento en %), redondeado a 2 decimales. Si el descuento no está entre 0 y 100, devuelve null.',
      pistas: ['precio * (1 - descuento / 100)', 'Math.round(x * 100) / 100 redondea a 2 decimales.', 'Comprueba primero el descuento con un if.'],
      comprobaciones: [
        { tipo: 'existeFuncion', nombre: 'precioFinal' },
        { tipo: 'test', llamada: 'precioFinal(100, 20)', espera: 80 },
        { tipo: 'test', llamada: 'precioFinal(19.99, 15)', espera: 16.99 },
        { tipo: 'test', llamada: 'precioFinal(50, 0)', espera: 50 },
        { tipo: 'test', llamada: 'precioFinal(50, 120)', espera: null },
        { tipo: 'test', llamada: 'precioFinal(50, -5)', espera: null },
      ],
      ejemploProfesor: ['function conIva(precio) {', '  return Math.round(precio * 1.21 * 100) / 100', '}'],
      teoriaIds: ['<ids-de-tarjetas-de-funciones>'],
    },
  },
]
```

> 🔧 Comprueba los `moduloId` y `teoriaIds` reales con `grep "id: '" frontend/src/data/js/*.ts`. Antes de añadir cada jefe, resuélvelo tú en el aula para confirmar que se puede ganar. Haz uno por módulo: HTML ("La Landing Imposible"), CSS ("El Centrador Infernal" 😈), JS DOM, React (en Modo Taller).

### 6.2 Que el aula conozca a los jefes: `lib/temario.ts`

- En `indexar()`, añade los jefes con `titulo: '👾 ' + jefe.nombre`, la `seccion` del módulo y un campo nuevo opcional `jefe?: JefeFinal` en `UbicacionEjercicio`.
- Así `/aula/jefe-terminal` funciona sin rutas nuevas.
- Nueva función `jefeDesbloqueado(moduloId, progreso)`: todos los ejercicios del módulo están `completado`.
- Tests: los ids de jefe son únicos en todo el temario, y un jefe está bloqueado hasta completar su módulo.

### 6.3 Mostrar los jefes

| Dónde | Qué |
|---|---|
| `features/temario/TemarioPage.tsx`, al final de cada módulo | Tarjeta **👾 Jefe final** con `hud-profesor`: bloqueada (🔒 + "Completa el módulo: x/y") o desbloqueada (pulsa y se mueve con `animation: latido`) |
| `CabeceraEjercicio.tsx` | Si `ubicacion.jefe`: banner con emoji grande, nombre y frase del jefe, y fondo rojo/morado (clase `.cabecera-jefe` en `global.css`) |
| `AulaPage.tsx` | Si se aprueba un jefe: `ganarMedalla('jefe-' + moduloId)`, `sumarExtra(XP_JEFE, '👾 ¡Jefe derrotado!')` y confeti |
| Bloqueo | Si se entra por URL a un jefe bloqueado, se enseña "🔒 Aún no. Completa el módulo primero" con enlace al temario |

### 6.4 Medallas: `frontend/src/data/medallas.ts`

```ts
// Medallas: se ganan solas al cumplir su condición. Las de jefe se dan al derrotarlo.
export type CondicionMedalla =
  | { tipo: 'ejercicios'; cantidad: number }
  | { tipo: 'aLaPrimera'; cantidad: number }
  | { tipo: 'combo'; valor: number }
  | { tipo: 'racha'; dias: number }
  | { tipo: 'xp'; cantidad: number }
  | { tipo: 'jefe'; moduloId: string }

export interface Medalla { id: string; nombre: string; emoji: string; descripcion: string; condicion: CondicionMedalla }

export const MEDALLAS: Medalla[] = [
  { id: 'primer-paso', nombre: 'Primer paso', emoji: '👣', descripcion: 'Tu primer ejercicio superado.', condicion: { tipo: 'ejercicios', cantidad: 1 } },
  { id: 'diez', nombre: 'Diez de diez', emoji: '🔟', descripcion: '10 ejercicios superados.', condicion: { tipo: 'ejercicios', cantidad: 10 } },
  { id: 'cincuenta', nombre: 'Medio centenar', emoji: '🏗️', descripcion: '50 ejercicios superados.', condicion: { tipo: 'ejercicios', cantidad: 50 } },
  { id: 'francotirador', nombre: 'Francotirador', emoji: '🎯', descripcion: '10 ejercicios a la primera.', condicion: { tipo: 'aLaPrimera', cantidad: 10 } },
  { id: 'combo-5', nombre: 'Imparable', emoji: '⚡', descripcion: 'Combo ×5.', condicion: { tipo: 'combo', valor: 5 } },
  { id: 'combo-10', nombre: 'Modo Dios', emoji: '🌩️', descripcion: 'Combo ×10.', condicion: { tipo: 'combo', valor: 10 } },
  { id: 'racha-7', nombre: 'Una semana entera', emoji: '📅', descripcion: '7 días seguidos practicando.', condicion: { tipo: 'racha', dias: 7 } },
  { id: 'racha-30', nombre: 'Hábito de acero', emoji: '🛡️', descripcion: '30 días seguidos.', condicion: { tipo: 'racha', dias: 30 } },
  { id: 'xp-1000', nombre: 'Mil XP', emoji: '💎', descripcion: '1.000 XP acumulada.', condicion: { tipo: 'xp', cantidad: 1000 } },
  { id: 'jefe-terminal', nombre: 'Guardián vencido', emoji: '🗿', descripcion: 'Derrotaste al jefe de la Terminal.', condicion: { tipo: 'jefe', moduloId: 'terminal' } },
]
```

`lib/juego.ts` → `medallasNuevas(estado, ahora): string[]` (las que se cumplen y aún no tiene; las de `jefe` no, que se dan a mano). Se llama al final de `registrarResultado` y de `sumarXpExtra`, y cada una añade un evento `medalla`. Con su test.

### 6.5 `features/juego/MedallasPage.tsx` + ruta `/medallas`

- Vitrina en rejilla: ganadas a color con su fecha; **no ganadas en gris con 🔒** y su descripción, para que den ganas.
- Arriba, un resumen: rango, XP, mejor combo, racha más larga y medallas x/y.
- En `app/App.tsx`: `const MedallasPage = lazy(() => import('../features/juego/MedallasPage'))` y `<Route path="medallas" … />`.
- En `Layout.tsx` → `ENLACES`: `{ a: '/medallas', texto: '🏅 Medallas' }`.

---

## 🏝️ Fase 7 · Fondos que cambian (escenas relajantes)

**Regla:** cada **6 ejercicios nuevos** (`EJERCICIOS_POR_FONDO`) cambia la escena. Hay un botón **📌 Mantener** (se queda esa escena) y **🔀 Cambiar** (pasa a la siguiente). Las escenas son **CSS propio**, sin imágenes con copyright: cero peso y cero licencias.

### 7.1 `frontend/src/data/fondos.ts`

```ts
// Escenas de fondo: se rotan cada pocos ejercicios. El CSS de cada una está en styles/escenas.css.
export interface Escena { id: string; nombre: string; emoji: string }

export const ESCENAS: Escena[] = [
  { id: 'espacio', nombre: 'Estación espacial', emoji: '🚀' },
  { id: 'playa', nombre: 'Código en la playa', emoji: '🏝️' },
  { id: 'bosque', nombre: 'Bosque al amanecer', emoji: '🌲' },
  { id: 'selva', nombre: 'Selva neón', emoji: '🌴' },
  { id: 'terminal', nombre: 'Servidor Linux', emoji: '🐧' },
  { id: 'pixel', nombre: 'Aventura 8 bits', emoji: '🗺️' },
  { id: 'cabana', nombre: 'Cabaña con lluvia', emoji: '🌧️' },
  { id: 'aurora', nombre: 'Aurora boreal', emoji: '🌌' },
]
```

### 7.2 Ajustes: `store/ajustesStore.ts` + `types/ajustes.ts`

- Campo nuevo `escenaFijada: string | null` (null = rotación automática) y `desfaseEscena: number` (lo que suma el botón 🔀).
- Acciones `fijarEscena(id | null)` y `siguienteEscena()`.
- `merge`: valida que `escenaFijada` sea un id de `ESCENAS` o `null` y que `desfaseEscena` sea un número. Si no, valores por defecto (los ajustes viejos siguen funcionando: test).

**Escena actual (una cifra, una función)**, en `lib/juego.ts`:
```ts
export function escenaActual(e: EstadoJuego, ids: string[], fijada: string | null, desfase: number): string {
  if (fijada && ids.includes(fijada)) return fijada
  return ids[(indiceFondo(e, ids.length) + desfase) % ids.length] ?? ids[0] ?? 'espacio'
}
```

### 7.3 `features/juego/components/FondoEscena.tsx`

```tsx
// Capa de fondo con la escena actual; al cambiar, se funde con la anterior.
import { ESCENAS } from '../../../data/fondos'
import { escenaActual } from '../../../lib/juego'
import { useAjustes } from '../../../store/ajustesStore'
import { useJuego } from '../../../store/juegoStore'

export function FondoEscena() {
  const juego = useJuego((s) => s.juego)
  const { escenaFijada, desfaseEscena } = useAjustes()
  const id = escenaActual(juego, ESCENAS.map((e) => e.id), escenaFijada, desfaseEscena)
  return <div key={id} aria-hidden="true" className={`escena escena-${id}`} />
}
```

**Dónde:** primera línea dentro del `div` raíz de `Layout.tsx`. El contenido necesita `relative z-10` para quedar por encima.

### 7.4 `features/juego/components/SelectorEscena.tsx`

Una pastilla pequeña en la cabecera (junto al modo día/noche): `🏝️ Código en la playa · 📌 · 🔀`.
- 📌 alterna `fijarEscena(id)` / `fijarEscena(null)`, con `aria-pressed`.
- 🔀 llama a `siguienteEscena()`.
- Al cambiar de escena por los ejercicios, toast suave: "🌴 Nueva escena desbloqueada: Selva neón".

### 7.5 `frontend/src/styles/escenas.css` (nuevo; importarlo en `global.css` tras `variables.css`)

```css
/* Escenas de fondo hechas solo con CSS (sin imágenes). En modo día se ven más suaves. */
.escena {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  opacity: var(--opacidad-escena, 0.55);
  animation: escena-entra 1.2s ease both;
}
[data-modo='dia'] .escena { --opacidad-escena: 0.22; }
@keyframes escena-entra { from { opacity: 0; } }

.escena-espacio {
  background:
    radial-gradient(2px 2px at 20% 30%, #fff, transparent), radial-gradient(1.5px 1.5px at 70% 20%, #fff, transparent),
    radial-gradient(1px 1px at 40% 80%, #fff, transparent), radial-gradient(1.5px 1.5px at 85% 65%, #fff, transparent),
    radial-gradient(600px 400px at 80% 10%, rgba(139, 92, 246, 0.35), transparent 70%),
    radial-gradient(500px 500px at 10% 90%, rgba(56, 225, 255, 0.25), transparent 70%), #050816;
}
.escena-playa {
  background:
    radial-gradient(160px 160px at 78% 22%, #ffd27a, rgba(255, 170, 80, 0.6) 40%, transparent 70%),
    linear-gradient(180deg, transparent 58%, rgba(255, 255, 255, 0.35) 58.5%, transparent 60%),
    linear-gradient(180deg, #ff9a8b 0%, #ffc3a0 30%, #4fc3dc 55%, #1e7fa8 68%, #f3d9a4 70%, #e6c48a 100%);
}
.escena-bosque {
  background:
    radial-gradient(220px 220px at 50% 40%, rgba(255, 230, 170, 0.7), transparent 70%),
    repeating-linear-gradient(90deg, transparent 0 60px, rgba(10, 40, 25, 0.55) 60px 74px, transparent 74px 140px),
    linear-gradient(180deg, #f7d9a8 0%, #9cc9a0 45%, #2f6b4f 75%, #173d2c 100%);
}
.escena-selva {
  background:
    radial-gradient(400px 260px at 15% 85%, rgba(0, 255, 170, 0.35), transparent 70%),
    radial-gradient(380px 300px at 90% 20%, rgba(255, 0, 200, 0.25), transparent 70%),
    repeating-radial-gradient(circle at 10% 110%, rgba(0, 120, 80, 0.5) 0 40px, transparent 40px 90px),
    linear-gradient(160deg, #021a14, #053b2a 60%, #02110d);
}
.escena-terminal {
  background:
    repeating-linear-gradient(0deg, rgba(0, 255, 120, 0.06) 0 2px, transparent 2px 4px),
    linear-gradient(rgba(0, 255, 120, 0.08) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(90deg, rgba(0, 255, 120, 0.08) 1px, transparent 1px) 0 0 / 28px 28px,
    radial-gradient(600px 400px at 50% 50%, rgba(0, 255, 120, 0.12), transparent 70%), #020a05;
}
.escena-pixel {
  background:
    linear-gradient(45deg, rgba(0, 0, 0, 0.12) 25%, transparent 25% 75%, rgba(0, 0, 0, 0.12) 75%) 0 0 / 32px 32px,
    linear-gradient(180deg, #6ec6ff 0%, #6ec6ff 55%, #7ac74f 55%, #5a9e3a 75%, #8b5a2b 75%, #6b4220 100%);
  image-rendering: pixelated;
}
.escena-cabana {
  background:
    repeating-linear-gradient(105deg, rgba(200, 220, 255, 0.12) 0 1px, transparent 1px 14px),
    radial-gradient(240px 160px at 30% 70%, rgba(255, 180, 90, 0.45), transparent 70%),
    linear-gradient(180deg, #1c2433, #2c3a4f 60%, #1a1f2a);
  animation: escena-entra 1.2s ease both, lluvia 0.6s linear infinite;
}
@keyframes lluvia { to { background-position: -14px 40px, 0 0, 0 0; } }
.escena-aurora {
  background:
    radial-gradient(700px 200px at 30% 25%, rgba(110, 231, 183, 0.45), transparent 70%),
    radial-gradient(600px 220px at 70% 35%, rgba(167, 139, 250, 0.4), transparent 70%),
    linear-gradient(180deg, #030712, #0b1b2e 70%, #0f2a3a);
}
@media (prefers-reduced-motion: reduce) { .escena { animation: none !important; } }
```

> 🎨 **Más bonito (opcional):** sustituir alguna escena por una **foto libre** de Unsplash (playa con portátil, bosque, cabaña). Descárgala optimizada (≤ 200 KB, `.webp`) en `frontend/public/escenas/`, pon `background-image: url('/escenas/playa.webp')` y añade el crédito del autor en `docs/CREDITOS.md`. **Nunca** capturas ni personajes de videojuegos (Zelda, Nintendo…): tienen copyright. Para el rollo "aventura", la escena `pixel` es propia.

> ♿ **Legibilidad:** los paneles ya son de cristal (`backdrop-filter`). Comprueba el contraste AA del texto encima de **cada** escena en noche y día. Si alguna no llega, sube la opacidad del panel o baja `--opacidad-escena`.

**Pizarra de terminal:** en `Pizarra.tsx`, si la escena es `terminal`, el tema de pizarra puede pasar a verde fósforo. Es opcional: lo decide Oscar.

---

## 💬 Fase 8 · Mensajes sorpresa, cofre diario y misiones

### 8.1 `frontend/src/data/consejos.ts`

Frases **propias** inspiradas en ideas de productividad. Solo se atribuye a un autor lo que es claramente suyo; nunca se inventan citas literales.

```ts
// Mensajes sorpresa: motivación y consejos de estudio. Oscar puede añadir los suyos aquí.
export interface Consejo { texto: string; firma?: string; emoji: string }

export const CONSEJOS: Consejo[] = [
  { emoji: '🐸', texto: 'Cómete la rana: empieza por el ejercicio que más pereza te da. El resto del día será cuesta abajo.', firma: 'Idea del libro «¡Tráguese ese sapo!», de Brian Tracy' },
  { emoji: '🎯', texto: 'Escribe tu meta de hoy en una frase. Lo que se escribe, se cumple más.', firma: 'Inspirado en Brian Tracy' },
  { emoji: '📈', texto: 'Mejorar un 1 % cada día no se nota hoy. En un año, eres otra persona.' },
  { emoji: '🧠', texto: 'Si te cuesta, tu cerebro está creando caminos nuevos. El esfuerzo ES el aprendizaje.' },
  { emoji: '⏱️', texto: 'Un pomodoro más. Solo 25 minutos. Tú puedes con 25 minutos.' },
  { emoji: '🔁', texto: 'Repasar hoy lo de ayer vale más que leer tres temas nuevos.' },
  { emoji: '✍️', texto: 'El código no se aprende mirando: se aprende escribiéndolo. Y eso es lo que estás haciendo.' },
  { emoji: '💪', texto: 'El talento no sirve de nada sin el esfuerzo de todos los días.' },
  { emoji: '🏆', texto: 'Si te lo propones, lo puedes lograr.' },
  { emoji: '🌱', texto: 'Hace un mes no sabías lo que acabas de escribir. Mira lo lejos que has llegado.' },
]
```

### 8.2 `features/juego/hooks/useMensajeSorpresa.ts`

Reglas, en `lib/juego.ts` como función pura `tocaSorpresa(ahora, ultima, mostradasHoy, aleatorio)` y con test:
- Solo **después de aprobar** un ejercicio, nunca mientras se escribe.
- Probabilidad 1 de cada 6.
- Como mínimo 5 minutos desde la última sorpresa.
- Máximo 3 por sesión.
- El momento de la última se guarda en memoria (`useRef`), no en el navegador.

### 8.3 `features/juego/components/MensajeSorpresa.tsx`

Tarjeta flotante abajo a la derecha (`role="status"`, **no** roba el foco), con el emoji grande, el texto y la firma en pequeño. Botón ✕ y se cierra sola a los 8 s. Entra con `toast-entra`. Se monta en `AulaPage.tsx`.

### 8.4 🎁 Cofre diario (`features/juego/components/CofreDiario.tsx`)

- En **Inicio**, si `ultimoCofre !== diaLocal(hoy)`: un cofre 🎁 que salta (`animation: latido`) con el botón "Abrir".
- XP = `10 + racha × 2`, hasta 50. Así volver cada día **sube el premio**.
- Al abrir: `abrirCofre(dia, xp)`, confeti pequeño y "+18 XP · ¡vuelve mañana para más!".

### 8.5 🗒️ Misiones del día (`features/juego/components/Misiones.tsx`)

3 misiones que cambian cada día (elegidas con `hashTexto(diaLocal(hoy))` de una lista en `data/misiones.ts`):

| Misión | Premio |
|---|---|
| Supera 5 ejercicios | +30 XP |
| Saca 2 ejercicios a la primera | +25 XP |
| Haz 1 repaso | +20 XP |
| Consigue un combo ×3 | +30 XP |
| Gana un relámpago sin fallos | +25 XP |

- Para contarlas, `EstadoJuego` necesita un contador del día: `hoy: { dia: string; ejercicios: number; aLaPrimera: number; repasos: number; misionesCobradas: string[] }`. **Cambio de forma → `version: 2` + migración con test** (las misiones salen al final justo por esto).
- En Inicio, debajo del cofre: barra de progreso de cada misión y un botón "Cobrar" al completarla.

### 8.6 🔊 Sonidos (opcional, apagados por defecto)

`lib/sonidos.ts` con Web Audio (sin archivos): `bip(frecuencia, ms)` para acertar (do-mi-sol ascendente), fallar (nota grave corta) y subir de rango (arpegio). Interruptor 🔇/🔊 en ajustes (`sonido: boolean`, por defecto `false`).

---

## 📝 Fase 9 · Docs, revisión y prueba completa

1. `docs/CEREBRO.md`:
   - Estado: "v2 Modo Juego en la rama `v2-juego`".
   - Mapa: `features/juego/**`, `lib/juego.ts`, `store/juegoStore.ts`, `data/juego.ts · frasesProfesor.ts · relampago.ts · jefes.ts · medallas.ts · fondos.ts · consejos.ts · misiones.ts`, `styles/escenas.css`.
   - Datos: la forma de `pizarra-estelar:juego`.
   - Reglas: "XP, rango, racha y escena se calculan en `lib/juego.ts`; nunca se guardan dos veces".
2. `docs/HOJA_DE_RUTA.md`: v0.4 → ✅ "Modo Juego (rama)".
3. `docs/decisiones/ADR-005-modo-juego.md`: por qué el juego vive en el navegador, por qué las escenas son CSS y cómo se pasaría a la nube.
4. **e2e nuevo** `e2e/juego.spec.ts`:
   - Ejercicio a la primera → toast "+XP ×2" y la barra de XP sube.
   - Fallar → corazón roto.
   - Último ejercicio de un tema → sale el relámpago, se contesta y suma XP.
   - Recargar → XP, racha y escena se mantienen.
   - Botones 📌 y 🔀.
5. **Revisor independiente** sobre toda la rama, sobre todo: el farmeo de XP, las fechas locales y las rachas a medianoche, `merge` con datos corruptos, la accesibilidad de los modales, el contraste sobre cada escena y el rendimiento del confeti en el móvil.
6. Capturas de **todas** las pantallas, en noche y día y en PC y móvil, con 2-3 escenas distintas.
7. Oscar lo prueba en la URL de *Preview* de Vercel y decide si se fusiona con `main`.

---

## 🧪 Checklist final de la rama

| ✅ | Qué |
|---|---|
| ☐ | `npm run check` y `npm run e2e` en verde |
| ☐ | La v1 sigue igual en `main` |
| ☐ | Sin dependencias nuevas |
| ☐ | Ningún color escrito a mano en componentes (solo `variables.css` y clases) |
| ☐ | Todo funciona con teclado; `prefers-reduced-motion` quita confeti y animaciones |
| ☐ | Datos viejos del navegador (sin juego, o ajustes v1) cargan sin errores |
| ☐ | Ninguna imagen con copyright; créditos en `docs/CREDITOS.md` si hay fotos |
| ☐ | Docs al día y firma **Oscar Rodríguez** |

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
