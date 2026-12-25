// Corrige ejercicios de JavaScript: primero lo estático y luego ejecutando el código aislado.
import { enEspanol } from '../../../lib/errores-es'
import { analizarJs, evaluarEstatico } from '../../../lib/evaluar-estatico'
import type { Pedido, ResultadoPedido } from '../../../lib/ejecutar-codigo'
import { mostrarValor } from '../../../lib/formato'
import { sonIguales } from '../../../lib/igualdad'
import type { ResultadoComprobacion } from '../../../types/evaluacion'
import type { Comprobacion } from '../../../types/temario'
import { ejecutarAislado } from './ejecutarAislado'

function pedidoDe(c: Comprobacion): Pedido | null {
  if (c.tipo === 'test') return { tipo: 'expresion', expresion: c.llamada }
  if (c.tipo === 'valor') return { tipo: 'expresion', expresion: c.variable }
  if (c.tipo === 'existeFuncion') return { tipo: 'expresion', expresion: `typeof ${c.nombre} === "function"` }
  if (c.tipo === 'rango') return { tipo: 'repetir', expresion: c.llamada, veces: c.veces }
  return null
}

function juzgar(c: Comprobacion, r: ResultadoPedido | undefined, consola: string[]): ResultadoComprobacion {
  const error = r && 'error' in r ? r.error : undefined
  const valor = r && 'valor' in r ? r.valor : undefined
  switch (c.tipo) {
    case 'test':
      if (error) return { ok: false, texto: `${c.objetivo ? 'Tu código' : c.llamada} da error: ${enEspanol(error)}` }
      return sonIguales(valor, c.espera)
        ? { ok: true, texto: c.objetivo ?? `${c.llamada} da ${mostrarValor(c.espera)}` }
        : { ok: false, texto: c.mal ?? `${c.llamada} tiene que dar ${mostrarValor(c.espera)} y da ${mostrarValor(valor)}` }
    case 'valor':
      if (error) return { ok: false, texto: `No encuentro ${c.variable}` }
      return sonIguales(valor, c.espera)
        ? { ok: true, texto: `${c.variable} vale ${mostrarValor(c.espera)}` }
        : { ok: false, texto: `${c.variable} tiene que valer ${mostrarValor(c.espera)} y vale ${mostrarValor(valor)}` }
    case 'existeFuncion':
      return valor === true ? { ok: true, texto: c.ok ?? `Has creado la función ${c.nombre}` } : { ok: false, texto: c.mal ?? `No encuentro la función ${c.nombre}. ¿Se llama exactamente así?` }
    case 'rango': {
      const lista = Array.isArray(valor) ? valor : []
      const ok = !error && lista.length > 0 && lista.every((n) => Number.isInteger(n) && n >= c.min && n <= c.max)
      return ok ? { ok: true, texto: `${c.llamada} siempre da un entero entre ${c.min} y ${c.max}` } : { ok: false, texto: `${c.llamada} tiene que dar siempre un entero entre ${c.min} y ${c.max}` }
    }
    case 'consola':
      return sonIguales(consola, c.espera)
        ? { ok: true, texto: 'La consola muestra lo esperado' }
        : { ok: false, texto: `La consola tiene que mostrar: ${c.espera.join(' · ')} — y muestra: ${consola.join(' · ') || 'nada'}` }
    default:
      return { ok: false, texto: `Comprobación ${c.tipo} no disponible en JavaScript` }
  }
}

export async function evaluarJs(codigo: string, comprobaciones: Comprobacion[]): Promise<ResultadoComprobacion[]> {
  const sintaxis = analizarJs(codigo).error
  if (sintaxis) return [{ ok: false, texto: sintaxis.linea ? `Línea ${sintaxis.linea}: ${sintaxis.mensaje}` : sintaxis.mensaje, ...(sintaxis.linea ? { linea: sintaxis.linea } : {}), general: true }]
  const estaticos = evaluarEstatico(codigo, comprobaciones)
  const pedidos = comprobaciones.map(pedidoDe)
  const ejecucion = await ejecutarAislado(codigo, pedidos.filter((p): p is Pedido => p !== null))
  let indice = 0
  const resultados = comprobaciones.map((c, i) => {
    const fijo = estaticos[i]
    if (fijo) return fijo
    const r = pedidos[i] ? ejecucion.resultados[indice++] : undefined
    return juzgar(c, r, ejecucion.consola)
  })
  // Si el programa entero falla, se dice una sola vez.
  if (ejecucion.error) return [{ ok: false, texto: `Tu código se para con un error: ${enEspanol(ejecucion.error)}`, general: true }]
  return resultados
}
