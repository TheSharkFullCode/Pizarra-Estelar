// Comprobaciones que se hacen leyendo el código sin ejecutarlo (usa, noUsa, variables, componentes).
import { parse } from 'acorn'
import { transform } from 'sucrase'
import type { Comprobacion } from '../types/temario'
import type { ResultadoComprobacion } from '../types/evaluacion'
import { resaltar } from './resaltar'

type Declaracion = 'const' | 'let' | 'var' | 'function' | 'class'
export interface AnalisisJs { error?: { mensaje: string; linea: number }; declaraciones: Record<string, Declaracion> }

interface NodoAcorn { type: string; kind?: Declaracion; id?: { name?: string } | null; declarations?: { id: { name?: string } }[]; declaration?: NodoAcorn | null }

function registrar(nodo: NodoAcorn, decl: Record<string, Declaracion>) {
  if (nodo.type === 'VariableDeclaration' && nodo.kind) for (const d of nodo.declarations ?? []) if (d.id.name) decl[d.id.name] = nodo.kind
  if (nodo.type === 'FunctionDeclaration' && nodo.id?.name) decl[nodo.id.name] = 'function'
  if (nodo.type === 'ClassDeclaration' && nodo.id?.name) decl[nodo.id.name] = 'class'
  if (nodo.declaration) registrar(nodo.declaration, decl)
}

export function analizarJs(codigo: string): AnalisisJs {
  try {
    const sinJsx = transform(codigo, { transforms: ['jsx'], production: true }).code
    const programa = parse(sinJsx, { ecmaVersion: 'latest', sourceType: 'module', locations: true }) as unknown as { body: NodoAcorn[] }
    const declaraciones: Record<string, Declaracion> = {}
    for (const nodo of programa.body) registrar(nodo, declaraciones)
    return { declaraciones }
  } catch (error) {
    const texto = error instanceof Error ? error.message : String(error)
    const linea = Number(/\((\d+):\d+\)/.exec(texto)?.[1] ?? 0)
    return { error: { mensaje: texto.replace(/\s*\(\d+:\d+\)$/, ''), linea }, declaraciones: {} }
  }
}

/** Quita los comentarios de // para que "usa return" no apruebe con un comentario. */
const sinComentarios = (codigo: string) =>
  codigo.split('\n').map((l) => resaltar(l).filter((t) => t.clase !== 'comentario').map((t) => t.texto).join('')).join('\n')

const res = (ok: boolean, bien: string, mal: string): ResultadoComprobacion => ({ ok, texto: ok ? bien : mal })

/** Resuelve las comprobaciones estáticas; devuelve null en las que necesitan ejecutar el código. */
export function evaluarEstatico(codigo: string, comprobaciones: Comprobacion[]): (ResultadoComprobacion | null)[] {
  const { declaraciones } = analizarJs(codigo)
  const limpio = sinComentarios(codigo)
  return comprobaciones.map((c) => {
    switch (c.tipo) {
      case 'usa':
        return res(limpio.includes(c.que), c.ok ?? `Usas ${c.que}`, c.mal ?? `Te falta usar ${c.que}`)
      case 'noUsa':
        return res(!limpio.includes(c.que), `No usas ${c.que.trim()}`, c.mal)
      case 'existeVariable': {
        const tipo = declaraciones[c.nombre]
        const ok = tipo !== undefined && (!c.declaradaCon || tipo === c.declaradaCon)
        const mal = tipo && c.declaradaCon ? `${c.nombre} está declarada con ${tipo}; aquí toca ${c.declaradaCon}` : `No encuentro la variable ${c.nombre}`
        return res(ok, c.ok ?? `Has creado ${c.nombre}${c.declaradaCon ? ` con ${c.declaradaCon}` : ''}`, c.mal ?? mal)
      }
      case 'existeComponente': {
        const ok = /^[A-Z]/.test(c.nombre) && declaraciones[c.nombre] !== undefined
        return res(ok, c.ok ?? `Has creado el componente ${c.nombre}`, c.mal ?? `No encuentro el componente ${c.nombre} (empieza por mayúscula)`)
      }
      default:
        return null
    }
  })
}
