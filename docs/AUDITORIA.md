# 🔍 Auditoría — Pizarra Estelar (2026-12-07)

<p align="center">🔍 &nbsp; 🐢 &nbsp; 🧪 &nbsp; 💡 &nbsp; ✅</p>

Estado de partida: 21 archivos de test, 103 tests en verde, pero `npm test` tarda ~35 s porque Vitest crea `jsdom` 21 veces.

## ✨ Hallazgos y plan

| Fase | Ticket | Hallazgo | Arreglo | Estado |
|---|---|---|---|---|
| 1 | — | `docs/`, `AGENTS.md`, `README.md`, `supabase/` nunca subidos a git | Commit desde la raíz del repo | ✅ |
| 2 | T-16 | Tests lentos: `jsdom` en los 21 archivos | Entorno `node` por defecto y `jsdom` solo en los tests de interfaz | ✅ |
| 3 | T-17 | `term-01`: si tras `pwd` escribes `ls`, el ejercicio falla | La comprobación `salida` mira todas las salidas de la sesión | ✅ |
| 4 | T-18 | Sin pistas hasta el primer fallo | Botón "💡 Ver pista" desde el intento 0 (no cuenta como intento) | ✅ |
| 5 | T-19 | No queda claro el "Enter → Entregar" | Micro-instrucción bajo el input según el modo (terminal o código) | ✅ |
| 6 | T-20 | Estilos repartidos (`variables.css`, `global.css`, `temas-pizarra.ts`, `style={{}}`) | Revisar y mover a tokens lo que sea seguro, sin cambiar el aspecto | ✅ |

## 📝 Lo que no se cambió y por qué
La auditoría se comprobó punto por punto antes de aplicarla, no a ciegas.
- Se le escapó un caso: `evaluar-html.test.ts` también necesita `jsdom` (usa `DOMParser`). Se detectó al ejecutar los tests y se arregló en la fase 2.
- `data/temas-pizarra.ts` y los colores de sintaxis siguen con `style={{}}`: el tema lo elige el alumno en ejecución, así que es un valor dinámico y ahí es lo correcto.
- No se movió todo a `@theme`: `variables.css` ya separa noche y día, y `@theme inline` solo expone esos valores como clases. Cambiarlo no acelera nada y arriesga romper el modo día.
