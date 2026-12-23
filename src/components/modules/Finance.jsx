import { ChevronLeft } from 'lucide-react'
import { finance } from '../../data/mockData'

export function Finance({ onBack, onPriznaní }) {
  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">💶 Finance</div>
      </div>

      <div className="module-content">
        {/* Agent highlight */}
        <div className="agent-status-card card-reveal" style={{ animationDelay: '0ms' }}>
          <div className="agent-status-card__header">
            <span className="agent-pulse-dot" />
            <span className="agent-status-card__title">🤖 Agent předvyplnil přiznání</span>
          </div>
          <div style={{ fontSize: 13, color: '#555', marginBottom: 12 }}>
            Daňové přiznání za rok 2024 je připraveno ze základních registrů.
            Ušetřil jsem vám <strong>{finance.danovyPrehled.casUsporen}</strong>.
          </div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1, textAlign: 'center', padding: '12px 8px', background: '#e8f5ee', borderRadius: 8 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#158a42' }}>
                {finance.danovyPrehled.preplatek.toLocaleString('cs')} Kč
              </div>
              <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>Odhadovaný přeplatek</div>
            </div>
            <div style={{ flex: 1, textAlign: 'center', padding: '12px 8px', background: '#f5f5f5', borderRadius: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#333' }}>{finance.danovyPrehled.termin}</div>
              <div style={{ fontSize: 11, color: '#666', marginTop: 2 }}>Termín podání</div>
            </div>
          </div>
          <button className="btn-primary" onClick={onPriznaní}>Zkontrolovat a podat přiznání</button>
        </div>

        {/* Přeplatky */}
        <div className="info-card card-reveal" style={{ animationDelay: '80ms' }}>
          <div className="info-card__title">💰 Přeplatky čekající na vyplacení</div>
          {finance.preplatky.map((p, i) => (
            <div key={i}>
              <div className="info-row">
                <span className="info-row__label">{p.nazev}</span>
                <span className="status-badge status-badge--warning">{p.stav === 'ceka' ? 'Čeká' : 'Vyplaceno'}</span>
              </div>
              <div className="info-row">
                <span className="info-row__label">Částka</span>
                <span className="info-row__value" style={{ color: '#158a42', fontWeight: 700 }}>+{p.castka.toLocaleString('cs')} Kč</span>
              </div>
              <div className="info-row">
                <span className="info-row__label">Datum</span>
                <span className="info-row__value">{p.datum}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sociální dávky */}
        <div className="info-card card-reveal" style={{ animationDelay: '140ms' }}>
          <div className="info-card__title">🏛️ Sociální dávky</div>
          <div className="info-row">
            <span className="info-row__label">Dětské přídavky</span>
            <span className="status-badge status-badge--success">● Aktivní</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Měsíční částka</span>
            <span className="info-row__value" style={{ color: '#158a42' }}>+{finance.socialni.castka.toLocaleString('cs')} Kč</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Rodičovský příspěvek</span>
            <span className="status-badge status-badge--info">Nevyužíváte</span>
          </div>
        </div>

        {/* Transakce */}
        <div className="info-card card-reveal" style={{ animationDelay: '200ms' }}>
          <div className="info-card__title">📋 Poslední platby od státu</div>
          {finance.transakce.map((t, i) => (
            <div key={i} className="info-row">
              <div>
                <div style={{ fontSize: 13, color: '#333' }}>{t.popis}</div>
                <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{t.datum}</div>
              </div>
              <span style={{
                fontWeight: 700,
                color: t.typ === 'prijem' ? '#158a42' : '#c52a3a',
                fontSize: 14,
              }}>
                {t.castka}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
