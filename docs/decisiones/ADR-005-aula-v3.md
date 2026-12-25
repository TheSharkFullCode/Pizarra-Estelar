# ADR-005: Aula con editor completo, React dentro de la web y partida única
Estado: Aceptada (sustituye en parte a ADR-002 y ADR-003)
Fecha: 2026-12-25

## Contexto
Escribir línea a línea estorbaba, React no se corregía y el progreso no se guardaba entero.

## Opciones
- **Editor:** ampliar el input propio o usar CodeMirror 6.
- **React:** seguir marcando pasos a mano o ejecutar el código en un iframe aislado.
- **Partida:** arreglar las dos piezas (progreso y juego) o unirlas en un documento.

## Decisión
CodeMirror 6, iframe aislado (`sandbox` sin acceso al origen, CSP sin red y freno en los bucles) y un solo documento por usuario en Supabase.

## Consecuencias
- Todo se corrige solo y el progreso es el mismo en cualquier dispositivo.
- La web pesa más: el editor y React del iframe solo se cargan en el aula.
- `public/marco.js` se genera al arrancar y al compilar; no se sube a git.
