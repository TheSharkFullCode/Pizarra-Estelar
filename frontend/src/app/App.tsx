// Rutas de la web. Cada pantalla se carga solo cuando se abre.
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './Layout'
import { NoEncontrado } from './NoEncontrado'

const InicioPage = lazy(() => import('../features/inicio/InicioPage'))
const MundoPage = lazy(() => import('../features/temario/MundoPage'))
const TemaPage = lazy(() => import('../features/temario/TemaPage'))
const ProyectoPage = lazy(() => import('../features/temario/ProyectoPage'))
const AulaPage = lazy(() => import('../features/aula/AulaPage'))
const RepasoPage = lazy(() => import('../features/repaso/RepasoPage'))
const RetoPage = lazy(() => import('../features/reto/RetoPage'))
const JefePage = lazy(() => import('../features/reto/JefePage'))

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p className="p-8 text-center text-suave">Cargando…</p>}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<InicioPage />} />
            <Route path="temario" element={<MundoPage />} />
            <Route path="temario/:seccionId" element={<MundoPage />} />
            <Route path="tema/:temaId" element={<TemaPage />} />
            <Route path="proyecto/:proyectoId" element={<ProyectoPage />} />
            <Route path="aula/:ejercicioId" element={<AulaPage />} />
            <Route path="repaso" element={<RepasoPage />} />
            <Route path="reto" element={<RetoPage />} />
            <Route path="jefe/:mundoId" element={<JefePage />} />
            <Route path="*" element={<NoEncontrado />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
