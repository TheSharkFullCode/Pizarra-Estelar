import type { Modulo } from '../../types/temario'

// Cómo corrige React el profesor:
//   el código del alumno (JSX) se transforma en el navegador (sucrase/esbuild-wasm),
//   se monta el componente pedido dentro de un iframe sandbox con React y se miran
//   los elementos con selectores, como hace React Testing Library.
//   Por eso el enunciado dice SIEMPRE la etiqueta y el texto exactos que se van a mirar.

export const reactJsx: Modulo = {
  id: 'react-jsx', numero: '01', titulo: 'JSX y componentes', emoji: '⚛️',
  descripcion: 'Tu primer componente, cómo se escribe JSX y cómo pasar datos con props.',
  temas: [
    {
      id: 'react-primer-componente',
      titulo: 'Tu primer componente',
      ejemploInicial: ['function Cabecera() {', '  return <h1>Floristería Rosa</h1>', '}', '', 'export default function App() {', '  return <Cabecera />', '}'],
      teoria: [
        { id: 'componente', titulo: '¿Qué es un componente?', que: 'Una función que devuelve lo que se ve en pantalla. Su nombre empieza SIEMPRE por mayúscula y se usa como una etiqueta.', sintaxis: 'function Boton() {\n  return <button>Pulsa</button>\n}\n\n<Boton />', errorTipico: '`function boton()` en minúscula: React lo trata como etiqueta HTML y no lo encuentra.' },
        { id: 'jsx', titulo: '¿Qué es JSX?', que: 'HTML escrito dentro de JavaScript. Casi igual que HTML, con dos cambios: `class` se escribe `className` y toda etiqueta se cierra.', sintaxis: '<img src="logo.png" alt="Logo" />\n<p className="aviso">Hola</p>' },
        { id: 'un-padre', titulo: '¿Por qué un solo padre?', que: 'Un componente devuelve UN elemento. Si quieres varios, envuélvelos en un div o en un fragmento `<>…</>`.', sintaxis: 'return (\n  <>\n    <h1>Título</h1>\n    <p>Texto</p>\n  </>\n)' },
        { id: 'llaves-jsx', titulo: '¿Para qué son las llaves { } en JSX?', que: 'Dentro de las llaves va JavaScript: variables, operaciones o llamadas a funciones.', sintaxis: 'const nombre = "Carlos"\nreturn <h1>Hola {nombre}</h1>' },
      ],
      ejercicios: [
        { id: 'react-01', nivel: 1, lenguaje: 'react', enunciado: 'Crea un componente Titulo que devuelva un h1 con el texto "Peluquería Carlos".', pistas: ['function Titulo() { return … }', 'El nombre empieza por mayúscula.'],
          comprobaciones: [{ tipo: 'existeComponente', nombre: 'Titulo' }, { tipo: 'react', componente: 'Titulo', selector: 'h1', texto: 'Peluquería Carlos' }],
          ejemploProfesor: ['function Logo() {', '  return <h2>Panadería Lucía</h2>', '}'], teoriaIds: ['componente', 'jsx'] },
        { id: 'react-02', nivel: 1, lenguaje: 'react', enunciado: 'En App, muestra el componente Titulo y debajo un p con "Cortes desde 10 €". Recuerda: un solo padre.', codigoInicial: 'function Titulo() {\n  return <h1>Peluquería Carlos</h1>\n}\n',
          pistas: ['Envuelve los dos en <>…</>.', '<Titulo /> se usa como una etiqueta.'],
          comprobaciones: [{ tipo: 'react', selector: 'h1', texto: 'Peluquería Carlos' }, { tipo: 'react', selector: 'p', texto: 'Cortes desde 10 €' }],
          ejemploProfesor: ['export default function App() {', '  return (', '    <>', '      <Logo />', '      <p>Pan del día</p>', '    </>', '  )', '}'], teoriaIds: ['un-padre'] },
        { id: 'react-03', nivel: 1, lenguaje: 'react', codigoInicial: 'export default function App() {\n  \n}\n', enunciado: 'Crea const precio = 12 y muestra en un p el texto "Corte: 12 €" usando la variable.', pistas: ['{precio} dentro del JSX.'],
          comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Corte: 12 €' }, { tipo: 'usa', que: '{precio}', objetivo: 'El 12 sale de la variable precio' }],
          ejemploProfesor: ['const horas = 8', 'return <p>Abrimos {horas} horas</p>'], teoriaIds: ['llaves-jsx'] },
        { id: 'react-04', nivel: 2, lenguaje: 'react', codigoInicial: 'export default function App() {\n  return (\n    \n  )\n}\n', enunciado: 'Muestra un div con className "tarjeta" que tenga dentro una imagen (src "corte.jpg", alt "Corte") y un h3 "Degradado".', pistas: ['className, no class.', 'img se cierra con />.'],
          comprobaciones: [{ tipo: 'react', selector: 'div.tarjeta img[src="corte.jpg"][alt="Corte"]', cantidad: 1 }, { tipo: 'react', selector: '.tarjeta h3', texto: 'Degradado' }, { tipo: 'noUsa', que: 'class=', mal: 'En JSX se escribe className, no class.', objetivo: 'Usas className' }],
          ejemploProfesor: ['<div className="producto">', '  <img src="pan.jpg" alt="Pan" />', '  <h3>Barra</h3>', '</div>'], teoriaIds: ['jsx'] },
      ],
    },
    {
      id: 'react-props',
      titulo: 'Props: pasar datos a un componente',
      ejemploInicial: ['function Saludo({ nombre }) {', '  return <p>Hola {nombre}</p>', '}', '', '<Saludo nombre="Lucía" />', '<Saludo nombre="Pedro" />'],
      teoria: [
        { id: 'props', titulo: '¿Qué son las props?', que: 'Los datos que un componente recibe desde fuera, como los parámetros de una función. Se leen desestructurando.', sintaxis: 'function Tarjeta({ titulo, precio }) {\n  return <h3>{titulo}: {precio} €</h3>\n}\n<Tarjeta titulo="Corte" precio={12} />', errorTipico: 'Los números van entre llaves: precio={12}, no precio="12".' },
        { id: 'props-defecto', titulo: '¿Puedo dar un valor por defecto?', que: 'Sí, igual que en una función: con = al desestructurar.', sintaxis: 'function Boton({ texto = "Aceptar" }) { … }' },
        { id: 'children', titulo: '¿Qué es children?', que: 'Lo que pones ENTRE la etiqueta de apertura y la de cierre de tu componente.', sintaxis: 'function Caja({ children }) {\n  return <div className="caja">{children}</div>\n}\n<Caja><p>Dentro</p></Caja>' },
      ],
      ejercicios: [
        { id: 'react-05', nivel: 1, lenguaje: 'react', enunciado: 'Crea Saludo que reciba la prop nombre y devuelva un p con "Hola " + nombre.', pistas: ['function Saludo({ nombre })'],
          comprobaciones: [{ tipo: 'react', componente: 'Saludo', props: { nombre: 'Carlos' }, selector: 'p', texto: 'Hola Carlos' }, { tipo: 'react', componente: 'Saludo', props: { nombre: 'Ana' }, selector: 'p', texto: 'Hola Ana' }],
          ejemploProfesor: ['function Despedida({ nombre }) {', '  return <p>Adiós {nombre}</p>', '}'], teoriaIds: ['props'] },
        { id: 'react-06', nivel: 2, lenguaje: 'react', enunciado: 'Crea TarjetaServicio con las props nombre y precio, que pinte un h3 con el nombre y un p con "{precio} €".', pistas: ['Dos props, un solo padre.'],
          comprobaciones: [{ tipo: 'react', componente: 'TarjetaServicio', props: { nombre: 'Corte', precio: 12 }, selector: 'h3', texto: 'Corte' }, { tipo: 'react', componente: 'TarjetaServicio', props: { nombre: 'Corte', precio: 12 }, selector: 'p', texto: '12 €' }],
          ejemploProfesor: ['function TarjetaPan({ tipo, gramos }) {', '  return (', '    <div>', '      <h3>{tipo}</h3>', '      <p>{gramos} g</p>', '    </div>', '  )', '}'], teoriaIds: ['props'] },
        { id: 'react-07', nivel: 2, lenguaje: 'react', enunciado: 'Crea Boton con la prop texto, que por defecto sea "Reservar", y que devuelva un button con ese texto.', pistas: ['{ texto = "Reservar" }'],
          comprobaciones: [{ tipo: 'react', componente: 'Boton', selector: 'button', texto: 'Reservar' }, { tipo: 'react', componente: 'Boton', props: { texto: 'Cancelar' }, selector: 'button', texto: 'Cancelar' }],
          ejemploProfesor: ['function Etiqueta({ color = "gris" }) {', '  return <span>{color}</span>', '}'], teoriaIds: ['props-defecto'] },
        { id: 'react-08', nivel: 3, lenguaje: 'react', enunciado: 'Reto: crea Caja que pinte un section con className "caja" y su children dentro. En App úsala con un p "Abierto de 9 a 20" dentro.', pistas: ['function Caja({ children })'],
          comprobaciones: [{ tipo: 'existeComponente', nombre: 'Caja' }, { tipo: 'react', selector: 'section.caja p', texto: 'Abierto de 9 a 20' }],
          ejemploProfesor: ['function Aviso({ children }) {', '  return <div className="aviso">{children}</div>', '}', '<Aviso><strong>Cerrado</strong></Aviso>'], teoriaIds: ['children'] },
      ],
    },
  ],
}
