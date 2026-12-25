// Lee la estructura del código (no el texto) para saber si se usa algo: así da igual cómo pongas los espacios.
import { parse } from 'acorn'
import { transform } from 'sucrase'

export interface Nodo { type: string; start: number; end: number; [clave: string]: unknown }

const esNodo = (v: unknown): v is Nodo => typeof v === 'object' && v !== null && typeof (v as { type?: unknown }).type === 'string'

export function recorrer(nodo: Nodo, visitar: (n: Nodo) => void): void {
  visitar(nodo)
  for (const valor of Object.values(nodo)) {
    if (Array.isArray(valor)) valor.filter(esNodo).forEach((n) => recorrer(n, visitar))
    else if (esNodo(valor)) recorrer(valor, visitar)
  }
}

export const sinJsx = (codigo: string): string => transform(codigo, { transforms: ['jsx'], jsxRuntime: 'classic', production: true }).code
export const leerPrograma = (codigo: string): Nodo => parse(codigo, { ecmaVersion: 'latest', sourceType: 'module', locations: true }) as unknown as Nodo

const tipo = (t: string) => (n: Nodo) => n.type === t
const campo = (n: Nodo, clave: string) => n[clave] as (Nodo & { name?: string }) | undefined
const operador = (op: string) => (n: Nodo) => (n.type === 'BinaryExpression' || n.type === 'AssignmentExpression' || n.type === 'LogicalExpression' || n.type === 'UpdateExpression') && n.operator === op

/** x = x + algo, o x = algo + x. */
function sumaASiMisma(n: Nodo): boolean {
  const suma = campo(n, 'right')
  const nombre = campo(n, 'left')?.name
  return n.type === 'AssignmentExpression' && n.operator === '=' && suma?.type === 'BinaryExpression' && suma.operator === '+' && !!nombre
    && [campo(suma, 'left')?.name, campo(suma, 'right')?.name].includes(nombre)
}

/** Cosas que se reconocen por su estructura. */
const PATRONES: Record<string, (n: Nodo) => boolean> = {
  return: tipo('ReturnStatement'),
  typeof: (n) => n.type === 'UnaryExpression' && n.operator === 'typeof',
  '${': (n) => n.type === 'TemplateLiteral' && (n.expressions as unknown[]).length > 0,
  '?': tipo('ConditionalExpression'),
  '?.': (n) => n.type === 'MemberExpression' && n.optional === true,
  '=>': tipo('ArrowFunctionExpression'),
  '...': (n) => n.type === 'SpreadElement' || n.type === 'RestElement',
  if: tipo('IfStatement'),
  for: (n) => /^For/.test(n.type),
  'for…of': tipo('ForOfStatement'),
  while: tipo('WhileStatement'),
  'do…while': tipo('DoWhileStatement'),
  switch: tipo('SwitchStatement'),
  var: (n) => n.type === 'VariableDeclaration' && n.kind === 'var',
  desestructurar: tipo('ObjectPattern'),
  sumar: (n) => (n.type === 'UpdateExpression' && n.operator === '++') || operador('+=')(n) || sumaASiMisma(n),
  'new Array': (n) => n.type === 'NewExpression' && campo(n, 'callee')?.name === 'Array',
  '`': tipo('TemplateLiteral'),
}
for (const op of ['==', '===', '&&', '||', '??', '%', '+=', '-=']) PATRONES[op] = operador(op)

const apretar = (texto: string) => texto.replace(/\s+/g, '').replace(/['`]/g, '"')

/** ¿Aparece `que` en el código? Por estructura si se conoce; si no, por texto sin espacios ni comentarios ni cadenas. */
export function usaEnCodigo(original: string, que: string): boolean {
  let programa: Nodo
  let codigo: string
  try {
    codigo = sinJsx(original)
    programa = leerPrograma(codigo)
  } catch {
    return false
  }
  const patron = PATRONES[que]
  let encontrado = false
  if (patron) {
    recorrer(programa, (n) => { encontrado = encontrado || patron(n) })
    return encontrado
  }
  // .map, Math.max, useState…: miembros o nombres reales del código.
  const nombres = que.replace(/^\./, '').split('.')
  if (nombres.every((n) => /^[\w$]+$/.test(n))) {
    recorrer(programa, (n) => {
      if (encontrado) return
      if (nombres.length === 1) encontrado = n.type === 'Identifier' && n.name === nombres[0]
      else encontrado = n.type === 'MemberExpression' && campo(n, 'object')?.name === nombres[0] && campo(n, 'property')?.name === nombres[1]
    })
    return encontrado
  }
  return apretar(original.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')).includes(apretar(que))
}
