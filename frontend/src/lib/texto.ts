// Utilidades de texto para la interfaz.

/** "1 ejercicio", "3 ejercicios": singular o plural según la cantidad. */
export const contar = (n: number, singular: string, plural: string): string => `${n} ${n === 1 ? singular : plural}`
