import type { Modulo } from '../../types/temario'

export const jsNativos: Modulo = {
  id: 'js-nativos', numero: '05', titulo: 'String, Math, Date e Intl', emoji: '🧰',
  descripcion: 'Las herramientas que JavaScript trae de serie para textos, números y fechas.',
  temas: [
    {
      id: 'js-string',
      titulo: 'Métodos de String',
      ejemploInicial: ['const t = "  Hola Mundo  "', 't.trim()          // "Hola Mundo"', 't.toUpperCase()   // "  HOLA MUNDO  "', '"a,b,c".split(",") // ["a","b","c"]'],
      teoria: [
        { id: 'string-metodos', titulo: '¿Qué métodos de texto uso más?', que: 'trim quita espacios de los lados. toUpperCase / toLowerCase cambian mayúsculas. includes, startsWith y slice buscan y recortan.', sintaxis: '" hola ".trim()          // "hola"\n"Madrid".includes("dri") // true\n"Madrid".slice(0, 3)     // "Mad"' },
        { id: 'split-replace', titulo: '¿Qué son split y replaceAll?', que: '`split` parte un texto en un array. `replaceAll` cambia todas las apariciones.', sintaxis: '"1,2,3".split(",")          // ["1","2","3"]\n"a-b-c".replaceAll("-", " ") // "a b c"' },
        { id: 'charcode', titulo: '¿Qué es charCodeAt?', que: 'Da el código numérico (ASCII) de una letra. Los dígitos 0–9 van del 48 al 57.', sintaxis: '"A".charCodeAt(0) // 65\n"0".charCodeAt(0) // 48' },
      ],
      ejercicios: [
        { id: 'js-43', nivel: 1, lenguaje: 'js', enunciado: 'Crea limpiarNombre(texto) que quite los espacios de los lados y lo pase a mayúsculas.', pistas: ['Encadena trim() y toUpperCase().'],
          comprobaciones: [{ tipo: 'test', llamada: 'limpiarNombre("  oscar ")', espera: 'OSCAR' }],
          ejemploProfesor: ['const minusculas = (t) => t.trim().toLowerCase()'], teoriaIds: ['string-metodos'], origen: 'Teclado virtual (mayúsculas/minúsculas)' },
        { id: 'js-44', nivel: 2, lenguaje: 'js', enunciado: 'Crea codigosAscii(texto) que devuelva un array con el código ASCII de cada letra.', pistas: ['Array.from(texto).map(…)', 'letra.charCodeAt(0)'],
          comprobaciones: [{ tipo: 'test', llamada: 'codigosAscii("AB1")', espera: [65, 66, 49] }],
          ejemploProfesor: ['const letras = Array.from("hola") // ["h","o","l","a"]'], teoriaIds: ['charcode', 'array-from'], origen: 'ejemplo ASCII' },
        { id: 'js-45', nivel: 3, lenguaje: 'js', enunciado: 'Reto: crea soloDigitos(texto) que devuelva true si todos los caracteres son dígitos, comprobando sus códigos ASCII (48–57).', pistas: ['Pasa el texto a códigos.', 'every con c >= 48 && c <= 57.'],
          comprobaciones: [{ tipo: 'test', llamada: 'soloDigitos("12345")', espera: true }, { tipo: 'test', llamada: 'soloDigitos("12a45")', espera: false }, { tipo: 'usa', que: 'charCodeAt' }],
          ejemploProfesor: ['const soloMayusculas = (t) => Array.from(t)', '  .every((l) => l.charCodeAt(0) >= 65 && l.charCodeAt(0) <= 90)'], teoriaIds: ['charcode', 'find-some'], origen: 'ejemplo ASCII' },
      ],
    },
    {
      id: 'js-math',
      titulo: 'Math',
      ejemploInicial: ['Math.round(4.5)   // 5', 'Math.floor(4.9)   // 4', 'Math.ceil(4.1)    // 5', 'Math.max(3, 9, 2) // 9'],
      teoria: [
        { id: 'math', titulo: '¿Qué hace cada método de Math?', que: 'round redondea, floor redondea hacia abajo, ceil hacia arriba. max y min dan el mayor y el menor. abs quita el signo.', sintaxis: 'Math.floor(4.9) // 4\nMath.ceil(4.1)  // 5\nMath.abs(-7)    // 7' },
      ],
      ejercicios: [
        { id: 'js-46', nivel: 1, lenguaje: 'js', enunciado: 'Crea maximo(lista) que devuelva el número más grande usando Math.max y el spread.', pistas: ['Math.max recibe números sueltos, no una lista. Los tres puntos la reparten.'],
          comprobaciones: [{ tipo: 'test', llamada: 'maximo([4, 18, 7])', espera: 18 }, { tipo: 'usa', que: 'Math.max' }],
          ejemploProfesor: ['const minimo = (l) => Math.min(...l)'], teoriaIds: ['math', 'spread'] },
        { id: 'js-47', nivel: 2, lenguaje: 'js', enunciado: 'Crea cajasNecesarias(productos, porCaja) que diga cuántas cajas hacen falta (siempre hacia arriba).', pistas: ['Math.ceil'],
          comprobaciones: [{ tipo: 'test', llamada: 'cajasNecesarias(25, 10)', espera: 3 }, { tipo: 'test', llamada: 'cajasNecesarias(20, 10)', espera: 2 }],
          ejemploProfesor: ['const mesesCompletos = (dias) => Math.floor(dias / 30)'], teoriaIds: ['math'] },
      ],
    },
    {
      id: 'js-fechas',
      titulo: 'Fechas y formato con Intl',
      ejemploInicial: ['const hoy = new Date()', 'hoy.getFullYear() // 2026', 'hoy.getMonth()    // 11 (diciembre: empieza en 0)', 'hoy.getDate()     // 7 (día del mes)'],
      teoria: [
        { id: 'date', titulo: '¿Cómo leo una fecha?', que: '`getFullYear` da el año, `getMonth` el mes (¡enero es 0!), `getDate` el día del mes y `getDay` el día de la semana (domingo = 0).', sintaxis: 'f.getFullYear()\nf.getMonth() + 1  // mes "humano"\nf.getDate()', errorTipico: 'getDay() no es el día del mes, es el día de la semana. getYear() está obsoleto.' },
        { id: 'horas', titulo: '¿Y la hora?', que: '`getHours` y `getMinutes`. Para que salgan dos cifras (09:05) se usa `padStart`.', sintaxis: 'String(f.getMinutes()).padStart(2, "0") // "05"' },
        { id: 'intl', titulo: '¿Qué es Intl?', que: 'Formatea números y fechas como en cada país. En España, los números de 4 cifras no llevan punto de miles; a partir de 5 sí.', sintaxis: 'new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(12500.5)\n// "12.500,50 €"' },
      ],
      ejercicios: [
        { id: 'js-48', nivel: 2, lenguaje: 'js', enunciado: 'Crea formatearFecha(fecha) que devuelva "día/mes/año". Para new Date(2026, 11, 7) debe dar "7/12/2026".', pistas: ['getDate, getMonth + 1 y getFullYear.', 'Ojo: getDay no es el día del mes.'],
          comprobaciones: [{ tipo: 'test', llamada: 'formatearFecha(new Date(2026, 11, 7))', espera: '7/12/2026' }, { tipo: 'test', llamada: 'formatearFecha(new Date(2025, 0, 31))', espera: '31/1/2025' }, { tipo: 'noUsa', que: 'getDay', mal: 'getDay da el día de la semana. Para el día del mes usa getDate.' }],
          ejemploProfesor: ['const soloAnio = (f) => `Año ${f.getFullYear()}`', 'const mesHumano = (f) => f.getMonth() + 1'], teoriaIds: ['date'], origen: 'main_oscar.js (corrige el fallo de getDay)' },
        { id: 'js-49', nivel: 2, lenguaje: 'js', enunciado: 'Crea formatearHora(fecha) que devuelva "HH:MM" con dos cifras. Para las 9:05 debe dar "09:05".', pistas: ['Convierte la hora en texto con String().', 'padStart rellena por delante hasta tener dos cifras.'],
          comprobaciones: [{ tipo: 'test', llamada: 'formatearHora(new Date(2026, 0, 1, 9, 5))', espera: '09:05' }, { tipo: 'test', llamada: 'formatearHora(new Date(2026, 0, 1, 18, 30))', espera: '18:30' }],
          ejemploProfesor: ['const dosCifras = (n) => String(n).padStart(2, "0")', 'dosCifras(7) // "07"'], teoriaIds: ['horas'], origen: 'main_oscar.js' },
        { id: 'js-50', nivel: 2, lenguaje: 'js', enunciado: 'Crea euros(cantidad) que devuelva la cantidad en formato de euros de España con Intl.', pistas: ['Necesita el idioma "es-ES" y dos opciones: style y currency.', 'Al final se llama a .format con la cantidad.'],
          comprobaciones: [{ tipo: 'test', llamada: 'euros(12500.5).replace(/\\s/g, " ")', espera: '12.500,50 €', objetivo: 'euros(12500.5) da "12.500,50 €"', mal: 'euros(12500.5) tiene que dar "12.500,50 €"' }, { tipo: 'usa', que: 'Intl.NumberFormat' }],
          ejemploProfesor: ['const dolares = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n)', '// "$1,250.50"'], teoriaIds: ['intl'] },
      ],
    },
  ],
}
