import { useState, useEffect } from 'react'

const APPS = [
  { emoji: '🪪', label: 'eDoklady', x: 10, y: 15 },
  { emoji: '💊', label: 'eRecept', x: 70, y: 10 },
  { emoji: '🏛️', label: 'Portál', x: 55, y: 65 },
  { emoji: '👶', label: 'Jenda', x: 5, y: 60 },
  { emoji: '💳', label: 'EZKarta', x: 75, y: 55 },
  { emoji: '✈️', label: 'DROZD', x: 30, y: 75 },
  { emoji: '🚗', label: 'Doprava', x: 80, y: 28 },
  { emoji: '🏘️', label: 'Munipolis', x: 20, y: 40 },
]

export function Splash({ onStart }) {
  const [phase, setPhase] = useState(0)
  // phase 0: rozptýlené ikony
  // phase 1: merging (ikony mizí)
  // phase 2: gov.cz centrum viditelné

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1200)
    const t2 = setTimeout(() => setPhase(2), 2200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="splash-screen">
      <div className="splash-logo">Gov<span>.cz</span></div>
      <div className="splash-tagline">Jeden vstup. Celý stát.</div>

      <div className="apps-animation">
        {APPS.map((app, i) => (
          <div
            key={app.label}
            className={`app-icon ${phase >= 1 ? 'merged' : ''}`}
            style={{
              top: `${app.y}%`,
              left: `${app.x}%`,
              transitionDelay: `${i * 60}ms`,
            }}
          >
            {app.emoji}
          </div>
        ))}
        <div className={`gov-center-icon ${phase >= 2 ? 'visible' : ''}`}>
          G
        </div>
      </div>

      <div className="splash-title">
        Celý stát<br />v jedné aplikaci
      </div>
      <div className="splash-subtitle">
        Agentic AI, která jedná za vás –<br />
        ne místo vás.
      </div>

      <button className="btn-primary" style={{ maxWidth: 280, margin: '0 auto' }} onClick={onStart}>
        Přihlásit se přes Identitu občana
      </button>

      <div className="splash-ai-label">
        <span>🔒</span>
        <span>Využívá agentic AI · Zabezpečeno státem</span>
      </div>
    </div>
  )
}
