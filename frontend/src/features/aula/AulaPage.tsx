// Ruta /aula/:ejercicioId.
import { useParams } from 'react-router'
import { NoEncontrado } from '../../app/NoEncontrado'
import { buscarEjercicio } from '../../lib/temario'
import { AulaMision } from './AulaMision'

export default function AulaPage() {
  const { ejercicioId = '' } = useParams()
  const ubicacion = buscarEjercicio(ejercicioId)
  return ubicacion ? <AulaMision key={ejercicioId} ubicacion={ubicacion} /> : <NoEncontrado />
}
