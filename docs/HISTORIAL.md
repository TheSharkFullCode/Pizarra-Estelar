# 📓 Historial
| Fecha | Ticket | Qué se hizo (1 línea) |
|---|---|---|
| 2026-12-07 | T-01 | Estructura por features, docs, temario (134 ejercicios) dentro de `src/data`, scripts check y e2e |
| 2026-12-07 | T-02 | Estilos Holo-Aula con modo noche/día, layout, rutas con carga bajo demanda |
| 2026-12-07 | T-03 | Terminal simulada: sistema de archivos, comandos y npm/Vite con preguntas |
| 2026-12-07 | T-04 | Correctores de JS (Web Worker con tiempo límite), terminal, HTML y CSS |
| 2026-12-07 | T-05 | Aula: pizarra, input, editar líneas, 3 intentos, pistas, Enséñame, Modo Profesor con Play |
| 2026-12-07 | T-06 | Inicio, Temario, Tema, Proyecto y Repaso con progreso guardado |
| 2026-12-07 | T-07 | Revisión independiente: 19 hallazgos; arreglados los reales (DOM/React no cuentan intentos, errores del corrector, repaso sin trampas, terminal más segura, consola completa, validación de lo guardado, accesibilidad) con sus tests |
| 2026-12-07 | T-08 | React en Modo Taller (teoría, ejemplo con Play, pasos marcables, "Lo he hecho") y nuevo módulo useContext |
| 2026-12-07 | T-13 | Modo día rediseñado: cuadrícula suave, pizarra y bloques de código claros, colores con contraste AA; modo noche sin cambios |
| 2026-12-07 | T-09 | Login cerrado con Supabase, progreso en la nube (`pizarra_progreso` con RLS) sincronizado con el navegador; e2e con Supabase simulado |
| 2026-12-07 | T-09 (revisión) | Arreglados: estado "Guardando…" atascado, registros corruptos que bloqueaban la subida, progreso de otra cuenta, reintento automático y botón Reintentar, SQL repetible con GRANT, accesibilidad del login |
| 2026-12-07 | T-15 | Rediseño visual: nueva tipografía, paneles redondeados con cristal, hover y transiciones en tarjetas, botones y menú; arreglado el texto del botón que desaparecía al pasar el ratón |
| 2026-12-07 | T-16 | Tests en entorno node; jsdom solo en 3 archivos de interfaz. En la máquina de pruebas: 13,5 s → 6,3 s |
| 2026-12-07 | T-17 | La comprobación `salida` de la terminal mira todo lo mostrado en la sesión (pwd y luego ls ya no falla); test nuevo |
| 2026-12-07 | T-18 | Botón "💡 Ver pista" / "Otra pista" en el panel del profesor desde el intento 0; no gasta intentos; test nuevo |
| 2026-12-07 | T-19 | Ayuda bajo el input con los 2 pasos (1 Enter → 2 ENTREGAR), distinta en terminal y en código |
| 2026-12-07 | T-20 | Estilos fijos en línea pasados a clases (`text-profesor`, `bg-intento`, `hud-profesor`, `bloque-codigo`, `barra-*`); 14 capturas antes/después idénticas píxel a píxel |
| 2026-12-08 | T-21 | Aula: botones de color encima del enunciado; migas de pan en cápsulas con hover, nivel como etiqueta de color y ✅ al final del enunciado al cumplirlo |
| 2026-12-08 | T-22 | Temas de pizarra nuevos: Medianoche, Lavanda y Salvia (sustituyen a Nebulosa, Aurora y Grafito) con texto y sintaxis legibles en cada uno |
| 2026-12-08 | T-23 | 🐞 Crear el proyecto con Vite eligiendo React en las preguntas daba "Te falta elegir la plantilla de React": el corrector solo miraba `--template react`. Comprobación nueva `plantillaReact` que acepta las dos formas; test nuevo |
| 2026-12-08 | V2-F1 | 🎮 Rama `v2-juego`. Motor del juego (solo lógica): XP por nivel con bonus a la primera y penalización por fallos/pistas, rangos, racha de días, combos y fondo según ejercicios hechos; repetir peor no suma XP. 18 tests |
| 2026-12-08 | V2-E2 | 🎯 El profesor señala el fallo: la línea mala se marca en la pizarra (fondo rojo suave + ⚠️) y el panel dice "Línea N". Terminal: el comando que escribió mal el archivo (avisa si solo fallan las mayúsculas) y el `npm create` con nombre que no vale. JS: la línea del error de escritura. Tests nuevos |
| 2026-12-08 | V2-J1 | 🎮 Modo Juego visible: XP guardada, HUD con rango/barra/racha/combo, vidas con corazones que se rompen, celebraciones (+XP, combo, racha, subida de rango) con confeti, 6 escenas animadas que reaccionan (fiesta al acertar, temblor al fallar) con selector Auto/fija. Revisión independiente: 10 hallazgos arreglados (farmeo, x2 del Taller, pistas contadas dos veces, marca de fallo desfasada, cola de celebraciones, regex, susto, validación, manos en móvil, rendimiento). 139 tests + 2 e2e nuevos |
| 2026-12-08 | T-24 | 🐞 vite-06 daba "No encuentro src/App.jsx" aunque el proyecto se creó bien: `existe` buscaba solo en la carpeta personal y en la actual. Ahora también busca dentro de cada proyecto (carpeta con package.json); si se eligió TypeScript cuando se pedía JavaScript, lo dice y señala esa respuesta. `noExiste` no cambia. Tests nuevos |
| 2026-12-08 | T-25 | 🐞 Con escena, los controles del Modo Profesor (Play, Repetir, Velocidad, Ya lo pillo) y el título del Taller quedaban sueltos sobre el fondo y no se leían: ahora llevan su panel |
| 2026-12-08 | T-26 | 🐞 Fugas de solución: la teoría de html-02 (`src="app.js"`), js-01 (`const nombre`) y js-36 (el coche Toyota) daba la respuesta exacta, y el ejemplo de term-03 aprobaba porque no se comprobaba entrar en Documentos. Corregido y test permanente `lib/temario-sin-soluciones.test.ts` que entrega cada ejemplo y cada teoría como respuesta y falla si alguno aprueba |
| 2026-12-08 | V2-J2 | ⚔️ Reto relámpago (`/reto`): 5 preguntas al azar solo de ejercicios ya hechos y con corrector, contestadas en la pizarra; +5 XP por cada una a la primera. Se ofrece en Repaso (siempre) y en Inicio cuando no hay repasos pendientes. `AulaPizarra` admite `pie` y `alAprobar`. Tests y e2e nuevos |
| 2026-12-08 | V2-J3 | 🎨 Logos propios en SVG por lenguaje (Terminal >_, HTML </>, CSS { }, JS cuadrado amarillo, React ⚛) en Inicio (con marca de agua grande de fondo), Temario, Tema y migas del aula. `components/LogoSeccion.tsx` |
| 2026-12-08 | V2-J4 | 📏 Cajas más bajas: tarjetas de teoría anchas (explicación a la izquierda, código a la derecha, una por fila), pizarra y panel del profesor con menos alto, escena con menos relleno; la caja de controles del Play, más alta |
| 2026-12-08 | V2-J5 | ✨ Logo de la cabecera con cielo de estrellas en SVG que titilan, estrella fugaz, chispa que gira y nombre más grande con degradado en movimiento (`app/Logo.tsx`). Botón Salir pequeño y discreto, con la palabra Salir destacada y el correo en pequeño |
| 2026-12-08 | V2-J6 | 🎨 Botón Salir sin rojo (texto fuerte) y "Guardado en la nube" en negro y seminegrita |
| 2026-12-08 | V2 | 🚀 v2 Modo Juego fusionada en main |
| 2026-12-25 | T-27 | 🚀 v3: mapa de cinco mundos, aula tipo VS Code (editor, terminal PowerShell, consola y página en vivo), 138 enunciados reescritos como misiones y 69 nuevas, DOM y React corregidos de verdad, estrellas, jefes y una sola partida en Supabase. Corregido: term-05, term-06 y js-29 no se podían aprobar; respuestas buenas que suspendían y malas que aprobaban; el código se borraba al tercer fallo; la XP no subía a la nube |
| 2026-12-25 | T-10, T-11, T-12 | ✅ Cerrados con la v3: racha y XP a la vista, código aislado de la red y corrector de DOM |
| 2026-12-25 | T-28 | 🎨 70 ilustraciones colocadas (mundos, temas, fondos, rangos, jefes, Nova y pantallas), sin fondo verde y en .webp. Test: cada nombre apuntado tiene su archivo |
| 2026-12-25 | T-30 | 🧱 HTML pasa de 13 a 43 misiones: listas, imágenes, tablas, partes de la página, más campos, audio y vídeo. Teoría con enlace a MDN. Las imágenes de ejemplo se ven en la vista previa |
| 2026-12-25 | T-31 | 🖼️ Círculos de los temas más grandes (112 px) y con copias a su medida (`img/mini/`), y 4 fondos de aula nuevos |
| 2026-12-25 | T-32 | 🖼️ Sin huecos: 7 temas, 3 jefes, 2 rangos y Nova explicando usan ilustraciones repetidas o con otro color. El jefe de React pasa a ser un kraken |
