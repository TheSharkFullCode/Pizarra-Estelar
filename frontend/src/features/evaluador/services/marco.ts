// Crea el iframe aislado (sin acceso a la web, al login ni a la red) y habla con él por mensajes.
import type { Trabajo } from '../../../marco/montar'
import type { Hallazgo } from '../../../marco/comprobar'
import type { Comprobacion } from '../../../types/temario'

const ESTILO = `body{margin:0;padding:14px;font:15px/1.5 system-ui,sans-serif;color:#1f2340;background:#fff}
button{padding:5px 12px;border-radius:8px;border:1px solid #8b5cf6;background:#f5f3ff;cursor:pointer;font:inherit}
input,select,textarea{padding:5px 9px;border-radius:8px;border:1px solid #b8bdd4;font:inherit}
.hecha{text-decoration:line-through;opacity:.6}.error{color:#be123c}.tarjeta,.caja{border:1px solid #d9d3f5;border-radius:10px;padding:8px 12px;margin:6px 0}
main.oscuro{background:#111633;color:#e6f1ff;padding:12px;border-radius:10px}main.claro{background:#fff7e0;padding:12px;border-radius:10px}`

let guion: Promise<string> | null = null
/** El programa del iframe va dentro de la página: si se cargara de fuera, el navegador taparía los errores del alumno. */
function cargarGuion(): Promise<string> {
  guion ??= fetch('/marco.js').then((r) => { if (!r.ok) throw new Error('No se ha podido cargar el aula'); return r.text() }).catch((e: unknown) => { guion = null; throw e })
  return guion
}

export async function paginaDelMarco(): Promise<string> {
  const programa = (await cargarGuion()).replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')
  const politica = `default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:`
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${politica}"><style>${ESTILO}</style></head><body></body><script>${programa}</script></html>`
}

export const PERMISOS_MARCO = 'allow-scripts allow-forms'
const TIEMPO_MAXIMO_MS = 15_000

/** Monta un iframe escondido, comprueba y lo tira. */
export async function comprobarEnMarco(trabajo: Trabajo, comprobaciones: Comprobacion[]): Promise<(Hallazgo | null)[]> {
  const iframe = document.createElement('iframe')
  iframe.setAttribute('sandbox', PERMISOS_MARCO)
  iframe.setAttribute('aria-hidden', 'true')
  iframe.title = 'Corrector'
  iframe.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0'
  iframe.srcdoc = await paginaDelMarco()
  return new Promise((resolver, rechazar) => {
    const terminar = (accion: () => void) => {
      window.clearTimeout(limite)
      window.removeEventListener('message', escuchar)
      iframe.remove()
      accion()
    }
    const escuchar = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow) return
      const datos = e.data as { listo?: boolean; hallazgos?: (Hallazgo | null)[] }
      if (datos.listo) iframe.contentWindow?.postMessage({ id: 1, accion: 'comprobar', trabajo, comprobaciones }, '*')
      else if (datos.hallazgos) terminar(() => resolver(datos.hallazgos!))
    }
    const limite = window.setTimeout(() => terminar(() => rechazar(new Error('El corrector no ha contestado'))), TIEMPO_MAXIMO_MS)
    window.addEventListener('message', escuchar)
    document.body.append(iframe)
  })
}
