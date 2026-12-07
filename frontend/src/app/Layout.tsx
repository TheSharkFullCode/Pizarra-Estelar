// Marco común: cabecera con navegación y modo día/noche, contenido y pie.
import { useEffect } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { TEXTOS } from '../data/textos'
import { LoginPage } from '../features/auth/LoginPage'
import { useEscucharSesion } from '../features/auth/hooks/useEscucharSesion'
import { hayNube } from '../features/auth/services/clienteSupabase'
import { useSincronizarProgreso } from '../features/progreso/hooks/useSincronizarProgreso'
import { useAjustes } from '../store/ajustesStore'
import { useSesion } from '../store/sesionStore'
import { BotonModo } from './BotonModo'
import { EstadoSesion } from './EstadoSesion'

const ENLACES = [
  { a: '/', texto: 'Inicio' },
  { a: '/temario', texto: 'Temario' },
  { a: '/repaso', texto: 'Repaso' },
]

export function Layout() {
  const modo = useAjustes((s) => s.modo)
  const { usuario, comprobando } = useSesion()
  useEscucharSesion()
  useSincronizarProgreso()
  const pideLogin = hayNube && !usuario
  useEffect(() => {
    document.documentElement.dataset.modo = modo
  }, [modo])

  return (
    <div className="mx-auto flex min-h-screen max-w-[var(--ancho-max)] flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="no-underline">
          <span className="titulo-degradado font-titulo text-xl font-extrabold tracking-hud">{TEXTOS.marca}</span>
          <span className="block text-xs tracking-hud-ancho text-suave uppercase">{TEXTOS.lema}</span>
        </Link>
        <nav aria-label="Secciones" className="flex flex-wrap items-center gap-2">
          {ENLACES.map((e) => (
            <NavLink key={e.a} to={e.a} end={e.a === '/'} className={({ isActive }) => `rounded-md border px-4 py-2 text-sm no-underline ${isActive ? 'border-acento text-acento' : 'border-chip text-texto'}`}>
              {e.texto}
            </NavLink>
          ))}
          <BotonModo />
        </nav>
      </header>
      <EstadoSesion />
      <main className="flex-1">
        {pideLogin && comprobando ? <p role="status" className="text-center text-suave">{TEXTOS.comprobandoSesion}</p> : null}
        {pideLogin && !comprobando ? <LoginPage /> : null}
        {pideLogin ? null : <Outlet />}
      </main>
      <footer className="text-center text-xs tracking-hud text-suave uppercase">{TEXTOS.autor}</footer>
    </div>
  )
}
