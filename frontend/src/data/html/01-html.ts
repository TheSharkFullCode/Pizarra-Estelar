import type { Modulo } from '../../types/temario'

export const htmlBasico: Modulo = {
  id: 'html', numero: '01', titulo: 'HTML', emoji: '🧱',
  descripcion: 'La estructura de una página: esqueleto, textos, enlaces y formularios.',
  temas: [
    {
      id: 'html-esqueleto',
      titulo: 'El esqueleto de una página',
      ejemploInicial: ['<!DOCTYPE html>', '<html lang="es">', '  <head>', '    <meta charset="UTF-8">', '    <title>Mi página</title>', '  </head>', '  <body>', '    <h1>Hola</h1>', '  </body>', '</html>'],
      teoria: [
        { id: 'html-estructura', titulo: '¿Qué partes tiene una página?', que: '`<head>` guarda la información para el navegador (título, idioma, estilos). `<body>` es lo que se ve.', sintaxis: '<html lang="es">\n  <head>…</head>\n  <body>…</body>\n</html>' },
        { id: 'html-script-module', titulo: '¿Cómo se enlaza JavaScript hoy?', que: 'Con `type="module"` y el archivo aparte. El antiguo `language="JavaScript"` ya no se usa.', sintaxis: '<script type="module" src="archivo.js"></script>' },
      ],
      ejercicios: [
        { id: 'html-01', nivel: 1, lenguaje: 'html', enunciado: 'Escribe una página con el título "Mi primera web" y un h1 que diga "Hola".', pistas: ['El título de la pestaña va en <title>, dentro de <head>.'],
          comprobaciones: [{ tipo: 'html', selector: 'title', texto: 'Mi primera web' }, { tipo: 'html', selector: 'body h1', texto: 'Hola', objetivo: 'En el body, un h1 que dice «Hola»' }],
          ejemploProfesor: ['<head>', '  <title>Recetas</title>', '</head>', '<body>', '  <h1>Tortilla</h1>', '</body>'], teoriaIds: ['html-estructura'], origen: 'Plantilla con comentarios' },
        { id: 'html-02', nivel: 1, lenguaje: 'html', enunciado: 'Enlaza el archivo app.js de la forma moderna.', pistas: ['type="module" y src.'],
          comprobaciones: [{ tipo: 'html', selector: 'script[src="app.js"], script[src="./app.js"]', objetivo: 'Un script que carga app.js' }, { tipo: 'html', selector: 'script[type="module"]', objetivo: 'Está puesto de la forma moderna' }], ejemploProfesor: ['<script type="module" src="menu.js"></script>'], teoriaIds: ['html-script-module'], origen: 'Plantilla completa con comentarios' },
      ],
    },
    {
      id: 'html-textos',
      titulo: 'Títulos, párrafos y enlaces',
      ejemploInicial: ['<h2>Mis viajes</h2>', '<p>Este verano fui a <strong>León</strong>.</p>', '<a href="https://es.wikipedia.org">Más info</a>'],
      teoria: [
        { id: 'html-texto', titulo: '¿Qué son h1–h6 y p?', que: 'h1 es el título más importante y h6 el menos. `<p>` es un párrafo.', sintaxis: '<h1>Título</h1>\n<p>Un párrafo.</p>' },
        { id: 'html-enlace', titulo: '¿Qué es un enlace?', que: '`<a>` lleva a otra página. El destino va en `href`. Con `target="_blank"` se abre en otra pestaña.', sintaxis: '<a href="https://ejemplo.com" target="_blank">Ir</a>' },
      ],
      ejercicios: [
        { id: 'html-03', nivel: 1, lenguaje: 'html', enunciado: 'Escribe un h2 "Sobre mí" y debajo dos párrafos.', pistas: ['Cada párrafo en su propio <p>.'],
          comprobaciones: [{ tipo: 'html', selector: 'h2', texto: 'Sobre mí' }, { tipo: 'html', selector: 'p', cantidad: 2, objetivo: 'Hay dos párrafos' }],
          ejemploProfesor: ['<h2>Mis hobbies</h2>', '<p>Me gusta el fútbol.</p>'], teoriaIds: ['html-texto'], origen: 'Ejemplos de parrafos' },
        { id: 'html-04', nivel: 2, lenguaje: 'html', enunciado: 'Crea un enlace a https://developer.mozilla.org con el texto "MDN" que se abra en otra pestaña.', pistas: ['target="_blank"'],
          comprobaciones: [{ tipo: 'html', selector: 'a', atributo: 'href', valor: 'https://developer.mozilla.org', objetivo: 'El enlace lleva a developer.mozilla.org' }, { tipo: 'html', selector: 'a', atributo: 'target', valor: '_blank', objetivo: 'Se abre en otra pestaña', mal: 'El enlace todavía se abre en la misma pestaña' }, { tipo: 'html', selector: 'a', texto: 'MDN' }],
          ejemploProfesor: ['<a href="https://github.com" target="_blank">GitHub</a>'], teoriaIds: ['html-enlace'], origen: 'Iframe con Javascript' },
      ],
    },
    {
      id: 'html-formularios',
      titulo: 'Formularios',
      ejemploInicial: ['<form>', '  <label for="ciudad">Ciudad</label>', '  <input id="ciudad" name="ciudad" required>', '  <button type="submit">Enviar</button>', '</form>'],
      teoria: [
        { id: 'html-form', titulo: '¿Qué es un formulario?', que: '`<form>` agrupa campos para enviar datos. Cada `<input>` necesita un `name` y un `<label>` que lo explique.', sintaxis: '<label for="nombre">Nombre</label>\n<input id="nombre" name="nombre">' },
        { id: 'html-input-tipos', titulo: '¿Qué tipos de input hay?', que: '`type` cambia el teclado y la validación: email, password, tel, number, checkbox… `required` hace el campo obligatorio.', sintaxis: '<input type="email" name="correo" required>\n<input type="tel" name="movil">', errorTipico: 'Sin `name`, el dato no se envía.' },
      ],
      ejercicios: [
        { id: 'html-05', nivel: 1, lenguaje: 'html', enunciado: 'Crea un input de nombre con su label, name="nombre" y obligatorio.', pistas: ['for del label = id del input.', 'required no lleva valor.'],
          comprobaciones: [{ tipo: 'html', selector: 'input[name="nombre"]', objetivo: 'Un input con name nombre' }, { tipo: 'html', selector: 'input[name="nombre"][required]', objetivo: 'El campo es obligatorio' }, { tipo: 'etiquetaDe', selector: 'input[name="nombre"]' }],
          ejemploProfesor: ['<label for="apellido">Apellido</label>', '<input id="apellido" name="apellido">'], teoriaIds: ['html-form'], origen: 'Formularios en Javascript' },
        { id: 'html-06', nivel: 2, lenguaje: 'html', enunciado: 'Añade un campo de correo, uno de contraseña y uno de teléfono, cada uno con su type correcto.', pistas: ['email, password y tel.'],
          comprobaciones: [{ tipo: 'html', selector: 'input[type="email"]', objetivo: 'Un campo para el correo' }, { tipo: 'html', selector: 'input[type="password"]', objetivo: 'Un campo para la contraseña' }, { tipo: 'html', selector: 'input[type="tel"]', objetivo: 'Un campo para el teléfono' }],
          ejemploProfesor: ['<input type="number" name="edad">', '<input type="date" name="cumple">'], teoriaIds: ['html-input-tipos'], origen: 'Formularios en Javascript' },
        { id: 'html-07', nivel: 3, lenguaje: 'html', enunciado: 'Reto: formulario con nombre, primer apellido y correo (obligatorios), tres checkbox "Opción 1/2/3" con name="seleccion" y un botón Enviar.', pistas: ['Los tres checkbox comparten el mismo name.'],
          comprobaciones: [{ tipo: 'html', selector: 'form input[required]', cantidad: 3, objetivo: 'Tres campos obligatorios dentro del form' }, { tipo: 'html', selector: 'form input[type="checkbox"][name="seleccion"]', cantidad: 3, objetivo: 'Tres checkbox con name seleccion' }, { tipo: 'htmlContiene', selector: 'form', textos: ['Opción 1', 'Opción 2', 'Opción 3'] }, { tipo: 'botonDice', selector: 'form', texto: 'Enviar' }],
          ejemploProfesor: ['<input type="checkbox" name="extras" value="queso"> Queso', '<input type="checkbox" name="extras" value="bacon"> Bacon'], teoriaIds: ['html-form', 'html-input-tipos'], origen: 'ejemplo de NAME' },
      ],
    },
  ],
}
