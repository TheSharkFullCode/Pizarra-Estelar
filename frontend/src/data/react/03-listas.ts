import type { Modulo } from '../../types/temario'

export const reactListas: Modulo = {
  id: 'react-listas', numero: '03', titulo: 'Listas: map, filter y reduce en React', emoji: '📋',
  descripcion: 'Pintar arrays en pantalla, filtrarlos y sacar totales: lo mismo que en JS, ahora con componentes.',
  temas: [
    {
      id: 'react-map',
      titulo: 'Pintar una lista con map',
      ejemploInicial: ['const panes = ["Barra", "Chapata", "Integral"]', '', '<ul>', '  {panes.map((pan) => <li key={pan}>{pan}</li>)}', '</ul>'],
      teoria: [
        { id: 'map-jsx', titulo: '¿Cómo pinto un array?', que: 'Con map: por cada elemento devuelves un trozo de JSX. React pinta el array que sale.', sintaxis: '<ul>\n  {servicios.map((s) => <li key={s.id}>{s.nombre}</li>)}\n</ul>' },
        { id: 'key', titulo: '¿Qué es key?', que: 'Un identificador único que React necesita en cada elemento de una lista para no liarse al actualizar. Usa un id, no el índice.', sintaxis: '<li key={tarea.id}>…</li>', errorTipico: 'Sin key, React avisa en consola: "Each child in a list should have a unique key".' },
        { id: 'datos-archivo', titulo: '¿Dónde pongo los datos?', que: 'En un archivo aparte (src/data/…js) con export, y los importas donde los uses.', sintaxis: '// src/data/servicios.js\nexport const servicios = [ … ]\n\n// App.jsx\nimport { servicios } from "./data/servicios"' },
      ],
      ejercicios: [
        { id: 'react-15', nivel: 1, lenguaje: 'react', codigoInicial: 'const dias = ["Lunes", "Martes", "Miércoles"]\n\nexport default function App() {\n  return (\n    \n  )\n}\n', enunciado: 'Con const dias = ["Lunes", "Martes", "Miércoles"], pinta un ul con un li por día.', pistas: ['Dentro del ul, abre llaves { } y usa dias.map.', 'Por cada día, devuelve un li con el día dentro. Su key puede ser el propio día.'],
          comprobaciones: [{ tipo: 'react', selector: 'ul li', cantidad: 3 }, { tipo: 'react', selector: 'ul li:first-child', texto: 'Lunes' }, { tipo: 'usa', que: '.map' }, { tipo: 'sinAvisoKey' }],
          ejemploProfesor: ['const colores = ["rojo", "azul"]', '<ol>', '  {colores.map((c) => <li key={c}>{c}</li>)}', '</ol>'], teoriaIds: ['map-jsx', 'key'] },
        { id: 'react-16', nivel: 2, lenguaje: 'react', enunciado: 'Con el array servicios (id, nombre, precio), pinta un li por servicio con el texto "{nombre} · {precio} €". Usa el id como key.',
          codigoInicial: 'const servicios = [\n  { id: 1, nombre: "Corte", precio: 12 },\n  { id: 2, nombre: "Barba", precio: 8 },\n  { id: 3, nombre: "Tinte", precio: 30 },\n]\n',
          pistas: ['key={s.id}', 'Template literal o texto + llaves.'],
          comprobaciones: [{ tipo: 'react', selector: 'li', cantidad: 3 }, { tipo: 'react', selector: 'li:nth-child(2)', texto: 'Barba · 8 €' }, { tipo: 'sinAvisoKey' }],
          ejemploProfesor: ['productos.map((p) => (', '  <li key={p.id}>{p.titulo} — {p.stock} uds</li>', '))'], teoriaIds: ['map-jsx', 'key'] },
        { id: 'react-17', nivel: 2, lenguaje: 'react', enunciado: 'Usa tu componente TarjetaServicio dentro del map: una tarjeta por servicio, pasando nombre y precio como props.',
          codigoInicial: 'const servicios = [\n  { id: 1, nombre: "Corte", precio: 12 },\n  { id: 2, nombre: "Barba", precio: 8 },\n]\n\nfunction TarjetaServicio({ nombre, precio }) {\n  return (\n    <div className="tarjeta">\n      <h3>{nombre}</h3>\n      <p>{precio} €</p>\n    </div>\n  )\n}\n',
          pistas: ['<TarjetaServicio key={s.id} nombre={s.nombre} precio={s.precio} />'],
          comprobaciones: [{ tipo: 'react', selector: '.tarjeta', cantidad: 2 }, { tipo: 'react', selector: '.tarjeta h3', texto: 'Corte' }, { tipo: 'sinAvisoKey' }],
          ejemploProfesor: ['{libros.map((l) => (', '  <Libro key={l.id} titulo={l.titulo} autor={l.autor} />', '))}'], teoriaIds: ['map-jsx', 'props'] },
      ],
    },
    {
      id: 'react-filter',
      titulo: 'Filtrar y sumar',
      ejemploInicial: ['const baratos = productos.filter((p) => p.precio < 10)', 'const total = carrito.reduce((acc, p) => acc + p.precio, 0)', '', '<p>Total: {total} €</p>'],
      teoria: [
        { id: 'filter-jsx', titulo: '¿Cómo pinto solo algunos?', que: 'Filtra primero y luego haz el map. Puedes encadenarlos.', sintaxis: '{servicios\n  .filter((s) => s.precio <= max)\n  .map((s) => <li key={s.id}>{s.nombre}</li>)}' },
        { id: 'derivado', titulo: '¿Guardo el total en un useState?', que: 'No. Lo que se puede calcular a partir de otro estado se calcula al pintar. Así nunca se desincroniza.', sintaxis: 'const pendientes = tareas.filter((t) => !t.hecha).length' },
      ],
      ejercicios: [
        { id: 'react-18', nivel: 2, lenguaje: 'react', enunciado: 'Pinta solo los servicios de 10 € o menos, cada uno en un li con su nombre.',
          codigoInicial: 'const servicios = [\n  { id: 1, nombre: "Corte", precio: 12 },\n  { id: 2, nombre: "Barba", precio: 8 },\n  { id: 3, nombre: "Cejas", precio: 5 },\n]\n',
          pistas: ['.filter(…).map(…)'],
          comprobaciones: [{ tipo: 'react', selector: 'li', cantidad: 2 }, { tipo: 'react', selector: 'li:first-child', texto: 'Barba' }, { tipo: 'usa', que: '.filter' }],
          ejemploProfesor: ['{libros.filter((l) => l.paginas < 200).map((l) => (', '  <li key={l.id}>{l.titulo}</li>', '))}'], teoriaIds: ['filter-jsx'] },
        { id: 'react-19', nivel: 2, lenguaje: 'react', enunciado: 'Muestra en un p "Total: {suma} €" con la suma de todos los precios, calculada con reduce.',
          codigoInicial: 'const servicios = [\n  { id: 1, nombre: "Corte", precio: 12 },\n  { id: 2, nombre: "Barba", precio: 8 },\n  { id: 3, nombre: "Cejas", precio: 5 },\n]\n',
          pistas: ['reduce((acc, s) => acc + s.precio, 0)'],
          comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Total: 25 €' }, { tipo: 'usa', que: '.reduce' }],
          ejemploProfesor: ['const kilos = pedidos.reduce((acc, p) => acc + p.kg, 0)', '<p>Llevas {kilos} kg</p>'], teoriaIds: ['reduce', 'derivado'] },
        { id: 'react-20', nivel: 3, lenguaje: 'react', enunciado: 'Reto: un input type="number" (precio máximo, empieza en 20) y debajo un ul con los servicios que no lo superan. Si no hay ninguno, un p "No hay servicios con ese precio".',
          codigoInicial: 'const servicios = [\n  { id: 1, nombre: "Corte", precio: 12 },\n  { id: 2, nombre: "Barba", precio: 8 },\n  { id: 3, nombre: "Tinte", precio: 30 },\n]\n',
          pistas: ['useState(20) para el máximo.', 'value + onChange con Number(e.target.value).', 'Guarda el filtrado en una const y mira su length.'],
          comprobaciones: [{ tipo: 'react', selector: 'input[type="number"]', valor: '20' }, { tipo: 'react', selector: 'li', cantidad: 2 }, { tipo: 'react', acciones: [{ escribir: '10', en: 'input' }], selector: 'li', cantidad: 1 }, { tipo: 'react', acciones: [{ escribir: '3', en: 'input' }], selector: 'p', texto: 'No hay servicios con ese precio' }],
          ejemploProfesor: ['const [minimo, setMinimo] = useState(0)', 'const visibles = notas.filter((n) => n >= minimo)', '{visibles.length === 0 && <p>Nadie llega</p>}'], teoriaIds: ['filter-jsx', 'input-controlado', 'condicional'] },
      ],
    },
  ],
}
