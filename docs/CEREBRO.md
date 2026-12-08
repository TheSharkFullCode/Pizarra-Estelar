# 🧠 CEREBRO — Pizarra Estelar
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

## 📍 Estado
v0.4 (08/12/2026): v2 Modo Juego fusionada en main. Terminal, HTML, CSS y JS se corrigen en la pizarra (el profesor señala la línea del fallo en terminal y errores de escritura JS); React en Modo Taller. Modo Juego: XP, rangos, racha, combos, corazones, celebraciones, 6 escenas animadas y reto relámpago (/reto). Login cerrado y progreso en Supabase; la XP del juego aún solo en el navegador. DOM aún no se corrige.

## ✨ Qué es
Web para aprender a escribir código escribiéndolo: un profesor pone ejercicios, el alumno escribe línea a línea en una pizarra y el profesor corrige. Al 3.er fallo (o con "Enséñame") enseña teoría y un ejemplo parecido.
🧰 React 19 · TypeScript · Vite 8 · Tailwind v4 · React Router 7 · Zustand · Supabase · acorn · sucrase · Vitest · Playwright
▶️ `cd frontend && npm install && npm run dev`

## 🗺️ Mapa del código
Rutas relativas a `frontend/src/`.

| Si Oscar habla de… | Archivo(s) | Lo usan (impacto) |
|---|---|---|
| colores, modo noche/día, fuentes, clases de color | styles/variables.css (valores) · styles/global.css (@theme y clases) | TODA la app |
| botón día/noche | app/BotonModo.tsx · store/ajustesStore.ts | Cabecera (todas las pantallas) |
| rutas, cabecera, pie | app/App.tsx · app/Layout.tsx | Todas |
| ejercicios, teoría, proyectos (contenido) | data/<seccion>/*.ts · data/proyectos/*.ts · data/secciones.ts | Temario, Tema, Proyecto, Aula, Inicio |
| forma de los datos del temario | types/temario.ts | Todo el contenido y los correctores |
| buscar ejercicio, siguiente/anterior | lib/temario.ts | Aula, Tema, Inicio, Repaso |
| la pizarra (colores, líneas, editar) | features/aula/components/Pizarra.tsx · components/LineaCodigo.tsx · lib/resaltar.ts | Aula, Tema, Modo Profesor |
| el input, Enter, Ctrl+Enter, ↑, ayuda de los 2 pasos | features/aula/components/EntradaLinea.tsx · data/textos.ts | Aula |
| intentos, fallos, Enséñame, volver a intentar, Ver pista | features/aula/hooks/useAula.ts · components/PanelProfesor.tsx | Aula |
| señalar la línea del fallo en la pizarra | `linea`/`comando` en types/evaluacion.ts · lib/evaluar-terminal.ts · features/evaluador/services/evaluarJs.ts · `lineasDelFallo` en useAula.ts · Pizarra.tsx (`conFallo`) · clase `linea-fallo` | Aula |
| Modo Juego (rama `v2-juego`): XP, rangos, rachas, combos | types/juego.ts · data/juego.ts · lib/juego.ts · store/juegoStore.ts (se registra desde useCorreccion y useTaller) | Aula |
| HUD del jugador, vidas (corazones), celebraciones y confeti | features/juego/components/BarraJugador.tsx · Corazones.tsx · Celebraciones.tsx · Confeti.tsx · styles/juego.css | Aula |
| escenas animadas del aula (estrellas, playa, ojos, manos, océano, bosque) y su selector | data/escenas.ts · lib/escenas.ts · features/juego/escenas/*.tsx · components/EscenaAula.tsx · SelectorEscena.tsx · styles/juego.css | Aula |
| Modo Profesor, Play, velocidad | features/aula/components/ModoProfesor.tsx · PizarraPlay.tsx · features/aula/hooks/usePlay.ts | Aula, Tema, Taller |
| Modo Taller (React): pasos, "Lo he hecho" | features/aula/components/Taller.tsx · hooks/useTaller.ts · lib/taller.ts | Aula (React) |
| corrección (qué dice OK / FALLO) | features/evaluador/services/*.ts · lib/evaluar-*.ts | Aula |
| ejecutar el código del alumno | lib/ejecutar-codigo.ts · features/evaluador/services/jsWorker.ts · ejecutarAislado.ts | Corrector JS |
| terminal simulada, comandos | lib/terminal.ts · lib/vfs.ts · lib/argumentos.ts | Aula (terminal) |
| npm create vite / install / run dev | lib/npm-simulado.ts · data/plantilla-vite.ts | Aula (terminal) |
| nombre del proyecto (kebab, relacionado) | lib/nombre-proyecto.ts | Corrector de terminal |
| progreso, % completado, repaso 1·3·7·14 días | lib/progreso.ts · store/progresoStore.ts | Inicio, Temario, Tema, Repaso, Aula |
| guardar en el navegador | store/persistencia.ts | Progreso y ajustes |
| login, salir, sesión | features/auth/** · store/sesionStore.ts · app/EstadoSesion.tsx | Todas (sin sesión se ve el login) |
| progreso en la nube, sincronizar | features/progreso/** · lib/sincronizar.ts · supabase/migrations/*.sql | Todas las cifras de progreso |
| claves de Supabase | frontend/.env.local (no se sube a git) · .env.example | Login y nube |
| textos de la interfaz, singular/plural | data/textos.ts · lib/texto.ts | Todas |
| colores de la pizarra (Holo cian, Medianoche, Lavanda, Salvia) | data/temas-pizarra.ts · styles/variables.css · clases `pizarra-*` de global.css | Aula |
| migas de pan del ejercicio, etiqueta de nivel, ✅ del enunciado | features/aula/components/CabeceraEjercicio.tsx · clases `miga`, `nivel-*`, `check-cumplido` de global.css | Aula (pizarra y Taller) |

## 📏 Reglas propias
- Estilos: los colores viven en `styles/variables.css` y se usan como clases de Tailwind (`text-profesor`, `bg-intento`…) o clases de `global.css`. `style={{}}` solo para valores que cambian en ejecución (ancho de la barra, tema de la pizarra, colores de sintaxis).
- Los tests corren en entorno `node`. Un test que use el DOM (render, DOMParser) lleva `// @vitest-environment jsdom` en la primera línea.
- Solo `lib/ejecutar-codigo.ts` ejecuta código del alumno, y solo dentro del Web Worker con tiempo límite (`ejecutarAislado.ts`). HTML y CSS se leen sin ejecutar scripts.
- El worker no tiene `fetch`, `XMLHttpRequest` ni `WebSocket`, pero todavía no está aislado del todo de la red (`import()` dinámico); queda pendiente en T-11.
- Un fallo del corrector nunca cuenta como intento del alumno.
- Las pistas salen con cada fallo o con el botón "💡 Ver pista" (desde el intento 0). Pedir una pista no gasta intentos ni manda el ejercicio al repaso.
- El repaso solo sube de nivel cuando toca (fecha de repaso alcanzada).
- El ejemplo del profesor y las tarjetas de teoría se parecen al ejercicio, nunca son su solución (lo vigila `lib/temario-sin-soluciones.test.ts`; excepciones: term-01 `pwd` y vite-01 `node -v`, donde el ejercicio es el propio comando).
- Cada comprobación del temario se corrige de forma determinista (sin IA).
- Un fallo se señala en la pizarra solo si el corrector sabe la línea (`linea`) o el comando (`comando`); si lo que falta es algo que no se ha escrito, se dice qué falta sin dar la solución.
- Si la terminal permite hacer algo de dos formas (p. ej. `--template react` o elegir React en las preguntas de Vite), el corrector acepta las dos: se comprueba el resultado, no un comando concreto.
- Los ids de ejercicios y de tarjetas de teoría son únicos en todo el temario (lo vigila `lib/temario.test.ts`).

## 📜 Decisiones
| Fecha | Decisión | Por qué |
|---|---|---|
| 2026-12-07 | Nombre: Pizarra Estelar | Lo eligió Oscar |
| 2026-12-07 | Diseño Holo-Aula con modo noche (espacio) y día (cuaderno con líneas suaves) | Lo eligió Oscar sobre el diseño propuesto |
| 2026-12-07 | Stack React + TypeScript (ADR-001) | Lo eligió Oscar |
| 2026-12-07 | Modo Profesor al 3.er fallo y botón "Enséñame" desde el primer intento | Lo eligió Oscar |
| 2026-12-07 | Login cerrado, solo Oscar | Lo eligió Oscar |
| 2026-12-07 | Progreso en el navegador hasta tener Supabase (ADR-002) | Falta el proyecto de Supabase; la capa `store/persistencia.ts` es la que se cambiará |
| 2026-12-07 | Código del alumno en Web Worker; HTML/CSS sin scripts (ADR-003) | Un bucle infinito no congela la web y no hay acceso a la red |
| 2026-12-07 | App en `frontend/`; el backend irá en `backend/` | Estructura full stack |
| 2026-12-07 | Input propio y colores de sintaxis propios (`lib/resaltar.ts`) en vez de CodeMirror y Shiki | Más ligero; se puede cambiar si hace falta |
| 2026-12-07 | React solo en Modo Taller: teoría + ejemplo con Play + pasos que marca el alumno, sin corrector | Lo eligió Oscar: escribir React largo en la pizarra es incómodo |
| 2026-12-07 | Progreso en el mismo proyecto de Supabase que Finanzas Pro, tabla `pizarra_progreso` con RLS (ADR-004) | Lo eligió Oscar: mismo usuario y sin crear otro proyecto |
| 2026-12-07 | Sesión en sessionStorage; copia del progreso en el navegador para trabajar sin conexión; de cada ejercicio gana el cambio más reciente | ADR-004 |
| 2026-12-07 | Modo día "cuaderno": fondo casi blanco con cuadrícula muy suave, pizarras claras, violeta/rosa/naranja como Cuaderno React y contraste AA | Lo pidió Oscar para descansar la vista al leer |
| 2026-12-07 | Tipografía Space Grotesk (títulos) + Plus Jakarta Sans (texto); paneles con esquinas redondeadas (22px) en vez de recortadas; botones en forma de pastilla; tarjetas que se elevan y brillan al pasar el ratón; el texto de los botones no cambia de color en hover | Lo pidió Oscar: Orbitron se leía mal y el diseño era estático |
| 2026-12-08 | En el aula, los botones de color van encima del enunciado; las migas de pan son cápsulas con hover, el nivel una etiqueta de color y el enunciado lleva ✅ al cumplirlo | Lo pidió Oscar: parecían texto plano |
| 2026-12-08 | Temas de pizarra: Holo cian (sigue el modo) + Medianoche (oscuro, no negro), Lavanda y Salvia (suaves), fijos en los dos modos | Lo pidió Oscar: los otros no aportaban; un valor guardado antiguo vuelve a Holo cian |
| 2026-12-08 | Modo Juego en la rama `v2-juego`: XP (x2 a la primera, menos con fallos/pistas), rangos, racha, combos, corazones y celebraciones; repetir sin mejorar no da XP; el Modo Taller da XP base sin combo | Lo pidió Oscar: que aprender sea adictivo; la revisión independiente encontró el farmeo y el x2 del Taller |
| 2026-12-08 | Escenas animadas propias (CSS/SVG/emoji) que envuelven la pizarra; en Auto cambian por tema y cada 6 ejercicios completados; el alumno puede fijar una | Lo pidió Oscar: fondos que cambien por tema/progreso y que él pueda elegir |
| 2026-12-08 | v2 Modo Juego pasa a main (fusión directa desde `v2-juego`) | Lo decidió Oscar tras probarla; 147 tests, 18 e2e y todas las pantallas sin errores |
| 2026-12-07 | Rutas: `/aula/:ejercicioId` con id único (no módulo/tema/ejercicio) | Más corto y no cambia si se reordena el temario |

## 🎫 Tickets abiertos
- T-14 · 🔐 · Backend Node con cookies httpOnly para la sesión (opcional, ver ADR-004) · backend/ · 🛠️
- T-12 · ✨ · Corrector de DOM (iframe con scripts aislado) · features/evaluador · Aula · 🛠️
- T-11 · 🔐 · Aislar del todo el worker de la red (CSP propia o iframe con origen opaco) · features/evaluador · 🛠️
- T-10 · ✨ · Repaso: el alumno debe acertar sin ayuda; mostrar racha y XP en Inicio · 🛠️

---- (a partir de aquí, solo si hace falta) ----

## 🟢 Las 10 preguntas
1 Aprender a escribir código escribiéndolo, sin vídeos ni teoría larga · 2 Oscar · 3 NEXUS construye; Gemini aportó el diseño base de la terminal y el corrector · 4 Inicio, Temario, Tema, Proyecto, Aula, Repaso · 5 Temario en `data/` (TS); progreso del alumno (navegador → Supabase) · 6 Login cerrado + Supabase · 7 React + TS + Vite + Tailwind v4 · 8 Holo-Aula día/noche · 9 v1.0 = todos los lenguajes corregidos, login y progreso en la nube · 10 Nada de soluciones visibles; nada de vídeos

## 🗺️ Rutas
`/` Inicio · `/temario/:seccionId` Temario · `/tema/:temaId` Tema · `/proyecto/:proyectoId` Proyecto · `/aula/:ejercicioId` Aula · `/repaso` Repaso

## 🔑 Variables de entorno
`VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `frontend/.env.local`. Sin ellas: modo local sin login.

## 💾 Datos
- Progreso (`pizarra-estelar:progreso`, versión 1): `{ ejercicios: { [id]: { estado: 'completado'|'repaso', nivelRepaso, proximoRepaso, actualizado } } }`
- Ajustes (`pizarra-estelar:ajustes`, versión 1): `{ modo: 'noche'|'dia', temaPizarra: 'holo'|'medianoche'|'lavanda'|'salvia', escena: 'auto'|'estrellas'|'playa'|'ojos'|'manos'|'oceano'|'bosque' }`
- Juego (`pizarra-estelar:juego`, versión 1, solo en el navegador): `{ juego: { logros: { [id]: { xp, aLaPrimera, fecha } }, xpExtra, diasActivos, combo, mejorCombo, medallas, relampagosHechos, ultimoCofre } }`
- Nube: tabla `pizarra_progreso (user_id, ejercicio_id, estado, nivel_repaso, proximo_repaso, actualizado)`, clave (user_id, ejercicio_id), RLS solo para el dueño

## 🍳 Recetas
- **Añadir un ejercicio:** copiar uno parecido en `data/<seccion>/…ts`, id nuevo y único, y `npm run check` (el test del temario avisa si falta una tarjeta de teoría).
- **Añadir un comando a la terminal:** nueva entrada en `comandos` de `lib/terminal.ts` + su test en `lib/terminal.test.ts`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
