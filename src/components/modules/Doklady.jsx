import { ChevronLeft } from 'lucide-react'
import { doklady } from '../../data/mockData'

export function Doklady({ onBack, onObnovitOP }) {
  const platnostProcent = Math.round((doklady.op.platnostDni / 365) * 100)

  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">🪪 Moje doklady</div>
      </div>

      <div className="module-content">
        {/* OP Card */}
        <div className="op-card card-reveal" style={{ animationDelay: '0ms' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="op-card__flag">🇨🇿 ČESKÁ REPUBLIKA</div>
              <div style={{ fontSize: 11, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Občanský průkaz</div>
              <div className="op-card__name" style={{ marginTop: 6 }}>{doklady.op.jmeno}</div>
              <div style={{ fontSize: 15, opacity: 0.85 }}>{doklady.op.prijmeni}</div>
            </div>
            <div className="status-badge status-badge--success" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
              ● Platný
            </div>
          </div>
          <div className="op-card__cislo">{doklady.op.cislo}</div>
          <div style={{ marginTop: 12, fontSize: 11, opacity: 0.6 }}>Platnost do {doklady.op.platnostDo}</div>
        </div>

        {/* Platnost progress */}
        <div className="info-card card-reveal" style={{ animationDelay: '60ms' }}>
          <div className="info-card__title">⏳ Zbývající platnost</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: '#666' }}>Platnost: {doklady.op.platnostDni} dní zbývá</span>
            <span className="status-badge status-badge--warning">Blíží se konec</span>
          </div>
          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{ width: `${platnostProcent}%`, background: platnostProcent < 20 ? '#c47900' : '#2362a2' }}
            />
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="alert-card alert-card--warning">
              <span className="alert-card__icon">🤖</span>
              <div>
                <div className="alert-card__title" style={{ color: '#c47900' }}>Agent doporučuje obnovu</div>
                <div className="alert-card__text">
                  Mohu objednat nový průkaz online ještě dnes. Potřebuji jen vaše rozhodnutí o doručení.
                </div>
              </div>
            </div>
          </div>
          <button
            className="btn-primary"
            style={{ marginTop: 16 }}
            onClick={onObnovitOP}
          >
            Obnovit OP přes agenta
          </button>
        </div>

        {/* Řidičský průkaz */}
        <div className="info-card card-reveal" style={{ animationDelay: '120ms' }}>
          <div className="info-card__title">🚗 Řidičský průkaz</div>
          <div className="info-row">
            <span className="info-row__label">Číslo</span>
            <span className="info-row__value">{doklady.ridicsky.cislo}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Skupiny</span>
            <span className="info-row__value">{doklady.ridicsky.skupiny}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Platnost do</span>
            <span className="info-row__value">{doklady.ridicsky.platnostDo}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Stav</span>
            <span className="status-badge status-badge--success">● Platný</span>
          </div>
        </div>

        {/* Pas */}
        <div className="info-card card-reveal" style={{ animationDelay: '180ms' }}>
          <div className="info-card__title">✈️ Pas</div>
          <div className="info-row">
            <span className="info-row__label">Číslo</span>
            <span className="info-row__value">{doklady.pas.cislo}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Platnost do</span>
            <span className="info-row__value">{doklady.pas.platnostDo}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Stav</span>
            <span className="status-badge status-badge--success">● Platný</span>
          </div>
        </div>

        {/* EU Ready */}
        <div className="alert-card alert-card--info card-reveal" style={{ animationDelay: '240ms' }}>
          <span className="alert-card__icon">🇪🇺</span>
          <div>
            <div className="alert-card__title" style={{ color: '#2362a2' }}>EU Ready</div>
            <div className="alert-card__text">
              Vaše doklady jsou kompatibilní s EU Digital Identity Wallet. Přeshraniční uznávání již brzy.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
