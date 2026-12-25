// Parte una línea de PowerShell en comandos (; y &&) y cada comando en opciones (-Nombre) y listas separadas por comas.

export interface Orden {
  nombre: string
  opciones: Record<string, string>
  listas: string[][]
  palabras: string[]
  /** Va detrás de &&: solo se ejecuta si la anterior ha ido bien. */
  siVaBien: boolean
}

/** Palabras de la línea respetando comillas. Las comas y > quedan como palabras sueltas. */
function trocear(linea: string): { texto: string; literal: boolean }[] {
  const patron = /"([^"]*)"|'([^']*)'|(>>?|,|;|&&)|((?:[^\s,;>"'&]|&(?!&))+)/g
  return [...linea.matchAll(patron)].map((m) => {
    const entrecomillado = m[1] ?? m[2]
    return entrecomillado !== undefined ? { texto: entrecomillado, literal: true } : { texto: m[3] ?? m[4] ?? '', literal: false }
  })
}

/** Opciones que llevan un valor detrás. Las demás son interruptores. */
const CON_VALOR = new Set(['itemtype', 'path', 'name', 'value', 'type'])

function ordenDe(trozos: { texto: string; literal: boolean }[]): Orden {
  const [primero, ...resto] = trozos
  const orden: Orden = { nombre: primero?.texto ?? '', opciones: {}, listas: [], palabras: resto.map((t) => t.texto), siVaBien: false }
  let unir = false
  for (let i = 0; i < resto.length; i++) {
    const t = resto[i]!
    if (!t.literal && t.texto === ',') { unir = true; continue }
    if (!t.literal && /^-[A-Za-z]/.test(t.texto)) {
      const clave = t.texto.slice(1).toLowerCase()
      if (!CON_VALOR.has(clave)) { orden.opciones[clave] = ''; continue }
      // -Path a, b → todos los valores; -ItemType File → uno.
      const valores = [resto[++i]?.texto ?? '']
      while (resto[i + 1]?.texto === ',' && !resto[i + 1]?.literal) { i += 2; valores.push(resto[i]?.texto ?? '') }
      orden.opciones[clave] = valores[0]!
      if (clave === 'path') orden.listas.unshift(valores)
      continue
    }
    if (unir && orden.listas.length) orden.listas.at(-1)!.push(t.texto)
    else orden.listas.push([t.texto])
    unir = false
  }
  return orden
}

export function partirLinea(linea: string): Orden[] {
  const ordenes: Orden[] = []
  let trozos: { texto: string; literal: boolean }[] = []
  let siVaBien = false
  const cerrar = () => {
    if (trozos.length) ordenes.push({ ...ordenDe(trozos), siVaBien })
    trozos = []
  }
  for (const t of trocear(linea)) {
    if (t.literal || (t.texto !== ';' && t.texto !== '&&')) { trozos.push(t); continue }
    cerrar()
    siVaBien = t.texto === '&&'
  }
  cerrar()
  return ordenes
}
