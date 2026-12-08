// 🙌 Manos: dos manos de dibujo que se asoman agarradas al borde de la consola; saludan al acertar.
function Mano({ lado }: { lado: 'izquierda' | 'derecha' }) {
  return (
    <svg className={`esc-mano esc-mano-${lado}`} viewBox="0 0 120 110" aria-hidden="true">
      <rect x="18" y="52" width="84" height="58" rx="26" className="esc-mano-palma" />
      {[0, 1, 2, 3].map((d) => (
        <rect key={d} x={22 + d * 20} y={14 + (d === 0 || d === 3 ? 10 : 0)} width="16" height="56" rx="8" className="esc-mano-dedo" style={{ animationDelay: `${d * 0.15}s` }} />
      ))}
      <rect x="0" y="62" width="34" height="18" rx="9" className="esc-mano-dedo" transform="rotate(-25 17 71)" />
    </svg>
  )
}

export function MarcoManos() {
  return (
    <>
      <span className="esc-chispa" style={{ left: '20%', top: '30%' }}>✦</span>
      <span className="esc-chispa" style={{ left: '82%', top: '60%', animationDelay: '1.2s' }}>✦</span>
      <span className="esc-chispa" style={{ left: '50%', top: '85%', animationDelay: '2.1s' }}>✧</span>
    </>
  )
}

/** Lo que va por delante de la pizarra (las manos agarrando el borde). */
export function ManosDelante() {
  return (
    <>
      <Mano lado="izquierda" />
      <Mano lado="derecha" />
    </>
  )
}
