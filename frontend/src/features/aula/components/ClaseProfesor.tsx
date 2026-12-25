// La clase de Nova: una tarjeta de teoría cada vez y un ejemplo que se escribe solo. Tu código espera donde estaba.
import { useEffect, useRef, useState } from 'react'
import { Boton } from '../../../components/Boton'
import { Nova } from '../../../components/Nova'
import { TarjetaTeoria } from '../../../components/TarjetaTeoria'
import { tarjetasDe } from '../../../lib/temario'
import type { Ejercicio } from '../../../types/temario'
import { PizarraPlay } from './PizarraPlay'

export function ClaseProfesor({ ejercicio, alCerrar }: { ejercicio: Ejercicio; alCerrar: () => void }) {
  const tarjetas = tarjetasDe(ejercicio.teoriaIds)
  const [paso, setPaso] = useState(0)
  const ventana = useRef<HTMLDialogElement>(null)
  useEffect(() => { ventana.current?.showModal() }, [])
  const tarjeta = tarjetas[paso]
  const total = tarjetas.length + 1
  return (
    <dialog ref={ventana} onClose={alCerrar} className="clase" aria-label="Clase de Nova">
      <div className="flex items-center gap-3">
        <Nova animo="explica" tamano={56} />
        <div className="flex-1"><h2 className="m-0 font-titulo text-lg font-bold text-fuerte">{tarjeta ? 'Un repaso rápido' : 'Mira cómo lo hago yo'}</h2>
          <p className="m-0 text-sm text-suave">{tarjeta ? `Parte ${paso + 1} de ${total}` : 'Se parece a tu misión, pero no es la solución.'}</p></div>
        <button type="button" onClick={() => ventana.current?.close()} className="boton-mini" aria-label="Cerrar la clase">✕</button>
      </div>
      {tarjeta ? <TarjetaTeoria tarjeta={tarjeta} /> : <PizarraPlay lineas={ejercicio.ejemploProfesor} />}
      <div className="flex justify-between gap-2">
        {paso > 0 ? <Boton onClick={() => setPaso(paso - 1)}>← Atrás</Boton> : <span />}
        {tarjeta ? <Boton variante="neon" onClick={() => setPaso(paso + 1)}>Seguir →</Boton> : <Boton variante="neon" onClick={() => ventana.current?.close()}>💪 Lo intento otra vez</Boton>}
      </div>
    </dialog>
  )
}
