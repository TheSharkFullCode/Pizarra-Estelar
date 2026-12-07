// Igualdad profunda para comparar lo que devuelve el código del alumno con lo esperado.

export function sonIguales(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const clavesA = Object.keys(a)
  const clavesB = Object.keys(b)
  if (clavesA.length !== clavesB.length) return false
  const objA = a as Record<string, unknown>
  const objB = b as Record<string, unknown>
  return clavesA.every((clave) => Object.hasOwn(objB, clave) && sonIguales(objA[clave], objB[clave]))
}
