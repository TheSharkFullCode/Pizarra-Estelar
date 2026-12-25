// Calentamientos de JavaScript y DOM, por tema.
import type { Calentamientos } from './calentar'

export const calentamientosJs: Calentamientos = {
  'js-variables': [
    { id: 'h-js-1', modo: 'hueco', titulo: '¿const o let?', pasos: ['La gasolina va a cambiar. Completa el hueco con la palabra que toca.'], codigo: '___ gasolina = 10\ngasolina = gasolina + 5\nconsole.log(gasolina)\n',
      comprobaciones: [{ tipo: 'existeVariable', nombre: 'gasolina', declaradaCon: 'let' }, { tipo: 'consola', espera: ['15'] }], pista: 'const no se puede cambiar.', teoria: ['const-let'] },
    { id: 'e-js-1', modo: 'error', titulo: 'La vida que no baja', pasos: ['Este código se para con un error.', 'Arréglalo cambiando una sola palabra.'], codigo: 'const vidas = 3\nvidas = vidas - 1\nconsole.log(vidas)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'vidas', espera: 2 }, { tipo: 'existeVariable', nombre: 'vidas', declaradaCon: 'let' }], pista: 'vidas cambia: no puede ser una constante.', teoria: ['const-let'] },
  ],
  'js-tipos': [
    { id: 'h-js-2', modo: 'hueco', titulo: 'Mete la variable en la frase', pasos: ['Completa el hueco para que la consola diga: Vivo en León'], codigo: 'const ciudad = "León"\nconsole.log(`Vivo en ___`)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['Vivo en León'] }, { tipo: 'usa', que: '${', objetivo: 'La ciudad sale de la variable', mal: 'Usa la variable ciudad, no escribas León a mano' }], pista: 'Símbolo del dólar y la variable entre llaves.', teoria: ['template'] },
    { id: 'e-js-2', modo: 'error', titulo: '5 + 1 no son 51', pasos: ['La consola dice 51 y tendría que decir 6.', 'Haz que cantidad sea un número.'], codigo: 'const cantidad = "5"\nconsole.log(cantidad + 1)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['6'] }, { tipo: 'test', llamada: 'typeof cantidad', espera: 'number', objetivo: 'cantidad es un número' }], pista: 'Lo que va entre comillas es texto.', teoria: ['string'] },
  ],
  'js-operadores': [
    { id: 'h-js-3', modo: 'hueco', titulo: 'Al cuadrado', pasos: ['Completa el hueco con el operador de la potencia, para que dé 25.'], codigo: 'const resultado = 5 ___ 2\nconsole.log(resultado)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['25'] }], pista: 'Son dos asteriscos seguidos.', teoria: ['aritmeticos'] },
    { id: 'e-js-3', modo: 'error', titulo: 'Son iguales, pero no', pasos: ['Compara con el tipo: 5 y "5" no son lo mismo.', 'Cambia el operador para que la consola diga false.'], codigo: 'const iguales = 5 == "5"\nconsole.log(iguales)\n',
      comprobaciones: [{ tipo: 'usa', que: '===' }, { tipo: 'consola', espera: ['false'] }], pista: 'Le falta un signo igual.', teoria: ['estricta'] },
  ],
  'js-conversion': [
    { id: 'h-js-4', modo: 'hueco', titulo: 'Redondea', pasos: ['Completa el hueco para redondear 4.6 al entero más cercano.'], codigo: 'const nota = Math.___(4.6)\nconsole.log(nota)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['5'] }, { tipo: 'usa', que: 'Math.round' }], pista: 'Es «redondo», en inglés.', teoria: ['decimales'] },
    { id: 'e-js-4', modo: 'error', titulo: 'La suma pegada', pasos: ['Los precios llegan como texto y se pegan: 105.', 'Conviértelos en números para que la consola diga 15.'], codigo: 'const pan = "10"\nconst leche = "5"\nconsole.log(pan + leche)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['15'] }, { tipo: 'usa', que: 'Number', objetivo: 'Conviertes el texto con Number' }], pista: 'Convierte cada uno antes de sumar.', teoria: ['number-conv'] },
  ],
  'js-if': [
    { id: 'h-js-5', modo: 'hueco', titulo: 'Y si no…', pasos: ['Completa el hueco para que se ejecute el segundo bloque cuando la condición no se cumple.'], codigo: 'const hora = 18\nif (hora < 12) {\n  console.log("Buenos días")\n} ___ {\n  console.log("Buenas tardes")\n}\n',
      comprobaciones: [{ tipo: 'consola', espera: ['Buenas tardes'] }], pista: 'Es «si no», en inglés: 4 letras.', teoria: ['if'] },
    { id: 'e-js-5', modo: 'error', titulo: 'El que cumple 18', pasos: ['Con 18 años justos ya se puede entrar, pero la función dice que no.', 'Arregla la comparación.'], codigo: 'function puedeEntrar(edad) {\n  if (edad > 18) {\n    return true\n  }\n  return false\n}\n',
      comprobaciones: [{ tipo: 'test', llamada: 'puedeEntrar(18)', espera: true }, { tipo: 'test', llamada: 'puedeEntrar(17)', espera: false }, { tipo: 'test', llamada: 'puedeEntrar(30)', espera: true }], pista: '«Mayor o igual» lleva dos signos.', teoria: ['if'] },
  ],
  'js-bucles': [
    { id: 'h-js-6', modo: 'hueco', titulo: 'Hasta el 4', pasos: ['Completa el hueco para que la consola muestre 1, 2, 3 y 4.'], codigo: 'for (let i = 1; i <= ___; i++) {\n  console.log(i)\n}\n',
      comprobaciones: [{ tipo: 'consola', espera: ['1', '2', '3', '4'] }], pista: 'Es el último número que tiene que salir.', teoria: ['for'] },
    { id: 'e-js-6', modo: 'error', titulo: 'El bucle que no para', pasos: ['Tendría que mostrar 0, 1 y 2, pero no termina nunca.', 'Haz que n suba en cada vuelta.'], codigo: 'let n = 0\nwhile (n < 3) {\n  console.log(n)\n}\n',
      comprobaciones: [{ tipo: 'consola', espera: ['0', '1', '2'] }], pista: 'Dentro del bucle falta sumar 1 a n.', teoria: ['while'] },
  ],
  'js-funciones-basicas': [
    { id: 'h-js-7', modo: 'hueco', titulo: 'Devuelve el resultado', pasos: ['La función hace la cuenta, pero no la devuelve. Completa el hueco.'], codigo: 'function restar(a, b) {\n  ___ a - b\n}\n',
      comprobaciones: [{ tipo: 'test', llamada: 'restar(9, 3)', espera: 6 }], pista: 'Es «devolver», en inglés.', teoria: ['return'] },
    { id: 'e-js-7', modo: 'error', titulo: 'Muestra, pero no devuelve', pasos: ['cuadruple(3) tiene que devolver 12, y ahora devuelve undefined.', 'Cambia console.log por lo que toca.'], codigo: 'function cuadruple(n) {\n  console.log(n * 4)\n}\n',
      comprobaciones: [{ tipo: 'test', llamada: 'cuadruple(3)', espera: 12 }, { tipo: 'test', llamada: 'cuadruple(10)', espera: 40 }], pista: 'console.log enseña el resultado, pero no se lo da a nadie.', teoria: ['return'] },
  ],
  'js-funciones-validar': [
    { id: 'h-js-8', modo: 'hueco', titulo: 'Cuatro caracteres', pasos: ['Un PIN tiene 4 caracteres. Completa el hueco.'], codigo: 'function esPin(pin) {\n  return pin.___ === 4\n}\n',
      comprobaciones: [{ tipo: 'test', llamada: 'esPin("2802")', espera: true }, { tipo: 'test', llamada: 'esPin("280")', espera: false }], pista: 'Es «longitud», en inglés.', teoria: ['starts'] },
    { id: 'e-js-8', modo: 'error', titulo: 'Las dos cosas', pasos: ['Una contraseña vale si tiene 8 caracteres o más y además no lleva espacios.', 'Ahora aprueba con cumplir solo una. Arregla el operador.'], codigo: 'function claveValida(clave) {\n  return clave.length >= 8 || !clave.includes(" ")\n}\n',
      comprobaciones: [{ tipo: 'test', llamada: 'claveValida("abc")', espera: false }, { tipo: 'test', llamada: 'claveValida("con espacios")', espera: false }, { tipo: 'test', llamada: 'claveValida("estrella9")', espera: true }], pista: '|| es «o». Hace falta «y».', teoria: ['logicos', 'validar'] },
  ],
  'js-arrays-basicos': [
    { id: 'h-js-9', modo: 'hueco', titulo: 'La primera fruta', pasos: ['Completa el hueco para sacar "pera", la primera de la lista.'], codigo: 'const frutas = ["pera", "uva", "kiwi"]\nconst primera = frutas[___]\nconsole.log(primera)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['pera'] }], pista: 'En una lista no se empieza a contar por el 1.', teoria: ['array'] },
    { id: 'e-js-9', modo: 'error', titulo: 'La última no sale', pasos: ['La consola tendría que decir "kiwi" y dice undefined.', 'Arregla la posición.'], codigo: 'const frutas = ["pera", "uva", "kiwi"]\nconst ultima = frutas[frutas.length]\nconsole.log(ultima)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['kiwi'] }], pista: 'Hay 3 frutas, pero la última está en la posición 2.', teoria: ['array'] },
  ],
  'js-ordenar': [
    { id: 'h-js-10', modo: 'hueco', titulo: 'De mayor a menor', pasos: ['Completa el hueco para ordenar los precios de mayor a menor.'], codigo: 'const precios = [5, 30, 12]\nconst ordenados = precios.toSorted((a, b) => ___)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'ordenados', espera: [30, 12, 5] }], pista: 'a - b va de menor a mayor. Al revés…', teoria: ['sort'] },
    { id: 'e-js-10', modo: 'error', titulo: 'El 10 antes que el 9', pasos: ['Sin decirle cómo comparar, ordena los números como si fueran textos.', 'Dale una función para que quede [1, 9, 10].'], codigo: 'const numeros = [10, 9, 1]\nconst ordenados = numeros.toSorted()\n',
      comprobaciones: [{ tipo: 'valor', variable: 'ordenados', espera: [1, 9, 10] }], pista: 'Es la función que recibe a y b y los resta.', teoria: ['sort'] },
  ],
  'js-objetos': [
    { id: 'h-js-11', modo: 'hueco', titulo: 'Lee un dato', pasos: ['Completa el hueco para mostrar el nombre del perro.'], codigo: 'const perro = { nombre: "Toby", edad: 3 }\nconsole.log(perro.___)\n',
      comprobaciones: [{ tipo: 'consola', espera: ['Toby'] }], pista: 'Es la clave que está delante de "Toby".', teoria: ['objeto'] },
    { id: 'e-js-11', modo: 'error', titulo: 'La copia que no era copia', pasos: ['Al cambiar la copia, también cambia el original.', 'Haz una copia de verdad con los tres puntos.'], codigo: 'const original = { color: "rojo" }\nconst copia = original\ncopia.color = "azul"\n',
      comprobaciones: [{ tipo: 'test', llamada: 'original.color', espera: 'rojo' }, { tipo: 'test', llamada: 'copia.color', espera: 'azul' }], pista: 'Abre un objeto nuevo { } y mete dentro el original con ...', teoria: ['spread'] },
  ],
  'js-arrays-modernos': [
    { id: 'h-js-12', modo: 'hueco', titulo: 'Transforma todos', pasos: ['Completa el hueco para crear otra lista con cada precio multiplicado por 2.'], codigo: 'const precios = [10, 25, 40]\nconst dobles = precios.___((p) => p * 2)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'dobles', espera: [20, 50, 80] }], pista: 'filter elige. Este transforma: 3 letras.', teoria: ['map'] },
    { id: 'e-js-12', modo: 'error', titulo: 'Los aprobados', pasos: ['aprobadas tendría que guardar solo las notas de 5 o más, y guarda true y false.', 'Cambia el método.'], codigo: 'const notas = [3, 7, 5, 4]\nconst aprobadas = notas.map((n) => n >= 5)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'aprobadas', espera: [7, 5] }], pista: 'map transforma. Aquí hay que elegir.', teoria: ['filter'] },
  ],
  'js-string': [
    { id: 'h-js-13', modo: 'hueco', titulo: 'Sin espacios', pasos: ['Completa el hueco para quitar los espacios de los lados.'], codigo: 'const nombre = "  Oscar  "\nconst limpio = nombre.___()\n',
      comprobaciones: [{ tipo: 'valor', variable: 'limpio', espera: 'Oscar' }], pista: 'Son 4 letras: «recortar», en inglés.', teoria: ['string-metodos'] },
    { id: 'e-js-13', modo: 'error', titulo: 'No se pone en mayúsculas', pasos: ['toUpperCase no cambia el texto: devuelve otro nuevo, y aquí se pierde.', 'Haz que grito valga "HOLA".'], codigo: 'let grito = "hola"\ngrito.toUpperCase()\n',
      comprobaciones: [{ tipo: 'valor', variable: 'grito', espera: 'HOLA' }, { tipo: 'usa', que: 'toUpperCase' }], pista: 'Guarda en grito lo que devuelve toUpperCase.', teoria: ['string-metodos'] },
  ],
  'js-math': [
    { id: 'h-js-14', modo: 'hueco', titulo: 'Hacia abajo', pasos: ['Completa el hueco para quitar los decimales y que dé 4.'], codigo: 'const entero = Math.___(4.9)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'entero', espera: 4 }], pista: 'Es «suelo», en inglés.', teoria: ['math'] },
    { id: 'e-js-14', modo: 'error', titulo: 'El récord', pasos: ['record tendría que ser 95, el número más alto.', 'Arregla el método.'], codigo: 'const record = Math.min(40, 95, 72)\n',
      comprobaciones: [{ tipo: 'valor', variable: 'record', espera: 95 }], pista: 'min es el más pequeño.', teoria: ['math'] },
  ],
  'js-fechas': [
    { id: 'h-js-15', modo: 'hueco', titulo: '¿Qué año?', pasos: ['Completa el hueco para sacar el año de la fecha.'], codigo: 'const fecha = new Date(2026, 11, 25)\nconst anio = fecha.___()\n',
      comprobaciones: [{ tipo: 'valor', variable: 'anio', espera: 2026 }], pista: 'get + año completo, en inglés.', teoria: ['date'] },
    { id: 'e-js-15', modo: 'error', titulo: 'Diciembre es el 11', pasos: ['mes tendría que valer 12 y vale 11.', 'Arréglalo sin escribir el 12 a mano.'], codigo: 'const fecha = new Date(2026, 11, 25)\nconst mes = fecha.getMonth()\n',
      comprobaciones: [{ tipo: 'valor', variable: 'mes', espera: 12 }, { tipo: 'usa', que: 'getMonth' }], pista: 'Los meses empiezan en 0: suma 1.', teoria: ['date'] },
  ],
}

const SALUDO = '<h1 id="titulo">Hola</h1><button id="boton">Pulsa</button><p id="salida"></p>'

export const calentamientosDom: Calentamientos = {
  'dom-seleccionar': [
    { id: 'h-dom-1', modo: 'hueco', titulo: 'Busca por id', htmlBase: SALUDO, pasos: ['Completa el hueco para encontrar el h1, que tiene id titulo.'], codigo: 'const titulo = document.querySelector("___")\ntitulo.textContent = "¡Conseguido!"\n',
      comprobaciones: [{ tipo: 'dom', acciones: [], selector: '#titulo', texto: '¡Conseguido!' }], pista: 'Como en CSS: los id llevan delante una almohadilla.', teoria: ['queryselector'] },
    { id: 'e-dom-1', modo: 'error', titulo: 'No lo encuentra', htmlBase: SALUDO, pasos: ['Este código da error: no encuentra el párrafo con id salida.', 'Mira cómo lo está buscando.'], codigo: 'const salida = document.querySelector("salida")\nsalida.textContent = "Listo"\n',
      comprobaciones: [{ tipo: 'dom', acciones: [], selector: '#salida', texto: 'Listo' }], pista: 'Así busca una etiqueta <salida>. ¿Qué le falta para buscar un id?', teoria: ['queryselector', 'textcontent'] },
  ],
  'dom-eventos': [
    { id: 'h-dom-2', modo: 'hueco', titulo: 'Escucha el clic', htmlBase: SALUDO, pasos: ['Completa el hueco con el nombre del evento: cuando se pulsa.'], codigo: 'const boton = document.querySelector("#boton")\nconst salida = document.querySelector("#salida")\n\nboton.addEventListener("___", () => {\n  salida.textContent = "¡Pulsado!"\n})\n',
      comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#boton' }], selector: '#salida', texto: '¡Pulsado!' }], pista: 'Es el sonido que hace el ratón.', teoria: ['addeventlistener'] },
    { id: 'e-dom-2', modo: 'error', titulo: 'Se adelanta', htmlBase: SALUDO, pasos: ['El mensaje sale antes de pulsar el botón.', 'Haz que la función se ejecute solo con el clic.'], codigo: 'const boton = document.querySelector("#boton")\nconst salida = document.querySelector("#salida")\n\nfunction avisar() {\n  salida.textContent = "¡Pulsado!"\n}\n\nboton.addEventListener("click", avisar())\n',
      comprobaciones: [{ tipo: 'dom', acciones: [], selector: '#salida', texto: '', objetivo: 'Antes de pulsar no hay mensaje', mal: 'El mensaje todavía sale antes de pulsar' }, { tipo: 'dom', acciones: [{ click: '#boton' }], selector: '#salida', texto: '¡Pulsado!' }], pista: 'Con paréntesis la llamas ya. Sin ellos, se la das al botón.', teoria: ['addeventlistener'] },
  ],
  'dom-formularios': [
    { id: 'h-dom-3', modo: 'hueco', titulo: 'Que no recargue', htmlBase: '<form id="f"><input id="ciudad"><button>Enviar</button></form><p id="salida"></p>', pasos: ['Completa el hueco para que la página no se recargue al enviar.'], codigo: 'const form = document.querySelector("#f")\nconst salida = document.querySelector("#salida")\n\nform.addEventListener("submit", (e) => {\n  e.___()\n  salida.textContent = "Recibido"\n})\n',
      comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#f button' }], selector: '#salida', texto: 'Recibido' }], pista: 'prevent + Default.', teoria: ['submit'] },
    { id: 'e-dom-3', modo: 'error', titulo: 'Siempre dice que falta', htmlBase: '<form id="f"><input id="ciudad"><button>Enviar</button></form><p id="salida"></p>', pasos: ['Aunque escribas una ciudad, siempre dice que falta.', 'Mira cuándo se lee lo que hay en el campo.'], codigo: 'const form = document.querySelector("#f")\nconst salida = document.querySelector("#salida")\nconst ciudad = document.querySelector("#ciudad").value\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault()\n  salida.textContent = ciudad === "" ? "Falta la ciudad" : "Gracias"\n})\n',
      comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#f button' }], selector: '#salida', texto: 'Falta la ciudad' }, { tipo: 'dom', acciones: [{ escribir: 'León', en: '#ciudad' }, { click: '#f button' }], selector: '#salida', texto: 'Gracias' }], pista: 'Al cargar la página, el campo está vacío. Léelo dentro de la función.', teoria: ['value', 'submit'] },
  ],
}
