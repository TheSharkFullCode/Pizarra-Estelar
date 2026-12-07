// Modo Profesor: la teoría del tema arriba y el ejemplo parecido que se escribe solo al pulsar Play.
import { Boton } from '../../../components/Boton'
import { TarjetaTeoria } from '../../../components/TarjetaTeoria'
import { tarjetasDe } from '../../../lib/temario'
import type { Ejercicio } from '../../../types/temario'
import { PizarraPlay } from './PizarraPlay'

export function ModoProfesor({ ejercicio, onVolver }: { ejercicio: Ejercicio; onVolver: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        {tarjetasDe(ejercicio.teoriaIds).map((t) => <TarjetaTeoria key={t.id} tarjeta={t} />)}
      </div>
      <PizarraPlay
        titulo="PIZARRA · EL PROFESOR ESCRIBE"
        lineas={ejercicio.ejemploProfesor}
        extra={<Boton variante="profesor" onClick={onVolver} className="ml-auto">💪 Ya lo pillo, vuelvo a intentarlo</Boton>}
      />
    </div>
  )
}
