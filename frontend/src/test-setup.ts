// Prepara los tests: comprobadores de jest-dom y, solo en los tests de interfaz (jsdom), limpieza entre tests.
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'

if (typeof document !== 'undefined') {
  const { cleanup } = await import('@testing-library/react')
  afterEach(() => cleanup())
}
