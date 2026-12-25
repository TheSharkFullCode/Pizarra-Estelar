import type { Modulo } from '../../types/temario'

export const jsControl: Modulo = {
  id: 'js-control', numero: '02', titulo: 'Condicionales y bucles', emoji: '🔀',
  descripcion: 'Tomar decisiones con if y switch, y repetir con for, for…of y while.',
  temas: [
    {
      id: 'js-if',
      titulo: 'if / else y switch',
      ejemploInicial: ['const hora = 9', 'if (hora < 12) {', '  console.log("Buenos días")', '} else {', '  console.log("Buenas tardes")', '}'],
      teoria: [
        { id: 'if', titulo: '¿Qué es if / else?', que: 'Ejecuta un bloque si la condición es verdadera. Con `else if` encadenas más casos.', sintaxis: 'if (saldo > 0) {\n  …\n} else if (saldo === 0) {\n  …\n} else {\n  …\n}' },
        { id: 'logicos', titulo: '¿Qué son && y ||?', que: '`&&` = las dos cosas a la vez. `||` = al menos una. `!` le da la vuelta.', sintaxis: 'if (nota >= 7 && nota < 9) { … }' },
        { id: 'switch', titulo: '¿Qué es switch?', que: 'Compara un valor con varios casos. Cada caso termina en `break`. `default` es "ninguno de los anteriores".', sintaxis: 'switch (metodo) {\n  case "Bizum":\n    …\n    break\n  default:\n    …\n}' },
      ],
      ejercicios: [
        { id: 'js-15', nivel: 1, lenguaje: 'js', enunciado: 'Crea esPar(n) que devuelva true si n es par.', pistas: ['Un número es par si su resto entre 2 es 0.'],
          comprobaciones: [{ tipo: 'test', llamada: 'esPar(4)', espera: true }, { tipo: 'test', llamada: 'esPar(7)', espera: false }, { tipo: 'test', llamada: 'esPar(0)', espera: true }],
          ejemploProfesor: ['function esMultiploDe3(n) {', '  return n % 3 === 0', '}'], teoriaIds: ['if', 'aritmeticos'], origen: 'Ejemplo par-impar' },
        { id: 'js-16', nivel: 2, lenguaje: 'js', enunciado: 'Crea calificar(nota): 9–10 "Sobresaliente", 7–8.9 "Notable", 6–6.9 "Bien", 5–5.9 "Suficiente", 3–4.9 "Insuficiente", 0–2.9 "Muy deficiente" y si no "Nota no válida".', pistas: ['Empieza por la nota más alta.', 'Comprueba primero que está entre 0 y 10.'],
          comprobaciones: [{ tipo: 'test', llamada: 'calificar(9.5)', espera: 'Sobresaliente' }, { tipo: 'test', llamada: 'calificar(7)', espera: 'Notable' }, { tipo: 'test', llamada: 'calificar(6.5)', espera: 'Bien' }, { tipo: 'test', llamada: 'calificar(5)', espera: 'Suficiente' }, { tipo: 'test', llamada: 'calificar(4)', espera: 'Insuficiente' }, { tipo: 'test', llamada: 'calificar(1)', espera: 'Muy deficiente' }, { tipo: 'test', llamada: 'calificar(3)', espera: 'Insuficiente' }, { tipo: 'test', llamada: 'calificar(2.9)', espera: 'Muy deficiente' }, { tipo: 'test', llamada: 'calificar(10)', espera: 'Sobresaliente' }, { tipo: 'test', llamada: 'calificar(8.9)', espera: 'Notable' }, { tipo: 'test', llamada: 'calificar(0)', espera: 'Muy deficiente' }, { tipo: 'test', llamada: 'calificar(12)', espera: 'Nota no válida' }, { tipo: 'test', llamada: 'calificar(-1)', espera: 'Nota no válida' }],
          ejemploProfesor: ['function talla(cm) {', '  if (cm < 160) return "S"', '  else if (cm < 175) return "M"', '  else return "L"', '}'], teoriaIds: ['if', 'logicos'], origen: 'IF Anidado' },
        { id: 'js-17', nivel: 2, lenguaje: 'js', enunciado: 'Crea tipoPago(metodo) con switch: "Tarjeta" y "Bizum" devuelven "Pago digital", "Efectivo" devuelve "Pago en mano" y lo demás "Otro método".', pistas: ['Dos case seguidos comparten el mismo código.'],
          comprobaciones: [{ tipo: 'test', llamada: 'tipoPago("Bizum")', espera: 'Pago digital' }, { tipo: 'test', llamada: 'tipoPago("Tarjeta")', espera: 'Pago digital' }, { tipo: 'test', llamada: 'tipoPago("Efectivo")', espera: 'Pago en mano' }, { tipo: 'test', llamada: 'tipoPago("Cheque")', espera: 'Otro método' }, { tipo: 'usa', que: 'switch' }],
          ejemploProfesor: ['switch (dia) {', '  case "sábado":', '  case "domingo":', '    return "Finde"', '  default:', '    return "Laborable"', '}'], teoriaIds: ['switch'], origen: 'Iframe con Javascript (switch)' },
      ],
    },
    {
      id: 'js-bucles',
      titulo: 'Bucles',
      ejemploInicial: ['for (let i = 1; i <= 3; i++) {', '  console.log(i)', '}', '// 1  2  3'],
      teoria: [
        { id: 'for', titulo: '¿Qué es un for?', que: 'Repite un bloque un número de veces. Tiene inicio, condición y paso.', sintaxis: 'for (let i = 0; i < 5; i++) {\n  console.log(i)\n}' },
        { id: 'for-of', titulo: '¿Qué es for…of?', que: 'La forma más cómoda de recorrer un array, elemento a elemento.', sintaxis: 'for (const g of gastos) {\n  total += g\n}' },
        { id: 'while', titulo: '¿Qué son while y do…while?', que: 'Repiten mientras se cumpla la condición. `do…while` se ejecuta al menos una vez.', sintaxis: 'let n = 0\nwhile (n < 3) {\n  n++\n}', errorTipico: 'Si la condición nunca se vuelve falsa, el bucle es infinito.' },
        { id: 'break', titulo: '¿Qué son break y continue?', que: '`break` sale del bucle. `continue` salta a la siguiente vuelta.', sintaxis: 'for (const n of numeros) {\n  if (n < 0) continue\n  if (n > 100) break\n}' },
        { id: 'random', titulo: '¿Cómo saco un número aleatorio?', que: '`Math.random()` da un decimal entre 0 y 1. Para un entero entre min y max se combina con `Math.floor`.', sintaxis: 'Math.floor(Math.random() * (max - min + 1)) + min' },
      ],
      ejercicios: [
        { id: 'js-18', nivel: 1, lenguaje: 'js', enunciado: 'Muestra por consola los números del 1 al 5 con un for.', pistas: ['Empieza en 1 y para en 5 (<=).'],
          comprobaciones: [{ tipo: 'consola', espera: ['1', '2', '3', '4', '5'] }, { tipo: 'usa', que: 'for' }], ejemploProfesor: ['for (let i = 10; i >= 8; i--) {', '  console.log(i)', '}'], teoriaIds: ['for'] },
        { id: 'js-19', nivel: 2, lenguaje: 'js', enunciado: 'Crea sumarGastos(gastos) que sume todos los números del array con for…of.', pistas: ['let total = 0 antes del bucle.'],
          comprobaciones: [{ tipo: 'test', llamada: 'sumarGastos([12, 45, 8])', espera: 65 }, { tipo: 'test', llamada: 'sumarGastos([])', espera: 0 }, { tipo: 'usa', que: 'for…of' }],
          ejemploProfesor: ['let mayor = 0', 'for (const n of [3, 9, 4]) {', '  if (n > mayor) mayor = n', '}'], teoriaIds: ['for-of'] },
        { id: 'js-20', nivel: 2, lenguaje: 'js', enunciado: 'Crea paresEntre(desde, hasta) que devuelva un array con los pares de ese rango.', pistas: ['Recorre el rango y guarda con push los que cumplan n % 2 === 0.'],
          comprobaciones: [{ tipo: 'test', llamada: 'paresEntre(5, 12)', espera: [6, 8, 10, 12] }, { tipo: 'test', llamada: 'paresEntre(1, 3)', espera: [2] }],
          ejemploProfesor: ['const multiplos = []', 'for (let i = 1; i <= 20; i++) {', '  if (i % 5 === 0) multiplos.push(i)', '}'], teoriaIds: ['for', 'aritmeticos'], origen: 'Ejemplo par-impar (do…while)' },
        { id: 'js-21', nivel: 2, lenguaje: 'js', enunciado: 'Crea dado() que devuelva un entero aleatorio del 1 al 6.', pistas: ['Math.random() da un decimal entre 0 y 1. Multiplícalo por cuántos números quieres.', 'Math.floor quita los decimales y deja del 0 al 5. ¿Qué falta para que sea del 1 al 6?'],
          comprobaciones: [{ tipo: 'rango', llamada: 'dado()', min: 1, max: 6, veces: 200 }, { tipo: 'usa', que: 'Math.random' }],
          ejemploProfesor: ['const moneda = () => Math.random() < 0.5 ? "cara" : "cruz"'], teoriaIds: ['random'], origen: 'Ejemplos de calculos faciles' },
        { id: 'js-22', nivel: 3, lenguaje: 'js', enunciado: 'Reto: crea parAleatorio(min, max) que devuelva [menor, mayor], dos números aleatorios distintos del rango, el primero más pequeño. Usa do…while para repetir hasta que sean distintos.', pistas: ['Genera los dos dentro del do.', 'Repite mientras sean iguales.', 'Al final, ordénalos.'],
          comprobaciones: [{ tipo: 'usa', que: 'do…while' }, { tipo: 'test', llamada: '(() => { for (let i = 0; i < 100; i++) { const [a, b] = parAleatorio(1, 10); if (!(a < b && a >= 1 && b <= 10)) return false } return true })()', espera: true, objetivo: 'Cien veces seguidas: dos números distintos, dentro del rango y en orden', mal: 'Alguna vez salen iguales, desordenados o fuera del rango' }],
          ejemploProfesor: ['let clave', 'do {', '  clave = Math.floor(Math.random() * 100)', '} while (clave % 7 !== 0)'], teoriaIds: ['while', 'random'], origen: 'Ejemplos de calculos faciles' },
      ],
    },
  ],
}
