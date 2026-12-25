// Pantalla de entrada: email y contraseña (login cerrado, sin registro).
import { useState, type FormEvent } from 'react'
import { Boton } from '../../components/Boton'
import { Ilustracion } from '../../components/Ilustracion'
import { Nova } from '../../components/Nova'
import { TEXTOS } from '../../data/textos'
import { iniciarSesion } from './services/auth'
import { validarAcceso } from './services/mensajes'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [entrando, setEntrando] = useState(false)

  const entrar = async (e: FormEvent) => {
    e.preventDefault()
    const invalido = validarAcceso(email, contrasena)
    if (invalido) return setError(invalido)
    setEntrando(true)
    setError(await iniciarSesion(email, contrasena))
    setEntrando(false)
  }

  return (
    <div className="mx-auto mt-6 w-full max-w-md">
      <div className="tarjeta-login">
        <Ilustracion nombre="portada-login" className="w-full rounded-2xl" sustituto={<Nova animo="saluda" tamano={88} />} />
        <h1 className="m-0 font-titulo text-2xl text-fuerte">{TEXTOS.loginTitulo}</h1>
        <p className="m-0 text-suave">{TEXTOS.loginTexto}</p>
        <form onSubmit={(e) => void entrar(e)} noValidate className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm text-texto">
            Email
            <input type="email" required aria-invalid={error ? true : undefined} aria-describedby={error ? 'error-acceso' : undefined} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-11 rounded-xl border border-chip bg-entrada px-3 text-base text-fuerte" />
          </label>
          <label className="flex flex-col gap-1 text-sm text-texto">
            Contraseña
            <input type="password" required aria-invalid={error ? true : undefined} aria-describedby={error ? 'error-acceso' : undefined} autoComplete="current-password" value={contrasena} onChange={(e) => setContrasena(e.target.value)} className="min-h-11 rounded-xl border border-chip bg-entrada px-3 text-base text-fuerte" />
          </label>
          {error ? <p id="error-acceso" role="alert" className="m-0 text-sm text-mal">{error}</p> : null}
          <Boton type="submit" variante="neon" disabled={entrando}>{entrando ? 'Entrando…' : 'Entrar'}</Boton>
        </form>
      </div>
    </div>
  )
}
