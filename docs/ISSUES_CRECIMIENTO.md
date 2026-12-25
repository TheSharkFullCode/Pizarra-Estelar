# 🌱 Issues cuando una aplicación crece

<p align="center">🌱 &nbsp; 🧩 &nbsp; 🗺️ &nbsp; 🧪 &nbsp; 🧠 &nbsp; 🛠️ &nbsp; ✨</p>

## ✨ Qué es
Problemas que aparecieron en **Pizarra Estelar** (sesión del 08/12/2026) cuando la web creció sobre la marcha: de pizarra con corrector a Modo Juego, escenas, reto, logos… Cada issue trae: **síntoma**, **ejemplo real**, **por qué pasa**, **cómo investigarlo**, **cómo se soluciona** y **qué buscar** para aprender más.

> 💡 Lo normal es que una web crezca sobre la marcha. El problema no es crecer: es **no parar nunca a ordenar**.

---

## 1. 🎈 Crecer sin un alcance definido
- **Síntoma:** cada sesión se añaden cosas nuevas sin saber dónde termina la versión.
- **Ejemplo real:** en un solo día la v2 sumó XP, escenas, reto, logos, sonidos… y la rama `v2-juego` estuvo horas sin pasar a `main`.
- **Por qué pasa:** las ideas buenas salen al usar la web, y es tentador meterlas al momento.
- **Cómo investigarlo:** ¿cuántas funciones nuevas entraron en la última versión? ¿Cuántas estaban en `HOJA_DE_RUTA.md` antes de empezar?
- **Solución:** antes de cada versión, escribir su alcance en 5 líneas ("la v3 trae esto; lo demás espera"). Las ideas nuevas van a la hoja de ruta, no al código del día.
- **Buscar:** *scope creep*, *MVP*, *roadmap por versiones*.

## 2. 🕸️ Todo toca todo (acoplamiento)
- **Síntoma:** un cambio pequeño obliga a revisar muchas pantallas.
- **Ejemplo real:** el juego se conectó al aula (`useCorreccion`, `AulaPage`), el reto reutiliza el aula, las escenas envuelven la pizarra… Un cambio en la pizarra roza el juego, el reto y el Taller.
- **Por qué pasa:** al añadir sobre la marcha se engancha lo nuevo donde es más rápido, no donde es más limpio.
- **Cómo investigarlo:** para un archivo, mira la columna *Lo usan* del Mapa o `grep` de quién lo importa. Si un archivo lo usan 5 pantallas, cualquier cambio ahí es caro.
- **Solución:** cada parte en su cajón (`features/juego`, `features/reto`, `features/evaluador`), que se hablen por una entrada pequeña y clara (un hook o una función), y **cada cajón con sus propios tests**.
- **Buscar:** *acoplamiento y cohesión*, *feature folders*, *monolito modular*, *principio de responsabilidad única (SOLID)*.

## 3. 🗺️ El mapa se queda viejo
- **Síntoma:** cuesta encontrar dónde tocar; hay que leer más código del necesario.
- **Ejemplo real:** el Mapa del CEREBRO no tiene el reto, los logos ni el logo animado.
- **Por qué pasa:** con prisa, se actualiza el historial pero no el mapa.
- **Cómo investigarlo:** comparar los archivos de `src/` con los que nombra el Mapa.
- **Solución:** el mapa se actualiza **en el mismo commit** que crea o mueve archivos. Si no, el ticket no está cerrado.
- **Buscar:** *documentación viva*, *ADR (Architecture Decision Records)*.

## 4. 🐢 Las comprobaciones crecen con la web
- **Síntoma:** cada cambio tarda más en comprobarse (hoy 147 tests y 18 pruebas de robot; mañana 400).
- **Ejemplo real:** cambiar el color del botón Salir disparó todos los tests, dos veces, y una captura con robot.
- **Por qué pasa:** se pasan **todos** los tests en **cada** cambio, aunque el cambio no pueda romperlos.
- **Cómo investigarlo:** ¿cuánto tarda `npm run check`? ¿Qué tests pueden romperse de verdad con este cambio?
- **Solución:** comprobar según lo que toca el cambio:
  | Qué tocas | Qué se comprueba |
  |---|---|
  | 🎨 Solo estilo o texto | Compilar y, si es visual, una captura |
  | 🧩 Estilo en varias pantallas | Compilar y una captura por pantalla afectada |
  | ⚙️ Lógica de un área | Solo los tests de esa área |
  | 🏗️ Algo compartido o nuevo | Todo: tests, robot y revisor independiente |
  Y automatizarlo con un script que mire qué archivos cambiaron (Vitest trae `--changed` y `--related`).
- **Buscar:** *pirámide de tests*, *vitest --changed / --related*, *tests afectados por un cambio*.

## 5. ⚖️ Control desproporcionado (de más o de menos)
- **Síntoma:** a veces se revisa todo para un color; otras veces se salta la revisión en una función nueva.
- **Ejemplo real:** el Salir tuvo control completo; el reto (función nueva) no tuvo revisor independiente.
- **Por qué pasa:** la regla de los carriles ya estaba en `METODO.md`, pero no se aplicó cambio a cambio.
- **Cómo investigarlo:** en cada respuesta, ¿aparece el carril (⚡/🛠️) antes de tocar código?
- **Solución:** antes de cada cambio, una línea: `T-NN · carril · pasos que tocan`. Sin esa línea, no se toca código.
- **Buscar:** *Definition of Done*, *checklists en ingeniería*.

