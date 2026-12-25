// Marco común: cabecera de una línea con el jugador, y debajo cada pantalla. En el aula no hay pie: ocupa toda la ventana.
import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { TEXTOS } from '../data/textos'
import { LoginPage } from '../features/auth/LoginPage'
import { useEscucharSesion } from '../features/auth/hooks/useEscucharSesion'
import { hayNube } from '../features/auth/services/clienteSupabase'
import { useSincronizarPartida } from '../features/progreso/useSincronizarPartida'
import { repasosDeHoy } from '../lib/temario'
import { useAjustes } from '../store/ajustesStore'
import { usePartida } from '../store/partidaStore'
import { useSesion } from '../store/sesionStore'
import { Jugador } from './Jugador'
import { Logo } from './Logo'
import { MenuAjustes } from './MenuAjustes'

function Cabecera() {
  const partida = usePartida((s) => s.partida)
  const repasos = repasosDeHoy(partida, new Date()).length
  const enlaces = [{ a: '/', texto: 'Mapa' }, { a: '/repaso', texto: repasos ? `Repaso (${repasos})` : 'Repaso' }, { a: '/reto', texto: 'Reto' }]
  return (
    <header className="cabecera">
      <Link to="/" className="no-underline" aria-label={`${TEXTOS.marca}: ir al mapa`}><Logo /></Link>
      <nav aria-label="Secciones">
        {enlaces.map((e) => <NavLink key={e.a} to={e.a} end={e.a === '/'} className={({ isActive }) => `enlace-nav ${isActive ? 'enlace-activo' : ''}`}>{e.texto}</NavLink>)}
      </nav>
      <Jugador />
      <MenuAjustes />
    </header>
  )
}

export function Layout() {
  const modo = useAjustes((s) => s.modo)
  const { usuario, comprobando } = useSesion()
  const enAula = /^\/(aula|reto|jefe)(\/|$)/.test(useLocation().pathname)
  useEscucharSesion()
  useSincronizarPartida()
  const pideLogin = hayNube && !usuario
  useEffect(() => { document.documentElement.dataset.modo = modo }, [modo])

  return (
    <div className={`app ${enAula ? 'app-aula' : ''}`}>
      {pideLogin ? <header className="cabecera"><Logo /></header> : <Cabecera />}
      <main>
        {!pideLogin ? <Outlet /> : comprobando ? <p role="status" className="text-center text-suave">{TEXTOS.comprobandoSesion}</p> : <LoginPage />}
      </main>
      {enAula ? null : <footer>{TEXTOS.autor}</footer>}
    </div>
  )
}
