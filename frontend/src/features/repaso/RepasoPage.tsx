// Repaso: misiones que necesitaron a Nova y que ya toca repetir.
import { Link } from 'react-router'
import { Ilustracion } from '../../components/Ilustracion'
import { ListaMisiones } from '../../components/ListaMisiones'
import { Nova } from '../../components/Nova'
import { INTERVALOS_REPASO_DIAS } from '../../lib/partida'
import { buscarEjercicio, repasosDeHoy } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'

export default function RepasoPage() {
  const partida = usePartida((s) => s.partida)
  const ejercicios = repasosDeHoy(partida, new Date()).flatMap((id) => buscarEjercicio(id)?.ejercicio ?? [])
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <Ilustracion nombre="portada-repaso" className="portada-pagina" sustituto={null} />
      <header><h1 className="m-0 font-titulo text-3xl font-bold text-fuerte">Repaso de hoy</h1>
        <p className="m-0 mt-1 text-suave">Lo que aprendiste con ayuda de Nova vuelve a los {INTERVALOS_REPASO_DIAS.join(', ')} días, hasta que te sale solo.</p></header>
      {ejercicios.length ? <ListaMisiones ejercicios={ejercicios} /> : (
        <div className="vacio"><Nova animo="duerme" tamano={110} /><p><b>Hoy no hay nada que repasar.</b><br />Lo que necesite ayuda aparecerá aquí.</p><Link to="/" className="boton-neon px-6 py-2.5 font-bold no-underline">Ir al mapa</Link></div>
      )}
    </div>
  )
}
