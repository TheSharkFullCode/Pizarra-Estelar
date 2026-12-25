// Misiones que parten de un código: qué se cambia (de esto, a esto) o con qué se rellena el hueco.
export const CAMBIOS: Record<string, [string, string][]> = {
  "ctx-02": [
    [
      "  return children\n",
      "  const [tema, setTema] = useState(\"claro\")\n  const alternar = () => setTema((t) => (t === \"claro\" ? \"oscuro\" : \"claro\"))\n  return <TemaContext.Provider value={{ tema, alternar }}>{children}</TemaContext.Provider>\n"
    ]
  ],
  "ctx-03": [
    [
      "export default function App",
      "const useTema = () => useContext(TemaContext)\n\nfunction BotonTema() {\n  const { tema, alternar } = useTema()\n  return <button onClick={alternar}>Tema: {tema}</button>\n}\n\nexport default function App"
    ]
  ],
  "ctx-04": [
    [
      "  return (\n    <main>",
      "  const { tema } = useTema()\n  return (\n    <main className={tema}>"
    ]
  ],
  "pelu-07": [
    [
      "      <p className=\"total\">",
      "      {visibles.length === 0 && <p className=\"vacio\">No hay servicios por ese precio</p>}\n      <p className=\"reservas\">Reservas: {reservas.length}</p>\n      <button className=\"vaciar\" onClick={() => setReservas([])}>Vaciar</button>\n      <p className=\"total\">"
    ]
  ],
  "todo-11": [
    [
      "import { useState }",
      "import { useEffect, useState }"
    ],
    [
      "useState([\n    { id: 1, texto: \"Comprar pan\", hecha: false },\n    { id: 2, texto: \"Estudiar React\", hecha: false },\n  ])",
      "useState(() => JSON.parse(localStorage.getItem(\"tareas\")) ?? [\n    { id: 1, texto: \"Comprar pan\", hecha: false },\n    { id: 2, texto: \"Estudiar React\", hecha: false },\n  ])\n  useEffect(() => {\n    localStorage.setItem(\"tareas\", JSON.stringify(tareas))\n  }, [tareas])"
    ]
  ],
  "e-html-4": [["<ul>", "<ol>"], ["</ul>", "</ol>"]],
  "e-html-5": [["atl", "alt"]],
  "e-html-6": [["<p>2 €</p>", "<td>2 €</td>"]],
  "e-html-7": [["<main>\n  <p>León, 2026</p>\n</main>", "<footer>\n  <p>León, 2026</p>\n</footer>"]],
  "e-html-8": [["<input id=\"mensaje\" name=\"mensaje\">", "<textarea id=\"mensaje\" name=\"mensaje\"></textarea>"]],
  "e-html-9": [["scr", "src"]],
  "e-html-1": [
    [
      "Recetas",
      "Recetas</title>"
    ]
  ],
  "e-html-2": [
    [
      "<p>Mis recetas</p>",
      "<h2>Mis recetas</h2>"
    ]
  ],
  "e-html-3": [
    [
      "type=\"text\"",
      "type=\"password\""
    ]
  ],
  "e-css-1": [
    [
      "purple",
      "purple;"
    ]
  ],
  "e-css-2": [
    [
      ".zona {",
      ".zona {\n  display: flex;"
    ]
  ],
  "e-js-1": [
    [
      "const",
      "let"
    ]
  ],
  "e-js-2": [
    [
      "\"5\"",
      "5"
    ]
  ],
  "e-js-3": [
    [
      "==",
      "==="
    ]
  ],
  "e-js-4": [
    [
      "pan + leche",
      "Number(pan) + Number(leche)"
    ]
  ],
  "e-js-5": [
    [
      ">",
      ">="
    ]
  ],
  "e-js-6": [
    [
      "console.log(n)",
      "console.log(n)\n  n++"
    ]
  ],
  "e-js-7": [
    [
      "console.log(n * 4)",
      "return n * 4"
    ]
  ],
  "e-js-8": [
    [
      "||",
      "&&"
    ]
  ],
  "e-js-9": [
    [
      "frutas.length",
      "frutas.length - 1"
    ]
  ],
  "e-js-10": [
    [
      "toSorted()",
      "toSorted((a, b) => a - b)"
    ]
  ],
  "e-js-11": [
    [
      "= original",
      "= { ...original }"
    ]
  ],
  "e-js-12": [
    [
      ".map",
      ".filter"
    ]
  ],
  "e-js-13": [
    [
      "grito.toUpperCase",
      "grito = grito.toUpperCase"
    ]
  ],
  "e-js-14": [
    [
      "min",
      "max"
    ]
  ],
  "e-js-15": [
    [
      "getMonth()",
      "getMonth() + 1"
    ]
  ],
  "e-dom-1": [
    [
      "(\"salida\")",
      "(\"#salida\")"
    ]
  ],
  "e-dom-2": [
    [
      "avisar())",
      "avisar)"
    ]
  ],
  "e-dom-3": [
    [
      ".value\n",
      "\n"
    ],
    [
      "ciudad ===",
      "ciudad.value ==="
    ]
  ],
  "e-react-1": [
    [
      "(\n    <h1>",
      "(\n    <>\n    <h1>"
    ],
    [
      "7</p>",
      "7</p>\n    </>"
    ]
  ],
  "e-react-2": [
    [
      "importe",
      "precio"
    ]
  ],
  "e-react-3": [
    [
      "avisar()}",
      "avisar}"
    ]
  ],
  "e-react-4": [
    [
      "{ panes = panes + 1 }",
      "setPanes(panes + 1)"
    ]
  ],
  "e-react-5": [
    [
      "productos &&",
      "productos > 0 &&"
    ]
  ],
  "e-react-6": [
    [
      "<li>",
      "<li key={l.id}>"
    ]
  ],
  "e-react-7": [
    [
      "acc + p)",
      "acc + p, 0)"
    ]
  ],
  "e-react-8": [
    [
      "value={color}",
      "value={color} onChange={(e) => setColor(e.target.value)}"
    ]
  ],
  "e-react-9": [
    [
      "[])",
      "[nota])"
    ]
  ],
  "e-react-10": [
    [
      "<BotonBorrar />",
      "<BotonBorrar onBorrar={() => setBorrado(true)} />"
    ]
  ],
  "e-react-11": [
    [
      "      <Cartel />\n",
      ""
    ],
    [
      "<hr />",
      "<Cartel />"
    ]
  ]
}

