# ADR-003: Cómo se ejecuta el código del alumno
Estado: Aceptada
Fecha: 2026-12-07
## Contexto
Corregir JavaScript exige ejecutarlo. Un bucle infinito no puede congelar la web y el código no debe tocar la red ni la página.
## Opciones
1. Ejecutar en la página: sencillo, pero un bucle infinito la bloquea.
2. Web Worker con tiempo límite y sin red: aislado y se puede cortar.
## Decisión
Opción 2 para JavaScript (1,5 s). HTML con DOMParser y CSS en iframe sin scripts. DOM y React se decidirán en T-08.
## Consecuencias
Las comprobaciones se escriben como expresiones (`doble(4)`) que se evalúan dentro del mismo ámbito que el código del alumno.
