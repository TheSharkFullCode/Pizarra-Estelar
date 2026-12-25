# 🌌 LEEME PRIMERO — Pizarra Estelar

<p align="center">🚀 &nbsp; 🎓 &nbsp; 🐸👑 &nbsp; 🪝 &nbsp; 🏆 &nbsp; ✨</p>

## ✨ Qué es
Un juego para **aprender a programar escribiendo código**. Las misiones son cortas y van de menos a más.

## 💡 La idea
- 🧩 Cada tema empieza fácil: un hueco, un código que falla y, después, misiones desde cero.
- 📋 Cada misión dice qué hacer paso a paso, con un ejemplo y objetivos que se marcan solos.
- ⭐ 3 estrellas a la primera, 2 con un tropiezo y 1 con más ayuda. Siempre se puede mejorar.
- 🤖 Tras 3 fallos, Nova da una clase corta. Tu código no se borra.
- 🔁 Lo que necesitó a Nova vuelve a los 1, 3, 7 y 14 días.

## 🗺️ Pantallas
| Ruta | Pantalla |
|---|---|
| `/` | 🗺️ Mapa: la siguiente misión y los cinco mundos |
| `/temario/:mundo` | 🪐 Un mundo: camino de temas, proyectos y jefe |
| `/tema/:id` | 📚 Teoría en tarjetas y misiones del tema |
| `/proyecto/:id` | 🏗️ Proyecto por pasos |
| `/aula/:id` | 🎓 El aula |
| `/repaso` | 🔁 Repaso de hoy |
| `/reto` | ⚔️ 5 misiones al azar de las ya hechas |
| `/jefe/:mundo` | 👾 El jefe de un mundo |

## 🛠️ Cómo está construida
[`ARQUITECTURA.md`](ARQUITECTURA.md) · Lo que viene: [`HOJA_DE_RUTA.md`](HOJA_DE_RUTA.md) · Memoria del proyecto: [`CEREBRO.md`](CEREBRO.md)

## ▶️ Arrancar
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run check      # reglas, tests y compilación
npm run e2e        # un robot hace todas las misiones
```

<p align="center">Hecho por <b>Oscar Rodríguez</b></p>
