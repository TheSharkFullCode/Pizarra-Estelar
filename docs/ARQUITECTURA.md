# 🏗️ Arquitectura — Pizarra Estelar

<p align="center">🧱 &nbsp; ⚙️ &nbsp; 🧪 &nbsp; ✨</p>

## 📁 Carpetas (`frontend/src`)
```
app/        → arranque, rutas, cabecera, jugador y ajustes
features/
  aula/       → el aula: panel de la misión, editor, terminal, consola y vista previa
  evaluador/  → corrige según el lenguaje
  juego/      → escenas de fondo, celebraciones y vidas
  reto/       → reto relámpago y jefes
  progreso/   → une y sube la partida a Supabase
  inicio/ · temario/ · repaso/ · auth/
marco/      → lo que corre dentro del iframe aislado (se compila aparte, en public/marco.js)
components/ → piezas compartidas (Nova, Planeta, Ilustracion, EstrellasLogro…)
lib/        → funciones puras: partida, terminal, correctores, objetivos
store/      → partida, ajustes, borradores y sesión
data/       → teoría, misiones, calentamientos, jefes y textos
types/ · styles/
```

## 🔁 Cómo se corrige
| Lenguaje | Cómo |
|---|---|
| 💻 Terminal | PowerShell simulada (`lib/comandos-powershell.ts`) y `lib/evaluar-terminal.ts` |
| 🧱 HTML | Se lee el documento sin ejecutar scripts (`lib/evaluar-html.ts`) |
| 🎨 CSS | Se pinta en un iframe sin scripts y se miden los estilos |
| ⚙️ JavaScript | Web Worker con límite de tiempo |
| 🖱️ DOM y ⚛️ React | Se ejecuta de verdad en un iframe aislado: sin red, sin acceso a la web y con freno para bucles infinitos |

`lib/estructura-js.ts` mira la estructura del código, no el texto: da igual cómo se pongan los espacios.

## 💾 La partida
Un solo documento (`types/partida.ts`): estrellas, XP, repasos, racha, combo y jefes. Se guarda en el navegador y en la tabla `pizarra_partida` de Supabase, una fila por usuario con RLS. `lib/fusionar-partida.ts` une dos partidas quedándose con lo mejor de cada una.

## 🧪 Calidad
- `npm run check`: reglas, tests, tipos y compilación.
- `npm run e2e`: un robot hace **todas las misiones** en la web. La solución tiene que aprobar y el código de partida, no.
