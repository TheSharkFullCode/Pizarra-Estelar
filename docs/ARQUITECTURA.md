# 🏗️ Arquitectura — Pizarra Estelar

<p align="center">🧱 &nbsp; ⚙️ &nbsp; 🧪 &nbsp; ✨</p>

## 📁 Carpetas (`frontend/src`)
```
app/        → arranque, rutas, cabecera y pie
features/
  aula/       → la pantalla del ejercicio (pizarra, input, profesor)
  evaluador/  → corrige: elige el corrector según el lenguaje
  inicio/ · temario/ · repaso/
components/ → piezas visuales compartidas (Hud, Boton, TarjetaTeoria…)
lib/        → funciones puras: terminal, vfs, correctores, progreso, resaltado
store/      → estado global (progreso y ajustes) y único acceso al navegador
data/       → el temario (ejercicios, teoría, proyectos) y los textos
types/      → tipos del temario, del progreso y de la corrección
styles/     → variables.css (todos los colores) y global.css
```
## 🔐 Login y nube
Supabase (mismo proyecto que Finanzas Pro). `features/auth` inicia sesión; `features/progreso` une el progreso del navegador con la tabla `pizarra_progreso` y sube cada cambio. Las reglas RLS hacen que cada usuario solo vea lo suyo. Un `backend/` Node propio queda como opción (T-14).

## 🔁 Cómo se corrige un ejercicio
1. El alumno escribe líneas (o comandos) → `useAula`.
2. ENTREGAR → `evaluarEjercicio()` mira el lenguaje:
   - 💻 terminal → `lib/evaluar-terminal.ts` (sistema de archivos, historial, última salida)
   - 🧱 html → `lib/evaluar-html.ts` (DOMParser, sin scripts)
   - 🎨 css → `evaluarCss.ts` (iframe sin scripts + estilos calculados)
   - ⚙️ js → `evaluarJs.ts`: primero lectura (acorn), luego ejecución en un **Web Worker** con 1,5 s de límite
3. Cada comprobación devuelve OK o FALLO con su mensaje. Nunca la solución.

## 🛠️ Modo Taller (React)
Los ejercicios de React no se corrigen: `lib/taller.ts` convierte sus comprobaciones (o `pasosTaller`) en pasos que el alumno marca. Al marcarlos todos, «Lo he hecho» lo completa.

## 🧪 Calidad
- `npm run check`: TypeScript estricto, ESLint, Vitest y build.
- `npm run e2e`: Playwright usa la versión compilada.
