// Menú de ajustes: modo día o noche, color del editor, fondo del aula y la cuenta.
import { ESCENAS } from '../data/escenas'
import { TEMAS_PIZARRA } from '../data/temas-pizarra'
import { cerrarSesion } from '../features/auth/services/auth'
import { igualarConNube } from '../features/progreso/partidaNube'
import { useAjustes } from '../store/ajustesStore'
import { useSesion } from '../store/sesionStore'
import type { EstadoNube } from '../types/sesion'

const NUBE: Record<EstadoNube, { icono: string; texto: string }> = {
  local: { icono: '💾', texto: 'Guardado en este navegador' },
  sincronizando: { icono: '☁️', texto: 'Guardando…' },
  'al-dia': { icono: '☁️', texto: 'Guardado en la nube' },
  error: { icono: '⚠️', texto: 'No se ha podido guardar en la nube. Está guardado en este navegador.' },
}

const ESPERA_AL_SALIR_MS = 3000

/** Sube lo pendiente antes de salir. Si la nube no contesta, se sale igual: está guardado en el navegador. */
async function salir(usuarioId: string) {
  await Promise.race([igualarConNube(usuarioId).catch(() => undefined), new Promise((r) => setTimeout(r, ESPERA_AL_SALIR_MS))])
  await cerrarSesion()
}

export function MenuAjustes() {
  const a = useAjustes()
  const { usuario, estadoNube, reintentar } = useSesion()
  const nube = NUBE[estadoNube]
  return (
    <details className="ajustes">
      <summary aria-label="Ajustes"><span aria-hidden="true">⚙️</span>{estadoNube === 'error' ? <span aria-hidden="true">⚠️</span> : null}</summary>
      <div className="ajustes-caja">
        <button type="button" onClick={a.alternarModo} className="boton-mini">{a.modo === 'noche' ? '☀️ Modo día' : '🌙 Modo noche'}</button>
        <fieldset><legend>Color del editor</legend>
          {TEMAS_PIZARRA.map((t) => <button key={t.id} type="button" aria-pressed={a.temaPizarra === t.id} onClick={() => a.elegirTemaPizarra(t.id)} className="muestra" style={{ background: t.fondo, borderColor: t.acento }} title={t.nombre} aria-label={t.nombre} />)}
        </fieldset>
        <fieldset><legend>Fondo del aula</legend>
          {[{ id: 'auto' as const, emoji: '✨', nombre: 'Cambia solo' }, ...ESCENAS].map((e) => <button key={e.id} type="button" aria-pressed={a.escena === e.id} onClick={() => a.elegirEscena(e.id)} className="muestra" title={e.nombre} aria-label={e.nombre}>{e.emoji}</button>)}
        </fieldset>
        <p role="status">{nube.icono} {nube.texto}</p>
        {estadoNube === 'error' ? <button type="button" onClick={reintentar} className="boton-mini">Reintentar</button> : null}
        {usuario ? <button type="button" onClick={() => void salir(usuario.id)} className="boton-mini" title={usuario.email}>🚪 Salir</button> : null}
      </div>
    </details>
  )
}
