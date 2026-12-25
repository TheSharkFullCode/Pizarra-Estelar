import type { Modulo } from '../../types/temario'

const conContexto = `import { createContext, useContext, useState } from "react"

const TemaContext = createContext({ tema: "claro", alternar: () => {} })
`

const proveedor = `
function TemaProvider({ children }) {
  const [tema, setTema] = useState("claro")
  const alternar = () => setTema(tema === "claro" ? "oscuro" : "claro")
  return <TemaContext.Provider value={{ tema, alternar }}>{children}</TemaContext.Provider>
}
`

const cartel = `
function Cartel() {
  const { tema, alternar } = useContext(TemaContext)
  return (
    <div>
      <p>Tema: {tema}</p>
      <button onClick={alternar}>Cambiar</button>
    </div>
  )
}

export default function App() {
  return (
    <TemaProvider>
      <Cartel />
    </TemaProvider>
  )
}
`

export const reactContext: Modulo = {
  id: 'react-context', numero: '05', titulo: 'useContext: compartir datos sin pasar props', emoji: '🌐',
  descripcion: 'Un dato que necesitan muchos componentes (tema, usuario, carrito) sin pasarlo de padre a hijo a nieto.',
  temas: [
    {
      id: 'react-usecontext',
      titulo: 'Crear y usar un contexto',
      ejemploInicial: [
        '// 1. Crear el contexto',
        'const IdiomaContext = createContext("es")',
        '',
        '// 2. Darlo desde arriba',
        '<IdiomaContext.Provider value={idioma}>',
        '  <App />',
        '</IdiomaContext.Provider>',
        '',
        '// 3. Leerlo donde haga falta',
        'const idioma = useContext(IdiomaContext)',
      ],
      teoria: [
        { id: 'context-que', titulo: '¿Qué es un contexto?', que: 'Una "emisora" de datos. El Provider emite un valor y cualquier componente de dentro lo recibe con useContext, sin pasarlo por props.', sintaxis: 'const TemaContext = createContext("claro")\n<TemaContext.Provider value={tema}>…</TemaContext.Provider>\nconst tema = useContext(TemaContext)', errorTipico: 'Si usas useContext fuera del Provider, recibes el valor por defecto de createContext.' },
        { id: 'context-cuando', titulo: '¿Cuándo uso un contexto?', que: 'Cuando el mismo dato lo necesitan componentes lejanos: tema, usuario conectado, idioma o carrito. Para pasar un dato a un hijo directo, sigue usando props.', sintaxis: '// props: padre → hijo\n// contexto: arriba → cualquier nivel de abajo' },
        { id: 'context-hook', titulo: '¿Por qué un hook propio useTema?', que: 'Esconde el useContext y el nombre del contexto. Los componentes solo llaman a useTema() y es más fácil de cambiar.', sintaxis: 'export function useTema() {\n  return useContext(TemaContext)\n}' },
      ],
      ejercicios: [
        { id: 'ctx-01', nivel: 1, lenguaje: 'react', archivo: 'src/context/TemaContext.jsx', enunciado: 'Crea el contexto TemaContext con el valor por defecto "claro" y expórtalo.', pistas: ['Lo que va entre los paréntesis de createContext es el valor por defecto.'],
          comprobaciones: [{ tipo: 'existeVariable', nombre: 'TemaContext', objetivo: 'Existe TemaContext' }, { tipo: 'usa', que: 'createContext("claro")', objetivo: 'Es un contexto y su valor por defecto es "claro"', mal: 'TemaContext tiene que salir de createContext con "claro" como valor por defecto' }, { tipo: 'usa', que: 'export const TemaContext', objetivo: 'Está exportado', mal: 'Falta exportar TemaContext' }],
          ejemploProfesor: ['import { createContext } from "react"', '', 'export const IdiomaContext = createContext("es")'], teoriaIds: ['context-que'] },
        { id: 'ctx-02', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', enunciado: 'Completa TemaProvider para que reparta { tema, alternar }.', codigoInicial: conContexto + `
function TemaProvider({ children }) {
  return children
}
` + cartel,
          pistas: ['Un useState para el tema y una función que lo cambie.', 'Devuelve el Provider con value={{ … }} y children dentro.'],
          comprobaciones: [{ tipo: 'react', selector: 'p', texto: 'Tema: claro' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'p', texto: 'Tema: oscuro' }, { tipo: 'react', acciones: [{ click: 'button' }, { click: 'button' }], selector: 'p', texto: 'Tema: claro' }],
          ejemploProfesor: ['export function IdiomaProvider({ children }) {', '  const [idioma, setIdioma] = useState("es")', '  const cambiar = () => setIdioma((i) => (i === "es" ? "en" : "es"))', '  return (', '    <IdiomaContext.Provider value={{ idioma, cambiar }}>', '      {children}', '    </IdiomaContext.Provider>', '  )', '}'], teoriaIds: ['context-que', 'usestate', 'children'] },
        { id: 'ctx-03', nivel: 2, lenguaje: 'react', archivo: 'src/App.jsx', enunciado: 'Crea el hook useTema y el componente BotonTema, sin props.', codigoInicial: conContexto + proveedor + `

export default function App() {
  return (
    <TemaProvider>
      <BotonTema />
    </TemaProvider>
  )
}
`,
          pistas: ['Un hook propio es una función que empieza por use y devuelve algo.', 'BotonTema saca tema y alternar de useTema().'],
          comprobaciones: [{ tipo: 'existeVariable', nombre: 'useTema', objetivo: 'Existe el hook useTema', mal: 'Falta el hook useTema' }, { tipo: 'react', selector: 'button', texto: 'Tema: claro' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'button', texto: 'Tema: oscuro' }],
          ejemploProfesor: ['function SelectorIdioma() {', '  const { idioma, cambiar } = useIdioma()', '  return <button onClick={cambiar}>Idioma: {idioma}</button>', '}'], teoriaIds: ['context-hook', 'onclick'] },
        { id: 'ctx-04', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx', enunciado: 'Reto: que toda la página cambie de colores con el tema.', codigoInicial: conContexto + proveedor + `
const useTema = () => useContext(TemaContext)

function BotonTema() {
  const { tema, alternar } = useTema()
  return <button onClick={alternar}>Tema: {tema}</button>
}

function Pagina() {
  return (
    <main>
      <h1>Mi web</h1>
      <BotonTema />
    </main>
  )
}

export default function App() {
  return (
    <TemaProvider>
      <Pagina />
    </TemaProvider>
  )
}
`,
          pistas: ['Los estilos de .claro y .oscuro ya están puestos: solo falta la clase.', 'className también acepta una variable entre llaves.'],
          comprobaciones: [{ tipo: 'react', selector: 'main', clase: 'claro' }, { tipo: 'react', acciones: [{ click: 'button' }], selector: 'main', clase: 'oscuro' }],
          ejemploProfesor: ['const { idioma } = useIdioma()', 'return <article lang={idioma}>…</article>'], teoriaIds: ['context-hook', 'clase-dinamica'] },
      ],
    },
  ],
}
