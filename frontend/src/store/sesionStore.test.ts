import { beforeEach, expect, it } from 'vitest'
import { useSesion } from './sesionStore'

beforeEach(() => useSesion.setState({ usuario: null, comprobando: true, estadoNube: 'local', intento: 0 }))

it('#1 volver a avisar del mismo usuario no vuelve a poner "Guardando…"', () => {
  const u = { id: 'a', email: 'a@a.es' }
  useSesion.getState().setUsuario(u)
  useSesion.getState().setEstadoNube('al-dia')
  useSesion.getState().setUsuario({ ...u })
  expect(useSesion.getState().estadoNube).toBe('al-dia')
  useSesion.getState().setUsuario(null)
  expect(useSesion.getState().estadoNube).toBe('local')
})
