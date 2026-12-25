import type { Modulo } from '../../types/temario'

export const reactFormularios: Modulo = {
  id: 'react-formularios', numero: '04', titulo: 'Formularios, efectos y componentes que hablan', emoji: '📝',
  descripcion: 'Inputs controlados, enviar formularios, guardar en localStorage y pasar funciones entre componentes.',
  temas: [
    {
      id: 'react-inputs',
      titulo: 'Inputs controlados y formularios',
      ejemploInicial: ['const [ciudad, setCiudad] = useState("")', '', '<input value={ciudad} onChange={(e) => setCiudad(e.target.value)} />', '<p>Escribiste: {ciudad}</p>'],
      teoria: [
        { id: 'input-controlado', titulo: '¿Qué es un input controlado?', que: 'Un input cuyo valor vive en un useState. value lee el estado y onChange lo actualiza con cada tecla.', sintaxis: 'const [nombre, setNombre] = useState("")\n<input value={nombre} onChange={(e) => setNombre(e.target.value)} />', errorTipico: 'value sin onChange = input bloqueado, no deja escribir.' },
        { id: 'form-react', titulo: '¿Cómo envío un formulario en React?', que: 'onSubmit en el form y e.preventDefault() para que la página no se recargue.', sintaxis: '<form onSubmit={(e) => {\n  e.preventDefault()\n  guardar()\n}}>' },
        { id: 'label-react', titulo: '¿Y el label?', que: 'En JSX el for del label se escribe htmlFor.', sintaxis: '<label htmlFor="tel">Teléfono</label>\n<input id="tel" />' },
      ],
      ejercicios: [
        { id: 'react-21', nivel: 1, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  \n}\n', enunciado: 'Un input controlado para el nombre y debajo un p "Hola, {nombre}" que cambie mientras escribes.', pistas: ['useState("")', 'value y onChange.'],
          comprobaciones: [{ tipo: 'react', acciones: [{ escribir: 'Carlos', en: 'input' }], selector: 'p', texto: 'Hola, Carlos' }, { tipo: 'react', acciones: [{ escribir: 'Carlos', en: 'input' }], selector: 'input', valor: 'Carlos' }],
          ejemploProfesor: ['const [color, setColor] = useState("")', '<input value={color} onChange={(e) => setColor(e.target.value)} />', '<p>Elegiste {color}</p>'], teoriaIds: ['input-controlado'] },
        { id: 'react-22', nivel: 2, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  \n}\n', enunciado: 'Formulario de cita: label "Nombre" (htmlFor="nombre") con su input, un button "Pedir cita" y, al enviar, un p "Cita pedida para {nombre}" sin recargar.', pistas: ['onSubmit + preventDefault.', 'Un segundo estado para saber si se envió.'],
          comprobaciones: [{ tipo: 'react', selector: 'label[for="nombre"]', texto: 'Nombre' }, { tipo: 'react', acciones: [{ escribir: 'Ana', en: '#nombre' }, { click: 'button' }], selector: 'p', texto: 'Cita pedida para Ana' }, { tipo: 'usa', que: 'preventDefault' }],
          ejemploProfesor: ['<form onSubmit={(e) => { e.preventDefault(); setEnviado(true) }}>', '  <label htmlFor="mesa">Mesa</label>', '  <input id="mesa" value={mesa} onChange={…} />', '  <button>Reservar</button>', '</form>'], teoriaIds: ['form-react', 'label-react'], origen: 'Formularios en Javascript' },
        { id: 'react-23', nivel: 2, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  const [nombre, setNombre] = useState("")\n  const [pedida, setPedida] = useState("")\n\n  const pedir = (e) => {\n    e.preventDefault()\n    setPedida(nombre)\n  }\n\n  return (\n    <form onSubmit={pedir}>\n      <label htmlFor="nombre">Nombre</label>\n      <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />\n      <button>Pedir cita</button>\n      {pedida ? <p>Cita pedida para {pedida}</p> : null}\n    </form>\n  )\n}\n', enunciado: 'Al formulario de cita añádele validación: si el nombre está vacío (o solo espacios), muestra un p con className "error" y el texto "Escribe tu nombre", y no pidas la cita.', pistas: ['nombre.trim() === ""', 'Un estado error con el mensaje.'],
          comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'p.error', texto: 'Escribe tu nombre' }, { tipo: 'react', acciones: [{ escribir: '   ', en: '#nombre' }, { click: 'button' }], selector: 'p.error', texto: 'Escribe tu nombre' }, { tipo: 'react', acciones: [{ escribir: 'Ana', en: '#nombre' }, { click: 'button' }], selector: 'p.error', cantidad: 0 }, { tipo: 'react', acciones: [{ escribir: 'Ana', en: '#nombre' }, { click: 'button' }], selector: 'p', texto: 'Cita pedida para Ana' }],
          ejemploProfesor: ['if (mesa.trim() === "") {', '  setError("Elige una mesa")', '  return', '}'], teoriaIds: ['form-react', 'mensajes'] },
      ],
    },
    {
      id: 'react-efectos',
      titulo: 'useEffect y localStorage',
      ejemploInicial: ['useEffect(() => {', '  document.title = `Tienes ${n} avisos`', '}, [n])'],
      teoria: [
        { id: 'useeffect', titulo: '¿Qué es useEffect?', que: 'Ejecuta código DESPUÉS de pintar, para cosas de fuera de React: el título, localStorage, pedir datos… El array del final dice cuándo repetirlo.', sintaxis: 'useEffect(() => {\n  // …\n}, [dato]) // se repite cuando cambia dato', errorTipico: 'Sin el array, se ejecuta tras CADA pintado.' },
        { id: 'localstorage', titulo: '¿Qué es localStorage?', que: 'Un cajón del navegador que guarda texto aunque cierres la página. Para arrays u objetos se usa JSON.', sintaxis: 'localStorage.setItem("tareas", JSON.stringify(tareas))\nJSON.parse(localStorage.getItem("tareas")) ?? []' },
        { id: 'estado-inicial-funcion', titulo: '¿Cómo cargo lo guardado al empezar?', que: 'Pasa una función a useState: solo se ejecuta la primera vez.', sintaxis: 'const [tareas, setTareas] = useState(\n  () => JSON.parse(localStorage.getItem("tareas")) ?? []\n)' },
      ],
      ejercicios: [
        { id: 'react-24', nivel: 2, lenguaje: 'react', enunciado: 'Con un contador de clientes, haz que el título de la pestaña sea "Clientes: N" cada vez que cambie.',
          codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  const [clientes, setClientes] = useState(0)\n  return <button onClick={() => setClientes(clientes + 1)}>+1</button>\n}\n',
          pistas: ['useEffect con [clientes].', 'document.title = …'],
          comprobaciones: [{ tipo: 'usa', que: 'useEffect' }, { tipo: 'react', selector: 'title', texto: 'Clientes: 0' }, { tipo: 'react', acciones: [{ click: 'button' }, { click: 'button' }], selector: 'title', texto: 'Clientes: 2' }],
          ejemploProfesor: ['useEffect(() => {', '  document.title = `Carrito (${items})`', '}, [items])'], teoriaIds: ['useeffect'] },
        { id: 'react-25', nivel: 3, lenguaje: 'react', enunciado: 'Reto: que el contador de clientes se guarde en localStorage (clave "clientes") y al recargar siga donde estaba.',
          codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  const [clientes, setClientes] = useState(0)\n  return (\n    <div>\n      <p>Clientes: {clientes}</p>\n      <button onClick={() => setClientes(clientes + 1)}>+1</button>\n    </div>\n  )\n}\n',
          pistas: ['useState(() => Number(localStorage.getItem("clientes")) || 0)', 'useEffect que guarda cuando cambia.'],
          comprobaciones: [{ tipo: 'reactTrasRecargar', accionesAntes: [{ click: 'button' }, { click: 'button' }, { click: 'button' }], selector: 'p', texto: 'Clientes: 3' }, { tipo: 'usa', que: 'localStorage' }],
          ejemploProfesor: ['const [tema, setTema] = useState(() => localStorage.getItem("tema") ?? "noche")', 'useEffect(() => {', '  localStorage.setItem("tema", tema)', '}, [tema])'], teoriaIds: ['useeffect', 'localstorage', 'estado-inicial-funcion'] },
      ],
    },
    {
      id: 'react-comunicar',
      titulo: 'Componentes que se hablan',
      ejemploInicial: ['function Boton({ alPulsar }) {', '  return <button onClick={alPulsar}>Añadir</button>', '}', '', '<Boton alPulsar={() => setN(n + 1)} />'],
      teoria: [
        { id: 'levantar-estado', titulo: '¿Dónde pongo el estado?', que: 'En el componente padre que lo necesitan todos. Los hijos lo reciben por props.', sintaxis: 'function App() {\n  const [tareas, setTareas] = useState([])\n  return <Lista tareas={tareas} />\n}' },
        { id: 'callback-props', titulo: '¿Cómo avisa un hijo al padre?', que: 'El padre le pasa una función por props y el hijo la llama. Se suelen llamar on… o al…', sintaxis: '<Formulario onAnadir={(texto) => …} />\n// dentro del hijo:\nonAnadir(texto)' },
      ],
      ejercicios: [
        { id: 'react-26', nivel: 2, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\n', enunciado: 'Crea BotonSumar que reciba la prop onSumar y la llame al pulsar su button "+1". En App úsalo para subir un contador que se ve en un p "Clientes: N".', pistas: ['El useState va en App.', '<BotonSumar onSumar={() => setClientes(clientes + 1)} />'],
          comprobaciones: [{ tipo: 'existeComponente', nombre: 'BotonSumar' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'p', texto: 'Clientes: 1' }],
          ejemploProfesor: ['function BotonBorrar({ onBorrar }) {', '  return <button onClick={onBorrar}>✕</button>', '}'], teoriaIds: ['levantar-estado', 'callback-props'] },
      ],
    },
  ],
}
