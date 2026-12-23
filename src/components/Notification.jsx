import { useState } from 'react'
import { X } from 'lucide-react'

function NotifOverlay({ onClose, children }) {
  return (
    <div className="notif-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="notif-sheet">
        <div className="notif-handle" />
        {children}
      </div>
    </div>
  )
}

/* Typ A – Agent to udělal za vás (informační + potvrzení) */
export function NotifTypA({ onClose, onConfirm }) {
  const [thinking, setThinking] = useState(false)
  const [done, setDone] = useState(false)

  function handleConfirm() {
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setDone(true)
      setTimeout(() => onConfirm(), 1500)
    }, 2000)
  }

  if (done) {
    return (
      <NotifOverlay onClose={onClose}>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Odesláno!</div>
          <div style={{ fontSize: 14, color: '#666' }}>Daňové přiznání bylo úspěšně podáno na Finanční správu.</div>
          <div style={{ marginTop: 16, fontSize: 13, color: '#999' }}>Přeplatek 4 120 Kč bude vrácen do 30 dnů.</div>
        </div>
      </NotifOverlay>
    )
  }

  return (
    <NotifOverlay onClose={onClose}>
      <div className="notif-type-badge notif-type-badge--success">✅ Hotovo</div>
      <h2 className="notif-title">Daňové přiznání předvyplněno</h2>
      <p className="notif-body">
        Předvyplnil jsem daňové přiznání za rok 2024 ze základních registrů. Zkontrolujte přehled a potvrďte podání.
      </p>

      <div className="notif-highlight">
        <div className="notif-highlight__label">Odhadovaný přeplatek</div>
        <div className="notif-highlight__value">4 120 Kč</div>
        <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Ušetřil jsem vám ~2 hodiny administrativy</div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Souhrn přiznání</div>
        {[
          ['Příjmy ze zaměstnání', '528 000 Kč'],
          ['Zaplacené zálohy', '42 000 Kč'],
          ['Daňová povinnost', '37 880 Kč'],
          ['Přeplatek', '4 120 Kč'],
        ].map(([label, val]) => (
          <div key={label} className="info-row">
            <span className="info-row__label">{label}</span>
            <span className="info-row__value">{val}</span>
          </div>
        ))}
      </div>

      {thinking ? (
        <div className="ai-thinking">
          <div className="spinner" />
          <span className="ai-thinking__text">Podávám přiznání na Finanční správu…</span>
        </div>
      ) : (
        <div className="notif-actions">
          <button className="btn-secondary">Zkontrolovat detail</button>
          <button className="btn-primary" onClick={handleConfirm}>Potvrdit a podat</button>
        </div>
      )}
    </NotifOverlay>
  )
}

