// Prepara el código para el iframe: quita JSX e imports y mete un vigilante en cada bucle para que ninguno congele la web.
import { transform } from 'sucrase'
import { leerPrograma, recorrer, type Nodo } from './estructura-js'

const BUCLES = new Set(['ForStatement', 'ForOfStatement', 'ForInStatement', 'WhileStatement', 'DoWhileStatement'])

export function protegerBucles(codigo: string): string {
  const cortes: { en: number; texto: string }[] = []
  recorrer(leerPrograma(codigo), (n) => {
    if (!BUCLES.has(n.type)) return
    const cuerpo = n.body as Nodo
    if (cuerpo.type === 'BlockStatement') cortes.push({ en: cuerpo.start + 1, texto: '__vigilar();' })
    else cortes.push({ en: cuerpo.start, texto: '{__vigilar();' }, { en: cuerpo.end, texto: '}' })
  })
  return cortes.sort((a, b) => b.en - a.en).reduce((c, { en, texto }) => c.slice(0, en) + texto + c.slice(en), codigo)
}

/** Código del alumno → código que entiende el iframe. Lanza un error si hay un fallo de escritura. */
export const prepararParaMarco = (codigo: string): string =>
  protegerBucles(transform(codigo, { transforms: ['jsx', 'imports'], jsxRuntime: 'classic', production: true }).code)
