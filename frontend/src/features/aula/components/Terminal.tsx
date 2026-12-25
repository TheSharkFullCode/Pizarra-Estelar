// Terminal de VS Code: el cursor está en la propia línea, como en la de verdad.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Mision } from '../hooks/useMision'

export function Terminal({ mision }: { mision: Mision }) {
  const { terminal } = mision
  const [entrada, setEntrada] = useState('')
  const [atras, setAtras] = useState(0)
  const campo = useRef<HTMLInputElement>(null)
  const fin = useRef<HTMLDivElement>(null)
  const { historial } = terminal.estado
  useEffect(() => { fin.current?.scrollIntoView({ block: 'nearest' }) }, [terminal.pantalla.length])

  const irA = (paso: number) => {
    const nuevo = Math.min(Math.max(paso, 0), historial.length)
    setAtras(nuevo)
    setEntrada(nuevo === 0 ? '' : historial[historial.length - nuevo] ?? '')
  }
  const teclas = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) mision.comprobar()
    else if (e.key === 'Enter') { terminal.escribir(entrada); mision.limpiarMarcas(); setEntrada(''); setAtras(0) }
    else if (e.key === 'ArrowUp') irA(atras + 1)
    else if (e.key === 'ArrowDown') irA(atras - 1)
    else return
    e.preventDefault()
  }

  return (
    <div className="terminal" onClick={() => { if (!window.getSelection()?.toString()) campo.current?.focus() }}>
      <div role="log" aria-label="Terminal">
        {terminal.pantalla.map((l, i) => (
          <p key={i} className={l.indicador === undefined ? 'terminal-salida' : ''}>
            {l.indicador === undefined ? null : <span className="terminal-indicador">{l.indicador} </span>}{l.texto}
          </p>
        ))}
      </div>
      <label className="terminal-linea">
        <span className="terminal-indicador">{terminal.indicador}</span>
        <input ref={campo} id="entrada-terminal" aria-label="Escribe un comando" value={entrada} onChange={(e) => setEntrada(e.target.value)} onKeyDown={teclas} autoFocus autoComplete="off" autoCapitalize="off" spellCheck={false} disabled={mision.fase === 'aprobado'} />
      </label>
      <div ref={fin} />
    </div>
  )
}
