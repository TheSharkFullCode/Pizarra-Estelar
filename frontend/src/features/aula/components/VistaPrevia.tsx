// Pinta la página mientras se escribe. HTML y CSS, sin scripts; DOM y React, en el iframe aislado.
import { useEffect, useMemo, useRef, useState } from 'react'
import { enEspanol } from '../../../lib/errores-es'
import { ponerFotos } from '../../../lib/fotos-previa'
import { prepararParaMarco } from '../../../lib/proteger-bucles'
import type { Ejercicio } from '../../../types/temario'
import { paginaDelMarco, PERMISOS_MARCO } from '../../evaluador/services/marco'
import { useFotos } from '../hooks/useFotos'

const ESPERA_MS = 450

function useConRetraso(valor: string): string {
  const [tranquilo, setTranquilo] = useState(valor)
  useEffect(() => {
    const t = window.setTimeout(() => setTranquilo(valor), ESPERA_MS)
    return () => window.clearTimeout(t)
  }, [valor])
  return tranquilo
}

const base = (cabeza: string, cuerpo: string) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><style>body{font:15px/1.5 system-ui,sans-serif}</style>${cabeza}</head><body>${cuerpo}</body></html>`

function Estatica({ ejercicio, codigo }: { ejercicio: Ejercicio; codigo: string }) {
  const fotos = useFotos(codigo)
  const pagina = ejercicio.lenguaje === 'css' ? base(`<style>${codigo.replace(/<\/style/gi, '')}</style>`, ejercicio.htmlBase ?? '') : base('', ponerFotos(codigo, fotos))
  return <iframe title="Vista previa" sandbox="" srcDoc={pagina} className="marco-previa" />
}

function Viva({ ejercicio, codigo }: { ejercicio: Ejercicio; codigo: string }) {
  const marco = useRef<HTMLIFrameElement>(null)
  const [listo, setListo] = useState(false)
  const [errorMarco, setErrorMarco] = useState<string | null>(null)
  const [pagina, setPagina] = useState<string | null>(null)
  useEffect(() => {
    let activo = true
    paginaDelMarco().then((p) => activo && setPagina(p), () => activo && setErrorMarco('No se ha podido cargar la vista previa.'))
    return () => { activo = false }
  }, [])
  // El componente que se mira es el de la primera comprobación (con sus props de ejemplo).
  const primera = ejercicio.comprobaciones.find((c) => c.tipo === 'react')
  const preparado = useMemo(() => {
    if (codigo.includes('___')) return { error: 'Rellena el hueco y verás aquí el resultado.' }
    try { return { codigo: prepararParaMarco(codigo) } } catch { return { error: 'Termina de escribir y verás aquí el resultado.' } }
  }, [codigo])

  useEffect(() => {
    const escuchar = (e: MessageEvent) => {
      if (e.source !== marco.current?.contentWindow) return
      const datos = e.data as { listo?: boolean; id?: number; error?: string | null }
      if (datos.listo) setListo(true)
      else if (datos.id !== undefined) setErrorMarco(datos.error ?? null)
    }
    window.addEventListener('message', escuchar)
    return () => window.removeEventListener('message', escuchar)
  }, [])

  useEffect(() => {
    if (!listo || preparado.codigo === undefined) return
    const trabajo = { lenguaje: ejercicio.lenguaje === 'dom' ? 'dom' : 'react', codigo: preparado.codigo, htmlBase: ejercicio.htmlBase ?? '' }
    marco.current?.contentWindow?.postMessage({ id: 1, accion: 'pintar', trabajo, componente: primera?.componente, props: primera?.props }, '*')
  }, [listo, preparado, ejercicio, primera])

  const error = preparado.error ?? (errorMarco ? enEspanol(errorMarco) : null)
  return (
    <>
      {pagina ? <iframe ref={marco} title="Vista previa" sandbox={PERMISOS_MARCO} srcDoc={pagina} className="marco-previa" /> : null}
      {error ? <p className="previa-aviso">{error}</p> : null}
    </>
  )
}

export function VistaPrevia({ ejercicio, codigo }: { ejercicio: Ejercicio; codigo: string }) {
  const tranquilo = useConRetraso(codigo)
  return (
    <section className="previa" aria-label="Vista previa">
      <h2 className="previa-titulo">Así se ve</h2>
      <div className="previa-hoja">
        {ejercicio.lenguaje === 'html' || ejercicio.lenguaje === 'css' ? <Estatica ejercicio={ejercicio} codigo={tranquilo} /> : <Viva ejercicio={ejercicio} codigo={tranquilo} />}
      </div>
    </section>
  )
}
