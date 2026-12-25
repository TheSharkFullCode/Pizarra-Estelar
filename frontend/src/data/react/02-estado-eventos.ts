import type { Modulo } from '../../types/temario'

export const reactEstado: Modulo = {
  id: 'react-estado', numero: '02', titulo: 'Botones, eventos y useState', emoji: '🔘',
  descripcion: 'Que la página reaccione: clics, estado que cambia y mostrar u ocultar cosas.',
  temas: [
    {
      id: 'react-eventos',
      titulo: 'Botones y eventos',
      ejemploInicial: ['function Timbre() {', '  const sonar = () => console.log("¡Ding dong!")', '  return <button onClick={sonar}>Llamar</button>', '}'],
      teoria: [
        { id: 'onclick', titulo: '¿Cómo reacciono a un clic?', que: 'Con la prop onClick (camelCase) y una función entre llaves.', sintaxis: '<button onClick={guardar}>Guardar</button>\n<button onClick={() => borrar(id)}>Borrar</button>', errorTipico: 'onClick={guardar()} la ejecuta al pintar. Sin paréntesis, o con una arrow.' },
      ],
      ejercicios: [
        { id: 'react-09', nivel: 1, lenguaje: 'react', codigoInicial: 'export default function App() {\n  return (\n    \n  )\n}\n', enunciado: 'Crea un button "Saludar" que, al pulsarlo, haga console.log("Hola desde la peluquería").', pistas: ['onClick={() => console.log(…)}'],
          comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Saludar' }, { tipo: 'consola', espera: ['Hola desde la peluquería'] }],
          ejemploProfesor: ['<button onClick={() => console.log("Pedido enviado")}>', '  Enviar', '</button>'], teoriaIds: ['onclick'] },
      ],
    },
    {
      id: 'react-usestate',
      titulo: 'useState: datos que cambian',
      ejemploInicial: ['import { useState } from "react"', '', 'function Likes() {', '  const [likes, setLikes] = useState(0)', '  return <button onClick={() => setLikes(likes + 1)}>❤ {likes}</button>', '}'],
      teoria: [
        { id: 'usestate', titulo: '¿Qué es useState?', que: 'Guarda un dato que puede cambiar. Te da el valor y una función para cambiarlo. Al cambiarlo, React vuelve a pintar.', sintaxis: 'const [cuenta, setCuenta] = useState(0)\nsetCuenta(cuenta + 1)', errorTipico: '`cuenta++` no funciona: hay que usar setCuenta.' },
        { id: 'setter-prev', titulo: '¿Qué es setX(prev => …)?', que: 'La forma segura de calcular el nuevo valor a partir del anterior.', sintaxis: 'setCuenta((prev) => prev + 1)' },
        { id: 'estado-booleano', titulo: '¿Cómo alterno sí/no?', que: 'Un estado true/false y `!` para darle la vuelta.', sintaxis: 'const [abierto, setAbierto] = useState(false)\nsetAbierto(!abierto)' },
      ],
      ejercicios: [
        { id: 'react-10', nivel: 1, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  \n}\n', enunciado: 'Contador de clientes: un p con "Clientes: N" y un button "+1" que sume uno.', pistas: ['useState(0)', 'setClientes(clientes + 1)'],
          comprobaciones: [{ tipo: 'usa', que: 'useState' }, { tipo: 'react', selector: 'p', texto: 'Clientes: 0' }, { tipo: 'react', acciones: [{ click: 'button' }, { click: 'button' }], selector: 'p', texto: 'Clientes: 2' }],
          ejemploProfesor: ['const [panes, setPanes] = useState(10)', '<button onClick={() => setPanes(panes - 1)}>Vender</button>', '<p>Quedan: {panes}</p>'], teoriaIds: ['usestate'], origen: 'Ejemplos de botones' },
        { id: 'react-11', nivel: 2, lenguaje: 'react', enunciado: 'Añade al contador un button "-1" y otro "Reiniciar" que lo deja a 0. El contador nunca baja de 0. Orden de los botones: +1, -1, Reiniciar.', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  const [clientes, setClientes] = useState(0)\n  return (\n    <div>\n      <p>Clientes: {clientes}</p>\n      <button onClick={() => setClientes(clientes + 1)}>+1</button>\n    </div>\n  )\n}\n',pistas: ['Math.max(0, …) o un if.', 'Tres botones, tres funciones.'],
          comprobaciones: [{ tipo: 'react', acciones: [{ click: 'button:nth-of-type(1)' }, { click: 'button:nth-of-type(1)' }, { click: 'button:nth-of-type(2)' }], selector: 'p', texto: 'Clientes: 1', objetivo: 'Si pulsas +1 dos veces y luego -1: un p dice «Clientes: 1»' }, { tipo: 'react', acciones: [{ click: 'button:nth-of-type(2)' }], selector: 'p', texto: 'Clientes: 0', objetivo: 'Con 0 clientes, -1 no baja más' }, { tipo: 'react', acciones: [{ click: 'button:nth-of-type(1)' }, { click: 'button:nth-of-type(1)' }, { click: 'button:nth-of-type(3)' }], selector: 'p', texto: 'Clientes: 0', objetivo: 'Reiniciar vuelve a poner 0' }],
          ejemploProfesor: ['const vender = () => setPanes((p) => Math.max(0, p - 1))', 'const reponer = () => setPanes(10)'], teoriaIds: ['setter-prev'] },
        { id: 'react-12', nivel: 2, lenguaje: 'react', codigoInicial: 'import { useState } from "react"\n\nexport default function App() {\n  \n}\n', enunciado: 'Un button "Ver horario" que al pulsarlo muestra un p "Lunes a sábado, 9 a 20" y cambia su texto a "Ocultar horario". Otro clic lo oculta.', pistas: ['useState(false)', '{abierto && <p>…</p>}', 'Texto del botón con un ternario.'],
          comprobaciones: [{ tipo: 'react', selector: 'p', cantidad: 0 }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'p', texto: 'Lunes a sábado, 9 a 20' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Ocultar horario' }, { tipo: 'react', acciones: [{ click: 'button' }, { click: 'button' }], selector: 'p', cantidad: 0 }],
          ejemploProfesor: ['const [verMenu, setVerMenu] = useState(false)', '<button onClick={() => setVerMenu(!verMenu)}>', '  {verMenu ? "Cerrar" : "Menú"}', '</button>', '{verMenu && <ul>…</ul>}'], teoriaIds: ['estado-booleano', 'condicional'] },
      ],
    },
    {
      id: 'react-condicional',
      titulo: 'Mostrar según condiciones',
      ejemploInicial: ['{stock > 0 ? <p>Disponible</p> : <p>Agotado</p>}', '{esNuevo && <span>NUEVO</span>}'],
      teoria: [
        { id: 'condicional', titulo: '¿Cómo muestro algo solo a veces?', que: 'Con `&&` si es "esto o nada", y con el ternario si es "esto o aquello".', sintaxis: '{logueado && <p>Bienvenido</p>}\n{abierto ? <p>Abierto</p> : <p>Cerrado</p>}' },
        { id: 'clase-dinamica', titulo: '¿Cómo cambio una clase según el estado?', que: 'Calcula el className con un ternario o un template literal.', sintaxis: '<li className={hecha ? "hecha" : ""}>…</li>' },
      ],
      ejercicios: [
        { id: 'react-13', nivel: 1, lenguaje: 'react', enunciado: 'Crea Estado con la prop abierto (true/false). Si es true pinta un p "Abierto", si no, "Cerrado".', pistas: ['Ternario dentro del JSX.'],
          comprobaciones: [{ tipo: 'react', componente: 'Estado', props: { abierto: true }, selector: 'p', texto: 'Abierto' }, { tipo: 'react', componente: 'Estado', props: { abierto: false }, selector: 'p', texto: 'Cerrado' }],
          ejemploProfesor: ['function Stock({ cantidad }) {', '  return <p>{cantidad > 0 ? "Hay" : "Agotado"}</p>', '}'], teoriaIds: ['condicional'] },
        { id: 'react-14', nivel: 2, lenguaje: 'react', enunciado: 'Crea Oferta con la prop descuento. Pinta un h3 "Corte" y, solo si descuento es mayor que 0, un span con className "oferta" y el texto "-{descuento}%".', pistas: ['{descuento > 0 && <span …>}'],
          comprobaciones: [{ tipo: 'react', componente: 'Oferta', props: { descuento: 20 }, selector: 'span.oferta', texto: '-20%' }, { tipo: 'react', componente: 'Oferta', props: { descuento: 0 }, selector: 'span.oferta', cantidad: 0 }],
          ejemploProfesor: ['{esVip && <span className="vip">VIP</span>}'], teoriaIds: ['condicional', 'clase-dinamica'] },
      ],
    },
  ],
}
