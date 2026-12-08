import type { Modulo } from '../../types/temario'

export const terminalBasico: Modulo = {
  id: 'terminal', numero: '01', titulo: 'Terminal', emoji: '💻',
  descripcion: 'Moverte por carpetas y crear la estructura de un proyecto escribiendo comandos.',
  temas: [
    {
      id: 'terminal-moverse',
      titulo: 'Dónde estoy y qué hay',
      ejemploInicial: ['pwd', '# /home/oscar', 'ls', '# Documentos  Escritorio  proyectos', 'cd proyectos', 'pwd', '# /home/oscar/proyectos'],
      teoria: [
        { id: 'pwd', titulo: '¿Qué es pwd?', que: 'Te dice en qué carpeta estás ahora mismo. Es como el "estás aquí" de un mapa.', sintaxis: 'pwd' },
        { id: 'ls', titulo: '¿Qué es ls?', que: 'Lista lo que hay dentro de la carpeta en la que estás.', sintaxis: 'ls\nls -a   # incluye ocultos' },
        { id: 'cd', titulo: '¿Qué es cd?', que: 'Sirve para entrar en una carpeta. Con `cd ..` subes un nivel.', sintaxis: 'cd proyectos\ncd ..\ncd ~      # vuelve a tu carpeta personal', errorTipico: 'Los nombres distinguen mayúsculas: `Proyectos` no es `proyectos`.' },
      ],
      ejercicios: [
        { id: 'term-01', nivel: 1, lenguaje: 'terminal', enunciado: 'Muestra en qué carpeta estás.', pistas: ['Son 3 letras: print working directory.'],
          comprobaciones: [{ tipo: 'salida', espera: '/home/oscar' }], ejemploProfesor: ['# Para ver lo que hay (no dónde estás) se usa:', 'ls'], teoriaIds: ['pwd'] },
        { id: 'term-02', nivel: 1, lenguaje: 'terminal', enunciado: 'Entra en la carpeta Documentos.', pistas: ['El comando es de 2 letras y va seguido del nombre.'],
          comprobaciones: [{ tipo: 'cwd', ruta: '/home/oscar/Documentos' }], ejemploProfesor: ['cd Escritorio', 'pwd', '# /home/oscar/Escritorio'], teoriaIds: ['cd'] },
        { id: 'term-03', nivel: 2, lenguaje: 'terminal', enunciado: 'Entra en Documentos y luego vuelve a la carpeta de antes.', pistas: ['Los dos puntos significan "la carpeta de arriba".'],
          comprobaciones: [{ tipo: 'comando', patron: '^cd (\\./)?Documentos/?$', mal: 'Primero tienes que entrar en Documentos.' }, { tipo: 'cwd', ruta: '/home/oscar' }, { tipo: 'usa', que: 'cd ..' }], ejemploProfesor: ['cd proyectos', 'cd ..', 'pwd'], teoriaIds: ['cd'] },
      ],
    },
    {
      id: 'terminal-crear',
      titulo: 'Crear carpetas y archivos',
      ejemploInicial: ['mkdir notas', 'cd notas', 'touch lunes.txt', 'ls', '# lunes.txt'],
      teoria: [
        { id: 'mkdir', titulo: '¿Qué es mkdir?', que: 'Crea una carpeta nueva. Con `-p` crea también las carpetas intermedias.', sintaxis: 'mkdir web\nmkdir -p web/css/temas' },
        { id: 'touch', titulo: '¿Qué es touch?', que: 'Crea un archivo vacío. Puedes crear varios a la vez separándolos con espacios.', sintaxis: 'touch index.html\ntouch a.js b.js' },
        { id: 'echo-cat', titulo: '¿Qué son echo y cat?', que: '`echo "texto" > archivo` escribe texto dentro de un archivo. `cat archivo` te enseña lo que tiene dentro.', sintaxis: 'echo "hola" > saludo.txt\ncat saludo.txt' , errorTipico: '`>` borra lo que había. Para añadir al final se usa `>>`.' },
        { id: 'rm', titulo: '¿Qué es rm?', que: 'Borra archivos. Con `-r` borra carpetas con todo lo que tienen dentro. No hay papelera.', sintaxis: 'rm viejo.txt\nrm -r carpeta-vieja' },
      ],
      ejercicios: [
        { id: 'term-04', nivel: 1, lenguaje: 'terminal', enunciado: 'Crea una carpeta llamada mi-web.', pistas: ['make directory → mkdir'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web', es: 'carpeta' }], ejemploProfesor: ['mkdir fotos', 'ls', '# fotos'], teoriaIds: ['mkdir'] },
        { id: 'term-05', nivel: 1, lenguaje: 'terminal', enunciado: 'Entra en mi-web y crea un archivo index.html.', pistas: ['Primero cd, luego touch.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web/index.html', es: 'archivo' }], ejemploProfesor: ['cd fotos', 'touch lista.txt'], teoriaIds: ['cd', 'touch'] },
        { id: 'term-06', nivel: 2, lenguaje: 'terminal', enunciado: 'Dentro de mi-web crea las carpetas css y js, con estilos.css dentro de css y main.js dentro de js.', pistas: ['mkdir acepta varios nombres.', 'touch acepta rutas como css/estilos.css.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'mi-web/css/estilos.css', es: 'archivo' }, { tipo: 'existe', ruta: 'mi-web/js/main.js', es: 'archivo' }],
          ejemploProfesor: ['mkdir img docs', 'touch img/logo.svg docs/notas.md'], teoriaIds: ['mkdir', 'touch'], origen: 'Estructura de "abrir ventanas emergentes" y "control de telefonos"' },
        { id: 'term-07', nivel: 2, lenguaje: 'terminal', enunciado: 'Escribe "Hola mundo" dentro de saludo.txt y muestra su contenido.', pistas: ['echo con > escribe.', 'cat lee.'],
          comprobaciones: [{ tipo: 'contenido', ruta: 'saludo.txt', espera: 'Hola mundo' }, { tipo: 'salida', espera: 'Hola mundo' }],
          ejemploProfesor: ['echo "Buenos días" > nota.txt', 'cat nota.txt', '# Buenos días'], teoriaIds: ['echo-cat'] },
        { id: 'term-08', nivel: 2, lenguaje: 'terminal', vfsInicial: ['basura.txt'], enunciado: 'Borra el archivo basura.txt.', pistas: ['remove → rm'],
          comprobaciones: [{ tipo: 'noExiste', ruta: 'basura.txt' }], ejemploProfesor: ['rm copia.txt', 'ls'], teoriaIds: ['rm'] },
        { id: 'term-09', nivel: 3, lenguaje: 'terminal', enunciado: 'Reto: crea desde cero el proyecto tienda con index.html, css/estilos.css, js/app.js e img/.', pistas: ['mkdir -p te ahorra pasos.', 'Puedes usar rutas sin entrar en las carpetas.'],
          comprobaciones: [{ tipo: 'existe', ruta: 'tienda/index.html', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/css/estilos.css', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/js/app.js', es: 'archivo' }, { tipo: 'existe', ruta: 'tienda/img', es: 'carpeta' }],
          ejemploProfesor: ['mkdir -p blog/css blog/js', 'touch blog/index.html blog/css/blog.css'], teoriaIds: ['mkdir', 'touch'] },
      ],
    },
  ],
}
