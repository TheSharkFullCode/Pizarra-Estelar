import type { Modulo } from '../../types/temario'

export const jsFunciones: Modulo = {
  id: 'js-funciones', numero: '03', titulo: 'Funciones', emoji: '🧩',
  descripcion: 'Declarar funciones, parámetros, return, arrow functions y funciones que usan otras.',
  temas: [
    {
      id: 'js-funciones-basicas',
      titulo: 'Funciones y return',
      ejemploInicial: ['function triple(n) {', '  return n * 3', '}', 'triple(3) // 9'],
      teoria: [
        { id: 'funcion-que-es', titulo: '¿Qué es una función?', que: 'Una caja con nombre que recibe datos (parámetros) y hace algo con ellos. La escribes una vez y la usas muchas.', sintaxis: 'function nombre(parametro) {\n  // …\n}' },
        { id: 'return', titulo: '¿Para qué sirve return?', que: '`return` devuelve el resultado y termina la función. Sin return, la función devuelve `undefined`.', sintaxis: 'function sumar(a, b) {\n  return a + b\n}', errorTipico: 'console.log muestra, pero NO devuelve.' },
        { id: 'arrow', titulo: '¿Qué es una arrow function?', que: 'Una forma corta de escribir funciones. Si solo tiene una expresión, devuelve sin escribir return.', sintaxis: 'const doblarPro = (valor = 0) => valor * 2' },
        { id: 'defecto', titulo: '¿Qué es un valor por defecto?', que: 'El valor que toma un parámetro si no le pasas nada.', sintaxis: 'const saludar = (nombre = "amigo") => `Hola ${nombre}`' },
      ],
      ejercicios: [
        { id: 'js-23', nivel: 1, lenguaje: 'js', enunciado: 'Crea una función doble que reciba un número y devuelva su doble.', pistas: ['function doble(n) { … }', 'Te falta devolver: return.'],
          comprobaciones: [{ tipo: 'existeFuncion', nombre: 'doble', mal: 'No encuentro la función doble. ¿Se llama exactamente así?' }, { tipo: 'usa', que: 'return', mal: 'La función no devuelve nada: te falta return' }, { tipo: 'test', llamada: 'doble(4)', espera: 8 }, { tipo: 'test', llamada: 'doble(-3)', espera: -6 }, { tipo: 'test', llamada: 'doble(0)', espera: 0 }],
          ejemploProfesor: ['// Una función que multiplica por 3', 'function triple(n) {', '  return n * 3 // devuelve el resultado', '}', 'triple(3) // → 9'], teoriaIds: ['funcion-que-es', 'return'] },
        { id: 'js-24', nivel: 1, lenguaje: 'js', enunciado: 'Escribe doble otra vez, ahora como arrow function con valor por defecto 0.', pistas: ['const doble = (n = 0) => …'],
          comprobaciones: [{ tipo: 'usa', que: '=>' }, { tipo: 'test', llamada: 'doble(5)', espera: 10 }, { tipo: 'test', llamada: 'doble()', espera: 0 }],
          ejemploProfesor: ['const mitad = (n = 0) => n / 2'], teoriaIds: ['arrow', 'defecto'] },
        { id: 'js-25', nivel: 2, lenguaje: 'js', enunciado: 'Crea areaRectangulo(base, altura) como arrow function.', pistas: ['Una arrow corta devuelve sola lo que va detrás de =>'],
          comprobaciones: [{ tipo: 'usa', que: '=>' }, { tipo: 'test', llamada: 'areaRectangulo(3, 4)', espera: 12 }, { tipo: 'test', llamada: 'areaRectangulo(10, 2)', espera: 20 }],
          ejemploProfesor: ['const areaTriangulo = (b, h) => (b * h) / 2'], teoriaIds: ['arrow'] },
        { id: 'js-26', nivel: 2, lenguaje: 'js', enunciado: 'Crea mayorYMenor(a, b) que devuelva un array [menor, mayor].', pistas: ['Math.min y Math.max, o un if.'],
          comprobaciones: [{ tipo: 'test', llamada: 'mayorYMenor(8, 3)', espera: [3, 8] }, { tipo: 'test', llamada: 'mayorYMenor(2, 9)', espera: [2, 9] }],
          ejemploProfesor: ['const extremos = (lista) => [Math.min(...lista), Math.max(...lista)]'], teoriaIds: ['return'] },
      ],
    },
    {
      id: 'js-funciones-validar',
      titulo: 'Funciones que validan',
      ejemploInicial: ['function esCodigoPostal(cp) {', '  return cp.length === 5 && !Number.isNaN(Number(cp))', '}', 'esCodigoPostal("28021") // true'],
      teoria: [
        { id: 'validar', titulo: '¿Qué es una función que valida?', que: 'Recibe un dato y devuelve true o false según cumpla unas reglas. Así separas la comprobación del resto del código.', sintaxis: 'function esValido(dato) {\n  if (…) return false\n  return true\n}' },
        { id: 'starts', titulo: '¿Cómo miro cómo empieza un texto?', que: '`startsWith` comprueba el principio. `length` te da cuántos caracteres tiene.', sintaxis: '"612345678".startsWith("6") // true\n"612345678".length         // 9' },
        { id: 'regex-digitos', titulo: '¿Cómo compruebo que solo hay dígitos?', que: 'Una expresión regular: `/^\\d+$/` significa "de principio a fin, solo dígitos".', sintaxis: '/^\\d+$/.test("12345") // true\n/^\\d+$/.test("12a")   // false' },
      ],
      ejercicios: [
        { id: 'js-27', nivel: 2, lenguaje: 'js', enunciado: 'Crea esMovilValido(numero): 9 dígitos y empieza por 6 o 7.', pistas: ['length === 9', 'startsWith("6") || startsWith("7")', 'y que sean solo dígitos.'],
          comprobaciones: [{ tipo: 'test', llamada: 'esMovilValido("612345678")', espera: true }, { tipo: 'test', llamada: 'esMovilValido("712345678")', espera: true }, { tipo: 'test', llamada: 'esMovilValido("912345678")', espera: false }, { tipo: 'test', llamada: 'esMovilValido("61234")', espera: false }, { tipo: 'test', llamada: 'esMovilValido("6123a5678")', espera: false }],
          ejemploProfesor: ['function esDni(dni) {', '  return dni.length === 9 && /^\\d{8}[A-Z]$/.test(dni)', '}'], teoriaIds: ['validar', 'starts', 'regex-digitos'], origen: 'control de telefonos (comprobarmovil)' },
        { id: 'js-28', nivel: 2, lenguaje: 'js', enunciado: 'Crea esFijoValido(numero): 9 dígitos y empieza por 8 o 9.', pistas: ['Igual que el móvil, cambiando los primeros dígitos.'],
          comprobaciones: [{ tipo: 'test', llamada: 'esFijoValido("912345678")', espera: true }, { tipo: 'test', llamada: 'esFijoValido("812345678")', espera: true }, { tipo: 'test', llamada: 'esFijoValido("612345678")', espera: false }, { tipo: 'test', llamada: 'esFijoValido("9123")', espera: false }],
          ejemploProfesor: ['const esPin = (pin) => pin.length === 4 && /^\\d+$/.test(pin)'], teoriaIds: ['validar', 'starts'], origen: 'control de telefonos (comprobarfijo)' },
        { id: 'js-29', nivel: 3, lenguaje: 'js', codigoInicial: 'const esFijoValido = (n) => /^[89]\\d{8}$/.test(n)\nconst esMovilValido = (n) => /^[67]\\d{8}$/.test(n)\n\n', enunciado: 'Reto: crea revisarTelefonos(fijo, movil) que use las dos funciones anteriores y devuelva { fijo: true/false, movil: true/false }.', pistas: ['Llama a esFijoValido y esMovilValido dentro.'],
          comprobaciones: [{ tipo: 'test', llamada: 'revisarTelefonos("912345678", "612345678")', espera: { fijo: true, movil: true } }, { tipo: 'test', llamada: 'revisarTelefonos("123", "912345678")', espera: { fijo: false, movil: false } }],
          ejemploProfesor: ['function revisarCuenta(email, pin) {', '  return { email: esEmail(email), pin: esPin(pin) }', '}'], teoriaIds: ['validar'], origen: 'control de telefonos (prueba)' },
      ],
    },
  ],
}
