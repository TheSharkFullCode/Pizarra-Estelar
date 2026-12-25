// Terminal de VS Code en Windows (PowerShell): moverse, crear y borrar. Definiciones de Microsoft Learn.
import type { Modulo } from '../../types/temario'

const ALIAS = 'https://learn.microsoft.com/powershell/scripting/learn/shell/using-aliases'
const NEW_ITEM = 'https://learn.microsoft.com/powershell/module/microsoft.powershell.management/new-item'

export const terminalBasico: Modulo = {
  id: 'terminal', numero: '01', titulo: 'Terminal', emoji: '💻',
  descripcion: 'Moverte por carpetas y crear la estructura de un proyecto desde la terminal de VS Code.',
  temas: [
    {
      id: 'terminal-moverse',
      titulo: 'Dónde estoy y qué hay',
      ejemploInicial: ['pwd', '# C:\\Users\\Oscar', 'ls', '# Documentos  Escritorio  proyectos', 'cd proyectos', 'pwd', '# C:\\Users\\Oscar\\proyectos'],
      teoria: [
        { id: 'pwd', titulo: '¿Qué es pwd?', que: 'Muestra la carpeta en la que estás ahora mismo. Es el atajo de Get-Location. Es como el «estás aquí» de un mapa.', sintaxis: 'pwd', fuente: ALIAS },
        { id: 'ls', titulo: '¿Qué es ls?', que: 'Muestra los archivos y carpetas que hay donde estás. Es el atajo de Get-ChildItem; dir hace lo mismo. La d del principio significa carpeta (directory).', sintaxis: 'ls\nls proyectos', fuente: ALIAS },
        { id: 'cd', titulo: '¿Qué es cd?', que: 'Cambia la carpeta en la que estás. Es el atajo de Set-Location. Con `cd ..` subes un nivel.', sintaxis: 'cd proyectos\ncd ..\ncd ~      # vuelve a tu carpeta personal', errorTipico: '`cd..` pegado también funciona en Windows, pero acostúmbrate al espacio: `cd ..`', fuente: ALIAS },
      ],
      ejercicios: [
        { id: 'term-01', nivel: 1, lenguaje: 'terminal', enunciado: 'Muestra en qué carpeta estás.', pistas: ['Son 3 letras: print working directory.'],
          comprobaciones: [{ tipo: 'comando', patron: '^(pwd|gl|get-location)$', objetivo: 'La terminal muestra dónde estás', mal: 'Falta el comando que enseña la carpeta actual.' }], ejemploProfesor: ['# Para ver lo que hay (no dónde estás) se usa:', 'ls'], teoriaIds: ['pwd'] },
        { id: 'term-02', nivel: 1, lenguaje: 'terminal', enunciado: 'Entra en la carpeta Documentos.', pistas: ['El comando es de 2 letras y va seguido del nombre.'],
          comprobaciones: [{ tipo: 'cwd', ruta: 'Documentos' }], ejemploProfesor: ['cd Escritorio', 'pwd', '# C:\\Users\\Oscar\\Escritorio'], teoriaIds: ['cd'] },
        { id: 'term-03', nivel: 2, lenguaje: 'terminal', enunciado: 'Entra en Documentos y luego vuelve a la carpeta de antes.', pistas: ['Los dos puntos significan «la carpeta de arriba».'],
          comprobaciones: [{ tipo: 'comando', patron: '^(cd|sl|set-location|chdir) (\\.[\\\\/])?documentos[\\\\/]?$', objetivo: 'Has entrado en Documentos', mal: 'Primero tienes que entrar en Documentos.' }, { tipo: 'cwd', ruta: '~' }], ejemploProfesor: ['cd proyectos', 'cd ..', 'pwd'], teoriaIds: ['cd'] },
      ],
    },
    {
      id: 'terminal-crear',
      titulo: 'Crear carpetas y archivos',
      ejemploInicial: ['mkdir notas', 'cd notas', 'New-Item lunes.txt', 'ls', '# -a----   lunes.txt'],
      teoria: [
        { id: 'mkdir', titulo: '¿Qué es mkdir?', que: 'Crea una carpeta. Puedes crear varias a la vez separándolas con comas, y si faltan carpetas por el camino, también las crea.', sintaxis: 'mkdir web\nmkdir fotos, videos\nmkdir web/css/temas', errorTipico: 'Sin la coma (`mkdir fotos videos`) PowerShell da error.', fuente: ALIAS },
        { id: 'new-item', titulo: '¿Qué es New-Item?', que: 'Crea un elemento nuevo: por defecto, un archivo vacío. Su atajo es `ni`. En PowerShell no existe `touch`: se usa esto.', sintaxis: 'New-Item notas.txt\nni a.js, b.js\nni css/tema.css', errorTipico: 'La carpeta tiene que existir antes de crear el archivo dentro.', fuente: NEW_ITEM },
        { id: 'echo-cat', titulo: '¿Qué son echo y cat?', que: '`echo "texto" > archivo` escribe texto dentro de un archivo. `cat archivo` (atajo de Get-Content) te enseña lo que tiene dentro.', sintaxis: 'echo "hola" > nota.txt\ncat nota.txt', errorTipico: '`>` borra lo que había. Para añadir al final se usa `>>`.', fuente: ALIAS },
        { id: 'rm', titulo: '¿Qué es rm?', que: 'Borra archivos y carpetas. Es el atajo de Remove-Item; del hace lo mismo. Para una carpeta con cosas dentro se añade -Recurse. No pasa por la papelera.', sintaxis: 'rm viejo.txt\nrm carpeta-vieja -Recurse', fuente: ALIAS },
        { id: 'code-punto', titulo: '¿Cómo abro VS Code desde la terminal?', que: '`code` abre VS Code. Detrás va lo que quieres abrir: un archivo o una carpeta. El punto es la carpeta en la que estás.', sintaxis: 'code notas.txt   # un archivo\ncode ..          # la carpeta de arriba', fuente: 'https://code.visualstudio.com/docs/editor/command-line' },
      ],
      ejercicios: [
        { id: 'term-04', nivel: 1, lenguaje: 'terminal', enunciado: 'Crea una carpeta llamada mi-web.', pistas: ['make directory → mkdir'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web', es: 'carpeta' }], ejemploProfesor: ['mkdir fotos', 'ls', '# d-----   fotos'], teoriaIds: ['mkdir'] },
        { id: 'term-05', nivel: 1, lenguaje: 'terminal', vfsInicial: ['mi-web/'], enunciado: 'Entra en mi-web y crea un archivo index.html.', pistas: ['Son dos comandos: primero entrar y luego crear.', 'Los archivos se crean con New-Item (o ni).'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web/index.html', es: 'archivo' }], ejemploProfesor: ['cd fotos', 'New-Item lista.txt'], teoriaIds: ['cd', 'new-item'] },
        { id: 'term-06', nivel: 2, lenguaje: 'terminal', vfsInicial: ['mi-web/index.html'], enunciado: 'Dentro de mi-web crea las carpetas css y js, con estilos.css dentro de css y main.js dentro de js.', pistas: ['mkdir acepta varios nombres separados por comas.', 'New-Item acepta rutas como img/logo.svg.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web/css/estilos.css', es: 'archivo' }, { tipo: 'existe', ruta: 'mi-web/js/main.js', es: 'archivo' }],
          ejemploProfesor: ['mkdir img, docs', 'New-Item img/logo.svg, docs/notas.md'], teoriaIds: ['mkdir', 'new-item'], origen: 'Estructura de "abrir ventanas emergentes" y "control de telefonos"' },
        { id: 'term-07', nivel: 2, lenguaje: 'terminal', enunciado: 'Escribe "Hola mundo" dentro de saludo.txt y muestra su contenido.', pistas: ['echo con > escribe.', 'cat lee.'],
          comprobaciones: [{ tipo: 'contenido', ruta: 'saludo.txt', espera: 'Hola mundo' }, { tipo: 'salida', espera: 'Hola mundo' }],
          ejemploProfesor: ['echo "Buenos días" > nota.txt', 'cat nota.txt', '# Buenos días'], teoriaIds: ['echo-cat'] },
        { id: 'term-08', nivel: 2, lenguaje: 'terminal', vfsInicial: ['basura.txt', 'importante.txt'], enunciado: 'Borra el archivo basura.txt.', pistas: ['remove → rm'],
          comprobaciones: [{ tipo: 'noExiste', ruta: 'basura.txt' }, { tipo: 'existe', ruta: 'importante.txt', es: 'archivo' }], ejemploProfesor: ['rm copia.txt', 'ls'], teoriaIds: ['rm'] },
        { id: 'term-09', nivel: 3, lenguaje: 'terminal', enunciado: 'Reto: crea desde cero el proyecto tienda con index.html, css/estilos.css, js/app.js y la carpeta img.', pistas: ['Con una sola línea de mkdir puedes crear las tres carpetas.', 'Puedes usar rutas sin entrar en las carpetas.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'tienda/index.html', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/css/estilos.css', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/js/app.js', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/img', es: 'carpeta' }],
          ejemploProfesor: ['mkdir blog/css, blog/js', 'New-Item blog/index.html, blog/css/blog.css'], teoriaIds: ['mkdir', 'new-item'] },
        { id: 'term-10', nivel: 1, lenguaje: 'terminal', vfsInicial: ['tienda/index.html'], enunciado: 'Entra en tienda y ábrela en VS Code.', pistas: ['El punto significa «esta carpeta».'],
          comprobaciones: [{ tipo: 'cwd', ruta: 'tienda' }, { tipo: 'abiertoEnCode', ruta: 'tienda' }], ejemploProfesor: ['cd blog', 'code index.html   # abre solo ese archivo, no la carpeta'], teoriaIds: ['code-punto'] },
      ],
    },
  ],
}
