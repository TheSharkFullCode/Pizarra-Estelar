// Calentamientos de los temas de HTML: listas, imágenes, tablas, partes de la página, campos y multimedia.
import type { Calentamientos } from './calentar'

export const calentamientosHtmlContenido: Calentamientos = {
  'html-listas': [
    { id: 'h-html-4', modo: 'hueco', titulo: 'Cada cosa, en su sitio', pasos: ['Completa los huecos con la etiqueta de cada elemento de la lista.'], codigo: '<ul>\n  <___>Tomates</___>\n  <___>Arroz</___>\n</ul>\n',
      comprobaciones: [{ tipo: 'html', selector: 'ul > li', cantidad: 2, objetivo: 'La lista tiene dos elementos' }, { tipo: 'htmlContiene', selector: 'ul', textos: ['Tomates', 'Arroz'] }], pista: 'Son dos letras: list item.', teoria: ['lista-ul'] },
    { id: 'e-html-4', modo: 'error', titulo: 'Pasos sin número', pasos: ['Esta receta tendría que salir numerada, pero sale con puntos.', 'Cambia el tipo de lista. Acuérdate del cierre.'], codigo: '<h2>Tortilla</h2>\n<ul>\n  <li>Bate los huevos</li>\n  <li>Fríe las patatas</li>\n  <li>Júntalo todo</li>\n</ul>\n',
      comprobaciones: [{ tipo: 'html', selector: 'ol > li', cantidad: 3, objetivo: 'Los tres pasos salen numerados' }, { tipo: 'html', selector: 'ul', cantidad: 0, objetivo: 'Ya no queda la lista con puntos' }], pista: 'La lista con orden empieza por o.', teoria: ['lista-ol', 'lista-ul'] },
  ],
  'html-imagenes': [
    { id: 'h-html-5', modo: 'hueco', titulo: '¿Qué archivo es?', pasos: ['Completa el hueco con el atributo que dice qué imagen se carga.'], codigo: '<img ___="nova.webp" alt="Nova saluda" width="180">\n',
      comprobaciones: [{ tipo: 'html', selector: 'img', atributo: 'src', valor: 'nova.webp', objetivo: 'Se ve la imagen nova.webp' }], pista: 'Son tres letras: viene de source, «origen».', teoria: ['img-que'] },
    { id: 'e-html-5', modo: 'error', titulo: 'Una imagen sin describir', pasos: ['La imagen se ve, pero un lector de pantalla no sabe qué es.', 'Busca la errata y corrígela.'], codigo: '<img src="planeta.webp" atl="Un planeta de colores" width="180">\n',
      comprobaciones: [{ tipo: 'html', selector: 'img[alt="Un planeta de colores"]', objetivo: 'La imagen tiene su texto alternativo' }, { tipo: 'html', selector: 'img[src="planeta.webp"]', objetivo: 'Se sigue viendo planeta.webp' }], pista: 'Mira el orden de las letras del atributo.', teoria: ['img-alt'] },
  ],
  'html-tablas': [
    { id: 'h-html-6', modo: 'hueco', titulo: 'La fila de arriba', pasos: ['Completa los huecos con la celda de cabecera.'], codigo: '<table>\n  <tr>\n    <___>Producto</___>\n    <___>Precio</___>\n  </tr>\n  <tr>\n    <td>Café</td>\n    <td>1,50 €</td>\n  </tr>\n</table>\n',
      comprobaciones: [{ tipo: 'html', selector: 'table tr:first-child > th', cantidad: 2, objetivo: 'La primera fila es de cabecera' }, { tipo: 'htmlContiene', selector: 'table tr:first-child', textos: ['Producto', 'Precio'] }], pista: 'Es td, pero con la h de header.', teoria: ['tabla-th'] },
    { id: 'e-html-6', modo: 'error', titulo: 'El precio se escapa', pasos: ['El precio tendría que estar al lado del té, pero sale fuera de la tabla.', 'Busca la etiqueta que no es una celda y cámbiala.'], codigo: '<table>\n  <tr>\n    <td>Té</td>\n    <p>2 €</p>\n  </tr>\n</table>\n',
      comprobaciones: [{ tipo: 'html', selector: 'table td', cantidad: 2, objetivo: 'La fila tiene dos celdas' }, { tipo: 'html', selector: 'table td:last-child', texto: '2 €', objetivo: 'El precio está en su celda' }], pista: 'Dentro de tr solo van celdas.', teoria: ['tabla-que'] },
  ],
  'html-partes': [
    { id: 'h-html-7', modo: 'hueco', titulo: 'La cabecera', pasos: ['Completa los huecos con la etiqueta de la cabecera que se ve en la página.'], codigo: '<___>\n  <h1>Mi taller</h1>\n</___>\n<main>\n  <p>Arreglamos bicis.</p>\n</main>\n',
      comprobaciones: [{ tipo: 'html', selector: 'header > h1', texto: 'Mi taller', objetivo: 'El título está en la cabecera' }], pista: 'Es «cabecera», en inglés. No es head.', teoria: ['partes-header'] },
    { id: 'e-html-7', modo: 'error', titulo: 'Dos contenidos principales', pasos: ['Una página solo tiene un contenido principal, y aquí hay dos.', 'El segundo es el pie: cámbialo por su etiqueta.'], codigo: '<main>\n  <h1>Recetas</h1>\n</main>\n<main>\n  <p>León, 2026</p>\n</main>\n',
      comprobaciones: [{ tipo: 'html', selector: 'main', cantidad: 1, objetivo: 'Queda un solo contenido principal' }, { tipo: 'html', selector: 'main > h1', texto: 'Recetas', objetivo: 'Recetas sigue en el contenido principal' }, { tipo: 'html', selector: 'footer > p', texto: 'León, 2026', objetivo: 'El último párrafo está en el pie' }], pista: 'Pie, en inglés, es foot.', teoria: ['partes-main', 'partes-header'] },
  ],
  'html-campos': [
    { id: 'h-html-8', modo: 'hueco', titulo: 'Las opciones', pasos: ['Completa los huecos con la etiqueta de cada opción del desplegable.'], codigo: '<select name="talla">\n  <___ value="s">Pequeña</___>\n  <___ value="m">Mediana</___>\n</select>\n',
      comprobaciones: [{ tipo: 'html', selector: 'select > option', cantidad: 2, objetivo: 'El desplegable tiene dos opciones' }, { tipo: 'htmlContiene', selector: 'select', textos: ['Pequeña', 'Mediana'] }], pista: 'Es «opción», en inglés.', teoria: ['campo-select'] },
    { id: 'e-html-8', modo: 'error', titulo: 'Un mensaje muy corto', pasos: ['El mensaje solo deja escribir una línea.', 'Cambia el campo por uno de varias líneas. Acuérdate de cerrarlo.'], codigo: '<label for="mensaje">Mensaje</label>\n<input id="mensaje" name="mensaje">\n',
      comprobaciones: [{ tipo: 'html', selector: 'textarea[name="mensaje"]', objetivo: 'El mensaje admite varias líneas' }, { tipo: 'etiquetaDe', selector: 'textarea[name="mensaje"]' }], pista: 'Deja igual el id y el name. Cambia input por textarea.', teoria: ['campo-textarea'] },
  ],
  'html-multimedia': [
    { id: 'h-html-9', modo: 'hueco', titulo: 'Los botones del vídeo', pasos: ['Completa el hueco para que salgan los botones de reproducir y pausa.'], codigo: '<video src="gol.mp4" width="300" ___></video>\n',
      comprobaciones: [{ tipo: 'html', selector: 'video[src="gol.mp4"][controls]', objetivo: 'El vídeo tiene sus botones' }], pista: 'Es «controles», en inglés.', teoria: ['media-controls'] },
    { id: 'e-html-9', modo: 'error', titulo: 'No suena', pasos: ['Salen los botones, pero el sonido no carga.', 'Busca la errata y corrígela.'], codigo: '<audio scr="timbre.mp3" controls></audio>\n',
      comprobaciones: [{ tipo: 'html', selector: 'audio', atributo: 'src', valor: 'timbre.mp3', objetivo: 'El sonido carga timbre.mp3' }, { tipo: 'html', selector: 'audio[controls]', objetivo: 'Los botones siguen ahí' }], pista: 'Mira el orden de las letras: viene de source.', teoria: ['media-audio'] },
  ],
}