export const HUECOS: Record<string, string> = {
  "h-html-1": "body",
  "h-html-4": "li",
  "h-html-5": "src",
  "h-html-6": "th",
  "h-html-7": "header",
  "h-html-8": "option",
  "h-html-9": "controls",
  "h-html-2": "href",
  "h-html-3": "calle",
  "h-css-1": ".aviso",
  "h-css-2": "column",
  "h-js-1": "let",
  "h-js-2": "${ciudad}",
  "h-js-3": "**",
  "h-js-4": "round",
  "h-js-5": "else",
  "h-js-6": "4",
  "h-js-7": "return",
  "h-js-8": "length",
  "h-js-9": "0",
  "h-js-10": "b - a",
  "h-js-11": "nombre",
  "h-js-12": "map",
  "h-js-13": "trim",
  "h-js-14": "floor",
  "h-js-15": "getFullYear",
  "h-dom-1": "#titulo",
  "h-dom-2": "click",
  "h-dom-3": "preventDefault",
  "h-react-1": "Logo",
  "h-react-2": "{nombre}",
  "h-react-3": "onClick",
  "h-react-4": "setLikes",
  "h-react-5": "\"Agotado\"",
  "h-react-6": "map",
  "h-react-7": "filter",
  "h-react-8": "value",
  "h-react-9": "avisos",
  "h-react-10": "onLike",
  "h-react-11": "useContext"
}
