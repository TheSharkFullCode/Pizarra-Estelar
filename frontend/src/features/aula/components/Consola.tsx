// Consola de JavaScript: ejecuta el código sin que cuente como intento y enseña lo que sale y los ejemplos.
import { useState } from 'react'
import { enEspanol } from '../../../lib/errores-es'
import { analizarJs } from '../../../lib/evaluar-estatico'
import { mostrarValor } from '../../../lib/formato'
import { ejemplosDe } from '../../../lib/objetivos'
import type { Ejercicio } from '../../../types/temario'
import { ejecutarAislado } from '../../evaluador/services/ejecutarAislado'

interface LineaConsola { texto: string; error?: boolean }

async function probar(ejercicio: Ejercicio, codigo: string): Promise<LineaConsola[]> {
  if (codigo.includes('___')) return [{ texto: 'Rellena antes el hueco.', error: true }]
  const { error, declaraciones } = analizarJs(codigo)
  if (error) return [{ texto: `${error.linea ? `Línea ${error.linea}: ` : ''}${error.mensaje}`, error: true }]
  // Solo se prueban los ejemplos de funciones que ya están escritas.
  const ejemplos = ejemplosDe(ejercicio).filter((e) => declaraciones[/^[\w$]+/.exec(e.entra)?.[0] ?? ''] !== undefined)
  const r = await ejecutarAislado(codigo, ejemplos.map((e) => ({ tipo: 'expresion', expresion: e.entra })))
  const lineas: LineaConsola[] = r.consola.map((texto) => ({ texto }))
  if (r.error) return [...lineas, { texto: enEspanol(r.error), error: true }]
  const pruebas = ejemplos.map((e, i): LineaConsola => {
    const res = r.resultados[i]!
    return 'error' in res ? { texto: `${e.entra} → ${enEspanol(res.error)}`, error: true } : { texto: `${e.entra} → ${mostrarValor(res.valor)}` }
  })
  const todo = [...lineas, ...pruebas]
  return todo.length ? todo : [{ texto: 'Se ha ejecutado sin errores. No hay nada que mostrar: usa console.log para ver algo.' }]
}

export function Consola({ ejercicio, codigo }: { ejercicio: Ejercicio; codigo: string }) {
  const [lineas, setLineas] = useState<LineaConsola[]>([])
  const [ocupada, setOcupada] = useState(false)
  const ejecutar = async () => {
    setOcupada(true)
    setLineas(await probar(ejercicio, codigo))
    setOcupada(false)
  }
  return (
    <section className="consola" aria-label="Consola">
      <div className="consola-barra">
        <h2>Consola</h2>
        <button type="button" onClick={() => void ejecutar()} disabled={ocupada} className="boton-mini">▶ Ejecutar</button>
      </div>
      <div role="log" className="consola-lineas">
        {lineas.length ? lineas.map((l, i) => <p key={i} className={l.error ? 'text-mal' : ''}>{l.texto}</p>) : <p className="text-pizarra-suave">Pulsa Ejecutar para probar tu código. No gasta vidas.</p>}
      </div>
    </section>
  )
}
