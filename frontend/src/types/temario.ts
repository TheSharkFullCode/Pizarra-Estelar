// =====================================================================
// 🌌 PIZARRA ESTELAR — TIPOS DEL TEMARIO
// Autor: Oscar Rodríguez
//
// Cómo encaja todo:
//   Sección (Terminal, HTML, CSS, JavaScript, React)  ← selector de lenguaje
//     └─ Módulo (p. ej. "Funciones")
//         └─ Tema (EJEMPLO animado → TEORÍA a bocados → EJERCICIOS)
//     └─ Proyecto guiado (p. ej. "Lista de tareas"), construido paso a paso
// =====================================================================

export type Lenguaje = 'terminal' | 'html' | 'css' | 'js' | 'dom' | 'react'

/** Acciones simuladas sobre la página (DOM o un componente React montado). */
export type AccionDom =
  | { escribir: string; en: string } // escribe texto en un input (dispara input/change)
  | { click: string }                // hace clic en el PRIMER elemento que encaja con el selector
  | { clickTodos: string }           // hace clic en TODOS los que encajan, en orden

/**
 * Cómo corrige el profesor. `ok` y `mal` son opcionales: si faltan, el evaluador
 * genera un mensaje por defecto. Nunca se corrige con IA: todo es determinista.
 */
export type Comprobacion = ReglaComprobacion & {
  /** Lo que se lee en la lista de objetivos. Si falta, sale de la propia comprobación (lib/objetivos.ts). */
  objetivo?: string
}

type ReglaComprobacion =
  // ---- JavaScript ----
  | { tipo: 'existeFuncion'; nombre: string; ok?: string; mal?: string }
  | { tipo: 'existeVariable'; nombre: string; declaradaCon?: 'const' | 'let'; ok?: string; mal?: string }
  | { tipo: 'usa'; que: string; ok?: string; mal?: string }          // texto/sintaxis que DEBE aparecer
  | { tipo: 'noUsa'; que: string; mal: string }                       // texto/sintaxis prohibida
  | { tipo: 'test'; llamada: string; espera: unknown; mal?: string }                // igualdad profunda
  | { tipo: 'rango'; llamada: string; min: number; max: number; veces: number } // aleatorios
  | { tipo: 'valor'; variable: string; espera: unknown }              // valor final de una variable
  | { tipo: 'consola'; espera: string[] }                             // líneas exactas de console.log
  // ---- Terminal (sistema de archivos y npm SIMULADOS) ----
  | { tipo: 'existe'; ruta: string; es: 'carpeta' | 'archivo' }
  | { tipo: 'noExiste'; ruta: string }
  | { tipo: 'cwd'; ruta: string }                                     // carpeta en la que acaba el alumno
  | { tipo: 'contenido'; ruta: string; espera: string }
  | { tipo: 'salida'; espera: string }                                // algo que la terminal ha mostrado en la sesión (contiene)
  | { tipo: 'comando'; patron: string; ok?: string; mal?: string }    // regex sobre el historial de comandos
  | { tipo: 'abiertoEnCode'; ruta: string }                            // carpeta que se ha abierto con code .
  | { tipo: 'noComando'; patron: string; ok: string; mal: string }     // comando que esta vez no se puede usar
  /**
   * Revisa el nombre usado en `npm create vite@latest <nombre>`:
   *  - `relacionadoCon`: el nombre debe contener AL MENOS una de estas raíces (sin tildes, sin mayúsculas).
   *  - `formato: 'kebab'`: solo minúsculas, números y guiones (es lo que acepta npm).
   */
  | { tipo: 'nombreProyecto'; relacionadoCon: string[]; formato: 'kebab' }
  | { tipo: 'plantillaReact' }                                         // proyecto creado con React: con --template react o eligiendo React en las preguntas
  // ---- HTML / CSS (se pinta en un iframe sandbox) ----
  | { tipo: 'html'; selector: string; cantidad?: number; atributo?: string; valor?: string; texto?: string; ok?: string; mal?: string }
  | { tipo: 'css'; selector: string; propiedad: string; espera: string; ok?: string; mal?: string }
  | { tipo: 'cssCentrado'; selector: string }                          // márgenes laterales iguales y mayores que 0
  | { tipo: 'etiquetaDe'; selector: string }                           // el campo tiene un <label> que lo nombra (con for o envolviéndolo)
  | { tipo: 'botonDice'; selector: string; texto: string }             // dentro de ese elemento, un botón (button o input submit) con ese texto
  | { tipo: 'htmlContiene'; selector: string; textos: string[] }       // el texto de ese elemento contiene todos esos trozos
  // ---- DOM (htmlBase + JS del alumno + acciones) ----
  | { tipo: 'dom'; acciones: AccionDom[]; selector: string; texto?: string; valor?: string; ok?: string; mal?: string }
  // ---- React ----
  /** El archivo define (y exporta o declara) un componente con ese nombre que empieza por mayúscula. */
  | { tipo: 'existeComponente'; nombre: string; ok?: string; mal?: string }
  /**
   * Monta `componente` (por defecto App) con `props`, hace las `acciones` y mira `selector`.
   * - `texto`: texto exacto del primer elemento que encaja
   * - `cantidad`: cuántos elementos encajan
   * - `valor`: value de un input
   * - `clase`: el primer elemento tiene esta clase
   */
  | { tipo: 'react'; componente?: string; props?: Record<string, unknown>; acciones?: AccionDom[]; selector: string; texto?: string; cantidad?: number; valor?: string; clase?: string; ok?: string; mal?: string }
  /** Recarga el componente (desmontar + montar) y vuelve a mirar: sirve para comprobar localStorage. */
  | { tipo: 'reactTrasRecargar'; componente?: string; accionesAntes: AccionDom[]; selector: string; cantidad?: number; texto?: string; ok?: string; mal?: string }
  /** Ningún aviso de React en consola por listas sin `key`. */
  | { tipo: 'sinAvisoKey'; componente?: string; ok?: string; mal?: string }

