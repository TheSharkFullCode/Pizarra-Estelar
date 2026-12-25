// Otras respuestas correctas que tienen que aprobar y respuestas incorrectas que no.
export const TAMBIEN_VALEN: [string, string, string][] = [
  ["html-13", "el pie, antes de la imagen", "<figure>\n<figcaption>Mi profesor</figcaption>\n<img alt=\"Nova\" src=\"./nova.webp\">\n</figure>"],
  ["html-20", "el select dentro del label", "<label>Ciudad <select name='ciudad'><option>Madrid<option>León<option>Managua</select></label>"],
  ["html-24", "con source", "<video width=\"400\" controls=\"controls\"><source src=\"viaje.mp4\"></video>"],
  [
    "js-37",
    "llaves pegadas y al revés",
    "function resumen(o) {\n  const {ram,marca} = o\n  return `${marca} con ${ram} GB`\n}"
  ],
  [
    "html-04",
    "barra final",
    "<a href='https://developer.mozilla.org/' target='_blank'>MDN</a>"
  ],
  [
    "html-05",
    "input dentro del label",
    "<label>Nombre <input name=\"nombre\" required></label>"
  ],
  [
    "html-07",
    "botón con input submit",
    "<form>\n<input required><input required><input type=\"email\" required>\n<input type=\"checkbox\" name=\"seleccion\"> Opción 1\n<input type=\"checkbox\" name=\"seleccion\"> Opción 2\n<input type=\"checkbox\" name=\"seleccion\"> Opción 3\n<input type=\"submit\" value=\"Enviar\">\n</form>"
  ],
  [
    "js-38",
    "Object.assign",
    "const conDisco = (o) => Object.assign({}, o, { disco: \"1TB\" })"
  ],
  [
    "ctx-01",
    "comillas simples",
    "import { createContext } from 'react'\nexport const TemaContext = createContext('claro')"
  ],
  [
    "js-23",
    "arrow con llaves",
    "const doble = (x) => { return x + x }"
  ],
  ["js-02", "contador = contador + 1", "let contador = 0\ncontador = contador + 1\ncontador = contador + 1"],
  ["dom-01", "esperando a DOMContentLoaded", "document.addEventListener(\"DOMContentLoaded\", () => {\n  document.querySelector(\"#titulo\").textContent = \"Nuevo título\"\n})"],
  ["dom-03", "dentro de window.onload", "window.onload = () => {\n  document.querySelector(\"#btn\").addEventListener(\"click\", () => {\n    document.querySelector(\"#salida\").textContent += \"Hola Oscar\"\n  })\n}"],
  ["react-25", "con window.localStorage", "import { useEffect, useState } from \"react\"\nexport default function App() {\n  const [clientes, setClientes] = useState(() => Number(window.localStorage.getItem(\"clientes\")) || 0)\n  useEffect(() => {\n    window.localStorage.setItem(\"clientes\", clientes)\n  }, [clientes])\n  return (\n    <div>\n      <p>Clientes: {clientes}</p>\n      <button onClick={() => setClientes(clientes + 1)}>+1</button>\n    </div>\n  )\n}"],
  ["html-03", "texto en dos líneas", "<h2>\n  Sobre\n  mí\n</h2>\n<p>uno</p><p>dos</p>"]
]

