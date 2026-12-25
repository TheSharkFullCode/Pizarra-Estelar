// Las tres estrellas de una misión: las ganadas brillan y las otras quedan apagadas.
export function EstrellasLogro({ ganadas, tamano = 16, animar = false }: { ganadas: number; tamano?: number; animar?: boolean }) {
  return (
    <span role="img" aria-label={`${ganadas} de 3 estrellas`} className={`estrellas ${animar ? 'estrellas-animadas' : ''}`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 24 24" width={tamano} height={tamano} className={n <= ganadas ? 'estrella-ganada' : 'estrella-apagada'} style={animar ? { animationDelay: `${n * 0.18}s` } : undefined}>
          <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" strokeLinejoin="round" strokeWidth="1.6" />
        </svg>
      ))}
    </span>
  )
}
