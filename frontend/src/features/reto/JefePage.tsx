// El jefe de un mundo: misiones de ese mundo, sin ayudas y con 3 vidas para toda la pelea.
import { useState } from 'react'
import { useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { Boton } from '../../components/Boton'
import { Ilustracion } from '../../components/Ilustracion'
import { JEFES } from '../../data/jefes'
import { HECHO_PARA_JEFE, VIDAS_JEFE, XP_JEFE } from '../../data/juego'
import { elegirJefe } from '../../lib/combate'
import { resumir } from '../../lib/partida'
import { buscarSeccion, idsDeSeccion } from '../../lib/temario'
import { usePartida } from '../../store/partidaStore'
import { Combate, type Final } from './Combate'
import { PantallaCombate } from './PantallaCombate'

export default function JefePage() {
  const { mundoId = '' } = useParams()
  const seccion = buscarSeccion(mundoId)
  const partida = usePartida((s) => s.partida)
  const vencerJefe = usePartida((s) => s.vencerJefe)
  const [misiones, setMisiones] = useState<string[] | null>(null)
  const [final, setFinal] = useState<Final | null>(null)
  if (!seccion) return <NoEncontrado />
  const jefe = JEFES[seccion.id]
  const retrato = <Ilustracion nombre={`jefe-${seccion.id}`} className="h-44" sustituto={jefe.emoji} />
  const volver = { a: `/temario/${seccion.id}`, texto: `Volver a ${seccion.titulo}` }
  const empezar = () => { setFinal(null); setMisiones(elegirJefe(partida, seccion.id)) }
  const terminar = (f: Final) => {
    setFinal(f)
    if (f.ganada) vencerJefe(seccion.id, `🏆 ${jefe.nombre}, vencido`)
  }
  if (final) return final.ganada
    ? <PantallaCombate dibujo={<Ilustracion nombre="trofeo-reto" className="h-40" sustituto="🏆" />} titulo="¡Jefe vencido!" texto={`${jefe.nombre} no volverá a molestar. ${final.aLaPrimera} de ${final.total} golpes a la primera.`} volver={volver} />
    : <PantallaCombate dibujo={retrato} titulo="Esta vez ha ganado él" texto="Te has quedado sin vidas. Repasa lo que ha fallado y vuelve." accion={<Boton variante="neon" onClick={empezar}>⚔️ Revancha</Boton>} volver={volver} />
  if (misiones) return <Combate misiones={misiones} vidas={VIDAS_JEFE} titulo={`${jefe.emoji} ${jefe.nombre}`} alTerminar={terminar} />
  const abierto = resumir(partida, idsDeSeccion(seccion.id)).porcentaje >= HECHO_PARA_JEFE * 100
  return (
    <PantallaCombate dibujo={retrato} titulo={jefe.nombre} volver={volver}
      texto={`Cada misión resuelta es un golpe. Tienes ${VIDAS_JEFE} vidas para toda la pelea y no hay pistas. Si lo vences, ganas ${XP_JEFE} XP.`}
      accion={abierto ? <Boton variante="neon" onClick={empezar} className="px-8">⚔️ ¡A por él!</Boton> : <p className="font-semibold text-acento-2">🔒 Antes, completa el {HECHO_PARA_JEFE * 100} % del mundo.</p>} />
  )
}