/* Typ B – Decision gate – obnova OP */
export function NotifTypB({ onClose, onConfirm }) {
  const [selected, setSelected] = useState(null)
  const [thinking, setThinking] = useState(false)
  const [done, setDone] = useState(false)

  const options = [
    { id: 'adresa', label: 'Na adresu trvalého bydliště', sub: 'Hvězdova 12, Praha 5' },
    { id: 'czechpoint', label: 'Zvolit Czech Point', sub: 'Nejbližší: Úřad MČ Praha 5 (1,2 km)' },
    { id: 'mapa', label: 'Vybrat na mapě', sub: 'Zobrazit dostupná výdejní místa' },
  ]

  function handleConfirm() {
    if (!selected) return
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setDone(true)
      setTimeout(() => onConfirm(), 1800)
    }, 2000)
  }

  if (done) {
    return (
      <NotifOverlay onClose={onClose}>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Žádost podána!</div>
          <div style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>
            Žádost o obnovu OP byla úspěšně podána. Nový průkaz bude připraven do 30 dnů.
          </div>
          <div style={{ marginTop: 16, padding: '12px 16px', background: '#e8f5ee', borderRadius: 8 }}>
            <div style={{ fontSize: 12, color: '#666' }}>Doručení na</div>
            <div style={{ fontWeight: 600, color: '#333' }}>
              {options.find(o => o.id === selected)?.label}
            </div>
          </div>
        </div>
      </NotifOverlay>
    )
  }

  return (
    <NotifOverlay onClose={onClose}>
      <div className="notif-type-badge notif-type-badge--warning">📋 Rozhodnutí potřebné</div>
      <h2 className="notif-title">Platnost OP vyprší za 47 dní</h2>
      <p className="notif-body">
        Váš občanský průkaz vyprší 14. března 2026. Mohu objednat nový průkaz online – potřebuji jen vědět, kam ho doručit.
      </p>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Kam doručit nový průkaz?</div>
        <div className="radio-group">
          {options.map(opt => (
            <label
              key={opt.id}
              className={`radio-option ${selected === opt.id ? 'selected' : ''}`}
              onClick={() => setSelected(opt.id)}
            >
              <input
                type="radio"
                name="doruceni"
                value={opt.id}
                checked={selected === opt.id}
                onChange={() => setSelected(opt.id)}
              />
              <div>
                <div className="radio-option__label">{opt.label}</div>
                <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{opt.sub}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {thinking ? (
        <div className="ai-thinking">
          <div className="spinner" />
          <span className="ai-thinking__text">Podávám žádost o obnovu OP…</span>
        </div>
      ) : (
        <div className="notif-actions">
          <button
            className="btn-primary"
            onClick={handleConfirm}
            style={{ opacity: selected ? 1 : 0.5 }}
          >
            Potvrdit výběr a objednat
          </button>
          <button className="btn-ghost" onClick={onClose}>Vyřeším později</button>
        </div>
      )}
    </NotifOverlay>
  )
}

/* Typ C – Awareness – nevyzvednutý recept */
export function NotifTypC({ onClose }) {
  const [prolonging, setProlonging] = useState(false)
  const [done, setDone] = useState(false)

  function handleProlong() {
    setProlonging(true)
    setTimeout(() => {
      setProlonging(false)
      setDone(true)
      setTimeout(onClose, 2000)
    }, 2000)
  }

  if (done) {
    return (
      <NotifOverlay onClose={onClose}>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💊</div>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Recept prodloužen</div>
          <div style={{ fontSize: 14, color: '#666' }}>Recept na Amoksicilin byl prodloužen o 30 dní. Platí do 16. 5. 2025.</div>
        </div>
      </NotifOverlay>
    )
  }

  return (
    <NotifOverlay onClose={onClose}>
      <div className="notif-type-badge notif-type-badge--info">⚠️ Na vědomí</div>
      <h2 className="notif-title">Nevyzvednutý recept</h2>
      <p className="notif-body">
        Lék <strong>Amoksicilin 500mg</strong> nebyl vyzvednut 21 dní. Recept propadne za <strong>7 dní</strong>.
      </p>

      <div style={{
        background: '#fff8e6',
        border: '1px solid #ffd070',
        borderRadius: 10,
        padding: '14px 16px',
        marginBottom: 20,
      }}>
        <div style={{ fontSize: 12, color: '#c47900', fontWeight: 600, marginBottom: 8 }}>Nejbližší lékárna</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#333' }}>Lékárna Anděl</div>
        <div style={{ fontSize: 13, color: '#666', marginTop: 4, display: 'flex', gap: 16 }}>
          <span>📍 850 m</span>
          <span>🕐 Otevřeno do 20:00</span>
        </div>
      </div>

      {prolonging ? (
        <div className="ai-thinking">
          <div className="spinner" />
          <span className="ai-thinking__text">Prodlužuji recept přes eRecept…</span>
        </div>
      ) : (
        <div className="notif-actions">
          <button className="btn-secondary" onClick={() => window.open('https://maps.google.com', '_blank')}>
            🗺️ Navigovat do lékárny
          </button>
          <button className="btn-primary" onClick={handleProlong}>Prodloužit recept online</button>
          <button className="btn-ghost" onClick={onClose}>Zavřít</button>
        </div>
      )}
    </NotifOverlay>
  )
}

/* Panel všech notifikací (při kliknutí na zvonek) */
export function NotifPanel({ onClose, onOpenTypA, onOpenTypB, onOpenTypC }) {
  const notifs = [
    {
      id: 'typa',
      type: 'success',
      emoji: '✅',
      title: 'Daňové přiznání předvyplněno',
      sub: 'Odhadovaný přeplatek 4 120 Kč – potvrďte podání',
      time: 'Dnes 09:14',
      action: onOpenTypA,
    },
    {
      id: 'typb',
      type: 'warning',
      emoji: '📋',
      title: 'OP vyprší za 47 dní',
      sub: 'Mohu objednat obnovu – potřebuji vaše rozhodnutí',
      time: 'Včera 14:22',
      action: onOpenTypB,
    },
    {
      id: 'typc',
      type: 'info',
      emoji: '💊',
      title: 'Nevyzvednutý recept',
      sub: 'Amoksicilin 500mg – recept propadne za 7 dní',
      time: 'Pondělí 11:05',
      action: onOpenTypC,
    },
  ]

  const typeClass = { success: 'notif-type-badge--success', warning: 'notif-type-badge--warning', info: 'notif-type-badge--info' }

  return (
    <NotifOverlay onClose={onClose}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Notifikace</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
          <X size={22} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {notifs.map(n => (
          <button
            key={n.id}
            onClick={n.action}
            style={{
              display: 'flex',
              gap: 12,
              padding: '14px 16px',
              background: '#f9f9f9',
              border: '1px solid #eee',
              borderRadius: 10,
              textAlign: 'left',
              cursor: 'pointer',
              width: '100%',
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            <span style={{ fontSize: 22, flexShrink: 0 }}>{n.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#222', marginBottom: 4 }}>{n.title}</div>
              <div style={{ fontSize: 13, color: '#666', lineHeight: 1.4 }}>{n.sub}</div>
              <div style={{ fontSize: 11, color: '#aaa', marginTop: 6 }}>{n.time}</div>
            </div>
          </button>
        ))}
      </div>
    </NotifOverlay>
  )
}
