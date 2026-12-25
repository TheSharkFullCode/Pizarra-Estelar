// HTML: partes de la página, más campos de formulario, audio y vídeo. Definiciones tomadas de MDN.
import type { Modulo } from '../../types/temario'

const MDN = 'https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/'

export const htmlPagina: Modulo = {
  id: 'html-pagina', numero: '03', titulo: 'Una página completa', emoji: '🏗️',
  descripcion: 'Las partes de una web, más campos de formulario, audio y vídeo.',
  temas: [
    {
      id: 'html-partes', titulo: 'Las partes de una página',
      ejemploInicial: ['<header>', '  <h1>Panadería Luna</h1>', '</header>', '<main>', '  <p>Pan recién hecho.</p>', '</main>', '<footer>León, 2026</footer>'],
      teoria: [
        { id: 'partes-header', titulo: '¿Qué son header y footer?', que: '`<header>` es la presentación: el título, el logo o el menú. `<footer>` es el pie: autor, contacto o derechos.', sintaxis: '<header>\n  <h1>Panadería Luna</h1>\n</header>\n<footer>León, 2026</footer>', errorTipico: 'Confundir header (se ve) con head (información para el navegador).', fuente: `${MDN}header` },
        { id: 'partes-main', titulo: '¿Qué es main?', que: 'El contenido principal de la página. Solo puede haber uno a la vista.', sintaxis: '<main>\n  <p>Pan recién hecho.</p>\n</main>', fuente: `${MDN}main` },
        { id: 'partes-nav', titulo: '¿Qué es nav?', que: 'El bloque de los enlaces para moverse por la web: el menú.', sintaxis: '<nav>\n  <a href="tienda.html">Tienda</a>\n</nav>', fuente: `${MDN}nav` },
        { id: 'partes-section', titulo: '¿Qué es section?', que: 'Un apartado de la página. Casi siempre empieza con su título.', sintaxis: '<section>\n  <h2>Horario</h2>\n  <p>De 9 a 14.</p>\n</section>', fuente: `${MDN}section` },
      ],
      ejercicios: [
        { id: 'html-17', nivel: 1, lenguaje: 'html', titulo: 'El menú de tu web', pasos: ['Crea el bloque del menú.', 'Dentro, dos enlaces: Inicio, a index.html, y Contacto, a contacto.html.'], enunciado: 'Crea un menú con los enlaces Inicio y Contacto.', pistas: ['El menú es nav.', 'Cada enlace es una a con su href.'],
          comprobaciones: [{ tipo: 'html', selector: 'nav a', cantidad: 2, objetivo: 'Un menú con dos enlaces' }, { tipo: 'html', selector: 'nav a[href="index.html"], nav a[href="./index.html"]', texto: 'Inicio', objetivo: '«Inicio» lleva a index.html' }, { tipo: 'html', selector: 'nav a[href="contacto.html"], nav a[href="./contacto.html"]', texto: 'Contacto', objetivo: '«Contacto» lleva a contacto.html' }],
          ejemploProfesor: ['<nav>', '  <a href="tienda.html">Tienda</a>', '</nav>'], teoriaIds: ['partes-nav', 'html-enlace'] },
        { id: 'html-18', nivel: 2, lenguaje: 'html', titulo: 'Un apartado', pasos: ['Crea el contenido principal de la página.', 'Dentro, un apartado con el título h2: Servicios', 'Y debajo del título, un párrafo.'], enunciado: 'Dentro del contenido principal, crea el apartado Servicios con un párrafo.', pistas: ['El contenido principal es main.', 'El apartado es section.'],
          comprobaciones: [{ tipo: 'html', selector: 'main', cantidad: 1, objetivo: 'Un solo contenido principal' }, { tipo: 'html', selector: 'main > section > h2', texto: 'Servicios', objetivo: 'Dentro, un apartado con el título «Servicios»' }, { tipo: 'html', selector: 'main > section > h2 ~ p', objetivo: 'Debajo del título hay un párrafo' }],
          ejemploProfesor: ['<section>', '  <h2>Horario</h2>', '  <p>De 9 a 14.</p>', '</section>'], teoriaIds: ['partes-main', 'partes-section'] },
        { id: 'html-19', nivel: 3, lenguaje: 'html', titulo: 'La página entera', pasos: ['Cabecera con un h1 que diga: Peluquería Sol', 'Un menú con dos enlaces.', 'El contenido principal, con un párrafo.', 'Un pie que diga: Hecho por Oscar'], enunciado: 'Escribe la página de Peluquería Sol: cabecera, menú, contenido y pie.', pistas: ['En orden: header, nav, main y footer.', 'El menú puede ir dentro o fuera de la cabecera.'],
          comprobaciones: [{ tipo: 'html', selector: 'header h1', texto: 'Peluquería Sol', objetivo: 'La cabecera dice «Peluquería Sol»' }, { tipo: 'html', selector: 'nav a[href]', cantidad: 2, objetivo: 'El menú tiene dos enlaces con su destino' }, { tipo: 'html', selector: 'main p', objetivo: 'El contenido principal tiene un párrafo' }, { tipo: 'htmlContiene', selector: 'footer', textos: ['Hecho por Oscar'] }],
          ejemploProfesor: ['<header>', '  <h1>Panadería Luna</h1>', '</header>', '<main>', '  <p>Pan recién hecho.</p>', '</main>', '<footer>León, 2026</footer>'], teoriaIds: ['partes-header', 'partes-nav', 'partes-main'] },
      ],
    },
    {
      id: 'html-campos', titulo: 'Más campos de formulario',
      ejemploInicial: ['<label for="color">Color</label>', '<select id="color" name="color">', '  <option value="rojo">Rojo</option>', '  <option value="azul">Azul</option>', '</select>'],
      teoria: [
        { id: 'campo-select', titulo: '¿Qué es select?', que: 'Un menú desplegable. Cada opción va en un `<option>`; `value` es lo que se envía.', sintaxis: '<select name="color">\n  <option value="rojo">Rojo</option>\n</select>', fuente: `${MDN}select` },
        { id: 'campo-textarea', titulo: '¿Qué es textarea?', que: 'Un campo de texto de varias líneas. Tiene etiqueta de cierre.', sintaxis: '<textarea name="opinion" rows="4"></textarea>', errorTipico: 'No cerrarlo: se traga todo lo que viene detrás.', fuente: `${MDN}textarea` },
        { id: 'campo-radio', titulo: '¿Qué es un radio?', que: 'Un botón para elegir una sola opción de un grupo. Los del mismo grupo llevan el mismo `name`. Lo que se envía es su `value`.', sintaxis: '<label><input type="radio" name="pago" value="bizum"> Bizum</label>\n<label><input type="radio" name="pago" value="tarjeta"> Tarjeta</label>', errorTipico: 'Poner un name distinto a cada uno: se podrían marcar todos.', fuente: `${MDN}input/radio` },
        { id: 'campo-fieldset', titulo: '¿Qué es fieldset?', que: 'Agrupa varios campos que van juntos. Su título va en `<legend>`.', sintaxis: '<fieldset>\n  <legend>Envío</legend>\n  <input name="calle">\n</fieldset>', fuente: `${MDN}fieldset` },
        { id: 'campo-date', titulo: '¿Cómo se pide una fecha?', que: 'Con `type="date"`: el navegador muestra su calendario.', sintaxis: '<input type="date" name="cumple">', fuente: `${MDN}input/date` },
      ],
      ejercicios: [
        { id: 'html-20', nivel: 2, lenguaje: 'html', titulo: 'Elige tu ciudad', pasos: ['Crea un desplegable con name="ciudad".', 'Tiene tres opciones: Madrid, León y Managua.', 'Ponle su label.'], enunciado: 'Crea un desplegable de ciudades con su label.', pistas: ['El desplegable es select y cada opción es option.', 'El for del label es igual que el id del select.'],
          comprobaciones: [{ tipo: 'html', selector: 'select[name="ciudad"] option', cantidad: 3, objetivo: 'Un desplegable con name ciudad y tres opciones' }, { tipo: 'htmlContiene', selector: 'select', textos: ['Madrid', 'León', 'Managua'] }, { tipo: 'etiquetaDe', selector: 'select[name="ciudad"]' }],
          ejemploProfesor: ['<label for="color">Color</label>', '<select id="color" name="color">', '  <option value="rojo">Rojo</option>', '</select>'], teoriaIds: ['campo-select', 'html-form'] },
        { id: 'html-21', nivel: 2, lenguaje: 'html', titulo: 'Solo uno de los dos', pasos: ['Crea dos radios para elegir turno. Los dos con name="turno".', 'Uno envía manana y el otro envía tarde.', 'Al lado de cada uno, su texto: Mañana y Tarde.'], enunciado: 'Crea dos radios de turno: Mañana y Tarde.', pistas: ['Es input con type="radio".', 'Lo que se envía va en value.'],
          comprobaciones: [{ tipo: 'html', selector: 'input[type="radio"][name="turno"]', cantidad: 2, objetivo: 'Dos radios del grupo turno' }, { tipo: 'html', selector: 'input[type="radio"][value="manana"]', cantidad: 1, objetivo: 'Uno envía manana' }, { tipo: 'html', selector: 'input[type="radio"][value="tarde"]', cantidad: 1, objetivo: 'El otro envía tarde' }, { tipo: 'htmlContiene', selector: 'body', textos: ['Mañana', 'Tarde'] }],
          ejemploProfesor: ['<label><input type="radio" name="pago" value="bizum"> Bizum</label>', '<label><input type="radio" name="pago" value="tarjeta"> Tarjeta</label>'], teoriaIds: ['campo-radio'] },
        { id: 'html-22', nivel: 3, lenguaje: 'html', titulo: 'Pide cita', pasos: ['Dentro de un form, agrupa los campos con el título: Tu cita', 'En el grupo, un campo de fecha con name="dia".', 'Y un texto de varias líneas con name="notas".', 'Termina con un botón que diga: Reservar'], enunciado: 'Formulario de cita con grupo, fecha, notas y botón.', pistas: ['El grupo es fieldset y su título, legend.', 'La fecha es un input con type="date"; las notas, un textarea.'],
          comprobaciones: [{ tipo: 'html', selector: 'form fieldset > legend', texto: 'Tu cita', objetivo: 'Un grupo con el título «Tu cita»' }, { tipo: 'html', selector: 'fieldset input[type="date"][name="dia"]', objetivo: 'En el grupo se elige el día en un calendario' }, { tipo: 'html', selector: 'fieldset textarea[name="notas"]', objetivo: 'En el grupo hay sitio para las notas' }, { tipo: 'botonDice', selector: 'form', texto: 'Reservar' }],
          ejemploProfesor: ['<fieldset>', '  <legend>Envío</legend>', '  <input name="calle">', '</fieldset>'], teoriaIds: ['campo-fieldset', 'campo-date', 'campo-textarea'] },
      ],
    },
    {
      id: 'html-multimedia', titulo: 'Audio y vídeo',
      ejemploInicial: ['<h2>Mi viaje</h2>', '<video src="playa.mp4" controls width="320"></video>'],
      teoria: [
        { id: 'media-audio', titulo: '¿Qué es audio?', que: 'Pone un sonido en la página. `src` dice qué archivo es.', sintaxis: '<audio src="lluvia.mp3" controls></audio>', errorTipico: 'Sin controls no se ve nada en la página.', fuente: `${MDN}audio` },
        { id: 'media-video', titulo: '¿Qué es video?', que: 'Pone un reproductor de vídeo. `width` es el ancho en píxeles, sin escribir px.', sintaxis: '<video src="playa.mp4" controls width="320"></video>', fuente: `${MDN}video` },
        { id: 'media-controls', titulo: '¿Qué hace controls?', que: 'Muestra los botones del navegador: reproducir, pausa y volumen. No lleva valor: basta con escribirlo.', sintaxis: '<audio src="lluvia.mp3" controls></audio>', fuente: `${MDN}video` },
        { id: 'media-source', titulo: '¿Qué es source?', que: 'Ofrece el mismo vídeo en varios formatos. El navegador los prueba en orden y usa el primero que sabe reproducir. Entonces `<video>` va sin `src`.', sintaxis: '<video controls>\n  <source src="playa.webm" type="video/webm">\n  <source src="playa.mp4" type="video/mp4">\n</video>', fuente: `${MDN}source` },
      ],
      ejercicios: [
        { id: 'html-23', nivel: 1, lenguaje: 'html', titulo: 'Pon música', pasos: ['Añade el sonido cancion.mp3 con sus botones.', 'Aquí no sonará: el archivo es de ejemplo.'], enunciado: 'Añade cancion.mp3 con sus botones de reproducir.', pistas: ['La etiqueta es audio y se cierra.', 'Los botones salen con controls.'],
          comprobaciones: [{ tipo: 'html', selector: 'audio[src="cancion.mp3"], audio[src="./cancion.mp3"], audio > source[src="cancion.mp3"]', objetivo: 'Un sonido que carga cancion.mp3' }, { tipo: 'html', selector: 'audio[controls]', objetivo: 'Se ven los botones de reproducir' }],
          ejemploProfesor: ['<audio src="lluvia.mp3" controls></audio>'], teoriaIds: ['media-audio', 'media-controls'] },
        { id: 'html-24', nivel: 2, lenguaje: 'html', titulo: 'Tu vídeo', pasos: ['Añade el vídeo viaje.mp4 con sus botones.', 'Dale 400 de ancho.', 'Aquí se verá vacío: el archivo es de ejemplo.'], enunciado: 'Añade viaje.mp4 con botones y 400 de ancho.', pistas: ['La etiqueta es video y se cierra.', 'El ancho es width, sin px.'],
          comprobaciones: [{ tipo: 'html', selector: 'video[src="viaje.mp4"], video[src="./viaje.mp4"], video > source[src="viaje.mp4"]', objetivo: 'Un vídeo que carga viaje.mp4' }, { tipo: 'html', selector: 'video[controls]', objetivo: 'Se ven sus botones' }, { tipo: 'html', selector: 'video', atributo: 'width', valor: '400', objetivo: 'Mide 400 de ancho', mal: 'El ancho tiene que ser 400, sin px' }],
          ejemploProfesor: ['<video src="playa.mp4" controls width="320"></video>'], teoriaIds: ['media-video', 'media-controls'] },
        { id: 'html-25', nivel: 3, lenguaje: 'html', titulo: 'Para todos los navegadores', pasos: ['Crea un vídeo con sus botones y dos formatos.', 'Primero viaje.webm, de tipo video/webm.', 'Después viaje.mp4, de tipo video/mp4.'], enunciado: 'Crea un vídeo con dos formatos: webm y mp4.', pistas: ['Cada formato va en su source, dentro de video.', 'source lleva src y type, y no se cierra.'],
          comprobaciones: [{ tipo: 'html', selector: 'video[controls]', objetivo: 'Un vídeo con sus botones' }, { tipo: 'html', selector: 'video > source', cantidad: 2, objetivo: 'Dentro hay dos formatos' }, { tipo: 'html', selector: 'video > source:first-of-type[src$="viaje.webm"][type="video/webm"]', objetivo: 'El primero es viaje.webm, con su tipo' }, { tipo: 'html', selector: 'video > source:last-of-type[src$="viaje.mp4"][type="video/mp4"]', objetivo: 'El segundo es viaje.mp4, con su tipo' }],
          ejemploProfesor: ['<video controls>', '  <source src="playa.webm" type="video/webm">', '  <source src="playa.mp4" type="video/mp4">', '</video>'], teoriaIds: ['media-source', 'media-controls'] },
      ],
    },
  ],
}
