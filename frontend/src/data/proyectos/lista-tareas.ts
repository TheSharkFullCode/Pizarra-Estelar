import type { Proyecto } from '../../types/temario'

// Proyecto guiado: cada paso parte del código con el que terminó el anterior (codigoInicial).
// En el editor de la web todo va en src/App.jsx para poder corregirlo; en tu PC puedes mover
// los componentes a src/components/ cuando llegues al paso 10.

const paso2 = `export default function App() {
  return (
    <main>
      <h1>Mis tareas</h1>
    </main>
  )
}
`

const paso3 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])

  return (
    <main>
      <h1>Mis tareas</h1>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>{t.texto}</li>
        ))}
      </ul>
    </main>
  )
}
`

const paso4 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    setTareas([...tareas, { id: Date.now(), texto: nueva, hecha: false }])
    setNueva("")
  }

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <span>{t.texto}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
`

const paso5 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    if (nueva.trim() === "") return
    setTareas([...tareas, { id: Date.now(), texto: nueva.trim(), hecha: false }])
    setNueva("")
  }

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <span>{t.texto}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
`

const paso6 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    if (nueva.trim() === "") return
    setTareas([...tareas, { id: Date.now(), texto: nueva.trim(), hecha: false }])
    setNueva("")
  }
  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            <span onClick={() => alternar(t.id)}>{t.texto}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
`

