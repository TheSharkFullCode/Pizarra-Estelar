import type { Modulo } from '../../types/temario'

export const cssBasico: Modulo = {
  id: 'css', numero: '01', titulo: 'CSS', emoji: '🎨',
  descripcion: 'Dar estilo: selectores, colores, tamaños y centrar con Flexbox.',
  temas: [
    {
      id: 'css-selectores',
      titulo: 'Selectores y propiedades',
      ejemploInicial: ['/* etiqueta */', 'p { color: navy; }', '/* clase */', '.aviso { background: gold; }', '/* id */', '#titulo { font-size: 40px; }'],
      teoria: [
        { id: 'css-regla', titulo: '¿Cómo es una regla CSS?', que: 'Selector + llaves con propiedades. Cada propiedad termina en punto y coma.', sintaxis: 'selector {\n  propiedad: valor;\n}' },
        { id: 'css-selectores', titulo: '¿Qué selectores hay?', que: 'Por etiqueta (`p`), por clase (`.caja`) o por id (`#menu`). Las clases se pueden repetir; el id, no.', sintaxis: 'p {}\n.caja {}\n#menu {}' },
        { id: 'css-enlazar', titulo: '¿Cómo enlazo una hoja de estilos?', que: 'Con `<link>` dentro del `<head>`.', sintaxis: '<link rel="stylesheet" href="css/estilos.css">' },
      ],
      ejercicios: [
        { id: 'css-01', nivel: 1, lenguaje: 'css', htmlBase: '<section>Texto azul</section>', enunciado: 'Pon el texto de section en azul (blue).', pistas: ['Selector de etiqueta: section'],
          comprobaciones: [{ tipo: 'css', selector: 'section', propiedad: 'color', espera: 'rgb(0, 0, 255)', objetivo: 'El texto de section es azul' }], ejemploProfesor: ['article {', '  color: green;', '}'], teoriaIds: ['css-regla'], origen: 'oskitar_style.css' },
        { id: 'css-02', nivel: 1, lenguaje: 'css', htmlBase: '<p class="nota">Importante</p>', enunciado: 'Dale a la clase nota un fondo amarillo (yellow).', pistas: ['Las clases empiezan por punto.'],
          comprobaciones: [{ tipo: 'css', selector: '.nota', propiedad: 'background-color', espera: 'rgb(255, 255, 0)', objetivo: '.nota tiene el fondo amarillo' }], ejemploProfesor: ['.error {', '  background: pink;', '}'], teoriaIds: ['css-selectores'] },
        { id: 'css-03', nivel: 2, lenguaje: 'css', htmlBase: '<textarea></textarea>', enunciado: 'Haz que el textarea mida 300px de ancho, 150px de alto y que no se pueda redimensionar.', pistas: ['width, height y resize.'],
          comprobaciones: [{ tipo: 'css', selector: 'textarea', propiedad: 'width', espera: '300px', objetivo: 'Mide 300px de ancho' }, { tipo: 'css', selector: 'textarea', propiedad: 'height', espera: '150px', objetivo: 'Mide 150px de alto' }, { tipo: 'css', selector: 'textarea', propiedad: 'resize', espera: 'none', objetivo: 'No se puede estirar' }],
          ejemploProfesor: ['img {', '  width: 200px;', '  border-radius: 8px;', '}'], teoriaIds: ['css-regla'], origen: 'oskitar_style.css / estilos.css' },
      ],
    },
    {
      id: 'css-flexbox',
      titulo: 'Centrar con Flexbox',
      ejemploInicial: ['.fila {', '  display: flex;', '  justify-content: space-between;', '}'],
      teoria: [
        { id: 'flex-que', titulo: '¿Qué es Flexbox?', que: 'Con `display: flex` el contenedor coloca a sus hijos en fila (o en columna) y te deja alinearlos fácil.', sintaxis: '.contenedor {\n  display: flex;\n  flex-direction: column;\n}' },
        { id: 'flex-centrar', titulo: '¿Cómo centro algo?', que: '`justify-content` alinea en la dirección principal y `align-items` en la otra. `center` en las dos = centro perfecto.', sintaxis: 'justify-content: center;\nalign-items: center;', errorTipico: 'Para centrar en vertical, el contenedor necesita altura.' },
      ],
      ejercicios: [
        { id: 'css-04', nivel: 1, lenguaje: 'css', htmlBase: '<div class="botones"><button>1</button><button>2</button></div>', enunciado: 'Pon los botones de .botones en fila con Flexbox.', pistas: ['Solo hace falta una propiedad.'],
          comprobaciones: [{ tipo: 'css', selector: '.botones', propiedad: 'display', espera: 'flex', objetivo: '.botones es un contenedor Flexbox' }], ejemploProfesor: ['.menu {', '  display: grid;   /* esto hace una cuadrícula, no una fila */', '}'], teoriaIds: ['flex-que'], origen: 'Centrado-Elementos-CSS-Flexbox' },
        { id: 'css-05', nivel: 2, lenguaje: 'css', htmlBase: '<div class="caja"><p>Centro</p></div>', enunciado: 'Centra el párrafo en horizontal y vertical dentro de .caja, que mide 300px de alto.', pistas: ['display, justify-content, align-items y height.'],
          comprobaciones: [{ tipo: 'css', selector: '.caja', propiedad: 'display', espera: 'flex', objetivo: '.caja es un contenedor Flexbox' }, { tipo: 'css', selector: '.caja', propiedad: 'justify-content', espera: 'center', objetivo: 'El párrafo está centrado a lo ancho' }, { tipo: 'css', selector: '.caja', propiedad: 'align-items', espera: 'center', objetivo: 'El párrafo está centrado a lo alto' }, { tipo: 'css', selector: '.caja', propiedad: 'height', espera: '300px', objetivo: '.caja mide 300px de alto' }],
          ejemploProfesor: ['.cabecera {', '  display: flex;', '  justify-content: flex-end;', '  align-items: flex-start;', '}'], teoriaIds: ['flex-centrar'], origen: 'Centrado-Elementos-CSS-Flexbox' },
        { id: 'css-06', nivel: 3, lenguaje: 'css', htmlBase: '<div class="panel"><textarea></textarea><button>Cerrar</button></div>', enunciado: 'Reto: .panel en columna, todo centrado, 350px de ancho, borde rojo de 1px y centrado en la página con margin.', pistas: ['flex-direction: column', 'margin-left y margin-right: auto'],
          comprobaciones: [{ tipo: 'css', selector: '.panel', propiedad: 'display', espera: 'flex', objetivo: '.panel es un contenedor Flexbox' }, { tipo: 'css', selector: '.panel', propiedad: 'flex-direction', espera: 'column', objetivo: 'El contenido va en columna' }, { tipo: 'css', selector: '.panel', propiedad: 'align-items', espera: 'center', objetivo: 'El contenido está centrado' }, { tipo: 'css', selector: '.panel', propiedad: 'width', espera: '350px', objetivo: 'Mide 350px de ancho' }, { tipo: 'css', selector: '.panel', propiedad: 'border-top-width', espera: '1px', objetivo: 'El borde se ve y mide 1px' }, { tipo: 'css', selector: '.panel', propiedad: 'border-top-color', espera: 'rgb(255, 0, 0)', objetivo: 'El borde es rojo' }, { tipo: 'cssCentrado', selector: '.panel' }],
          ejemploProfesor: ['.tarjeta {', '  display: flex;', '  flex-direction: column;', '  border: 2px solid teal;', '  margin: 0 auto;', '}'], teoriaIds: ['flex-que', 'flex-centrar'], origen: 'abrir ventanas emergentes / estilos.css' },
      ],
    },
  ],
}
