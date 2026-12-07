// Archivos que crea "npm create vite" en la terminal simulada (plantillas React y React + TypeScript).

const appJsx = `import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>count is {count}</button>
}

export default App`

const mainJsx = `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)`

/** Devuelve las rutas (relativas a la carpeta del proyecto) y su contenido. */
export function archivosPlantillaVite(nombrePaquete: string, conTypeScript: boolean): Record<string, string> {
  const ext = conTypeScript ? 'tsx' : 'jsx'
  const archivos: Record<string, string> = {
    'index.html': `<!doctype html>\n<html lang="en">\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.${ext}"></script>\n  </body>\n</html>`,
    'package.json': JSON.stringify({ name: nombrePaquete, private: true, type: 'module', scripts: { dev: 'vite', build: 'vite build' } }, null, 2),
    [`vite.config.${conTypeScript ? 'ts' : 'js'}`]: "import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\n\nexport default defineConfig({ plugins: [react()] })",
    '.gitignore': 'node_modules\ndist',
    'README.md': '# React + Vite',
    'public/vite.svg': '<svg />',
    [`src/main.${ext}`]: mainJsx,
    [`src/App.${ext}`]: appJsx,
    'src/App.css': '#root { text-align: center; }',
    'src/index.css': 'body { margin: 0; }',
    'src/assets/react.svg': '<svg />',
  }
  if (conTypeScript) archivos['tsconfig.json'] = '{ "files": [] }'
  return archivos
}

export const FRAMEWORKS_VITE = ['Vanilla', 'Vue', 'React', 'Preact', 'Lit', 'Svelte', 'Solid', 'Qwik', 'Angular']
export const VARIANTES_REACT = ['TypeScript', 'JavaScript']
export const PUERTO_VITE = 5173
