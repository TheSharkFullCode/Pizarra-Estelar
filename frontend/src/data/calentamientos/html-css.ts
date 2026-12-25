// Calentamientos de HTML y CSS, por tema.
import type { Calentamientos } from './calentar'

export const calentamientosHtml: Calentamientos = {
  'html-esqueleto': [
    { id: 'h-html-1', modo: 'hueco', titulo: 'Lo que se ve', pasos: ['Completa el hueco con la etiqueta que guarda lo que se ve en la página.'], codigo: '<html lang="es">\n  <head>\n    <title>Mi web</title>\n  </head>\n  <___>\n    <h1>Buenas tardes</h1>\n  </___>\n</html>\n',
      comprobaciones: [{ tipo: 'html', selector: 'body > h1', texto: 'Buenas tardes', objetivo: 'El h1 está en su sitio' }], pista: 'Es «cuerpo», en inglés. Va dos veces: al abrir y al cerrar.', teoria: ['html-estructura'] },
    { id: 'e-html-1', modo: 'error', titulo: 'Un título sin cerrar', pasos: ['El título de la pestaña se come toda la página.', 'Busca la etiqueta que no se cierra y ciérrala.'], codigo: '<head>\n  <title>Recetas\n</head>\n<body>\n  <h1>Tortilla</h1>\n</body>\n',
      comprobaciones: [{ tipo: 'html', selector: 'title', texto: 'Recetas' }, { tipo: 'html', selector: 'body h1', texto: 'Tortilla', objetivo: 'El h1 se ve en la página' }], pista: 'Las etiquetas se cierran con </ y su nombre.', teoria: ['html-estructura'] },
  ],
  'html-textos': [
    { id: 'h-html-2', modo: 'hueco', titulo: '¿A dónde lleva?', pasos: ['Completa el hueco con el atributo que dice a dónde lleva el enlace.'], codigo: '<a ___="https://github.com">GitHub</a>\n',
      comprobaciones: [{ tipo: 'html', selector: 'a', atributo: 'href', valor: 'https://github.com', objetivo: 'El enlace lleva a github.com' }], pista: 'Son 4 letras y empieza por h.', teoria: ['html-enlace'] },
    { id: 'e-html-2', modo: 'error', titulo: 'Todo en un párrafo', pasos: ['Tendría que haber un título h2 y un párrafo, pero los dos son párrafos.', 'Cambia la primera etiqueta. Acuérdate del cierre.'], codigo: '<p>Mis recetas</p>\n<p>La mejor es la tortilla.</p>\n',
      comprobaciones: [{ tipo: 'html', selector: 'h2', texto: 'Mis recetas' }, { tipo: 'html', selector: 'p', cantidad: 1, objetivo: 'Queda un solo párrafo' }], pista: 'Cambia p por h2 al abrir y al cerrar.', teoria: ['html-texto'] },
  ],
  'html-formularios': [
    { id: 'h-html-3', modo: 'hueco', titulo: 'Une el label con su campo', pasos: ['Completa el hueco para que el label quede unido al input.'], codigo: '<label for="___">Calle</label>\n<input id="calle" name="calle">\n',
      comprobaciones: [{ tipo: 'etiquetaDe', selector: 'input[name="calle"]' }], pista: 'El for del label es igual que el id del campo.', teoria: ['html-form'] },
    { id: 'e-html-3', modo: 'error', titulo: 'La contraseña se ve', pasos: ['Al escribir la contraseña, se lee en la pantalla.', 'Cambia el tipo del segundo campo.'], codigo: '<form>\n  <input type="email" name="correo">\n  <input type="text" name="clave">\n  <button>Entrar</button>\n</form>\n',
      comprobaciones: [{ tipo: 'html', selector: 'input[name="clave"][type="password"]', objetivo: 'La clave ya no se lee' }, { tipo: 'html', selector: 'input[type="email"]', objetivo: 'El correo sigue igual' }], pista: 'Es «contraseña», en inglés.', teoria: ['html-input-tipos'] },
  ],
}

export const calentamientosCss: Calentamientos = {
  'css-selectores': [
    { id: 'h-css-1', modo: 'hueco', titulo: 'Elige la clase', pasos: ['Completa el hueco para dar estilo a la clase aviso.'], htmlBase: '<p class="aviso">Cerrado por vacaciones</p><p>Texto normal</p>', codigo: '___ {\n  color: red;\n}\n',
      comprobaciones: [{ tipo: 'css', selector: '.aviso', propiedad: 'color', espera: 'rgb(255, 0, 0)', objetivo: 'El aviso está en rojo' }, { tipo: 'css', selector: 'p:last-child', propiedad: 'color', espera: 'rgb(0, 0, 0)', objetivo: 'El otro párrafo no cambia' }], pista: 'Las clases empiezan por un punto.', teoria: ['css-selectores'] },
    { id: 'e-css-1', modo: 'error', titulo: 'Un signo que falta', pasos: ['El fondo tendría que ser rosa (pink), pero no se ve.', 'Busca el signo que falta.'], htmlBase: '<h2>Oferta</h2>', codigo: 'h2 {\n  color: purple\n  background-color: pink;\n}\n',
      comprobaciones: [{ tipo: 'css', selector: 'h2', propiedad: 'color', espera: 'rgb(128, 0, 128)', objetivo: 'El texto es morado' }, { tipo: 'css', selector: 'h2', propiedad: 'background-color', espera: 'rgb(255, 192, 203)', objetivo: 'El fondo es rosa' }], pista: 'Cada propiedad termina en punto y coma.', teoria: ['css-regla'] },
  ],
  'css-flexbox': [
    { id: 'h-css-2', modo: 'hueco', titulo: 'En columna', pasos: ['Completa el hueco para que los elementos vayan uno debajo de otro.'], htmlBase: '<div class="menu"><a>Inicio</a><a>Tienda</a></div>', codigo: '.menu {\n  display: flex;\n  flex-direction: ___;\n}\n',
      comprobaciones: [{ tipo: 'css', selector: '.menu', propiedad: 'flex-direction', espera: 'column', objetivo: 'El menú va en columna' }], pista: 'Es «columna», en inglés.', teoria: ['flex-que'] },
    { id: 'e-css-2', modo: 'error', titulo: 'No se centra', pasos: ['El botón tendría que estar en el centro, a lo ancho y a lo alto.', 'Falta algo para que justify-content y align-items funcionen.'], htmlBase: '<div class="zona"><button>Jugar</button></div>', codigo: '.zona {\n  height: 200px;\n  justify-content: center;\n  align-items: center;\n}\n',
      comprobaciones: [{ tipo: 'css', selector: '.zona', propiedad: 'display', espera: 'flex', objetivo: '.zona es un contenedor Flexbox' }, { tipo: 'css', selector: '.zona', propiedad: 'justify-content', espera: 'center', objetivo: 'Centrado a lo ancho' }, { tipo: 'css', selector: '.zona', propiedad: 'align-items', espera: 'center', objetivo: 'Centrado a lo alto' }], pista: 'Primero hay que encender Flexbox.', teoria: ['flex-que', 'flex-centrar'] },
  ],
}
