# 🧠 CEREBRO — Pizarra Estelar
<p align="center">🚀   🎓   🐸👑   🪝   🏆   ✨</p>

## 📍 Estado
v3.0 (25/12/2026), rama `v3-juego`: mapa de cinco mundos, aula tipo VS Code, terminal PowerShell, 237 misiones con pasos y objetivos, DOM y React corregidos en un iframe aislado, estrellas, jefes y una sola partida en Supabase (`pizarra_partida`). Todas las pantallas tienen ilustración; 14 sitios usan una repetida, un cambio de color o un dibujo.

## ✨ Qué es
Juego para aprender a escribir código con misiones pequeñas: rellenar un hueco, arreglar un fallo o escribir desde cero. Nova, el robot profesor, da pistas y clases cortas.
🧰 React 19 · TypeScript · Vite 8 · Tailwind v4 · React Router 7 · Zustand · Supabase · CodeMirror 6 · acorn · sucrase · Vitest · Playwright
▶️ `cd frontend && npm install && npm run dev`

## 🗺️ Mapa del código
Rutas relativas a `frontend/src/`.

| Si Oscar habla de… | Archivo(s) | Lo usan (impacto) |
|---|---|---|
| colores, modo día/noche, fuentes | styles/variables.css · styles/global.css | TODA la app |
| aspecto del aula · del mapa · de las celebraciones | styles/aula.css · styles/mapa.css · styles/juego.css | su pantalla |
| cabecera, rango, XP y racha a la vista | app/Layout.tsx · app/Jugador.tsx | Todas |
| ajustes: color del editor, fondo, salir, estado de la nube | app/MenuAjustes.tsx · store/ajustesStore.ts | Todas |
| mapa, «tu siguiente misión» | features/inicio/InicioPage.tsx · components/Planeta.tsx | Mapa |
| un mundo y su camino | features/temario/MundoPage.tsx · components/ParadaTema.tsx | Mundo |
| tema, teoría en pestañas, lista de misiones | features/temario/TemaPage.tsx · components/ListaMisiones.tsx | Tema, Proyecto |
| título y pasos de una misión | data/misiones/*.ts | Aula y listas |
| huecos (🧩) y códigos por arreglar (🐞) | data/calentamientos/*.ts | Aula y listas |
| teoría, comprobaciones, pistas, código de partida | data/<seccion>/*.ts · data/proyectos/*.ts | Aula, Tema |
| lista de objetivos y ejemplos | lib/objetivos.ts · features/aula/components/PanelMision.tsx | Aula |
| editor (Tab, colores, huecos, línea del fallo) | features/aula/editor/*.ts(x) | Aula |
| terminal, comandos, explorador | lib/comandos-powershell.ts · lib/argumentos.ts · lib/vfs.ts · features/aula/components/Terminal.tsx · Explorador.tsx | Aula |
| npm create vite / install / run dev | lib/npm-simulado.ts · data/plantilla-vite.ts | Aula (terminal) |
| página en vivo · consola | features/aula/components/VistaPrevia.tsx · Consola.tsx | Aula |
| qué aprueba y qué suspende | features/evaluador/services/*.ts · lib/evaluar-*.ts · lib/estructura-js.ts | Aula, Reto, Jefe |
| DOM y React por dentro | marco/*.ts · features/evaluador/services/marco.ts | Aula |
| errores en español | lib/errores-es.ts | Aula |
| Nova: caras, frases, clase | components/Nova.tsx · PanelMision.tsx · ClaseProfesor.tsx | Aula, Mapa, Repaso |
| estrellas, XP, rangos, racha, repasos | lib/partida.ts · data/juego.ts · store/partidaStore.ts | TODAS las cifras |
| guardar en la nube | features/progreso/*.ts · lib/fusionar-partida.ts · supabase/migrations/002 | TODAS las cifras |
| reto y jefes | features/reto/*.tsx · lib/combate.ts · data/jefes.ts | Reto, Jefe |
| ilustraciones | public/img/*.webp · data/imagenes.ts · components/Ilustracion.tsx | Todas |
| fondos animados del aula | features/juego/** · data/escenas.ts · lib/escenas.ts | Aula |
| login | features/auth/** · store/sesionStore.ts | Todas |

## 📏 Reglas propias
- Los colores viven en `styles/variables.css`. `style={{}}` solo para valores que cambian en ejecución.
- Los tests corren en `node`. Uno que use el DOM lleva `// @vitest-environment jsdom` en la primera línea.
- El código del alumno solo se ejecuta en el Web Worker (JS) o en el iframe aislado (DOM y React). Nunca en la página.
- Aprobar cuenta como hecho siempre, también con ayuda de Nova. La ayuda baja las estrellas y manda la misión al repaso.
- Repetir no baja las estrellas ni da XP si no mejora.
- Un fallo del corrector, un hueco sin rellenar o no haber escrito nada no quitan vidas. Fallar nunca borra el código.
- Nova y la teoría nunca dan la solución (lo vigila `lib/temario-sin-soluciones.test.ts`; excepciones: term-01 y vite-01).
- Toda misión tiene nombre corto y pasos (lo vigila `lib/temario.test.ts`).
- Toda misión tiene su solución en `e2e/soluciones/`: el robot comprueba que aprueba y que el código de partida no.
- Si algo se puede hacer de varias formas correctas, todas aprueban.
- La terminal se comporta como PowerShell en Windows. Un comando de Linux que allí no existe lo dice y enseña el suyo.
- Las rutas y los ids son únicos y no cambian: la partida guardada depende de ellos.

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
| 2026-12-25 | Editor completo (CodeMirror 6) en vez de escribir línea a línea; sustituye al input propio | Lo eligió Oscar: escribir línea a línea estorbaba |
| 2026-12-25 | React y DOM se hacen y se corrigen dentro de la web; desaparece el Modo Taller | Lo eligió Oscar |
| 2026-12-25 | Terminal PowerShell en vez de Linux | Oscar trabaja en Windows con VS Code |
| 2026-12-25 | Una sola partida en la tabla `pizarra_partida` y empezar de cero; `pizarra_progreso` queda sin usar | Oscar: el progreso no se guardaba bien. La XP y la racha no subían y lo aprobado con ayuda no contaba |
| 2026-12-25 | Mapa de mundos, estrellas y jefes; calentamientos antes de las misiones largas | Lo pidió Oscar: aprender jugando, de poco en poco |
| 2026-12-07 | Rutas: `/aula/:ejercicioId` con id único (no módulo/tema/ejercicio) | Más corto y no cambia si se reordena el temario |

## 🎫 Tickets abiertos
- T-28 · 🎨 · (Opcional) Cambiar las 14 ilustraciones repetidas por propias (`IMAGENES_PIZARRA_ESTELAR.md`) · public/img · data/imagenes.ts · todas las pantallas · 🛠️ · cada una en su sitio y en .webp
- T-29 · 📝 · Fuente oficial en todas las tarjetas de teoría (ahora solo Terminal) · data/** · Tema y clase · 🛠️
- T-14 · 🔐 · Backend Node con cookies httpOnly para la sesión (opcional, ver ADR-004) · backend/ · 🛠️

---- (a partir de aquí, solo si hace falta) ----

## 🟢 Las 10 preguntas
1 Aprender a escribir código escribiéndolo, sin vídeos ni teoría larga · 2 Oscar · 3 NEXUS construye; Gemini aportó el diseño base de la terminal y el corrector · 4 Inicio, Temario, Tema, Proyecto, Aula, Repaso · 5 Temario en `data/` (TS); progreso del alumno (navegador → Supabase) · 6 Login cerrado + Supabase · 7 React + TS + Vite + Tailwind v4 · 8 Holo-Aula día/noche · 9 v1.0 = todos los lenguajes corregidos, login y progreso en la nube · 10 Nada de soluciones visibles; nada de vídeos

## 🗺️ Rutas
`/` Mapa · `/temario/:mundo` · `/tema/:id` · `/proyecto/:id` · `/aula/:id` · `/repaso` · `/reto` · `/jefe/:mundo`

## 🔑 Variables de entorno
`VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `frontend/.env.local`. Sin ellas: modo local sin login.

## 💾 Datos
- Partida (`pizarra-estelar:partida`, versión 2, y tabla `pizarra_partida`): `{ logros: { [id]: { estrellas, xp, hecho } }, repasos: { [id]: { nivel, proximo, cambiado } }, xpExtra: { [dispositivo]: xp }, dias, combo, mejorCombo, jefes, cambiado }`. La XP de los jefes sale de `jefes`; la de combos, repasos y retos se apunta por dispositivo para poder sumarla al unir
- Ajustes (`pizarra-estelar:ajustes`): modo, color del editor y fondo del aula
- Borradores (`pizarra-estelar:borradores`): código a medias y ayudas gastadas de cada misión, solo en el navegador; se borra al aprobar
- Nube: `pizarra_partida (user_id, datos jsonb, actualizado)`, RLS solo para el dueño

## 🍳 Recetas
- **Añadir una misión:** datos en `data/<seccion>/`, título y pasos en `data/misiones/`, y su solución en `e2e/soluciones/`.
- **Añadir un hueco o un código por arreglar:** una entrada en `data/calentamientos/` y su solución en `e2e/soluciones/cambios.ts`.
- **Añadir un comando:** una fila en `lib/comandos-powershell.ts` y su test.
- **Añadir una ilustración:** `public/img/<nombre>.webp` y su nombre en `data/imagenes.ts`.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
