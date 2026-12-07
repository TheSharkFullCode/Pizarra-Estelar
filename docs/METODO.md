# 🧭 Método de trabajo (obligatorio, sin saltar pasos)

1. Lee docs/CEREBRO.md hasta "Tickets abiertos". Nada más, salvo los archivos del ticket.
2. Convierte la petición en un ticket en "Tickets abiertos" ANTES de tocar código:
   T-NN · tipo · petición · qué hacer · archivos (del Mapa) · impacto · carril · cómo se comprueba
   - Carril rápido: texto, color o tamaño en un sitio. Completo: cálculos, datos, funciones nuevas, borrar, login/pagos, bugs o algo compartido.
   - Riesgo alto, o varias opciones con efectos distintos: explicar y esperar la decisión del dueño.
3. Lee solo los archivos del ticket. Usa el Mapa y grep; nunca el proyecto entero.
4. Normas: una responsabilidad por archivo (SOLID), archivos ≤ 200 líneas, una cifra = una función de lib/,
   todo el estilo desde styles/variables.css, nada de any/innerHTML/eval, secretos solo en .env.
   Si el cambio es compartido, se hace en un solo sitio y se revisan TODAS las pantallas afectadas.
5. Bugs: primero la causa (reproducir, comparar, hipótesis), luego el arreglo. 3 intentos fallidos = parar y consultar.
6. Completo: test primero y verlo fallar, luego el cambio. Cada bug arreglado deja su test.
7. `npm run check` en verde (tsc, eslint, vitest, build). Completo: también `npm run e2e` y una revisión independiente.
   Nada se da por hecho sin haberlo ejecutado y leído en ese momento. Si falla: arreglar y repetir.
8. Revisiones: seguridad, UX, UI (claro/noche, PC/móvil) y coherencia (las cifras cuadran en todas partes).
9. Si está publicado: comprobar en la URL real.
10. Actualiza docs/ (solo información del proyecto): ticket cerrado → HISTORIAL.md, Mapa, Decisiones y Estado.
    Responde corto, con checklist ✅/❌ por paso y su evidencia. Un paso no hecho se dice, nunca se oculta.
