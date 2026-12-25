import type { Modulo } from '../../types/temario'

export const jsModernizar: Modulo = {
  id: 'modernizar', numero: '07', titulo: 'De antiguo a moderno', emoji: '🧹',
  descripcion: 'Reescribir código antiguo (como el de tus ejercicios de 2023) en JavaScript moderno.',
  temas: [
    {
      id: 'modernizar-codigo',
      titulo: 'Qué descartar y qué usar',
      ejemploInicial: ['// ❌ Antes', 'var total = new Array(1, 2)', 'document.write(total)', '// ✅ Ahora', 'const total = [1, 2]', 'salida.textContent = total'],
      teoria: [
        { id: 'obsoleto', titulo: '¿Qué ya no se usa?', que: 'var, ==, document.write, eval, escape, getYear, new Array() y onClick dentro del HTML.', sintaxis: 'var → const / let\n== → ===\ndocument.write → textContent\ngetYear → getFullYear\nnew Array() → []\nonClick="" → addEventListener' },
        { id: 'setinterval', titulo: '¿Cómo uso setInterval bien?', que: 'Pásale la función, no un texto entre comillas.', sintaxis: '// ❌ setInterval("tic()", 1000)\n// ✅ setInterval(tic, 1000)' },
      ],
      ejercicios: [
        { id: 'mod-01', nivel: 1, lenguaje: 'js', modo: 'error', codigoInicial: 'var notas = new Array(7, 9, 5)\n', enunciado: 'Moderniza: `var notas = new Array(7, 9, 5)`. Debe quedar una constante notas con los mismos valores.', pistas: ['const y corchetes.'],
          comprobaciones: [{ tipo: 'valor', variable: 'notas', espera: [7, 9, 5] }, { tipo: 'existeVariable', nombre: 'notas', declaradaCon: 'const' }, { tipo: 'noUsa', que: 'new Array', mal: 'Usa [] en vez de new Array().' }, { tipo: 'noUsa', que: 'var', mal: 'Usa const.' }],
          ejemploProfesor: ['// var nombres = new Array("A", "B")', 'const nombres = ["A", "B"]'], teoriaIds: ['obsoleto'], origen: 'Ejemplo de Array' },
        { id: 'mod-02', nivel: 2, lenguaje: 'js', modo: 'error', codigoInicial: 'function igual(a, b) {\n  if (a == b) {\n    return true\n  } else {\n    return false\n  }\n}\n', enunciado: 'Moderniza esta función: `function igual(a, b) { if (a == b) { return true } else { return false } }`.', pistas: ['=== y devuelve directamente la comparación.'],
          comprobaciones: [{ tipo: 'test', llamada: 'igual(5, 5)', espera: true }, { tipo: 'test', llamada: 'igual(5, "5")', espera: false }, { tipo: 'noUsa', que: '==', mal: 'Usa === en vez de ==.' }],
          ejemploProfesor: ['const distinto = (a, b) => a !== b'], teoriaIds: ['obsoleto', 'estricta'] },
        { id: 'mod-03', nivel: 3, lenguaje: 'js', enunciado: 'Reto: moderniza tu ejercicio de divisiones. Crea dividir(numero) que devuelva { cociente, resto, decimal } para numero entre 2, sin var ni alert.', pistas: ['Math.floor(numero / 2) para el cociente entero.', 'resto con %; decimal = resto / 2.'],
          comprobaciones: [{ tipo: 'test', llamada: 'dividir(5)', espera: { cociente: 2, resto: 1, decimal: 0.5 } }, { tipo: 'test', llamada: 'dividir(8)', espera: { cociente: 4, resto: 0, decimal: 0 } }, { tipo: 'noUsa', que: 'alert', mal: 'Devuelve un objeto, sin alert.' }, { tipo: 'noUsa', que: 'var', mal: 'Usa const o let.' }],
          ejemploProfesor: ['const repartir = (euros, personas) => ({', '  cadaUno: Math.floor(euros / personas),', '  sobra: euros % personas,', '})'], teoriaIds: ['obsoleto', 'aritmeticos', 'objeto'], origen: 'Ejemplo de divisiones' },
      ],
    },
  ],
}
