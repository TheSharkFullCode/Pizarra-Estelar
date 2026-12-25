// Lado izquierdo del aula: qué hay que hacer, ejemplos, objetivos que se marcan solos y Nova con sus pistas.
import { Link } from 'react-router'
import { Nova, type AnimoNova } from '../../../components/Nova'
import { MAX_INTENTOS } from '../../../data/textos'
import { ejemplosDe, objetivosDe } from '../../../lib/objetivos'
import { hermanosDe, tituloDe, type UbicacionEjercicio } from '../../../lib/temario'
import type { Ejercicio } from '../../../types/temario'
import { Corazones } from '../../juego/components/Corazones'
import type { Mision } from '../hooks/useMision'

const MODOS = { hueco: '🧩 Rellena el hueco', error: '🐞 Arregla el código' } as const

function tipoDeMision(e: Ejercicio): string {
  if (e.modo) return MODOS[e.modo]
  if (e.nivel === 3) return '🔥 Reto'
  return e.lenguaje === 'terminal' ? '⌨️ Escribe los comandos' : '✍️ Escribe el código'
}

function Objetivos({ mision }: { mision: Mision }) {
  const { resultados, ejercicio } = mision
  const general = resultados.find((r) => r.general)
  return (
    <section aria-label="Objetivos">
      <h2 className="panel-titulo">Objetivos</h2>
      <ul className="objetivos" aria-live="polite">
        {objetivosDe(ejercicio).map(({ texto, indices }, i) => {
          const suyos = general ? [] : indices.flatMap((n) => resultados[n] ?? [])
          const r = suyos.find((x) => !x.ok) ?? suyos[0]
          return (
            <li key={i} className={r ? (r.ok ? 'objetivo-ok' : 'objetivo-mal') : ''}>
              <span className="objetivo-marca" role="img" aria-label={r ? (r.ok ? 'Conseguido' : 'Falta') : 'Por comprobar'}>{r ? (r.ok ? '✓' : '✗') : ''}</span>
              <span>{texto}{r && !r.ok ? <small>{r.texto}</small> : null}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function loQueDiceNova(mision: Mision): { animo: AnimoNova; texto: string } {
  const general = mision.resultados.find((r) => r.general)
  const pista = mision.pistasVistas.at(-1)
  if (mision.fase === 'aprobado') return { animo: 'celebra', texto: '¡Lo tienes!' }
  if (mision.fase === 'corrigiendo') return { animo: 'explica', texto: 'A ver…' }
  if (general) return { animo: general.aviso ? 'explica' : 'animo', texto: general.texto }
  if (mision.resultados.length) return { animo: 'animo', texto: pista ? `Mira lo que está en rojo. Recuerda: ${pista}` : 'Casi. Mira lo que está en rojo y vuelve a probar.' }
  if (pista) return { animo: 'pista', texto: pista }
  return { animo: 'saluda', texto: mision.ejercicio.modo === 'hueco' ? 'Solo falta un trozo. ¿Cuál es?' : 'Ve paso a paso. Si te atascas, estoy aquí.' }
}

interface PanelProps { ubicacion: UbicacionEjercicio; mision: Mision; sinAyudas?: boolean }

export function PanelMision({ ubicacion, mision, sinAyudas = false }: PanelProps) {
  const { ejercicio } = ubicacion
  const grupo = hermanosDe(ubicacion)
  const ejemplos = ejemplosDe(ejercicio)
  const nova = loQueDiceNova(mision)
  return (
    <aside className="panel-mision" aria-label="Misión">
      <div className="flex items-center justify-between gap-2 text-xs">
        <Link to={ubicacion.temaId ? `/tema/${ubicacion.temaId}` : `/proyecto/${ubicacion.proyectoId ?? ''}`} className="volver-tema">← {ubicacion.titulo}</Link>
        <span className="shrink-0 text-suave">{grupo.indexOf(ejercicio.id) + 1} de {grupo.length}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className={`etiqueta-modo etiqueta-${ejercicio.modo ?? (ejercicio.nivel === 3 ? 'reto' : 'escribir')}`}>{tipoDeMision(ejercicio)}</span>
        <h1 className="m-0 font-titulo text-xl leading-tight font-bold text-fuerte">{tituloDe(ejercicio)}</h1>
      </div>
      <ol className="pasos">{(ejercicio.pasos ?? [ejercicio.enunciado]).map((p, i) => <li key={i}>{p}</li>)}</ol>
      {ejercicio.htmlBase ? <div><h2 className="panel-titulo">La página</h2><pre className="ejemplo">{ejercicio.htmlBase.replace(/></g, '>\n<')}</pre></div> : null}
      {ejemplos.length ? (
        <div><h2 className="panel-titulo">Ejemplo</h2>
          <pre className="ejemplo">{ejemplos.map((e) => `${e.entra}\n→ ${e.sale}`).join('\n')}</pre>
        </div>
      ) : null}
      <Objetivos mision={mision} />
      <div className="nova-caja">
        <Nova animo={nova.animo} tamano={78} />
        <p role="status">{nova.texto}</p>
      </div>
      {sinAyudas || mision.fase === 'aprobado' ? null : (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={mision.pedirPista} disabled={!mision.quedanPistas} className="boton-mini">💡 {mision.pistasVistas.length ? 'Otra pista' : 'Pista'}</button>
          <button type="button" onClick={mision.abrirClase} className="boton-mini">📖 Enséñame</button>
          <span className="ml-auto"><Corazones fallos={mision.fallos % MAX_INTENTOS} /></span>
        </div>
      )}
    </aside>
  )
}
