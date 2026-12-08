// Números "aleatorios" pero fijos (el mismo índice da siempre el mismo valor) para colocar estrellas, burbujas…
export const azar = (i: number, semilla = 1): number => {
  const x = Math.sin(i * 12.9898 + semilla * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** Lista de n elementos con posición, tamaño y retraso fijos. */
export const repartir = (n: number, semilla: number) =>
  Array.from({ length: n }, (_, i) => ({
    i,
    x: azar(i, semilla) * 100,
    y: azar(i, semilla + 1) * 100,
    t: 0.6 + azar(i, semilla + 2),
    d: azar(i, semilla + 3) * 6,
  }))
