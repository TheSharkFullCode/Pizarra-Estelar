import type { Modulo } from '../../types/temario'

// La terminal de la web SIMULA node, npm y create-vite:
//   • `npm create vite@latest <nombre> -- --template react` crea la carpeta con la
//     estructura real de una plantilla React de Vite (package.json, index.html,
//     src/main.jsx, src/App.jsx, src/App.css, src/index.css, public/, vite.config.js).
//   • Sin `-- --template`, la terminal hace las preguntas de Vite (Framework / Variant)
//     y el alumno contesta escribiendo, igual que en su PC.
//   • `npm install` crea node_modules/ y `npm run dev` imprime la URL local.

export const terminalVite: Modulo = {
  id: 'terminal-vite', numero: '02', titulo: 'Crear proyectos con Vite', emoji: '⚡',
  descripcion: 'De la carpeta vacía a tu proyecto React funcionando: pensar un nombre, crearlo, instalar y arrancar.',
  temas: [
    {
      id: 'vite-node',
      titulo: 'Node y npm',
      ejemploInicial: ['node -v', '# v22.12.0', 'npm -v', '# 10.9.0'],
      teoria: [
        { id: 'node-npm', titulo: '¿Qué son Node y npm?', que: 'Node ejecuta JavaScript fuera del navegador. npm es su tienda de paquetes: con él creas proyectos e instalas librerías.', sintaxis: 'node -v   # versión de Node\nnpm -v    # versión de npm' },
      ],
      ejercicios: [
        { id: 'vite-01', nivel: 1, lenguaje: 'terminal', enunciado: 'Comprueba qué versión de Node tienes instalada.', pistas: ['node seguido de -v'],
          comprobaciones: [{ tipo: 'comando', patron: '^node (-v|--version)$', objetivo: 'La terminal muestra la versión de Node' }], ejemploProfesor: ['npm -v', '# 10.9.0'], teoriaIds: ['node-npm'] },
      ],
    },
    {
      id: 'vite-crear',
      titulo: 'Crear un proyecto con un buen nombre',
      ejemploInicial: ['# Encargo: web para la panadería de Lucía', 'npm create vite@latest panaderia-lucia -- --template react', 'cd panaderia-lucia', 'npm install', 'npm run dev', '# ➜ Local: http://localhost:5173/'],
      teoria: [
        { id: 'create-vite', titulo: '¿Qué hace npm create vite?', que: 'Crea un proyecto nuevo con todo listo. El nombre que escribes detrás es el de la carpeta.', sintaxis: 'npm create vite@latest nombre-del-proyecto' },
        { id: 'nombre-proyecto', titulo: '¿Cómo pienso el nombre?', que: 'Que diga de qué va el proyecto. Siempre en minúsculas y con guiones, sin espacios ni tildes: así lo acepta npm.', sintaxis: '✅ peluqueria-carlos\n✅ tienda-zapatos\n❌ peluqueriaCarlos   (mayúsculas)\n❌ "mi proyecto"      (espacios)', errorTipico: 'Con mayúsculas, Vite te pedirá otro nombre de paquete en minúsculas.' },
        { id: 'template-react', titulo: '¿Qué es --template react?', que: 'Elige la plantilla sin que Vite te pregunte. Los dos guiones `--` le pasan la opción a Vite.', sintaxis: 'npm create vite@latest mi-app -- --template react\n# react-ts = React con TypeScript' },
        { id: 'install-dev', titulo: '¿Qué son npm install y npm run dev?', que: '`npm install` descarga las librerías en node_modules. `npm run dev` arranca la web en tu ordenador.', sintaxis: 'cd mi-app\nnpm install\nnpm run dev   # http://localhost:5173' },
        { id: 'estructura-vite', titulo: '¿Qué carpetas crea Vite?', que: 'index.html es la página. src/ es tu código: main.jsx arranca React y App.jsx es el primer componente.', sintaxis: 'mi-app/\n├─ index.html\n├─ package.json\n├─ public/\n└─ src/\n   ├─ main.jsx\n   └─ App.jsx' },
      ],
      ejercicios: [
        { id: 'vite-02', nivel: 1, lenguaje: 'terminal', enunciado: 'Carlos tiene una peluquería y quiere una web. Piensa un nombre para el proyecto y créalo con Vite y la plantilla de React.', pistas: ['El nombre tiene que recordar a la peluquería.', 'Minúsculas y guiones: nada de peluqueriaCarlos.', 'npm create vite@latest <nombre> -- --template react'],
          comprobaciones: [{ tipo: 'comando', patron: '^npm create vite(@latest)? \\S+', objetivo: 'Has usado npm create vite', mal: 'El comando empieza por npm create vite@latest y luego el nombre.' }, { tipo: 'nombreProyecto', relacionadoCon: ['pelu', 'barber', 'corte', 'carlos'], formato: 'kebab' }, { tipo: 'plantillaReact' }],
          ejemploProfesor: ['# Encargo: web de un gimnasio de barrio', 'npm create vite@latest gimnasio-villaverde -- --template react'], teoriaIds: ['create-vite', 'nombre-proyecto', 'template-react'] },
        { id: 'vite-03', nivel: 1, lenguaje: 'terminal', vfsInicial: ['peluqueria-carlos/package.json', 'peluqueria-carlos/index.html', 'peluqueria-carlos/src/App.jsx', 'peluqueria-carlos/src/main.jsx'], enunciado: 'Entra en el proyecto peluqueria-carlos e instala sus dependencias.', pistas: ['cd + el nombre que pusiste.', 'Luego npm install.'],
          comprobaciones: [{ tipo: 'cwd', ruta: 'peluqueria-carlos' }, { tipo: 'existe', ruta: 'peluqueria-carlos/node_modules', es: 'carpeta' }],
          ejemploProfesor: ['cd gimnasio-villaverde', 'npm install'], teoriaIds: ['install-dev'] },
        { id: 'vite-04', nivel: 1, lenguaje: 'terminal', vfsInicial: ['peluqueria-carlos/package.json', 'peluqueria-carlos/index.html', 'peluqueria-carlos/src/App.jsx', 'peluqueria-carlos/src/main.jsx', 'peluqueria-carlos/node_modules/'], enunciado: 'Entra en peluqueria-carlos (ya tiene sus paquetes instalados) y arranca la web.', pistas: ['npm run …'],
          comprobaciones: [{ tipo: 'salida', espera: 'http://localhost:5173' }],
          ejemploProfesor: ['npm run build   # esto la prepara para subirla, no la arranca'], teoriaIds: ['install-dev'] },
        { id: 'vite-05', nivel: 2, lenguaje: 'terminal', vfsInicial: ['peluqueria-carlos/package.json', 'peluqueria-carlos/index.html', 'peluqueria-carlos/src/App.jsx', 'peluqueria-carlos/src/main.jsx', 'peluqueria-carlos/node_modules/'], enunciado: 'Entra en peluqueria-carlos y prepara el proyecto para tus componentes: dentro de src crea la carpeta components y el archivo components/Boton.jsx.', pistas: ['Primero la carpeta y luego el archivo.', 'New-Item con la ruta completa del archivo.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'src/components', es: 'carpeta' }, { tipo: 'existe', ruta: 'src/components/Boton.jsx', es: 'archivo' }],
          ejemploProfesor: ['mkdir src/data', 'New-Item src/data/precios.js'], teoriaIds: ['estructura-vite', 'mkdir', 'new-item'] },
        { id: 'vite-06', nivel: 2, lenguaje: 'terminal', enunciado: 'Sin --template: crea un proyecto para una frutería y elige React y JavaScript cuando Vite te pregunte.', pistas: ['Escribe solo npm create vite@latest y el nombre.', 'Cuando pregunte Framework, escribe React; en Variant, JavaScript.'],
          comprobaciones: [{ tipo: 'nombreProyecto', relacionadoCon: ['fruta', 'fruteria', 'verdura'], formato: 'kebab' }, { tipo: 'noComando', patron: '--template', ok: 'Has contestado a las preguntas de Vite', mal: 'Esta vez sin --template: deja que Vite te pregunte.' }, { tipo: 'existe', ruta: 'src/App.jsx', es: 'archivo' }],
          ejemploProfesor: ['npm create vite@latest libreria-sol', '# ◆ Select a framework: React', '# ◆ Select a variant: JavaScript'], teoriaIds: ['create-vite', 'nombre-proyecto'] },
        { id: 'vite-07', nivel: 3, lenguaje: 'terminal', enunciado: 'Reto: un taller de coches te encarga una web. De principio a fin: piensa el nombre, crea el proyecto React, entra, instala, crea src/components y arráncalo.', pistas: ['Son 5 comandos.', 'Repasa el orden: create → cd → install → mkdir → run dev.'],
          comprobaciones: [{ tipo: 'nombreProyecto', relacionadoCon: ['taller', 'coche', 'mecanic', 'motor', 'auto'], formato: 'kebab' }, { tipo: 'existe', ruta: 'node_modules', es: 'carpeta' }, { tipo: 'existe', ruta: 'src/components', es: 'carpeta' }, { tipo: 'salida', espera: 'http://localhost:5173' }],
          ejemploProfesor: ['npm create vite@latest floristeria-rosa -- --template react', 'cd floristeria-rosa', 'npm install', 'mkdir src/components', 'npm run dev'], teoriaIds: ['create-vite', 'nombre-proyecto', 'install-dev', 'estructura-vite'] },
      ],
    },
  ],
}
