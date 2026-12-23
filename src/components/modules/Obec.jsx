import { ChevronLeft } from 'lucide-react'
import { obec } from '../../data/mockData'

export function Obec({ onBack }) {
  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">🏘️ {obec.nazev}</div>
      </div>

      <div className="module-content">
        {/* Participativní rozpočet */}
        <div
          className="card-reveal"
          style={{
            animationDelay: '0ms',
            background: 'linear-gradient(135deg, #2362a2 0%, #1a6bc4 100%)',
            borderRadius: 12,
            padding: 20,
            color: 'white',
          }}
        >
          <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>Participativní rozpočet 2025</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Hlasujte o projektech ve vaší čtvrti</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 16 }}>
            Do konce hlasování zbývá <strong>{obec.participativniRozpocet.dniZbyva} dní</strong> (do {obec.participativniRozpocet.konecHlasovani}).
          </div>
          {!obec.participativniRozpocet.hlasovanoUzivatel && (
            <button style={{
              background: 'white',
              color: '#2362a2',
              border: 'none',
              borderRadius: 8,
              padding: '12px 20px',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              fontFamily: 'Roboto, sans-serif',
            }}>
              Hlasovat nyní →
            </button>
          )}
        </div>

        {/* Odstávka – alert */}
        <div className="alert-card alert-card--warning card-reveal" style={{ animationDelay: '80ms' }}>
          <span className="alert-card__icon">⚠️</span>
          <div>
            <div className="alert-card__title" style={{ color: '#c47900' }}>
              {obec.zpravy[0].titulek}
            </div>
            <div className="alert-card__text">{obec.zpravy[0].text}</div>
            <div style={{ fontSize: 11, color: '#aaa', marginTop: 6 }}>{obec.zpravy[0].datum}</div>
          </div>
        </div>

        {/* Hlášení závad */}
        <div className="info-card card-reveal" style={{ animationDelay: '160ms' }}>
          <div className="info-card__title">🔧 Moje hlášení závad</div>
          {obec.hlaseni.map(h => (
            <div key={h.id} style={{ padding: '10px 0', borderBottom: '1px solid #f5f5f5' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: '#333', textTransform: 'capitalize' }}>
                    {h.typ} – {h.misto}
                  </div>
                  <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>
                    Podáno {h.datum} · {h.id_hlaseni}
                  </div>
                </div>
                <span className="status-badge status-badge--warning">Otevřené</span>
              </div>
              <div className="alert-card alert-card--info" style={{ marginTop: 10 }}>
                <span style={{ fontSize: 14 }}>🤖</span>
                <div className="alert-card__text" style={{ fontSize: 12 }}>
                  Agent sleduje stav hlášení a upozorní vás na změny.
                </div>
              </div>
            </div>
          ))}
          <button className="btn-secondary" style={{ marginTop: 16 }}>+ Nahlásit novou závadu</button>
        </div>

        {/* Zprávy obce */}
        <div className="info-card card-reveal" style={{ animationDelay: '240ms' }}>
          <div className="info-card__title">📢 Zprávy {obec.nazev}</div>
          {obec.zpravy.map((z, i) => (
            <div key={i} className="info-row" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#333' }}>{z.titulek}</div>
                <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>{z.datum}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Kontakty */}
        <div className="alert-card alert-card--info card-reveal" style={{ animationDelay: '320ms' }}>
          <span className="alert-card__icon">📞</span>
          <div>
            <div className="alert-card__title" style={{ color: '#2362a2' }}>Infolinka Praha 5</div>
            <div className="alert-card__text">Po–Pá 8:00–17:00 · 257 000 511</div>
          </div>
        </div>
      </div>
    </div>
  )
}
