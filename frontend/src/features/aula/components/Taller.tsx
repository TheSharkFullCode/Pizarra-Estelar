// Modo Taller: teoría y ejemplo del profesor, y pasos que el alumno marca tras hacerlo en su archivo.
import { Boton } from '../../../components/Boton'
import { Hud } from '../../../components/Hud'
import { TarjetaTeoria } from '../../../components/TarjetaTeoria'
import { TEXTOS } from '../../../data/textos'
import { tarjetasDe } from '../../../lib/temario'
import type { Ejercicio } from '../../../types/temario'
import type { useTaller } from '../hooks/useTaller'
import { Pizarra } from './Pizarra'
import { PizarraPlay } from './PizarraPlay'

type EstadoTaller = ReturnType<typeof useTaller>

function ListaPasos({ taller }: { taller: EstadoTaller }) {
  return (
    <Hud className="flex flex-col gap-3 px-6 py-5">
      <h2 className="m-0 font-titulo text-xs tracking-hud text-acento">TUS PASOS (márcalos cuando los tengas)</h2>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {taller.pasos.map((paso, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-3 text-mensaje">
              <input type="checkbox" checked={taller.marcados[i] ?? false} onChange={() => taller.alternarPaso(i)} disabled={taller.hecho} className="mt-1 h-5 w-5 accent-[var(--acento)]" />
              <span className={taller.marcados[i] ? 'text-bien' : 'text-texto'}>{paso}</span>
            </label>
          </li>
        ))}
      </ul>
      {taller.pistas.map((p, i) => <p key={i} className="m-0 text-sm text-acento-2">💡 Pista: {p}</p>)}
      <div className="flex flex-wrap gap-2">
        {taller.quedanPistas && !taller.hecho ? <Boton variante="profesor" onClick={taller.verPista}>Ver una pista</Boton> : null}
        <Boton variante="neon" onClick={taller.completar} disabled={!taller.todosMarcados || taller.hecho}>{taller.hecho ? '✅ HECHO' : '✅ LO HE HECHO'}</Boton>
      </div>
      <p role="status" className="m-0 text-mensaje text-texto">{taller.hecho ? TEXTOS.tallerHecho : TEXTOS.tallerInstrucciones}</p>
    </Hud>
  )
}

export function Taller({ ejercicio, taller }: { ejercicio: Ejercicio; taller: EstadoTaller }) {
  const partida = ejercicio.codigoInicial?.replace(/\n$/, '').split('\n') ?? []
  return (
    <div className="flex flex-col gap-5">
      <p className="titulo-taller m-0 font-titulo text-xs tracking-hud-ancho text-acento-2">🛠️ MODO TALLER · hazlo en tu archivo <code className="font-codigo tracking-normal normal-case">{ejercicio.archivo ?? 'src/App.jsx'}</code></p>
      <div className="grid gap-4 md:grid-cols-2">{tarjetasDe(ejercicio.teoriaIds).map((t) => <TarjetaTeoria key={t.id} tarjeta={t} />)}</div>
      <PizarraPlay titulo="PIZARRA · EL PROFESOR TE ENSEÑA" lineas={ejercicio.ejemploProfesor} />
      {partida.length ? <Pizarra titulo="TU PUNTO DE PARTIDA" lineas={partida.map((texto) => ({ texto, tipo: 'codigo' }))} vacia="" /> : null}
      <ListaPasos taller={taller} />
    </div>
  )
}
