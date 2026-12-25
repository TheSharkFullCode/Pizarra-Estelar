// HTML: listas, imágenes y tablas. Definiciones tomadas de MDN.
import type { Modulo } from '../../types/temario'

const MDN = 'https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/'

export const htmlContenido: Modulo = {
  id: 'html-contenido', numero: '02', titulo: 'Listas, imágenes y tablas', emoji: '🖼️',
  descripcion: 'Lo que llena una página: listas, fotos y datos en filas.',
  temas: [
    {
      id: 'html-listas', titulo: 'Listas',
      ejemploInicial: ['<h2>Mi maleta</h2>', '<ul>', '  <li>Camisa</li>', '  <li>Cargador</li>', '</ul>'],
      teoria: [
        { id: 'lista-ul', titulo: '¿Qué es ul?', que: 'Una lista sin orden: sale con puntos (unordered list). Cada elemento va en su propio `<li>` (list item).', sintaxis: '<ul>\n  <li>Camisa</li>\n  <li>Cargador</li>\n</ul>', errorTipico: 'Escribir el texto suelto dentro de ul, sin su li.', fuente: `${MDN}ul` },
        { id: 'lista-ol', titulo: '¿Qué es ol?', que: 'Una lista con orden: sale numerada (ordered list). Los números los pone el navegador.', sintaxis: '<ol>\n  <li>Encender</li>\n  <li>Esperar</li>\n</ol>', errorTipico: 'Escribir tú los números: saldrían dos veces.', fuente: `${MDN}ol` },
        { id: 'lista-dentro', titulo: '¿Una lista dentro de otra?', que: 'Sí. La lista de dentro va dentro del `<li>` al que pertenece, antes de cerrarlo.', sintaxis: '<ul>\n  <li>Bebida\n    <ul>\n      <li>Agua</li>\n    </ul>\n  </li>\n</ul>', fuente: `${MDN}li` },
      ],
      ejercicios: [
        { id: 'html-08', nivel: 1, lenguaje: 'html', titulo: 'La lista de la compra', pasos: ['Escribe una lista con puntos.', 'Dentro, tres elementos: Pan, Leche y Huevos.'], enunciado: 'Escribe una lista con puntos con Pan, Leche y Huevos.', pistas: ['La lista con puntos es ul.', 'Cada cosa va en su propio li.'],
          comprobaciones: [{ tipo: 'html', selector: 'ul > li', cantidad: 3, objetivo: 'Una lista con puntos de tres elementos' }, { tipo: 'htmlContiene', selector: 'ul', textos: ['Pan', 'Leche', 'Huevos'] }],
          ejemploProfesor: ['<ul>', '  <li>Camisa</li>', '  <li>Cargador</li>', '</ul>'], teoriaIds: ['lista-ul'] },
        { id: 'html-09', nivel: 1, lenguaje: 'html', titulo: 'Tu top 3', pasos: ['Escribe un título h2 que diga: Mi top 3', 'Debajo, una lista numerada con tres películas, canciones o lo que quieras.'], enunciado: 'Escribe el título "Mi top 3" y una lista numerada de tres elementos.', pistas: ['La lista numerada es ol.', 'No escribas los números: los pone el navegador.'],
          comprobaciones: [{ tipo: 'html', selector: 'h2', texto: 'Mi top 3' }, { tipo: 'html', selector: 'ol > li', cantidad: 3, objetivo: 'Una lista numerada de tres elementos' }, { tipo: 'html', selector: 'ol > li:empty', cantidad: 0, objetivo: 'Ningún elemento está vacío', mal: 'Hay un li vacío: escribe algo dentro' }],
          ejemploProfesor: ['<h2>Hoy</h2>', '<ol>', '  <li>Desayunar</li>', '  <li>Estudiar</li>', '</ol>'], teoriaIds: ['lista-ol'] },
        { id: 'html-10', nivel: 2, lenguaje: 'html', titulo: 'Una lista dentro de otra', pasos: ['Escribe una lista con puntos con un elemento que diga: Fruta', 'Dentro de ese elemento, otra lista con puntos: Manzana y Pera.'], enunciado: 'Escribe una lista con Fruta y, dentro, otra con Manzana y Pera.', pistas: ['La segunda ul va dentro del li de Fruta.', 'Cierra el li de Fruta después de la segunda lista.'],
          comprobaciones: [{ tipo: 'htmlContiene', selector: 'ul > li', textos: ['Fruta'] }, { tipo: 'html', selector: 'ul > li > ul > li', cantidad: 2, objetivo: 'Dentro de Fruta, una lista de dos elementos' }, { tipo: 'htmlContiene', selector: 'ul > li > ul', textos: ['Manzana', 'Pera'] }],
          ejemploProfesor: ['<ul>', '  <li>Bebida', '    <ul>', '      <li>Agua</li>', '    </ul>', '  </li>', '</ul>'], teoriaIds: ['lista-ul', 'lista-dentro'] },
      ],
    },
    {
      id: 'html-imagenes', titulo: 'Imágenes',
      ejemploInicial: ['<h2>Mi planeta</h2>', '<img src="planeta.webp" alt="Un planeta morado" width="160" height="160">'],
      teoria: [
        { id: 'img-que', titulo: '¿Qué es img?', que: 'Pone una imagen en la página. `src` dice qué archivo es. No tiene etiqueta de cierre.', sintaxis: '<img src="gato.jpg" alt="Un gato dormido">', fuente: `${MDN}img` },
        { id: 'img-alt', titulo: '¿Para qué sirve alt?', que: 'Es el texto que describe la imagen. Lo leen los lectores de pantalla y sale si la imagen no carga.', sintaxis: '<img src="mar.jpg" alt="Un pingüino en la playa">', errorTipico: 'Poner «imagen» o el nombre del archivo: hay que contar lo que se ve.', fuente: `${MDN}img` },
        { id: 'img-medidas', titulo: '¿Y width y height?', que: 'Son el ancho y el alto en píxeles, sin escribir px. Así el navegador guarda el hueco y la página no da saltos al cargar.', sintaxis: '<img src="mar.jpg" alt="El mar" width="300" height="180">', fuente: `${MDN}img` },
        { id: 'img-figure', titulo: '¿Qué es figure?', que: '`<figure>` agrupa una imagen con su pie de foto. El pie va en `<figcaption>`.', sintaxis: '<figure>\n  <img src="mar.jpg" alt="El mar">\n  <figcaption>Verano</figcaption>\n</figure>', fuente: `${MDN}figure` },
      ],
      ejercicios: [
        { id: 'html-11', nivel: 1, lenguaje: 'html', titulo: 'Pon a Nova en tu página', pasos: ['Muestra la imagen nova.webp', 'Ponle un texto alternativo que diga: Nova saluda'], enunciado: 'Muestra nova.webp con el texto alternativo "Nova saluda".', pistas: ['La etiqueta es img y el archivo va en src.', 'El texto alternativo va en alt.'],
          comprobaciones: [{ tipo: 'html', selector: 'img[src="nova.webp"], img[src="./nova.webp"]', objetivo: 'Una imagen que carga nova.webp' }, { tipo: 'html', selector: 'img[alt="Nova saluda"]', objetivo: 'Su texto alternativo es «Nova saluda»' }],
          ejemploProfesor: ['<img src="gato.jpg" alt="Un gato dormido">'], teoriaIds: ['img-que', 'img-alt'] },
        { id: 'html-12', nivel: 2, lenguaje: 'html', titulo: 'A su tamaño', pasos: ['Muestra planeta.webp con 200 de ancho y 200 de alto.', 'Describe en alt lo que se ve, con tus palabras.'], enunciado: 'Muestra planeta.webp a 200 × 200 y describe lo que se ve.', pistas: ['Ancho es width y alto es height.', 'Los números van sin px.'],
          comprobaciones: [{ tipo: 'html', selector: 'img[src="planeta.webp"], img[src="./planeta.webp"]', objetivo: 'Una imagen que carga planeta.webp' }, { tipo: 'html', selector: 'img', atributo: 'width', valor: '200', objetivo: 'Mide 200 de ancho', mal: 'El ancho tiene que ser 200, sin px' }, { tipo: 'html', selector: 'img', atributo: 'height', valor: '200', objetivo: 'Mide 200 de alto', mal: 'El alto tiene que ser 200, sin px' }, { tipo: 'html', selector: 'img[alt]:not([alt=""])', objetivo: 'Tiene su descripción' }],
          ejemploProfesor: ['<img src="mar.jpg" alt="El mar en calma" width="300" height="180">'], teoriaIds: ['img-medidas', 'img-alt'] },
        { id: 'html-13', nivel: 2, lenguaje: 'html', titulo: 'Con pie de foto', pasos: ['Agrupa la imagen nova.webp con su pie de foto.', 'El pie dice: Mi profesor', 'No olvides describir la imagen.'], enunciado: 'Agrupa nova.webp con el pie de foto "Mi profesor".', pistas: ['figure envuelve la imagen y el pie.', 'El pie es figcaption.'],
          comprobaciones: [{ tipo: 'html', selector: 'figure img[src="nova.webp"], figure img[src="./nova.webp"]', objetivo: 'La imagen nova.webp está dentro del grupo' }, { tipo: 'html', selector: 'figure > figcaption', texto: 'Mi profesor', objetivo: 'El pie de foto dice «Mi profesor»' }, { tipo: 'html', selector: 'figure img[alt]:not([alt=""])', objetivo: 'La imagen tiene su descripción' }],
          ejemploProfesor: ['<figure>', '  <img src="mar.jpg" alt="El mar en calma">', '  <figcaption>Verano</figcaption>', '</figure>'], teoriaIds: ['img-figure', 'img-alt'] },
      ],
    },
    {
      id: 'html-tablas', titulo: 'Tablas',
      ejemploInicial: ['<table>', '  <tr>', '    <th>País</th>', '    <th>Capital</th>', '  </tr>', '  <tr>', '    <td>España</td>', '    <td>Madrid</td>', '  </tr>', '</table>'],
      teoria: [
        { id: 'tabla-que', titulo: '¿Cómo se hace una tabla?', que: '`<table>` es la tabla, `<tr>` cada fila (table row) y `<td>` cada celda con un dato (table data).', sintaxis: '<table>\n  <tr>\n    <td>España</td>\n    <td>Madrid</td>\n  </tr>\n</table>', errorTipico: 'Poner algo dentro de tr que no sea una celda: el navegador lo saca de la tabla.', fuente: `${MDN}table` },
        { id: 'tabla-th', titulo: '¿Qué es th?', que: 'Una celda de cabecera (table header): dice qué hay en su columna o en su fila. Sale en negrita.', sintaxis: '<tr>\n  <th>País</th>\n  <th>Capital</th>\n</tr>', fuente: `${MDN}th` },
        { id: 'tabla-caption', titulo: '¿Qué es caption?', que: 'El título de la tabla. Va justo después de abrir `<table>`.', sintaxis: '<table>\n  <caption>Países</caption>\n  …\n</table>', fuente: `${MDN}caption` },
        { id: 'tabla-partes', titulo: '¿Qué son thead y tbody?', que: '`<thead>` agrupa las filas de la cabecera y `<tbody>` las de los datos.', sintaxis: '<table>\n  <thead>\n    <tr><th>País</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>España</td></tr>\n  </tbody>\n</table>', fuente: `${MDN}thead` },
      ],
      ejercicios: [
        { id: 'html-14', nivel: 1, lenguaje: 'html', titulo: 'Tu primera tabla', pasos: ['Crea una tabla de dos filas y dos celdas en cada una.', 'Primera fila: Lunes y Gimnasio.', 'Segunda fila: Martes y Descanso.'], enunciado: 'Crea una tabla con Lunes/Gimnasio y Martes/Descanso.', pistas: ['Cada fila es un tr.', 'Dentro de cada fila, dos td.'],
          comprobaciones: [{ tipo: 'html', selector: 'table tr', cantidad: 2, objetivo: 'Una tabla de dos filas' }, { tipo: 'html', selector: 'table td', cantidad: 4, objetivo: 'Cuatro celdas en total' }, { tipo: 'htmlContiene', selector: 'table tr:first-child', textos: ['Lunes', 'Gimnasio'] }, { tipo: 'htmlContiene', selector: 'table tr:last-child', textos: ['Martes', 'Descanso'] }],
          ejemploProfesor: ['<table>', '  <tr>', '    <td>España</td>', '    <td>Madrid</td>', '  </tr>', '</table>'], teoriaIds: ['tabla-que'] },
        { id: 'html-15', nivel: 2, lenguaje: 'html', titulo: 'Lista de precios', pasos: ['Crea una tabla con el título: Precios', 'Una fila de cabecera: Servicio y Precio.', 'Una fila de datos: Corte y 15 €.'], enunciado: 'Crea la tabla "Precios" con cabecera y una fila de datos.', pistas: ['El título es caption y va lo primero.', 'Las celdas de cabecera son th.'],
          comprobaciones: [{ tipo: 'html', selector: 'table > caption', texto: 'Precios', objetivo: 'El título de la tabla dice «Precios»' }, { tipo: 'html', selector: 'table th', cantidad: 2, objetivo: 'Dos celdas de cabecera' }, { tipo: 'html', selector: 'table td', cantidad: 2, objetivo: 'Dos celdas de datos' }, { tipo: 'htmlContiene', selector: 'table', textos: ['Servicio', 'Precio', 'Corte', '15'] }],
          ejemploProfesor: ['<table>', '  <caption>Países</caption>', '  <tr>', '    <th>País</th>', '  </tr>', '</table>'], teoriaIds: ['tabla-caption', 'tabla-th'] },
        { id: 'html-16', nivel: 3, lenguaje: 'html', titulo: 'Cabecera y cuerpo', pasos: ['Crea una tabla con la cabecera y los datos separados.', 'En la cabecera, una fila: Carrera y Euros.', 'En el cuerpo, dos filas con los datos que quieras.'], enunciado: 'Crea una tabla con thead (Carrera y Euros) y tbody con dos filas.', pistas: ['thead y tbody van dentro de table.', 'En el cuerpo, cada fila lleva dos td.'],
          comprobaciones: [{ tipo: 'html', selector: 'table > thead th', cantidad: 2, objetivo: 'Dos celdas en la cabecera' }, { tipo: 'htmlContiene', selector: 'thead', textos: ['Carrera', 'Euros'] }, { tipo: 'html', selector: 'table > tbody > tr', cantidad: 2, objetivo: 'Dos filas en el cuerpo' }, { tipo: 'html', selector: 'table > tbody td', cantidad: 4, objetivo: 'Cada fila tiene sus dos datos' }],
          ejemploProfesor: ['<table>', '  <thead>', '    <tr><th>País</th></tr>', '  </thead>', '  <tbody>', '    <tr><td>España</td></tr>', '  </tbody>', '</table>'], teoriaIds: ['tabla-partes', 'tabla-que'] },
      ],
    },
  ],
}
