import type { Modulo } from '../../types/temario'

export const jsDom: Modulo = {
  id: 'dom', numero: '06', titulo: 'DOM: JavaScript en la página', emoji: '🖱️',
  descripcion: 'Leer y cambiar la página, reaccionar a clics y validar formularios.',
  temas: [
    {
      id: 'dom-seleccionar',
      titulo: 'Seleccionar y cambiar elementos',
      ejemploInicial: ['const titulo = document.querySelector("#titulo")', 'titulo.textContent = "¡Hola!"', 'titulo.classList.add("brillo")'],
      teoria: [
        { id: 'queryselector', titulo: '¿Qué es querySelector?', que: 'Busca en la página el primer elemento que encaja con un selector CSS. `querySelectorAll` los busca todos.', sintaxis: 'document.querySelector("#salida")\ndocument.querySelectorAll(".tecla")' },
        { id: 'textcontent', titulo: '¿Cómo cambio el texto?', que: '`textContent` cambia el texto de forma segura. `innerHTML` mete HTML, pero con cuidado. `document.write` ya no se usa.', sintaxis: 'salida.textContent = "Listo"' },
        { id: 'value', titulo: '¿Cómo leo un input?', que: 'Con `.value`. Siempre llega como texto.', sintaxis: 'const nombre = document.querySelector("#nombre").value' },
      ],
      ejercicios: [
        { id: 'dom-01', nivel: 1, lenguaje: 'dom', htmlBase: '<h1 id="titulo">Antiguo</h1>', enunciado: 'Cambia el texto del h1 #titulo por "Nuevo título".', pistas: ['querySelector + textContent.'],
          comprobaciones: [{ tipo: 'dom', acciones: [], selector: '#titulo', texto: 'Nuevo título' }, { tipo: 'noUsa', que: 'document.write', mal: 'document.write está obsoleto.' }],
          ejemploProfesor: ['document.querySelector("#subtitulo").textContent = "Hola"'], teoriaIds: ['queryselector', 'textcontent'] },
        { id: 'dom-02', nivel: 1, lenguaje: 'dom', htmlBase: '<input id="texto"><p id="eco"></p>', enunciado: 'Pon en el input #texto el nombre "Danilo".', pistas: ['El input se cambia con .value, no con textContent.'],
          comprobaciones: [{ tipo: 'dom', acciones: [], selector: '#texto', valor: 'Danilo' }],
          ejemploProfesor: ['document.querySelector("#email").value = "hola@ejemplo.com"'], teoriaIds: ['value'], origen: 'main_oscar.js (saludar)' },
      ],
    },
    {
      id: 'dom-eventos',
      titulo: 'Eventos: reaccionar a clics',
      ejemploInicial: ['const boton = document.querySelector("#saludar")', 'boton.addEventListener("click", () => {', '  console.log("¡Clic!")', '})'],
      teoria: [
        { id: 'addeventlistener', titulo: '¿Qué es addEventListener?', que: 'Le dice a un elemento qué función ejecutar cuando pase algo (un clic, una tecla…). Sustituye al `onClick` dentro del HTML.', sintaxis: 'boton.addEventListener("click", miFuncion)', errorTipico: 'Pasa la función sin paréntesis: miFuncion, no miFuncion().' },
        { id: 'dataset', titulo: '¿Qué es data-*?', que: 'Atributos propios para guardar datos en el HTML. Se leen con `dataset`.', sintaxis: '<button data-letra="H">H</button>\nboton.dataset.letra // "H"' },
      ],
      ejercicios: [
        { id: 'dom-03', nivel: 1, lenguaje: 'dom', htmlBase: '<button id="btn">Pulsa</button><p id="salida"></p>', enunciado: 'Al hacer clic en #btn, escribe "Hola Oscar" en #salida.', pistas: ['addEventListener("click", …)'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#btn' }], selector: '#salida', texto: 'Hola Oscar' }, { tipo: 'usa', que: 'addEventListener' }],
          ejemploProfesor: ['document.querySelector("#otro").addEventListener("click", () => {', '  document.querySelector("#msg").textContent = "¡Hecho!"', '})'], teoriaIds: ['addeventlistener'], origen: 'Ejemplos de botones' },
        { id: 'dom-04', nivel: 2, lenguaje: 'dom', htmlBase: '<input id="entrada"><button id="copiar">Copiar</button><textarea id="pizarra" readonly></textarea>', enunciado: 'Al pulsar Copiar, lo escrito en #entrada se copia en #pizarra.', pistas: ['Lee .value de uno y asígnalo al .value del otro.'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ escribir: 'Hola pizarra', en: '#entrada' }, { click: '#copiar' }], selector: '#pizarra', valor: 'Hola pizarra' }],
          ejemploProfesor: ['boton.addEventListener("click", () => {', '  destino.textContent = origen.value.toUpperCase()', '})'], teoriaIds: ['value', 'addeventlistener'], origen: 'Ventanas emergentes (copiar)' },
        { id: 'dom-05', nivel: 2, lenguaje: 'dom', htmlBase: '<input id="texto" readonly><button class="tecla" data-letra="h">H</button><button class="tecla" data-letra="o">O</button><button id="mayus">Mayús</button>', enunciado: 'Teclado virtual: cada .tecla añade su letra al input. Si se ha pulsado #mayus, la letra se añade en mayúscula.', pistas: ['querySelectorAll(".tecla") y forEach.', 'Una variable let mayus = false que cambia al pulsar #mayus.'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ click: '.tecla[data-letra="h"]' }, { click: '#mayus' }, { click: '.tecla[data-letra="o"]' }], selector: '#texto', valor: 'hO' }],
          ejemploProfesor: ['document.querySelectorAll(".emoji").forEach((b) => {', '  b.addEventListener("click", () => { chat.value += b.dataset.icono })', '})'], teoriaIds: ['addeventlistener', 'dataset'], origen: 'Teclado virtual' },
        { id: 'dom-06', nivel: 2, lenguaje: 'dom', htmlBase: '<select id="periodico"><option value="mundo">El Mundo</option><option value="pais">El País</option></select><button id="ir">Ir</button><p id="destino"></p>', enunciado: 'Al pulsar #ir, muestra en #destino la web del periódico elegido con un switch: mundo → "https://www.elmundo.es", pais → "https://elpais.com".', pistas: ['Lee el value del select.', 'switch con un case por periódico.'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#ir' }], selector: '#destino', texto: 'https://www.elmundo.es' }, { tipo: 'dom', acciones: [{ escribir: 'pais', en: '#periodico' }, { click: '#ir' }], selector: '#destino', texto: 'https://elpais.com' }, { tipo: 'usa', que: 'switch' }],
          ejemploProfesor: ['switch (equipo) {', '  case "rm": url = "https://www.realmadrid.com"; break', '  default: url = ""', '}'], teoriaIds: ['switch', 'value'], origen: 'Iframe con Javascript' },
      ],
    },
    {
      id: 'dom-formularios',
      titulo: 'Validar formularios',
      ejemploInicial: ['form.addEventListener("submit", (e) => {', '  e.preventDefault()', '  if (email.value === "") error.textContent = "Falta el correo"', '})'],
      teoria: [
        { id: 'submit', titulo: '¿Cómo controlo el envío?', que: 'Escuchas el evento `submit` del formulario. `e.preventDefault()` evita que la página se recargue para que puedas validar.', sintaxis: 'form.addEventListener("submit", (e) => {\n  e.preventDefault()\n})' },
        { id: 'mensajes', titulo: '¿Cómo aviso de un error?', que: 'En vez de `alert`, escribe el mensaje en un elemento de la página. Así no bloqueas al usuario.', sintaxis: 'error.textContent = "No has escrito el nombre"' },
      ],
      ejercicios: [
        { id: 'dom-07', nivel: 2, lenguaje: 'dom', htmlBase: '<form id="f"><input id="nombre"><input id="correo"><button>Enviar</button></form><p id="error"></p>', enunciado: 'Al enviar, si #nombre está vacío escribe "No has escrito el nombre" en #error; si falta #correo, "No has escrito el correo"; si todo está bien, "Enviado".', pistas: ['preventDefault primero.', 'if / else if / else, en ese orden.'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ click: '#f button' }], selector: '#error', texto: 'No has escrito el nombre' }, { tipo: 'dom', acciones: [{ escribir: 'Oscar', en: '#nombre' }, { click: '#f button' }], selector: '#error', texto: 'No has escrito el correo' }, { tipo: 'dom', acciones: [{ escribir: 'Oscar', en: '#nombre' }, { escribir: 'o@o.es', en: '#correo' }, { click: '#f button' }], selector: '#error', texto: 'Enviado' }, { tipo: 'noUsa', que: 'alert', mal: 'Escribe el mensaje en #error, sin alert.' }],
          ejemploProfesor: ['form.addEventListener("submit", (e) => {', '  e.preventDefault()', '  aviso.textContent = edad.value === "" ? "Falta la edad" : "Gracias"', '})'], teoriaIds: ['submit', 'mensajes'], origen: 'Formularios en Javascript' },
        { id: 'dom-08', nivel: 3, lenguaje: 'dom', codigoInicial: 'const esFijoValido = (n) => /^[89]\\d{8}$/.test(n)\nconst esMovilValido = (n) => /^[67]\\d{8}$/.test(n)\n\n', htmlBase: '<input id="fijo"><input id="movil"><button id="comprobar">Comprobar</button><p id="resultado"></p>', enunciado: 'Reto: al pulsar #comprobar, usa tus funciones de teléfonos y escribe en #resultado "Fijo: correcto · Móvil: incorrecto" (según toque).', pistas: ['Reutiliza esFijoValido y esMovilValido.', 'Un ternario para cada texto.'],
          comprobaciones: [{ tipo: 'dom', acciones: [{ escribir: '912345678', en: '#fijo' }, { escribir: '12', en: '#movil' }, { click: '#comprobar' }], selector: '#resultado', texto: 'Fijo: correcto · Móvil: incorrecto' }, { tipo: 'dom', acciones: [{ escribir: '1', en: '#fijo' }, { escribir: '612345678', en: '#movil' }, { click: '#comprobar' }], selector: '#resultado', texto: 'Fijo: incorrecto · Móvil: correcto' }],
          ejemploProfesor: ['const estado = (ok) => ok ? "correcto" : "incorrecto"', 'salida.textContent = `PIN: ${estado(esPin(pin.value))}`'], teoriaIds: ['validar', 'ternario', 'addeventlistener'], origen: 'control de telefonos' },
      ],
    },
  ],
}
