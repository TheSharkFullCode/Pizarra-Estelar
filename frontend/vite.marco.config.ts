// Compila el iframe del aula (React + corrector) en un solo archivo clásico: public/marco.js.
import { defineConfig } from 'vite'

export default defineConfig({
  // React en modo desarrollo: es el que avisa de las key que faltan.
  define: { 'process.env.NODE_ENV': JSON.stringify('development') },
  publicDir: false,
  build: { outDir: 'public', emptyOutDir: false, lib: { entry: 'src/marco/marco.ts', formats: ['iife'], name: 'Marco', fileName: () => 'marco.js' } },
})
