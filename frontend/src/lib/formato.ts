// Convierte valores de JavaScript en texto legible para los mensajes del profesor.

export function mostrarValor(valor: unknown): string {
  if (typeof valor === 'string') return `"${valor}"`
  if (Array.isArray(valor)) return `[${valor.map(mostrarValor).join(', ')}]`
  if (valor !== null && typeof valor === 'object') {
    const pares = Object.entries(valor).map(([clave, v]) => `${clave}: ${mostrarValor(v)}`)
    return pares.length ? `{ ${pares.join(', ')} }` : '{}'
  }
  return String(valor)
}
