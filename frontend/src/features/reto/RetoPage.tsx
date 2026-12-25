// Reto relámpago: 5 misiones al azar de las que ya has hecho, sin ayudas y sin perder.
import { useState } from 'react'
import { Boton } from '../../components/Boton'
import { Ilustracion } from '../../components/Ilustracion'
import { MINIMO_PARA_RETO, PREGUNTAS_RETO, XP_ACIERTO_RETO } from '../../data/juego'
import { elegirReto, hechas } from '../../lib/combate'
import { usePartida } from '../../store/partidaStore'
import { Combate, type Final } from './Combate'
import { PantallaCombate } from './PantallaCombate'

export default function RetoPage() {
  const partida = usePartida((s) => s.partida)
  const sumarExtra = usePartida((s) => s.sumarExtra)
  const [misiones, setMisiones] = useState<string[] | null>(null)
  const [final, setFinal] = useState<Final | null>(null)
  const empezar = () => { setFinal(null); setMisiones(elegirReto(partida)) }
  const terminar = (f: Final) => {
    setFinal(f)
    if (f.aLaPrimera) sumarExtra(f.aLaPrimera * XP_ACIERTO_RETO, `⚔️ Reto: ${f.aLaPrimera} de ${f.total}`)
  }
  const boton = <Boton variante="neon" onClick={empezar} className="px-8">⚔️ {final ? 'Otro reto' : 'Acepto el reto'}</Boton>
  if (final) return <PantallaCombate dibujo={final.aLaPrimera === final.total ? <Ilustracion nombre="trofeo-reto" className="h-40" sustituto="🏆" /> : '🎖️'} titulo={final.aLaPrimera === final.total ? '¡Reto perfecto!' : 'Reto terminado'} texto={`${final.aLaPrimera} de ${final.total} a la primera.`} accion={boton} />
  if (misiones) return <Combate misiones={misiones} titulo="⚔️ Reto" alTerminar={terminar} />
  const faltan = MINIMO_PARA_RETO - hechas(partida).length
  return (
    <PantallaCombate dibujo={<Ilustracion nombre="portada-reto" className="h-44 rounded-2xl" sustituto="⚔️" />} titulo="Reto relámpago"
      texto={`${PREGUNTAS_RETO} misiones al azar de las que ya has hecho, sin pistas. Cada una a la primera suma ${XP_ACIERTO_RETO} XP más.`}
      accion={faltan > 0 ? <p className="font-semibold text-acento-2">🔒 Completa {faltan} misiones más para abrirlo.</p> : boton} />
  )
}
