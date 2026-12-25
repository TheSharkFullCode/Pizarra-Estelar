// =====================================================================
// 🧭 SELECTOR DE LENGUAJE
// Los cinco mundos del mapa.
// Orden recomendado: Terminal → HTML → CSS → JavaScript → React.
// =====================================================================
import type { Ejercicio, Modulo, Proyecto, Seccion } from '../types/temario'
import { calentar, type Calentamientos } from './calentamientos/calentar'
import { calentamientosCss, calentamientosHtml } from './calentamientos/html-css'
import { calentamientosHtmlContenido } from './calentamientos/html-contenido'
import { calentamientosDom, calentamientosJs } from './calentamientos/js'
import { calentamientosReact } from './calentamientos/react'
import { misionesJs } from './misiones/js'
import { misionesReact } from './misiones/react'
import { misionesTerminalHtmlCss } from './misiones/terminal-html-css'

import { terminalBasico } from './terminal/01-moverse-y-crear'
import { terminalVite } from './terminal/02-proyectos-vite'
import { htmlBasico } from './html/01-html'
import { htmlContenido } from './html/02-contenido'
import { htmlPagina } from './html/03-pagina'
import { cssBasico } from './css/01-css'
import { jsFundamentos } from './js/01-fundamentos'
import { jsControl } from './js/02-control'
import { jsFunciones } from './js/03-funciones'
import { jsArraysObjetos } from './js/04-arrays-objetos'
import { jsNativos } from './js/05-nativos'
import { jsDom } from './js/06-dom'
import { jsModernizar } from './js/07-modernizar'
import { reactJsx } from './react/01-jsx-componentes'
import { reactEstado } from './react/02-estado-eventos'
import { reactListas } from './react/03-listas'
import { reactContext } from './react/05-context'
import { reactFormularios } from './react/04-formularios-efectos'
import { proyectoPeluqueria } from './proyectos/peluqueria'
import { proyectoListaTareas } from './proyectos/lista-tareas'

const MISIONES = { ...misionesTerminalHtmlCss, ...misionesJs, ...misionesReact }

/** Le pone a un ejercicio el título y los pasos de su misión. */
function conMision<E extends Ejercicio>(e: E): E {
  const [titulo, ...pasos] = MISIONES[e.id] ?? []
  return titulo ? { ...e, titulo, pasos } : e
}

/** Cada tema empieza por sus calentamientos (huecos y errores) y sigue con las misiones desde cero. */
const preparar = (modulos: Modulo[], calentamientos: Calentamientos = {}): Modulo[] => modulos.map((m) => ({
  ...m,
  temas: m.temas.map((t) => {
    const lenguaje = t.ejercicios[0]?.lenguaje ?? 'js'
    const cortos = (calentamientos[t.id] ?? []).map((c) => ({ ...calentar(lenguaje, c), ejemploProfesor: t.ejemploInicial }))
    return { ...t, ejercicios: [...cortos, ...t.ejercicios.map(conMision)] }
  }),
}))
const prepararProyecto = (p: Proyecto): Proyecto => ({ ...p, pasos: p.pasos.map(conMision) })

export const secciones: Seccion[] = [
  {
    id: 'terminal', titulo: 'Terminal', emoji: '💻',
    descripcion: 'Carpetas, archivos y crear proyectos con Vite desde la terminal de VS Code.',
    modulos: preparar([terminalBasico, terminalVite]),
    proyectos: [],
  },
  {
    id: 'html', titulo: 'HTML', emoji: '🧱',
    descripcion: 'La estructura de una página: textos, listas, imágenes, tablas, formularios y vídeo.',
    modulos: preparar([htmlBasico, htmlContenido, htmlPagina], { ...calentamientosHtml, ...calentamientosHtmlContenido }),
    proyectos: [],
  },
  {
    id: 'css', titulo: 'CSS', emoji: '🎨',
    descripcion: 'Estilos, selectores y Flexbox.',
    modulos: preparar([cssBasico], calentamientosCss),
    proyectos: [],
  },
  {
    id: 'js', titulo: 'JavaScript', emoji: '⚙️',
    descripcion: 'Desde const y let hasta el DOM, en JavaScript moderno.',
    modulos: preparar([jsFundamentos, jsControl, jsFunciones, jsArraysObjetos, jsNativos, jsDom, jsModernizar], { ...calentamientosJs, ...calentamientosDom }),
    proyectos: [],
  },
  {
    id: 'react', titulo: 'React', emoji: '⚛️',
    descripcion: 'Componentes, estado, listas, formularios y dos proyectos completos.',
    modulos: preparar([reactJsx, reactEstado, reactListas, reactFormularios, reactContext], calentamientosReact),
    proyectos: [proyectoPeluqueria, proyectoListaTareas].map(prepararProyecto),
  },
]
