// Panel del profesor: mensaje, corrección (OK / FALLO), la pista del intento y el botón para pedir una pista.
import { Boton } from '../../../components/Boton'
import { Hud } from '../../../components/Hud'
import type { EstadoAula } from '../hooks/useAula'

export function PanelProfesor({ aula }: { aula: EstadoAula }) {
  return (
    <Hud className="flex flex-col gap-2.5 px-6 py-4">
      <div className="flex items-center gap-2 font-titulo text-xs tracking-hud text-acento">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="2" /><path d="M12 8V4" /><circle cx="12" cy="3" r="1" /><path d="M9 13h.01M15 13h.01M9 17h6" /></svg>
        PROFESOR
      </div>
      <p role="status" className="m-0 text-mensaje text-texto">{aula.mensaje}</p>
      {aula.resultados.length ? (
        <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-label="Corrección">
          {aula.resultados.map((r, i) => (
            <li key={i} className={`flex items-start gap-3 text-sm ${r.ok ? 'text-bien' : 'text-mal'}`}>
              <span className="shrink-0 rounded border px-1.5 font-codigo text-xs font-bold">{r.ok ? 'OK' : 'FALLO'}</span>
              <span className="leading-normal">
                {aula.lineaDeFallo[i] !== undefined && !/línea \d/.test(r.texto) ? <strong>Línea {(aula.lineaDeFallo[i] ?? 0) + 1}: </strong> : null}
                {r.texto}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {aula.pista ? <p className="m-0 text-sm text-acento-2">💡 Pista: {aula.pista}</p> : null}
      {aula.quedanPistas ? (
        <Boton variante="profesor" onClick={aula.verPista} className="self-start">{aula.pista ? '💡 Otra pista' : '💡 Ver pista'}</Boton>
      ) : null}
    </Hud>
  )
}
