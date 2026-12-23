import { ChevronLeft } from 'lucide-react'
import { agentActivity } from '../data/mockData'

const typeStyle = {
  success: { bg: '#e8f5ee', border: '#8dd4a8', color: '#158a42' },
  warning: { bg: '#fff8e6', border: '#ffd070', color: '#c47900' },
  info: { bg: '#e8f0f9', border: '#a8c4e8', color: '#2362a2' },
}

export function Aktivita({ onBack }) {
  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">🤖 Aktivita agenta</div>
      </div>

      <div className="module-content">
        <div
          className="card-reveal"
          style={{
            animationDelay: '0ms',
            background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #2362a2, #3a8de0) border-box',
            border: '2px solid transparent',
            borderRadius: 12,
            padding: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 4,
          }}
        >
          <span className="agent-pulse-dot" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#2362a2' }}>Agent je aktivní</div>
            <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>Sleduje vaše životní situace v reálném čase.</div>
          </div>
        </div>

        <p className="section-title" style={{ marginTop: 16 }}>Historie akcí</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {agentActivity.map((item, i) => {
            const style = typeStyle[item.typ] || typeStyle.info
            return (
              <div
                key={i}
                className="card-reveal"
                style={{
                  animationDelay: `${i * 70}ms`,
                  background: style.bg,
                  border: `1px solid ${style.border}`,
                  borderRadius: 10,
                  padding: '14px 16px',
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: 20, flexShrink: 0 }}>{item.ikona}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#333', lineHeight: 1.5 }}>{item.text}</div>
                  <div style={{ fontSize: 11, color: '#aaa', marginTop: 6 }}>{item.cas}</div>
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ marginTop: 16, textAlign: 'center', fontSize: 12, color: '#aaa', padding: '8px 0' }}>
          Zobrazena poslední akce za 30 dní
        </div>
      </div>
    </div>
  )
}