const paso7 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    if (nueva.trim() === "") return
    setTareas([...tareas, { id: Date.now(), texto: nueva.trim(), hecha: false }])
    setNueva("")
  }
  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  const borrar = (id) => setTareas(tareas.filter((t) => t.id !== id))

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            <span onClick={() => alternar(t.id)}>{t.texto}</span>
            <button onClick={() => borrar(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
`

const paso8 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    if (nueva.trim() === "") return
    setTareas([...tareas, { id: Date.now(), texto: nueva.trim(), hecha: false }])
    setNueva("")
  }
  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  const borrar = (id) => setTareas(tareas.filter((t) => t.id !== id))
  const pendientes = tareas.filter((t) => !t.hecha).length

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <ul>
        {tareas.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            <span onClick={() => alternar(t.id)}>{t.texto}</span>
            <button onClick={() => borrar(t.id)}>✕</button>
          </li>
        ))}
      </ul>
      <p className="pendientes">Pendientes: {pendientes}</p>
    </main>
  )
}
`

const paso9 = `import { useState } from "react"

export default function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Comprar pan", hecha: false },
    { id: 2, texto: "Estudiar React", hecha: false },
  ])
  const [nueva, setNueva] = useState("")

  const anadir = (e) => {
    e.preventDefault()
    if (nueva.trim() === "") return
    setTareas([...tareas, { id: Date.now(), texto: nueva.trim(), hecha: false }])
    setNueva("")
  }
  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)))
  const borrar = (id) => setTareas(tareas.filter((t) => t.id !== id))
  const pendientes = tareas.filter((t) => !t.hecha).length
  const [filtro, setFiltro] = useState("todas")
  const visibles = tareas.filter((t) =>
    filtro === "todas" ? true : filtro === "hechas" ? t.hecha : !t.hecha
  )

  return (
    <main>
      <h1>Mis tareas</h1>
      <form onSubmit={anadir}>
        <input value={nueva} onChange={(e) => setNueva(e.target.value)} placeholder="Nueva tarea" />
        <button>Añadir</button>
      </form>
      <div className="filtros">
        <button onClick={() => setFiltro("todas")}>Todas</button>
        <button onClick={() => setFiltro("pendientes")}>Pendientes</button>
        <button onClick={() => setFiltro("hechas")}>Hechas</button>
      </div>
      <ul>
        {visibles.map((t) => (
          <li key={t.id} className={t.hecha ? "hecha" : ""}>
            <span onClick={() => alternar(t.id)}>{t.texto}</span>
            <button onClick={() => borrar(t.id)}>✕</button>
          </li>
        ))}
      </ul>
      <p className="pendientes">Pendientes: {pendientes}</p>
    </main>
  )
}
`

export const proyectoListaTareas: Proyecto = {
  id: 'proyecto-lista-tareas',
  titulo: 'Lista de tareas (To-Do)',
  emoji: '✅',
  sugerenciaProfesor: 'Ya sabes pintar listas, filtrar y usar useState. ¿Te atreves con tu primera app completa? Una lista de tareas: añadir, tachar, borrar y filtrar. Pequeña, pero de las que piden en las entrevistas.',
  despuesDe: 'react-listas',
  practicas: ['npm create vite', 'useState', 'map + key', 'filter', 'spread', 'formularios controlados', 'componentes y props', 'useEffect + localStorage'],
  pasos: [
    { id: 'todo-01', titulo: 'Paso 1 · Crear el proyecto', objetivo: 'La carpeta del proyecto creada con la plantilla de React.', nivel: 1, lenguaje: 'terminal',
      enunciado: 'Piensa un nombre para tu app de tareas y crea el proyecto con Vite y React.', pistas: ['Que el nombre diga que es una lista de tareas.', 'Minúsculas y guiones.'],
      comprobaciones: [{ tipo: 'nombreProyecto', relacionadoCon: ['tarea', 'todo', 'to-do', 'lista', 'pendiente'], formato: 'kebab' }, { tipo: 'comando', patron: '--template react\\b', mal: 'Te falta --template react.' }],
      ejemploProfesor: ['npm create vite@latest agenda-citas -- --template react'], teoriaIds: ['create-vite', 'nombre-proyecto', 'template-react'] },

    { id: 'todo-02', titulo: 'Paso 2 · Limpiar App', objetivo: 'Una página en blanco con el título "Mis tareas".', nivel: 1, lenguaje: 'react', archivo: 'src/App.jsx',
      codigoInicial: 'import { useState } from "react"\nimport reactLogo from "./assets/react.svg"\nimport "./App.css"\n\nfunction App() {\n  const [count, setCount] = useState(0)\n  return (\n    <>\n      <img src={reactLogo} className="logo react" alt="React logo" />\n      <h1>Vite + React</h1>\n      <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>\n    </>\n  )\n}\n\nexport default App\n',
      enunciado: 'Borra lo que trae Vite y deja App devolviendo un main con un h1 "Mis tareas".', pistas: ['Puedes borrar los imports del logo y del contador.'],
      comprobaciones: [{ tipo: 'react', selector: 'main h1', texto: 'Mis tareas' }, { tipo: 'react', selector: 'img', cantidad: 0 }],
      ejemploProfesor: ['export default function App() {', '  return <main><h1>Mi agenda</h1></main>', '}'], teoriaIds: ['componente', 'un-padre'] },

    { id: 'todo-03', titulo: 'Paso 3 · Las tareas en el estado', objetivo: 'Se ven dos tareas en una lista.', nivel: 1, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso2,
      enunciado: 'Crea el estado tareas con dos tareas { id, texto, hecha }: "Comprar pan" (id 1) y "Estudiar React" (id 2), ambas sin hacer. Píntalas en un ul, un li por tarea.', pistas: ['useState([ {…}, {…} ])', 'map con key={t.id}.'],
      comprobaciones: [{ tipo: 'usa', que: 'useState' }, { tipo: 'react', selector: 'ul li', cantidad: 2 }, { tipo: 'react', selector: 'li:first-child', texto: 'Comprar pan' }, { tipo: 'sinAvisoKey' }],
      ejemploProfesor: ['const [citas, setCitas] = useState([', '  { id: 1, cliente: "Ana" },', '])', '{citas.map((c) => <li key={c.id}>{c.cliente}</li>)}'], teoriaIds: ['usestate', 'map-jsx', 'key'] },

    { id: 'todo-04', titulo: 'Paso 4 · Añadir tareas', objetivo: 'Escribes una tarea, pulsas Añadir y aparece al final de la lista.', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso3,
      enunciado: 'Añade un form con un input controlado y un button "Añadir". Al enviar, la nueva tarea se añade al final y el input se vacía. Pon el texto de cada tarea dentro de un span.', pistas: ['Un estado nueva para el input.', 'setTareas([...tareas, { id: Date.now(), texto: nueva, hecha: false }])', 'setNueva("") para vaciar.'],
      comprobaciones: [{ tipo: 'react', acciones: [{ escribir: 'Llamar a Carlos', en: 'input' }, { click: 'form button' }], selector: 'li', cantidad: 3 }, { tipo: 'react', acciones: [{ escribir: 'Llamar a Carlos', en: 'input' }, { click: 'form button' }], selector: 'li:last-child span', texto: 'Llamar a Carlos' }, { tipo: 'react', acciones: [{ escribir: 'Llamar a Carlos', en: 'input' }, { click: 'form button' }], selector: 'input', valor: '' }, { tipo: 'usa', que: '...tareas', mal: 'Copia el array con ...tareas, no uses push.' }],
      ejemploProfesor: ['const nuevaCita = { id: Date.now(), cliente: nombre }', 'setCitas([...citas, nuevaCita])', 'setNombre("")'], teoriaIds: ['input-controlado', 'form-react', 'spread'] },

    { id: 'todo-05', titulo: 'Paso 5 · Nada de tareas vacías', objetivo: 'Si el input está vacío o con espacios, no se añade nada.', nivel: 1, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso4,
      enunciado: 'Haz que no se pueda añadir una tarea vacía o solo con espacios, y que se guarde sin espacios a los lados.', pistas: ['if (nueva.trim() === "") return', 'texto: nueva.trim()'],
      comprobaciones: [{ tipo: 'react', acciones: [{ escribir: '   ', en: 'input' }, { click: 'form button' }], selector: 'li', cantidad: 2 }, { tipo: 'react', acciones: [{ escribir: '  Barrer  ', en: 'input' }, { click: 'form button' }], selector: 'li:last-child span', texto: 'Barrer' }],
      ejemploProfesor: ['if (nombre.trim() === "") {', '  return // no hacemos nada', '}'], teoriaIds: ['string-metodos', 'validar'] },

    { id: 'todo-06', titulo: 'Paso 6 · Tachar tareas', objetivo: 'Al pulsar el texto de una tarea, se marca como hecha (y al revés).', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso5,
      enunciado: 'Crea alternar(id): cambia hecha de esa tarea con map. Al pulsar el span se llama, y el li lleva className "hecha" cuando está hecha.', pistas: ['tareas.map((t) => t.id === id ? { ...t, hecha: !t.hecha } : t)', 'className={t.hecha ? "hecha" : ""}'],
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'li:first-child span' }], selector: 'li:first-child', clase: 'hecha' }, { tipo: 'react', acciones: [{ click: 'li:first-child span' }, { click: 'li:first-child span' }], selector: 'li.hecha', cantidad: 0 }, { tipo: 'usa', que: '.map' }],
      ejemploProfesor: ['const confirmar = (id) => setCitas(citas.map((c) =>', '  c.id === id ? { ...c, confirmada: true } : c', '))'], teoriaIds: ['map', 'spread', 'clase-dinamica'] },

    { id: 'todo-07', titulo: 'Paso 7 · Borrar tareas', objetivo: 'Cada tarea tiene un ✕ que la elimina.', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso6,
      enunciado: 'Añade en cada li, después del span, un button "✕" que borre esa tarea usando filter.', pistas: ['const borrar = (id) => setTareas(tareas.filter(…))', 'Quédate con las que NO tienen ese id.'],
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'li:first-child button' }], selector: 'li', cantidad: 1 }, { tipo: 'react', acciones: [{ click: 'li:first-child button' }], selector: 'li:first-child span', texto: 'Estudiar React' }, { tipo: 'usa', que: '.filter' }],
      ejemploProfesor: ['const cancelar = (id) => setCitas(citas.filter((c) => c.id !== id))'], teoriaIds: ['filter', 'onclick'] },

    { id: 'todo-08', titulo: 'Paso 8 · Contar pendientes', objetivo: 'Debajo de la lista se ve cuántas quedan por hacer.', nivel: 1, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso7,
      enunciado: 'Debajo de la lista, un p con className "pendientes" y el texto "Pendientes: N", calculado con filter (sin useState).', pistas: ['const pendientes = tareas.filter((t) => !t.hecha).length'],
      comprobaciones: [{ tipo: 'react', selector: 'p.pendientes', texto: 'Pendientes: 2' }, { tipo: 'react', acciones: [{ click: 'li:first-child span' }], selector: 'p.pendientes', texto: 'Pendientes: 1' }],
      ejemploProfesor: ['const confirmadas = citas.filter((c) => c.confirmada).length', '<p>Confirmadas: {confirmadas}</p>'], teoriaIds: ['derivado', 'filter'] },

    { id: 'todo-09', titulo: 'Paso 9 · Filtros', objetivo: 'Tres botones para ver todas, solo pendientes o solo hechas.', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso8,
      enunciado: 'Añade un div className "filtros" con tres buttons: "Todas", "Pendientes" y "Hechas". Guarda el filtro elegido en un estado y pinta solo las tareas que tocan.', pistas: ['useState("todas")', 'Calcula visibles con filter según el filtro.', 'Haz el map sobre visibles, no sobre tareas.'],
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'li:first-child span' }, { click: '.filtros button:nth-child(3)' }], selector: 'ul li', cantidad: 1 }, { tipo: 'react', acciones: [{ click: 'li:first-child span' }, { click: '.filtros button:nth-child(2)' }], selector: 'ul li span', texto: 'Estudiar React' }, { tipo: 'react', acciones: [{ click: '.filtros button:nth-child(3)' }, { click: '.filtros button:nth-child(1)' }], selector: 'ul li', cantidad: 2 }],
      ejemploProfesor: ['const [ver, setVer] = useState("todas")', 'const visibles = citas.filter((c) =>', '  ver === "todas" ? true : ver === "ok" ? c.confirmada : !c.confirmada', ')'], teoriaIds: ['filter-jsx', 'usestate', 'ternario'] },

    { id: 'todo-10', titulo: 'Paso 10 · Separar en componentes', objetivo: 'La app funciona igual, pero ordenada en componentes.', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso9,
      enunciado: 'Saca dos componentes: TareaItem (props tarea, onAlternar, onBorrar) que pinta el li, y FormularioTarea (prop onAnadir) con el form y su propio estado del input. App los usa y todo sigue funcionando.', pistas: ['El estado tareas se queda en App.', 'FormularioTarea llama onAnadir(texto).', 'TareaItem llama onAlternar() y onBorrar().'],
      comprobaciones: [{ tipo: 'existeComponente', nombre: 'TareaItem' }, { tipo: 'existeComponente', nombre: 'FormularioTarea' }, { tipo: 'react', acciones: [{ escribir: 'Repasar', en: 'input' }, { click: 'form button' }], selector: 'li', cantidad: 3 }, { tipo: 'react', acciones: [{ click: 'li:first-child span' }], selector: 'li:first-child', clase: 'hecha' }, { tipo: 'react', acciones: [{ click: 'li:first-child button' }], selector: 'li', cantidad: 1 }],
      ejemploProfesor: ['function CitaItem({ cita, onCancelar }) {', '  return (', '    <li>', '      {cita.cliente}', '      <button onClick={onCancelar}>✕</button>', '    </li>', '  )', '}'], teoriaIds: ['levantar-estado', 'callback-props', 'props'] },

    { id: 'todo-11', titulo: 'Paso 11 · Que no se pierda nada', objetivo: 'Recargas la página y tus tareas siguen ahí.', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', codigoInicial: paso9,
      enunciado: 'Guarda las tareas en localStorage (clave "tareas") cada vez que cambien y cárgalas al empezar. Si no hay nada guardado, usa las dos de siempre.', pistas: ['useState(() => JSON.parse(localStorage.getItem("tareas")) ?? […])', 'useEffect con [tareas] y JSON.stringify.'],
      comprobaciones: [{ tipo: 'reactTrasRecargar', accionesAntes: [{ escribir: 'No olvidarme', en: 'input' }, { click: 'form button' }], selector: 'li', cantidad: 3 }, { tipo: 'usa', que: 'useEffect' }, { tipo: 'usa', que: 'JSON.stringify' }],
      ejemploProfesor: ['const [citas, setCitas] = useState(', '  () => JSON.parse(localStorage.getItem("citas")) ?? []', ')', 'useEffect(() => {', '  localStorage.setItem("citas", JSON.stringify(citas))', '}, [citas])'], teoriaIds: ['useeffect', 'localstorage', 'estado-inicial-funcion'] },
  ],
}
