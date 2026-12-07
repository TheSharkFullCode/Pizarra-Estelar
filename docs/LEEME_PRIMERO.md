# 🌌 LEEME PRIMERO — Pizarra Estelar

<p align="center">🚀 &nbsp; 🎓 &nbsp; 🐸👑 &nbsp; 🪝 &nbsp; 🏆 &nbsp; ✨</p>

## ✨ Qué es
Un aula holográfica para **escribir código desde el primer minuto**. El profesor pone un ejercicio corto, tú escribes línea a línea y cada línea sube a la pizarra. Al entregar, te dice qué está bien y qué está mal.

## 💡 La idea que la hace distinta
- ✍️ Se escribe más de lo que se lee.
- 🧑‍🏫 Al 3.er fallo (o con **Enséñame**) el profesor enseña: teoría justa arriba y un **ejemplo parecido** que se escribe solo con ▶ Play. Nunca la solución.
- 🔂 Lo que te costó vuelve en el repaso: 1, 3, 7 y 14 días.
- 🛠️ **Modo Taller** para React: el profesor te enseña la teoría y el ejemplo, tú lo construyes en tu proyecto y marcas los pasos.

## 🗺️ Pantallas
| Ruta | Pantalla |
|---|---|
| `/` | 🚀 Inicio: continuar, repaso del día y qué practicar hoy |
| `/temario/:seccion` | 🗺️ Temario por lenguaje |
| `/tema/:id` | 📚 Ejemplo animado → teoría → ejercicios |
| `/proyecto/:id` | 🏗️ Proyecto guiado por pasos |
| `/aula/:id` | 🎓 El aula |
| `/repaso` | 🔂 Repaso del día |

## 🛠️ Cómo está construida
Lee [`ARQUITECTURA.md`](ARQUITECTURA.md). Lo que viene: [`HOJA_DE_RUTA.md`](HOJA_DE_RUTA.md). La memoria del proyecto: [`CEREBRO.md`](CEREBRO.md).

## ▶️ Arrancar
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run check      # tipos, reglas, tests y compilación
```

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
