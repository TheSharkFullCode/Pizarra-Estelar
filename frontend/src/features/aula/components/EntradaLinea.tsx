// El input donde el alumno escribe: Enter sube la línea, Ctrl+Enter entrega, ↑ edita la última.
import type { KeyboardEvent } from 'react'
import { Boton } from '../../../components/Boton'
import type { EstadoAula } from '../hooks/useAula'

function manejarTeclas(aula: EstadoAula) {
  return (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      void aula.entregar()
    } else if (e.key === 'Enter') {
      e.preventDefault()
      aula.enviarLinea()
    } else if (e.key === 'ArrowUp' && aula.entrada === '') {
      e.preventDefault()
      aula.editarUltima()
    }
  }
}

export function EntradaLinea({ aula }: { aula: EstadoAula }) {
  const alPulsar = manejarTeclas(aula)
  const corrigiendo = aula.fase === 'corrigiendo'
  const etiqueta = aula.esTerminal ? 'Comando' : aula.editando !== null ? `Editando la línea ${aula.editando + 1}` : 'Nueva línea'

  return (
    <div className="flex flex-wrap items-stretch gap-2">
      <div className="flex min-h-14 flex-[1_1_380px] items-center gap-3 rounded-xl border border-chip bg-entrada px-4 focus-within:border-acento">
        <label htmlFor="entrada-codigo" className="font-codigo text-lg font-bold text-acento" title={etiqueta}>{aula.esTerminal ? '$' : '›'}</label>
        <input
          id="entrada-codigo"
          aria-label={etiqueta}
          value={aula.entrada}
          onChange={(e) => aula.setEntrada(e.target.value)}
          onKeyDown={alPulsar}
          placeholder={aula.esTerminal ? 'escribe un comando y pulsa Enter' : 'escribe una línea y pulsa Enter'}
          autoComplete="off"
          spellCheck={false}
          autoFocus
          className="min-w-0 flex-1 border-0 bg-transparent font-codigo text-base text-fuerte outline-none focus-visible:outline-none"
        />
      </div>
      {aula.esTerminal
        ? <Boton onClick={aula.reiniciarTerminal}>Reiniciar terminal</Boton>
        : <Boton onClick={aula.borrarUltima}>Borrar línea</Boton>}
      <Boton variante="profesor" onClick={aula.abrirProfesor} disabled={corrigiendo}>Enséñame</Boton>
      {aula.corregible ? <Boton variante="neon" onClick={() => void aula.entregar()} disabled={corrigiendo}>{corrigiendo ? 'CORRIGIENDO…' : 'ENTREGAR'}</Boton> : null}
    </div>
  )
}
