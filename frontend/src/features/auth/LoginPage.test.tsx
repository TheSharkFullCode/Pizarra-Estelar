// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LoginPage } from './LoginPage'

const iniciarSesion = vi.fn<(email: string, contrasena: string) => Promise<string | null>>()
vi.mock('./services/auth', () => ({ iniciarSesion: (e: string, c: string) => iniciarSesion(e, c) }))

describe('LoginPage', () => {
  it('no llama al servidor si faltan datos', async () => {
    render(<LoginPage />)
    fireEvent.click(screen.getByRole('button', { name: 'ENTRAR' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Escribe tu email y tu contraseña.')
    expect(iniciarSesion).not.toHaveBeenCalled()
  })
  it('muestra el error del servidor', async () => {
    iniciarSesion.mockResolvedValueOnce('Email o contraseña incorrectos.')
    render(<LoginPage />)
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'oscar@correo.es' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'mal' } })
    fireEvent.click(screen.getByRole('button', { name: 'ENTRAR' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Email o contraseña incorrectos.')
    expect(iniciarSesion).toHaveBeenCalledWith('oscar@correo.es', 'mal')
  })
})
