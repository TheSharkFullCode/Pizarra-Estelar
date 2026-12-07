// Revisa el nombre de un proyecto de Vite: que tenga que ver con el encargo y que npm lo acepte.

const FORMATO_NPM = /^[a-z0-9]+(-[a-z0-9]+)*$/

const normalizar = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function revisarNombreProyecto(nombre: string, relacionadoCon: string[]): { relacionado: boolean; formatoValido: boolean } {
  const limpio = normalizar(nombre)
  return {
    relacionado: relacionadoCon.some((raiz) => limpio.includes(normalizar(raiz))),
    formatoValido: FORMATO_NPM.test(nombre),
  }
}

/** Convierte cualquier nombre en uno válido para npm: sin tildes, en minúsculas y con guiones. */
export function sugerirNombre(nombre: string): string {
  return normalizar(nombre).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'mi-proyecto'
}
