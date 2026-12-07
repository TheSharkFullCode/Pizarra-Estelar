import type { Proyecto } from '../../types/temario'

// Proyecto guiado: catálogo y reservas de la peluquería de Carlos.
// Practica sobre todo arrays en React: map, filter y reduce con componentes y props.

const datos = `const servicios = [
  { id: 1, nombre: "Corte", precio: 12, minutos: 30 },
  { id: 2, nombre: "Barba", precio: 8, minutos: 20 },
  { id: 3, nombre: "Corte y barba", precio: 18, minutos: 45 },
  { id: 4, nombre: "Tinte", precio: 30, minutos: 60 },
]
`

const tarjeta = `function TarjetaServicio({ nombre, precio, minutos }) {
  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p className="precio">{precio} €</p>
      <p className="duracion">{minutos} min</p>
    </article>
  )
}
`

const paso4 = 'import { useState } from "react"\n\n' + datos + '\n' + tarjeta + `
export default function App() {
  return (
    <main>
      <h1>Peluquería Carlos</h1>
      <section className="catalogo">
        {servicios.map((s) => (
          <TarjetaServicio key={s.id} nombre={s.nombre} precio={s.precio} minutos={s.minutos} />
        ))}
      </section>
    </main>
  )
}
`

const paso5 = 'import { useState } from "react"\n\n' + datos + '\n' + tarjeta + `
export default function App() {
  const [maximo, setMaximo] = useState(50)
  const visibles = servicios.filter((s) => s.precio <= maximo)

  return (
    <main>
      <h1>Peluquería Carlos</h1>
      <label htmlFor="maximo">Precio máximo</label>
      <input id="maximo" type="number" value={maximo} onChange={(e) => setMaximo(Number(e.target.value))} />
      <section className="catalogo">
        {visibles.map((s) => (
          <TarjetaServicio key={s.id} nombre={s.nombre} precio={s.precio} minutos={s.minutos} />
        ))}
      </section>
    </main>
  )
}
`

const tarjetaReservar = `function TarjetaServicio({ nombre, precio, minutos, onReservar }) {
  return (
    <article className="tarjeta">
      <h3>{nombre}</h3>
      <p className="precio">{precio} €</p>
      <p className="duracion">{minutos} min</p>
      <button onClick={onReservar}>Reservar</button>
    </article>
  )
}
`

const paso6 = 'import { useState } from "react"\n\n' + datos + '\n' + tarjetaReservar + `
export default function App() {
  const [maximo, setMaximo] = useState(50)
  const [reservas, setReservas] = useState([])
  const visibles = servicios.filter((s) => s.precio <= maximo)
  const total = reservas.reduce((acc, r) => acc + r.precio, 0)

  return (
    <main>
      <h1>Peluquería Carlos</h1>
      <label htmlFor="maximo">Precio máximo</label>
      <input id="maximo" type="number" value={maximo} onChange={(e) => setMaximo(Number(e.target.value))} />
      <section className="catalogo">
        {visibles.map((s) => (
          <TarjetaServicio
            key={s.id}
            nombre={s.nombre}
            precio={s.precio}
            minutos={s.minutos}
            onReservar={() => setReservas([...reservas, s])}
          />
        ))}
      </section>
      <p className="total">Total: {total} €</p>
    </main>
  )
}
`

