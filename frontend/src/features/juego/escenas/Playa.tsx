// 🏝️ Mar y arena: sol que late, nubes, gaviotas, olas en movimiento y un cangrejo paseando.
const OLA = 'M0 30 Q 50 0 100 30 T 200 30 T 300 30 T 400 30 V 60 H 0 Z'

export function Playa() {
  return (
    <>
      <div className="esc-sol" />
      <span className="esc-nube" style={{ top: '10%', animationDuration: '46s' }} />
      <span className="esc-nube esc-nube-2" style={{ top: '24%', animationDuration: '62s', animationDelay: '-20s' }} />
      <svg className="esc-gaviota" viewBox="0 0 40 14" aria-hidden="true"><path d="M2 12 Q 10 0 20 10 Q 30 0 38 12" /></svg>
      <svg className="esc-gaviota esc-gaviota-2" viewBox="0 0 40 14" aria-hidden="true"><path d="M2 12 Q 10 0 20 10 Q 30 0 38 12" /></svg>
      <div className="esc-mar">
        {[0, 1, 2].map((n) => (
          <svg key={n} className={`esc-ola esc-ola-${n}`} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d={OLA} /></svg>
        ))}
      </div>
      <div className="esc-arena">
        <span className="esc-cangrejo">🦀</span>
        <span className="esc-concha" style={{ left: '18%' }}>🐚</span>
        <span className="esc-concha" style={{ left: '78%' }}>⭐</span>
      </div>
    </>
  )
}
