import { describe, expect, it } from 'vitest'
import { mensajeDeError, validarAcceso } from './mensajes'

describe('mensajes de acceso', () => {
  it('traduce los errores conocidos y da uno general para el resto', () => {
    expect(mensajeDeError('Invalid login credentials')).toBe('Email o contraseña incorrectos.')
    expect(mensajeDeError('TypeError: Failed to fetch')).toContain('conexión')
    expect(mensajeDeError('algo raro')).toContain('No se pudo iniciar sesión')
  })
  it('valida los campos antes de llamar al servidor', () => {
    expect(validarAcceso('', '')).toContain('Escribe')
    expect(validarAcceso('oscar', 'x')).toContain('no parece válido')
    expect(validarAcceso(' oscar@correo.es ', 'x')).toBeNull()
  })
})
