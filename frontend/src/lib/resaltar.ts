// Colorea una línea de código (JS, HTML, CSS o terminal) partiéndola en trozos con su clase.

export type ClaseSintaxis = 'clave' | 'texto' | 'numero' | 'comentario' | 'funcion' | 'etiqueta' | 'normal'
export interface Trozo { texto: string; clase: ClaseSintaxis }

const CLAVES = new Set(['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'while', 'do', 'switch', 'case', 'break', 'continue', 'default', 'new', 'typeof', 'true', 'false', 'null', 'undefined', 'import', 'export', 'from', 'class', 'this', 'async', 'await'])

const PATRON = /(\/\/.*$|\/\*.*?\*\/|^\s*# .*$)|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(<\/?[a-zA-Z][\w-]*|\/?>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/gm

export function resaltar(linea: string): Trozo[] {
  const trozos: Trozo[] = []
  let ultimo = 0
  for (const m of linea.matchAll(PATRON)) {
    const inicio = m.index
    if (inicio > ultimo) trozos.push({ texto: linea.slice(ultimo, inicio), clase: 'normal' })
    const [texto, comentario, cadena, etiqueta, numero, funcion] = m
    let clase: ClaseSintaxis = 'normal'
    if (comentario) clase = 'comentario'
    else if (cadena) clase = 'texto'
    else if (etiqueta) clase = 'etiqueta'
    else if (numero) clase = 'numero'
    else if (funcion) clase = CLAVES.has(funcion) ? 'clave' : 'funcion'
    else if (CLAVES.has(texto)) clase = 'clave'
    trozos.push({ texto, clase })
    ultimo = inicio + texto.length
  }
  if (ultimo < linea.length) trozos.push({ texto: linea.slice(ultimo), clase: 'normal' })
  return trozos
}
