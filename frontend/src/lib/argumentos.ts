// Parte una línea de terminal en palabras, respetando el texto entre comillas.

export function partirArgumentos(linea: string): string[] {
  const resultado: string[] = []
  const patron = /"([^"]*)"|'([^']*)'|(\S+)/g
  for (const coincidencia of linea.matchAll(patron)) {
    resultado.push(coincidencia[1] ?? coincidencia[2] ?? coincidencia[3] ?? '')
  }
  return resultado
}
