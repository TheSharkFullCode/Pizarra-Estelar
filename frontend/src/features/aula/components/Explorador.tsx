// Explorador de archivos como el de VS Code: se ve al momento lo que crean y borran los comandos.
import { HOME, obtenerCarpeta, rutaTexto, type Carpeta } from '../../../lib/vfs'
import type { EstadoTerminal } from '../../../lib/terminal'

const SIN_ABRIR = new Set(['node_modules', 'public', 'assets'])

function Rama({ carpeta, ruta, actual }: { carpeta: Carpeta; ruta: string[]; actual: string }) {
  const hijos = Object.entries(carpeta.hijos).sort(([a, x], [b, y]) => (x.tipo === y.tipo ? a.localeCompare(b) : x.tipo === 'carpeta' ? -1 : 1))
  return (
    <ul>
      {hijos.map(([nombre, nodo]) => {
        const suya = [...ruta, nombre]
        const aqui = rutaTexto(suya) === actual
        return (
          <li key={nombre}>
            <span className={`explorador-fila ${aqui ? 'explorador-aqui' : ''}`}>
              <span aria-hidden="true">{nodo.tipo === 'carpeta' ? (aqui ? '📂' : '📁') : '📄'}</span>{nombre}
              {aqui ? <em>estás aquí</em> : null}
            </span>
            {nodo.tipo === 'carpeta' && !SIN_ABRIR.has(nombre) ? <Rama carpeta={nodo} ruta={suya} actual={actual} /> : null}
          </li>
        )
      })}
    </ul>
  )
}

export function Explorador({ estado }: { estado: EstadoTerminal }) {
  const casa = obtenerCarpeta(estado.vfs, HOME)
  return (
    <section className="explorador" aria-label="Explorador de archivos">
      <h2>Explorador</h2>
      {casa ? <Rama carpeta={casa} ruta={HOME} actual={rutaTexto(estado.vfs.cwd)} /> : <p>Tu carpeta ya no existe. Pulsa «Empezar de nuevo».</p>}
    </section>
  )
}