export const proyectoPeluqueria: Proyecto = {
  id: 'proyecto-peluqueria',
  titulo: 'Peluquería Carlos: catálogo y reservas',
  emoji: '💈',
  sugerenciaProfesor: 'Carlos quiere que sus clientes vean los servicios, filtren por precio y reserven. Es tu primer encargo "de verdad": datos en un array, tarjetas con props y totales con reduce.',
  despuesDe: 'react-listas',
  practicas: ['npm create vite', 'datos en un archivo', 'componentes con props', 'map', 'filter', 'reduce', 'input controlado', 'renderizado condicional'],
  pasos: [
    { id: 'pelu-01', titulo: 'Paso 1 · Crear el proyecto', objetivo: 'El proyecto de la peluquería creado con React.', nivel: 1, lenguaje: 'terminal',
      enunciado: 'Crea el proyecto con Vite y React. El nombre lo eliges tú, pero que se note que es de la peluquería de Carlos.', pistas: ['Minúsculas y guiones.', '--template react'],
      comprobaciones: [{ tipo: 'nombreProyecto', relacionadoCon: ['pelu', 'barber', 'carlos', 'corte'], formato: 'kebab' }, { tipo: 'comando', patron: '--template react\\b', mal: 'Te falta --template react.' }],
      ejemploProfesor: ['npm create vite@latest taller-paco -- --template react'], teoriaIds: ['create-vite', 'nombre-proyecto'] },

    { id: 'pelu-02', titulo: 'Paso 2 · Los datos', objetivo: 'Un archivo con los servicios de la peluquería.', nivel: 1, lenguaje: 'js', archivo: 'src/data/servicios.js',
      enunciado: 'En src/data/servicios.js exporta el array servicios con 4 objetos { id, nombre, precio, minutos }: Corte 12 € 30 min, Barba 8 € 20 min, Corte y barba 18 € 45 min y Tinte 30 € 60 min (ids del 1 al 4).', pistas: ['export const servicios = [ … ]', 'precio y minutos son números, sin comillas.'],
      comprobaciones: [{ tipo: 'usa', que: 'export const servicios' }, { tipo: 'test', llamada: 'servicios.length', espera: 4 }, { tipo: 'test', llamada: 'servicios[2]', espera: { id: 3, nombre: 'Corte y barba', precio: 18, minutos: 45 } }],
      ejemploProfesor: ['export const panes = [', '  { id: 1, nombre: "Barra", precio: 1.2 },', '  { id: 2, nombre: "Chapata", precio: 1.8 },', ']'], teoriaIds: ['datos-archivo', 'objeto', 'array'] },

    { id: 'pelu-03', titulo: 'Paso 3 · La tarjeta de un servicio', objetivo: 'Un componente que pinta un servicio.', nivel: 1, lenguaje: 'react', archivo: 'src/components/TarjetaServicio.jsx',
      enunciado: 'Crea TarjetaServicio con las props nombre, precio y minutos. Pinta un article className "tarjeta" con un h3 (nombre), un p className "precio" ("12 €") y un p className "duracion" ("30 min").', pistas: ['Desestructura las tres props.', 'Un solo padre: el article.'],
      comprobaciones: [{ tipo: 'react', componente: 'TarjetaServicio', props: { nombre: 'Corte', precio: 12, minutos: 30 }, selector: 'article.tarjeta h3', texto: 'Corte' }, { tipo: 'react', componente: 'TarjetaServicio', props: { nombre: 'Corte', precio: 12, minutos: 30 }, selector: '.precio', texto: '12 €' }, { tipo: 'react', componente: 'TarjetaServicio', props: { nombre: 'Corte', precio: 12, minutos: 30 }, selector: '.duracion', texto: '30 min' }],
      ejemploProfesor: ['function TarjetaPan({ nombre, precio }) {', '  return (', '    <article className="pan">', '      <h3>{nombre}</h3>', '      <p>{precio} €</p>', '    </article>', '  )', '}'], teoriaIds: ['props', 'jsx'] },

    { id: 'pelu-04', titulo: 'Paso 4 · El catálogo', objetivo: 'Se ven las 4 tarjetas.', nivel: 1, lenguaje: 'react', archivo: 'src/App.jsx',
      codigoInicial: 'import { useState } from "react"\n\n' + datos + '\n' + tarjeta + '\nexport default function App() {\n  return (\n    <main>\n      <h1>Peluquería Carlos</h1>\n    </main>\n  )\n}\n',
      enunciado: 'Debajo del h1, un section className "catalogo" con una TarjetaServicio por servicio, usando map.', pistas: ['key={s.id}', 'Pasa nombre, precio y minutos.'],
      comprobaciones: [{ tipo: 'react', selector: '.catalogo .tarjeta', cantidad: 4 }, { tipo: 'react', selector: '.tarjeta:nth-child(4) h3', texto: 'Tinte' }, { tipo: 'sinAvisoKey' }],
      ejemploProfesor: ['<section className="panes">', '  {panes.map((p) => <TarjetaPan key={p.id} nombre={p.nombre} precio={p.precio} />)}', '</section>'], teoriaIds: ['map-jsx', 'key', 'props'] },

    { id: 'pelu-05', titulo: 'Paso 5 · Filtrar por precio', objetivo: 'Escribes un precio máximo y solo salen los servicios que entran.', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso4,
      enunciado: 'Añade label "Precio máximo" (htmlFor="maximo") y un input type="number" id="maximo" que empieza en 50. Pinta solo los servicios con precio menor o igual.', pistas: ['useState(50)', 'Number(e.target.value)', 'filter antes del map.'],
      comprobaciones: [{ tipo: 'react', selector: '.tarjeta', cantidad: 4 }, { tipo: 'react', acciones: [{ escribir: '15', en: '#maximo' }], selector: '.tarjeta', cantidad: 2 }, { tipo: 'react', acciones: [{ escribir: '8', en: '#maximo' }], selector: '.tarjeta h3', texto: 'Barba' }],
      ejemploProfesor: ['const [maxPrecio, setMaxPrecio] = useState(5)', 'const baratos = panes.filter((p) => p.precio <= maxPrecio)'], teoriaIds: ['input-controlado', 'filter-jsx'] },

    { id: 'pelu-06', titulo: 'Paso 6 · Reservar y total', objetivo: 'Cada tarjeta tiene "Reservar" y abajo se ve el total.', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso5,
      enunciado: 'Añade a TarjetaServicio la prop onReservar y un button "Reservar" que la llame. En App guarda las reservas en un estado y muestra un p className "total" con "Total: N €" calculado con reduce.', pistas: ['useState([]) para reservas.', 'onReservar={() => setReservas([...reservas, s])}', 'reservas.reduce((acc, r) => acc + r.precio, 0)'],
      comprobaciones: [{ tipo: 'react', selector: 'p.total', texto: 'Total: 0 €' }, { tipo: 'react', acciones: [{ click: '.tarjeta:nth-child(1) button' }, { click: '.tarjeta:nth-child(3) button' }], selector: 'p.total', texto: 'Total: 30 €' }, { tipo: 'usa', que: '.reduce' }],
      ejemploProfesor: ['const [cesta, setCesta] = useState([])', '<TarjetaPan onComprar={() => setCesta([...cesta, p])} />', 'const total = cesta.reduce((acc, p) => acc + p.precio, 0)'], teoriaIds: ['callback-props', 'reduce', 'spread'] },

    { id: 'pelu-07', titulo: 'Paso 7 · Mensajes y vaciar', objetivo: 'La app avisa cuando no hay servicios y deja empezar de nuevo.', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso6,
      enunciado: 'Remata la app: si el filtro deja la lista vacía, muestra un p className "vacio" con "No hay servicios por ese precio". Añade un p className "reservas" con "Reservas: N" y un button className "vaciar" con el texto "Vaciar" que borre todas las reservas.', pistas: ['visibles.length === 0 && …', 'reservas.length', 'setReservas([])'],
      comprobaciones: [{ tipo: 'react', acciones: [{ escribir: '5', en: '#maximo' }], selector: 'p.vacio', texto: 'No hay servicios por ese precio' }, { tipo: 'react', acciones: [{ click: '.tarjeta:nth-child(2) button' }, { click: '.tarjeta:nth-child(2) button' }], selector: 'p.reservas', texto: 'Reservas: 2' }, { tipo: 'react', acciones: [{ click: '.tarjeta:nth-child(2) button' }, { click: 'button.vaciar' }], selector: 'p.reservas', texto: 'Reservas: 0' }],
      ejemploProfesor: ['{cesta.length === 0 && <p>La cesta está vacía</p>}', '<button onClick={() => setCesta([])}>Vaciar cesta</button>'], teoriaIds: ['condicional', 'derivado'] },
  ],
}
