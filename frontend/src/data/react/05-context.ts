import type { Modulo } from '../../types/temario'

// Módulo en Modo Taller: el profesor enseña y el alumno lo construye en su propio proyecto.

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
        { id: 'ctx-01', nivel: 1, lenguaje: 'react', archivo: 'src/context/TemaContext.jsx',
          enunciado: 'Crea el contexto TemaContext con el valor por defecto "claro" y expórtalo.',
          pasosTaller: ['Crea la carpeta src/context y el archivo TemaContext.jsx', 'Importa createContext de "react"', 'Crea TemaContext con el valor por defecto "claro"', 'Expórtalo con export'],
          pistas: ['createContext("claro")'],
          comprobaciones: [{ tipo: 'usa', que: 'createContext' }],
          ejemploProfesor: ['import { createContext } from "react"', '', 'export const IdiomaContext = createContext("es")'], teoriaIds: ['context-que'] },
        { id: 'ctx-02', nivel: 2, lenguaje: 'react', archivo: 'src/context/TemaContext.jsx',
          enunciado: 'Crea TemaProvider: guarda el tema en un useState, una función alternar para cambiarlo y reparte { tema, alternar } con el Provider. Envuelve App con él en main.jsx.',
          pasosTaller: ['TemaProvider recibe children', 'Dentro, useState("claro") para el tema', 'Una función alternar que cambia entre "claro" y "oscuro"', 'Devuelve <TemaContext.Provider value={{ tema, alternar }}>{children}</TemaContext.Provider>', 'En main.jsx, <App /> va dentro de <TemaProvider>'],
          pistas: ['setTema((t) => (t === "claro" ? "oscuro" : "claro"))'],
          comprobaciones: [{ tipo: 'usa', que: 'Provider' }],
          ejemploProfesor: ['export function IdiomaProvider({ children }) {', '  const [idioma, setIdioma] = useState("es")', '  const cambiar = () => setIdioma((i) => (i === "es" ? "en" : "es"))', '  return (', '    <IdiomaContext.Provider value={{ idioma, cambiar }}>', '      {children}', '    </IdiomaContext.Provider>', '  )', '}'], teoriaIds: ['context-que', 'usestate', 'children'] },
        { id: 'ctx-03', nivel: 2, lenguaje: 'react', archivo: 'src/components/BotonTema.jsx',
          enunciado: 'Crea el hook useTema y úsalo en BotonTema: un botón que muestra el tema actual y lo alterna al pulsarlo, sin recibir props.',
          pasosTaller: ['En TemaContext.jsx exporta function useTema() { return useContext(TemaContext) }', 'Crea BotonTema.jsx', 'Dentro, const { tema, alternar } = useTema()', 'El botón muestra «Tema: claro» u «oscuro» y llama a alternar', 'Pon <BotonTema /> en App y comprueba que cambia al pulsarlo'],
          pistas: ['BotonTema no recibe nada por props: todo sale de useTema().'],
          comprobaciones: [{ tipo: 'usa', que: 'useContext' }],
          ejemploProfesor: ['function SelectorIdioma() {', '  const { idioma, cambiar } = useIdioma()', '  return <button onClick={cambiar}>Idioma: {idioma}</button>', '}'], teoriaIds: ['context-hook', 'onclick'] },
        { id: 'ctx-04', nivel: 3, lenguaje: 'react', archivo: 'src/App.jsx',
          enunciado: 'Reto: que toda la página cambie de colores con el tema. Usa el tema del contexto en App para poner la clase "claro" u "oscuro" en el main y dale estilos en App.css.',
          pasosTaller: ['En App, lee el tema con useTema()', '<main className={tema}>', 'En App.css, .claro y .oscuro con su fondo y color de texto', 'Pulsa BotonTema y toda la página cambia'],
          pistas: ['className={tema} pone directamente "claro" u "oscuro".'],
          comprobaciones: [{ tipo: 'usa', que: 'className' }],
          ejemploProfesor: ['const { idioma } = useIdioma()', 'return <main lang={idioma} className={`pagina-${idioma}`}>…</main>'], teoriaIds: ['context-hook', 'clase-dinamica'] },
      ],
    },
  ],
}
