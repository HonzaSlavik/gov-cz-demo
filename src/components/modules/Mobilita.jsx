import { ChevronLeft } from 'lucide-react'
import { mobilita } from '../../data/mockData'

export function Mobilita({ onBack }) {
  const stkProcent = Math.round((mobilita.vozidlo.stk.dniZbyva / 365) * 100)

  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">🚗 Mobilita</div>
      </div>

      <div className="module-content">
        {/* Vozidlo karta */}
        <div
          className="card-reveal"
          style={{
            animationDelay: '0ms',
            background: 'linear-gradient(135deg, #222 0%, #444 100%)',
            borderRadius: 16,
            padding: 20,
            color: 'white',
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Vozidlo</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{mobilita.vozidlo.znacka}</div>
              <div style={{ fontSize: 14, opacity: 0.7, marginTop: 2 }}>{mobilita.vozidlo.rok}</div>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 8,
              padding: '6px 14px',
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 2,
              fontFamily: 'monospace',
            }}>
              {mobilita.vozidlo.spz}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginTop: 20 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 0.5 }}>STK do</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{mobilita.vozidlo.stk.datum}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Body</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{mobilita.vozidlo.body} bodů ✅</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Pojištění do</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{mobilita.vozidlo.pojisteni.platnostDo}</div>
            </div>
          </div>
        </div>

        {/* STK alert */}
        <div className="info-card card-reveal" style={{ animationDelay: '80ms' }}>
          <div className="info-card__title">🔧 Technická kontrola (STK)</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: '#666' }}>Zbývá {mobilita.vozidlo.stk.dniZbyva} dní ({mobilita.vozidlo.stk.datum})</span>
            <span className="status-badge status-badge--warning">Blíží se</span>
          </div>
          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{ width: `${stkProcent}%`, background: '#c47900' }}
            />
          </div>
          <div className="alert-card alert-card--warning" style={{ marginTop: 12 }}>
            <span className="alert-card__icon">🤖</span>
            <div className="alert-card__text">
              Mohu vyhledat dostupné STK stanice ve vašem okolí a poslat připomínku 7 dní předem.
            </div>
          </div>
          <button className="btn-secondary" style={{ marginTop: 12 }}>Najít STK stanici</button>
        </div>

        {/* DROZD */}
        <div className="info-card card-reveal" style={{ animationDelay: '160ms' }}>
          <div className="info-card__title">✈️ Registrace cesty – DROZD</div>
          <div className="alert-card alert-card--success" style={{ marginBottom: 16 }}>
            <span className="alert-card__icon">🤖</span>
            <div>
              <div className="alert-card__title" style={{ color: '#158a42' }}>Agent zaregistroval cestu</div>
              <div className="alert-card__text">{mobilita.drozd.zprava}</div>
            </div>
          </div>
          <div className="info-row">
            <span className="info-row__label">Destinace</span>
            <span className="info-row__value">{mobilita.drozd.cesta}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Termín</span>
            <span className="info-row__value">{mobilita.drozd.od} – {mobilita.drozd.do}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Registrováno</span>
            <span className="info-row__value">{mobilita.drozd.registrovanoDne}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Stav</span>
            <span className="status-badge status-badge--success">● Aktivní</span>
          </div>

          {/* Mapa placeholder */}
          <div style={{
            marginTop: 16,
            height: 120,
            background: 'linear-gradient(135deg, #e8f0f9 0%, #d0e4f7 100%)',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 16, left: 16, fontSize: 11, color: '#2362a2', fontWeight: 600 }}>Praha</div>
            <div style={{ fontSize: 28 }}>🗺️</div>
            <div style={{ position: 'absolute', top: 50, right: 30, fontSize: 11, color: '#2362a2', fontWeight: 600 }}>Paříž ✈️</div>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <line x1="15%" y1="35%" x2="75%" y2="45%" stroke="#2362a2" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
