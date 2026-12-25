// Logo de la cabecera: una estrella y el nombre.
import { TEXTOS } from '../data/textos'

export function Logo() {
  return (
    <span className="logo-app">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="var(--oro)" /></svg>
      <span className="titulo-degradado font-titulo">{TEXTOS.marca}</span>
    </span>
  )
}