export const NO_VALEN: [string, string, string][] = [
  ["html-08", "lista numerada", "<ol>\n<li>Pan</li>\n<li>Leche</li>\n<li>Huevos</li>\n</ol>"],
  ["html-10", "la segunda lista, fuera del li", "<ul>\n<li>Fruta</li>\n<ul>\n<li>Manzana</li>\n<li>Pera</li>\n</ul>\n</ul>"],
  ["html-12", "con px", "<img src=\"planeta.webp\" alt=\"Un planeta\" width=\"200px\" height=\"200px\">"],
  ["html-16", "sin thead", "<table>\n<tbody>\n<tr><th>Carrera</th><th>Euros</th></tr>\n</tbody>\n<tbody>\n<tr><td>Atocha</td><td>12</td></tr>\n<tr><td>Barajas</td><td>30</td></tr>\n</tbody>\n</table>"],
  ["html-21", "cada radio con su name", "<input type=\"radio\" name=\"turno\" value=\"manana\"> Mañana\n<input type=\"radio\" name=\"turno2\" value=\"tarde\"> Tarde"],
  ["html-25", "sin tipo", "<video controls>\n<source src=\"viaje.webm\">\n<source src=\"viaje.mp4\" type=\"video/mp4\">\n</video>"],
  [
    "css-05",
    "sin display flex",
    ".caja {\n  justify-content: center;\n  align-items: center;\n  height: 300px;\n}"
  ],
  [
    "css-06",
    "sin centrar en la página",
    ".panel {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 350px;\n  border: 1px solid red;\n}"
  ],
  [
    "css-06",
    "borde sin estilo",
    ".panel {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 350px;\n  border-color: red;\n  margin: 0 auto;\n}"
  ],
  [
    "html-07",
    "sin textos",
    "<form><input required><input required><input required><input type=\"checkbox\" name=\"seleccion\"><input type=\"checkbox\" name=\"seleccion\"><input type=\"checkbox\" name=\"seleccion\"><button>Enviar</button></form>"
  ],
  [
    "js-01",
    "vacío",
    "const nombre = \"\""
  ],
  [
    "js-02",
    "directo a 2",
    "let contador = 2"
  ],
  [
    "js-09",
    "sin ternario",
    "function estadoSaldo(s) {\n  const x = s?.a\n  if (s >= 0) return \"Positivo\"\n  return \"Déficit\"\n}"
  ],
  [
    "js-16",
    "3.5 mal",
    "function calificar(n) {\n  if (n < 0 || n > 10) return \"Nota no válida\"\n  if (n >= 9) return \"Sobresaliente\"\n  if (n >= 7) return \"Notable\"\n  if (n >= 6) return \"Bien\"\n  if (n >= 5) return \"Suficiente\"\n  if (n >= 4) return \"Insuficiente\"\n  return \"Muy deficiente\"\n}"
  ],
  [
    "js-19",
    "sin for…of",
    "const sumarGastos = (g) => g.reduce((a, x) => a + x, 0)\nconst profe = 1"
  ],
  [
    "js-25",
    "sin arrow",
    "function areaRectangulo(b, a) { return b * a }"
  ],
  [
    "js-41",
    "sin filter ni map",
    "const totalGastos = (ms) => ms.reduce((a, m) => m.tipo === \"expense\" ? a + m.amount : a, 0)"
  ],
  [
    "js-23",
    "bucle infinito",
    "while (true) {}"
  ],
  [
    "react-10",
    "bucle infinito",
    "import { useState } from \"react\"\nexport default function App() {\n  useState(0)\n  while (true) {}\n}"
  ],
  [
    "js-38",
    "cambia el original",
    "const conDisco = (o) => { o.disco = \"1TB\"; return { ...o } }"
  ],
  [
    "react-15",
    "sin key",
    "const dias = [\"Lunes\", \"Martes\", \"Miércoles\"]\nexport default function App() {\n  return <ul>{dias.map((d) => <li>{d}</li>)}</ul>\n}"
  ],
  [
    "react-22",
    "sin preventDefault",
    "import { useState } from \"react\"\nexport default function App() {\n  const [n, setN] = useState(\"\")\n  const [p, setP] = useState(false)\n  return (\n    <form onSubmit={() => setP(true)}>\n      <label htmlFor=\"nombre\">Nombre</label>\n      <input id=\"nombre\" value={n} onChange={(e) => setN(e.target.value)} />\n      <button>Pedir cita</button>\n      {p && <p>Cita pedida para {n}</p>}\n    </form>\n  )\n}"
  ],
  [
    "react-24",
    "no se actualiza",
    "import { useEffect, useState } from \"react\"\nexport default function App() {\n  const [clientes, setClientes] = useState(0)\n  useEffect(() => { document.title = `Clientes: ${clientes}` }, [])\n  return <button onClick={() => setClientes(clientes + 1)}>+1</button>\n}"
  ],
  [
    "ctx-01",
    "otro valor",
    "import { createContext } from \"react\"\nexport const TemaContext = createContext(\"oscuro\")"
  ],
  [
    "e-js-15",
    "a mano",
    "const fecha = new Date(2026, 11, 25)\nconst mes = 12"
  ],
  ["react-11", "-1 no hace nada", "import { useState } from \"react\"\nexport default function App() {\n  const [clientes, setClientes] = useState(0)\n  return (\n    <div>\n      <p>Clientes: {clientes}</p>\n      <button onClick={() => setClientes(clientes + 1)}>+1</button>\n      <button >-1</button>\n      <button onClick={() => setClientes(0)}>Reiniciar</button>\n    </div>\n  )\n}"],
  ["html-07", "el botón dice otra cosa", "<form>\n<input name=\"nombre\" required>\n<input name=\"apellido\" required>\n<input type=\"email\" name=\"correo\" required>\n<input type=\"checkbox\" name=\"seleccion\"> Opción 1\n<input type=\"checkbox\" name=\"seleccion\"> Opción 2\n<input type=\"checkbox\" name=\"seleccion\"> Opción 3\n<button>Cancelar</button>\n</form>"]
]