## 6. 🧠 La memoria de trabajo de la IA se satura
- **Síntoma:** al principio de la sesión las reglas se cumplen; horas después se olvidan o se exageran.
- **Ejemplo real:** el método se cargó una vez por la mañana; por la tarde se saltaron tickets, mapa, revisión en móvil y checklist.
- **Por qué pasa:** la IA no tiene una memoria aparte para las reglas. Todo (mensajes, código, resultados de tests, capturas) se acumula en el mismo espacio, y lo del principio pierde peso.
- **Cómo investigarlo:** ¿cuánto ha durado la sesión? ¿Cuántos temas distintos se han tocado en el mismo chat?
- **Solución:** un chat por bloque de trabajo (el estado vive en el CEREBRO, no en el chat); releer `METODO.md` (19 líneas) en cada ticket; que los resultados largos no lleguen enteros a la conversación.
- **Buscar:** *ventana de contexto de un LLM*, *context rot / degradación del contexto*, *context engineering*.

## 7. 🤖 Skills y agentes sin usar
- **Síntoma:** todo lo hace una sola IA en una sola conversación.
- **Ejemplo real:** el revisor independiente se usó dos veces en toda la tarde; cuando se usó, encontró 30 problemas reales.
- **Por qué pasa:** usar agentes parece más lento; en realidad es más lento **no** usarlos en lo grande.
- **Cómo investigarlo:** en cada cambio grande, ¿hubo revisor independiente?
- **Solución:** en los cambios grandes, un agente construye y otro revisa, cada uno con la cabeza limpia; a la conversación principal solo le llega el resumen. En los pequeños, nada de agentes (gastan créditos).
- **Buscar:** *orquestación de agentes*, *sub-agentes*, *patrón orquestador-trabajador*.

## 8. 🔁 Dos entornos y entrega a mano
- **Síntoma:** cada cambio se hace en una copia, se pasa al PC, se comprueba otra vez y luego se hace commit.
- **Ejemplo real:** el PC no puede ejecutar el navegador de las pruebas de robot, así que se trabajó en la nube y se copiaba cada cambio.
- **Por qué pasa:** cada entorno tiene una limitación distinta (el PC no tiene navegador de pruebas; la nube no puede hacer `git push`).
- **Cómo investigarlo:** ¿qué paso exacto necesita la nube? (Normalmente solo las capturas y el robot.)
- **Solución:** los cambios pequeños, directamente en el PC; la nube solo para robot y capturas, y la entrega en bloque (`git bundle`) al final.
- **Buscar:** *entorno de desarrollo reproducible*, *git bundle*, *CI (integración continua)*.

## 9. 🎯 Tests que no se parecen al alumno real
- **Síntoma:** todo en verde, pero el usuario encuentra fallos al usar la web.
- **Ejemplo real:** el corrector de Vite no aceptaba elegir React en las preguntas, ni encontraba `src/App.jsx` dentro del proyecto: los dos los encontró Oscar haciendo ejercicios.
- **Por qué pasa:** los tests comprueban lo que el programador cree que hará el usuario, no lo que hace.
- **Cómo investigarlo:** cada fallo que encuentre el usuario: ¿qué camino siguió que ningún test cubría?
- **Solución:** paso "probar como alumno" (hacer el ejercicio afectado de principio a fin), y cada fallo real se convierte en test.
- **Buscar:** *tests de extremo a extremo (e2e)*, *pruebas de aceptación*, *test de regresión*.

## 10. 📏 Archivos que engordan y estilos repartidos
- **Síntoma:** archivos de más de 200 líneas y colores escritos a mano fuera de `variables.css`.
- **Ejemplo real:** `global.css` (267 líneas) y `juego.css` (225), con unos 50 colores fijos entre los dos.
- **Por qué pasa:** se añade "al final del archivo" lo nuevo, porque es lo más rápido.
- **Cómo investigarlo:** `wc -l` de los archivos de `src/` y buscar colores `#xxxxxx` fuera de `variables.css`.
- **Solución:** en cada "alto en el camino", partir los archivos grandes por tema (`escenas.css`, `logo.css`…) y llevar los colores a variables.
- **Buscar:** *deuda técnica*, *refactorización*, *design tokens*.

## 11. 🌿 Ramas que viven demasiado
- **Síntoma:** la rama de la versión nueva acumula muchos commits sin pasar a `main`.
- **Ejemplo real:** `v2-juego` llegó a decenas de commits antes de fusionarse.
- **Por qué pasa:** se espera a que "esté perfecta".
- **Cómo investigarlo:** `git log main..v2-juego --oneline | wc -l` (commits pendientes de fusionar).
- **Solución:** fusionar en cuanto una parte funcione y esté probada; mejor muchas fusiones pequeñas que una enorme.
- **Buscar:** *trunk-based development*, *feature flags*.

## 12. 🗣️ Afirmar sin comprobar
- **Síntoma:** se da algo por hecho que no se ha mirado.
- **Ejemplo real:** se dijo que el `git push` publicaría en Vercel sin comprobar si la web estaba en Vercel (no lo estaba).
- **Por qué pasa:** se rellena el hueco con lo más probable en lugar de comprobarlo.
- **Cómo investigarlo:** en cada afirmación sobre el estado (publicado, subido, conectado): ¿hay evidencia en ese momento?
- **Solución:** regla 7 de `METODO.md`: nada se da por hecho sin haberlo ejecutado y leído en ese momento.
- **Buscar:** *verificación*, *evidencias en revisiones de código*.

---

## 🛠️ Plan para la próxima sesión de "alto en el camino"
1. Actualizar el Mapa del CEREBRO (reto, logos, logo animado).
2. Partir `global.css` y `juego.css` por temas y llevar los colores a `variables.css`.
3. Script de comprobación según los archivos cambiados.
4. Revisor independiente del reto y revisión en móvil.
5. Escribir el alcance de la v3 antes de añadir nada nuevo.

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
