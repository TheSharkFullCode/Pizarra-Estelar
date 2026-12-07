// Pruebas e2e: un robot usa la versión compilada de la web.
// "local": sin Supabase (sin login). "nube": con un Supabase simulado para probar el login y la sincronización.
import { defineConfig } from '@playwright/test'

const navegador = process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME } } : {}
const servidor = (puerto: number, url: string, clave: string) => ({
  command: `npx vite build --outDir dist-${puerto} && npx vite preview --outDir dist-${puerto} --port ${puerto} --strictPort --bypass-lock`,
  port: puerto,
  reuseExistingServer: false,
  timeout: 120_000,
  env: { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: clave },
})

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  use: navegador,
  projects: [
    { name: 'local', testIgnore: /nube\.spec/, use: { baseURL: 'http://localhost:4173' } },
    { name: 'nube', testMatch: /nube\.spec/, use: { baseURL: 'http://localhost:4174' } },
  ],
  webServer: [servidor(4173, '', ''), servidor(4174, 'https://pizarra-prueba.supabase.co', 'sb_publishable_prueba')],
})
