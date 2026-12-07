# ADR-001: Stack del frontend
Estado: Aceptada
Fecha: 2026-12-07
## Contexto
Web grande con cientos de ejercicios guardados como datos. Hace falta que un error en los datos se vea antes de abrir el navegador.
## Opciones
1. React + JavaScript: lo que Oscar ya domina; sin avisos de tipos.
2. React + TypeScript: avisa de campos que faltan en ejercicios y de errores de tipos; algo más que aprender.
## Decisión
React + TypeScript (Oscar). Vite 8, Tailwind v4, React Router 7, Zustand.
## Consecuencias
Los datos del temario se comprueban al compilar. El alumno sigue escribiendo JavaScript en los ejercicios.
