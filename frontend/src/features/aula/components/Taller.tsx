// Lado derecho del aula: una ventana como VS Code, con el editor o la terminal, el resultado y los botones.
import type { ReactNode } from 'react'
import { Boton } from '../../../components/Boton'
import { TEMAS_PIZARRA } from '../../../data/temas-pizarra'
import { useAjustes } from '../../../store/ajustesStore'
import type { Lenguaje } from '../../../types/temario'
import { Editor } from '../editor/Editor'
import type { Mision } from '../hooks/useMision'
import { Consola } from './Consola'
import { Explorador } from './Explorador'
import { Terminal } from './Terminal'
import { VistaPrevia } from './VistaPrevia'

const ARCHIVOS: Record<Exclude<Lenguaje, 'terminal'>, string> = { html: 'index.html', css: 'estilos.css', js: 'app.js', dom: 'app.js', react: 'src/App.jsx' }

export function Taller({ mision, pie }: { mision: Mision; pie: ReactNode }) {
  const { ejercicio } = mision
  const elegido = useAjustes((s) => s.temaPizarra)
  const tema = TEMAS_PIZARRA.find((t) => t.id === elegido) ?? TEMAS_PIZARRA[0]!
  const lenguaje = ejercicio.lenguaje
  return (
    <section className={`ventana ${tema.clase}`} style={{ background: tema.fondo }} aria-label="Tu mesa de trabajo">
      <div className="ventana-barra">
        <span className="ventana-puntos" aria-hidden="true"><i /><i /><i /></span>
        <span className="ventana-pestana">{lenguaje === 'terminal' ? '>_ Terminal · PowerShell' : ejercicio.archivo ?? ARCHIVOS[lenguaje]}</span>
      </div>
      {lenguaje === 'terminal' ? (
        <div className="mesa mesa-terminal"><Explorador estado={mision.terminal.estado} /><Terminal mision={mision} /></div>
      ) : (
        <div className="mesa">
          <div className="min-h-0 min-w-0"><Editor key={mision.version} lenguaje={lenguaje} inicial={mision.codigo} alCambiar={mision.cambiarCodigo} alComprobar={mision.comprobar} lineaFallo={mision.lineaFallo} /></div>
          {lenguaje === 'js' ? <Consola ejercicio={ejercicio} codigo={mision.codigo} /> : <VistaPrevia ejercicio={ejercicio} codigo={mision.codigo} />}
        </div>
      )}
      {mision.fase === 'aprobado' ? pie : (
        <div className="ventana-pie">
          <button type="button" onClick={mision.empezarDeNuevo} className="boton-mini">↺ Empezar de nuevo</button>
          <span className="atajo">Ctrl + Enter</span>
          <Boton variante="neon" onClick={mision.comprobar} disabled={mision.fase === 'corrigiendo'}>{mision.fase === 'corrigiendo' ? 'Comprobando…' : '✔ Comprobar'}</Boton>
        </div>
      )}
    </section>
  )
}