export interface TarjetaTeoria {
  id: string              // único en TODO el temario (las tarjetas se reutilizan entre módulos)
  titulo: string          // la pregunta: "¿Qué es un string?"
  que: string             // máx. 3 frases
  sintaxis: string        // máx. 8 líneas
  errorTipico?: string    // 1 línea
  fuente?: string         // página oficial de la que sale la definición
}

export interface Ejercicio {
  id: string
  /** Nombre corto de la misión. */
  titulo?: string
  /** Cómo se hace, en frases cortas. */
  pasos?: string[]
  /** hueco = completar el ___ · error = arreglar un código que falla. Si falta, se escribe desde cero. */
  modo?: 'hueco' | 'error'
  nivel: 1 | 2 | 3        // 1 = muy fácil, 3 = mini-reto
  lenguaje: Lenguaje
  enunciado: string       // 1–2 frases. Si se corrige por texto exacto, el enunciado lo dice.
  htmlBase?: string       // solo para 'dom' y 'css'
  /** Código que ya está escrito cuando empieza el ejercicio. */
  codigoInicial?: string
  /** Solo React y proyectos: archivo en el que escribe el alumno (si falta, sale del lenguaje). */
  archivo?: string
  /** Solo terminal: rutas que ya existen en C:\\Users\\Oscar al empezar (acaban en / si son carpetas). */
  vfsInicial?: string[]
  pistas: string[]        // se muestran de una en una tras cada fallo
  comprobaciones: Comprobacion[]
  ejemploProfesor: string[] // lo que escribe el profesor con Play: PARECIDO, nunca la solución
  teoriaIds: string[]     // tarjetas que salen en Modo Profesor
  origen?: string         // ejercicio de 2023 de Oscar del que viene
}

export interface Tema {
  id: string
  titulo: string
  ejemploInicial: string[]  // demo animada con la que arranca el tema
  teoria: TarjetaTeoria[]
  ejercicios: Ejercicio[]
}

export interface Modulo {
  id: string
  numero: string            // orden dentro de su sección: "01", "02"…
  titulo: string
  emoji: string
  descripcion: string
  temas: Tema[]
}

/** Un paso de un proyecto guiado es un ejercicio más, que parte del código del paso anterior. */
export interface PasoProyecto extends Ejercicio {
  titulo: string            // "Paso 3 · Pintar la lista con map"
  objetivo: string          // qué se ve en pantalla al terminar este paso
}

export interface Proyecto {
  id: string
  titulo: string
  emoji: string
  /** Lo que dice el profesor al proponerlo. */
  sugerenciaProfesor: string
  /** Módulo que conviene haber terminado antes (el profesor lo sugiere al acabarlo). */
  despuesDe: string
  practicas: string[]       // qué se practica: map, filter, useState…
  pasos: PasoProyecto[]
}

/** Lo que se ve en el selector de lenguaje. */
export interface Seccion {
  id: 'terminal' | 'html' | 'css' | 'js' | 'react'
  titulo: string
  emoji: string
  descripcion: string
  modulos: Modulo[]
  proyectos: Proyecto[]
}
