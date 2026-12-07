// Barra de progreso con degradado de la marca.
export function BarraProgreso({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  return (
    <div role="progressbar" aria-label={etiqueta} aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100} className="barra-fondo h-2 w-full overflow-hidden rounded-full">
      <div className="barra-relleno h-full rounded-full" style={{ width: `${valor}%` }} />
    </div>
  )
}
