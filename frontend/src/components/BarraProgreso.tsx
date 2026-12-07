// Barra de progreso con degradado de la marca.
export function BarraProgreso({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  return (
    <div role="progressbar" aria-label={etiqueta} aria-valuenow={valor} aria-valuemin={0} aria-valuemax={100} className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--linea)' }}>
      <div className="h-full rounded-full" style={{ width: `${valor}%`, background: 'var(--degradado-marca)' }} />
    </div>
  )
}
