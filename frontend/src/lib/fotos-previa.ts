// Las imágenes de ejemplo que se pueden usar en las misiones de HTML y dónde está cada una de verdad.
export const FOTOS: Record<string, string> = {
  'nova.webp': '/img/profesor-saluda.webp',
  'planeta.webp': '/img/mundo-css.webp',
}

/** Cambia src="nova.webp" por la imagen ya cargada (data:), porque la vista previa no tiene red. */
export function ponerFotos(codigo: string, cargadas: Record<string, string>): string {
  return codigo.replace(/(\ssrc\s*=\s*)(["']?)(?:\.\/)?([\w-]+\.webp)\2(?=[\s>/])/gi, (todo, antes: string, _c: string, nombre: string) => (cargadas[nombre] ? `${antes}"${cargadas[nombre]}"` : todo))
}
