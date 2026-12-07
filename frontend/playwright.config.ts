// Pruebas e2e: un robot usa la versión compilada de la web (vite build + vite preview).
import { defineConfig } from '@playwright/test'

const navegador = process.env.PW_CHROME ? { launchOptions: { executablePath: process.env.PW_CHROME } } : {}

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  use: { baseURL: 'http://localhost:4173', ...navegador },
  webServer: { command: 'npm run build && npx vite preview --port 4173', port: 4173, reuseExistingServer: true, timeout: 120_000 },
})
