// =====================================================================
// 🧭 SELECTOR DE LENGUAJE
// Lo que se ve al elegir "¿Qué quieres practicar hoy?".
// Orden recomendado: Terminal → HTML → CSS → JavaScript → React.
// =====================================================================
import type { Seccion } from '../types/temario'

import { terminalBasico } from './terminal/01-moverse-y-crear'
import { terminalVite } from './terminal/02-proyectos-vite'
import { htmlBasico } from './html/01-html'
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

export const secciones: Seccion[] = [
  {
    id: 'terminal', titulo: 'Terminal', emoji: '💻',
    descripcion: 'Carpetas, archivos y crear proyectos con Vite desde la línea de comandos.',
    modulos: [terminalBasico, terminalVite],
    proyectos: [],
  },
  {
    id: 'html', titulo: 'HTML', emoji: '🧱',
    descripcion: 'La estructura de una página: textos, enlaces y formularios.',
    modulos: [htmlBasico],
    proyectos: [],
  },
  {
    id: 'css', titulo: 'CSS', emoji: '🎨',
    descripcion: 'Estilos, selectores y Flexbox.',
    modulos: [cssBasico],
    proyectos: [],
  },
  {
    id: 'js', titulo: 'JavaScript', emoji: '⚙️',
    descripcion: 'Desde const y let hasta el DOM, en JavaScript moderno.',
    modulos: [jsFundamentos, jsControl, jsFunciones, jsArraysObjetos, jsNativos, jsDom, jsModernizar],
    proyectos: [],
  },
  {
    id: 'react', titulo: 'React', emoji: '⚛️',
    descripcion: 'En Modo Taller: el profesor enseña y tú lo construyes en tu proyecto. Componentes, estado, listas, formularios, useContext y proyectos.',
    modulos: [reactJsx, reactEstado, reactListas, reactFormularios, reactContext],
    proyectos: [proyectoPeluqueria, proyectoListaTareas],
  },
]
