// Calentamientos de React, por tema.
import type { Calentamientos } from './calentar'

const HOOK = 'import { useState } from "react"\n\n'

export const calentamientosReact: Calentamientos = {
  'react-primer-componente': [
    { id: 'h-react-1', modo: 'hueco', titulo: 'Pinta el componente', pasos: ['Completa el hueco para pintar el componente Logo dentro de App.'], codigo: 'function Logo() {\n  return <h2>Panadería Lucía</h2>\n}\n\nexport default function App() {\n  return <___ />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'h2', texto: 'Panadería Lucía' }], pista: 'Se usa como una etiqueta, con su nombre.', teoria: ['componente'] },
    { id: 'e-react-1', modo: 'error', titulo: 'Dos padres', pasos: ['App devuelve dos elementos sueltos y por eso falla.', 'Envuélvelos en un solo padre.'], codigo: 'export default function App() {\n  return (\n    <h1>Pan del día</h1>\n    <p>Desde las 7</p>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'h1', texto: 'Pan del día' }, { tipo: 'react', selector: 'p', texto: 'Desde las 7' }], pista: 'Sirve un div o un fragmento: <> y </>.', teoria: ['un-padre'] },
  ],
  'react-props': [
    { id: 'h-react-2', modo: 'hueco', titulo: 'Usa la prop', pasos: ['Completa el hueco para que se lea el nombre que llega por props.'], codigo: 'function Saludo({ nombre }) {\n  return <p>Hola ___</p>\n}\n\nexport default function App() {\n  return <Saludo nombre="Lucía" />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Hola Lucía' }, { tipo: 'react', componente: 'Saludo', props: { nombre: 'Ana' }, selector: 'p', texto: 'Hola Ana' }], pista: 'La variable va entre llaves.', teoria: ['props'] },
    { id: 'e-react-2', modo: 'error', titulo: 'El precio no llega', pasos: ['La tarjeta dice solo «€»: el precio no aparece.', 'Compara el nombre de la prop donde se pasa y donde se recibe.'], codigo: 'function Tarjeta({ precio }) {\n  return <p>{precio} €</p>\n}\n\nexport default function App() {\n  return <Tarjeta importe={12} />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: '12 €' }], pista: 'Se tiene que llamar igual en los dos sitios.', teoria: ['props'] },
  ],
  'react-eventos': [
    { id: 'h-react-3', modo: 'hueco', titulo: 'Al pulsar', pasos: ['Completa el hueco con la prop que se activa al pulsar el botón.'], codigo: 'export default function App() {\n  return <button ___={() => console.log("¡Ding dong!")}>Llamar</button>\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Llamar' }, { tipo: 'consola', espera: ['¡Ding dong!'] }], pista: 'on + Click, con la C en mayúscula.', teoria: ['onclick'] },
    { id: 'e-react-3', modo: 'error', titulo: 'Suena sin pulsar', pasos: ['El aviso sale en la consola nada más pintar la página, sin tocar el botón.', 'Haz que salga solo al pulsarlo.'], codigo: 'export default function App() {\n  const avisar = () => console.log("Pedido enviado")\n  return <button onClick={avisar()}>Enviar</button>\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'button', texto: 'Enviar' }, { tipo: 'consola', espera: [], objetivo: 'Sin pulsar, la consola está vacía' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Enviar' }, { tipo: 'consola', espera: ['Pedido enviado'] }], pista: 'Los paréntesis llaman a la función en ese momento.', teoria: ['onclick'] },
  ],
  'react-usestate': [
    { id: 'h-react-4', modo: 'hueco', titulo: 'Cambia el estado', pasos: ['Completa el hueco para que cada clic sume un like.'], codigo: HOOK + 'export default function App() {\n  const [likes, setLikes] = useState(0)\n  return <button onClick={() => ___(likes + 1)}>❤ {likes}</button>\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }, { click: 'button' }], selector: 'button', texto: '❤ 2' }], pista: 'Es la función que te da useState para cambiar el valor.', teoria: ['usestate'] },
    { id: 'e-react-4', modo: 'error', titulo: 'El contador dormido', pasos: ['Pulsas y el número no cambia.', 'El estado no se cambia así: usa su función.'], codigo: HOOK + 'export default function App() {\n  let [panes, setPanes] = useState(0)\n  return <button onClick={() => { panes = panes + 1 }}>Panes: {panes}</button>\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Panes: 1' }], pista: 'React solo repinta si usas setPanes.', teoria: ['usestate'] },
  ],
  'react-condicional': [
    { id: 'h-react-5', modo: 'hueco', titulo: 'Esto o aquello', pasos: ['Completa el hueco para que diga «Agotado» cuando no hay stock.'], codigo: 'function Stock({ cantidad }) {\n  return <p>{cantidad > 0 ? "Disponible" : ___}</p>\n}\n\nexport default function App() {\n  return <Stock cantidad={0} />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Agotado' }, { tipo: 'react', componente: 'Stock', props: { cantidad: 3 }, selector: 'p', texto: 'Disponible' }], pista: 'Es un texto: lleva comillas.', teoria: ['condicional'] },
    { id: 'e-react-5', modo: 'error', titulo: 'Un 0 que sobra', pasos: ['Con la cesta vacía, en la pantalla aparece un 0 suelto.', 'Arregla la condición para que solo pinte el p cuando haya productos.'], codigo: 'function Cesta({ productos }) {\n  return <div>{productos && <p>Tienes {productos} productos</p>}</div>\n}\n\nexport default function App() {\n  return <Cesta productos={0} />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'div', texto: '', objetivo: 'Con 0 productos no se pinta nada', mal: 'Todavía se ve algo con la cesta vacía' }, { tipo: 'react', componente: 'Cesta', props: { productos: 2 }, selector: 'p', texto: 'Tienes 2 productos' }], pista: 'Pregunta si productos es mayor que 0.', teoria: ['condicional'] },
  ],
  'react-map': [
    { id: 'h-react-6', modo: 'hueco', titulo: 'Un li por pan', pasos: ['Completa el hueco con el método que recorre la lista y devuelve un li por cada pan.'], codigo: 'const panes = ["Barra", "Chapata"]\n\nexport default function App() {\n  return (\n    <ul>\n      {panes.___((pan) => <li key={pan}>{pan}</li>)}\n    </ul>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'li', cantidad: 2 }, { tipo: 'react', selector: 'li:last-child', texto: 'Chapata' }], pista: 'El que transforma cada elemento: 3 letras.', teoria: ['map-jsx'] },
    { id: 'e-react-6', modo: 'error', titulo: 'React se queja', pasos: ['La lista se ve bien, pero React avisa: falta un identificador en cada li.', 'Añádeselo con el id del libro.'], codigo: 'const libros = [\n  { id: 1, titulo: "Dune" },\n  { id: 2, titulo: "Momo" },\n]\n\nexport default function App() {\n  return (\n    <ul>\n      {libros.map((l) => <li>{l.titulo}</li>)}\n    </ul>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'li', cantidad: 2 }, { tipo: 'sinAvisoKey' }], pista: 'Es una prop de 3 letras: «llave», en inglés.', teoria: ['key'] },
  ],
  'react-filter': [
    { id: 'h-react-7', modo: 'hueco', titulo: 'Solo los baratos', pasos: ['Completa el hueco para quedarte con los que cuestan menos de 10.'], codigo: 'const productos = [\n  { id: 1, nombre: "Pan", precio: 1 },\n  { id: 2, nombre: "Jamón", precio: 40 },\n]\n\nexport default function App() {\n  const baratos = productos.___((p) => p.precio < 10)\n  return (\n    <ul>\n      {baratos.map((p) => <li key={p.id}>{p.nombre}</li>)}\n    </ul>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'li', cantidad: 1 }, { tipo: 'react', selector: 'li', texto: 'Pan' }], pista: 'Es «filtrar», en inglés.', teoria: ['filter-jsx'] },
    { id: 'e-react-7', modo: 'error', titulo: 'La suma se para', pasos: ['Con el carrito vacío, reduce da error.', 'Dale el valor con el que empieza la suma.'], codigo: 'function Total({ precios }) {\n  const total = precios.reduce((acc, p) => acc + p)\n  return <p>Total: {total} €</p>\n}\n\nexport default function App() {\n  return <Total precios={[]} />\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Total: 0 €' }, { tipo: 'react', componente: 'Total', props: { precios: [10, 5] }, selector: 'p', texto: 'Total: 15 €' }], pista: 'Va después de la función, separado por una coma.', teoria: ['reduce'] },
  ],
  'react-inputs': [
    { id: 'h-react-8', modo: 'hueco', titulo: 'Lo que se escribe', pasos: ['Completa el hueco para guardar en el estado lo que se escribe en el campo.'], codigo: HOOK + 'export default function App() {\n  const [ciudad, setCiudad] = useState("")\n  return (\n    <>\n      <input value={ciudad} onChange={(e) => setCiudad(e.target.___)} />\n      <p>{ciudad}</p>\n    </>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ escribir: 'León', en: 'input' }], selector: 'p', texto: 'León' }], pista: 'Es la misma palabra que la prop del input.', teoria: ['input-controlado'] },
    { id: 'e-react-8', modo: 'error', titulo: 'No deja escribir', pasos: ['El campo está bloqueado: escribes y no pasa nada.', 'Le falta la prop que actualiza el estado con cada tecla.'], codigo: HOOK + 'export default function App() {\n  const [color, setColor] = useState("")\n  return (\n    <>\n      <input value={color} />\n      <p>Elegiste {color}</p>\n    </>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ escribir: 'verde', en: 'input' }], selector: 'p', texto: 'Elegiste verde' }], pista: 'value siempre va con onChange.', teoria: ['input-controlado'] },
  ],
  'react-efectos': [
    { id: 'h-react-9', modo: 'hueco', titulo: '¿Cuándo se repite?', pasos: ['Completa el hueco para que el título cambie cada vez que cambie avisos.'], codigo: 'import { useEffect, useState } from "react"\n\nexport default function App() {\n  const [avisos, setAvisos] = useState(0)\n  useEffect(() => {\n    document.title = `Avisos: ${avisos}`\n  }, [___])\n  return <button onClick={() => setAvisos(avisos + 1)}>Nuevo aviso</button>\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'title', texto: 'Avisos: 1' }], pista: 'En esa lista va el dato que vigila.', teoria: ['useeffect'] },
    { id: 'e-react-9', modo: 'error', titulo: 'Solo la primera vez', pasos: ['El título dice «Nota: 5», pero no cambia al pulsar.', 'Arregla la lista del final de useEffect.'], codigo: 'import { useEffect, useState } from "react"\n\nexport default function App() {\n  const [nota, setNota] = useState(5)\n  useEffect(() => {\n    document.title = `Nota: ${nota}`\n  }, [])\n  return <button onClick={() => setNota(nota + 1)}>Subir nota</button>\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'title', texto: 'Nota: 5' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'title', texto: 'Nota: 6' }], pista: 'Con la lista vacía, solo se ejecuta una vez.', teoria: ['useeffect'] },
  ],
  'react-comunicar': [
    { id: 'h-react-10', modo: 'hueco', titulo: 'Llama al padre', pasos: ['Completa el hueco para que el botón llame a la función que le da su padre.'], codigo: HOOK + 'function BotonLike({ onLike }) {\n  return <button onClick={___}>Me gusta</button>\n}\n\nexport default function App() {\n  const [likes, setLikes] = useState(0)\n  return (\n    <>\n      <p>{likes}</p>\n      <BotonLike onLike={() => setLikes(likes + 1)} />\n    </>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'p', texto: '1' }], pista: 'Llega por props, y va sin paréntesis.', teoria: ['callback-props'] },
    { id: 'e-react-10', modo: 'error', titulo: 'El hijo sin noticias', pasos: ['Al pulsar, el padre no se entera.', 'App no le está pasando a BotonBorrar la función que necesita.'], codigo: HOOK + 'function BotonBorrar({ onBorrar }) {\n  return <button onClick={onBorrar}>Borrar</button>\n}\n\nexport default function App() {\n  const [borrado, setBorrado] = useState(false)\n  return (\n    <>\n      <p>{borrado ? "Borrado" : "Aquí sigo"}</p>\n      <BotonBorrar />\n    </>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Aquí sigo' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'p', texto: 'Borrado' }], pista: 'Pásale onBorrar con una arrow que cambie el estado.', teoria: ['callback-props'] },
  ],
  'react-usecontext': [
    { id: 'h-react-11', modo: 'hueco', titulo: 'Lee el contexto', pasos: ['Completa el hueco con el hook que lee el valor del contexto.'], codigo: 'import { createContext, useContext } from "react"\n\nconst IdiomaContext = createContext("es")\n\nfunction Cartel() {\n  const idioma = ___(IdiomaContext)\n  return <p>Idioma: {idioma}</p>\n}\n\nexport default function App() {\n  return (\n    <IdiomaContext.Provider value="en">\n      <Cartel />\n    </IdiomaContext.Provider>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Idioma: en' }], pista: 'Está importado arriba.', teoria: ['context-que'] },
    { id: 'e-react-11', modo: 'error', titulo: 'Fuera de la emisora', pasos: ['El cartel dice «Hola, invitado» y tendría que decir «Hola, Oscar».', 'Cartel está fuera del Provider: mételo dentro.'], codigo: 'import { createContext, useContext } from "react"\n\nconst UsuarioContext = createContext("invitado")\n\nfunction Cartel() {\n  return <p>Hola, {useContext(UsuarioContext)}</p>\n}\n\nexport default function App() {\n  return (\n    <>\n      <Cartel />\n      <UsuarioContext.Provider value="Oscar">\n        <hr />\n      </UsuarioContext.Provider>\n    </>\n  )\n}\n',
      comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Hola, Oscar' }], pista: 'Solo recibe el valor lo que está entre la etiqueta de apertura y la de cierre.', teoria: ['context-que'] },
  ],
}
