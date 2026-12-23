import { ChevronLeft } from 'lucide-react'
import { zdravi } from '../../data/mockData'

export function Zdravi({ onBack, onRecept }) {
  return (
    <div className="screen module-screen">
      <div className="module-header">
        <button className="module-header__back" onClick={onBack}>
          <ChevronLeft size={16} /> Zpět
        </button>
        <div className="module-header__title">💊 Zdraví</div>
      </div>

      <div className="module-content">
        {/* Alert – nevyzvednutý recept */}
        <div
          className="card-reveal"
          style={{ animationDelay: '0ms', cursor: 'pointer' }}
          onClick={onRecept}
        >
          <div className="alert-card alert-card--warning" style={{ borderRadius: 10, padding: '16px' }}>
            <span className="alert-card__icon">⚠️</span>
            <div style={{ flex: 1 }}>
              <div className="alert-card__title" style={{ color: '#c47900' }}>Nevyzvednutý recept – akce potřebná</div>
              <div className="alert-card__text">
                Amoksicilin 500mg – recept propadne za <strong>7 dní</strong>.
                Klepněte pro zobrazení detailu.
              </div>
            </div>
          </div>
        </div>

        {/* Léky */}
        <div className="info-card card-reveal" style={{ animationDelay: '80ms' }}>
          <div className="info-card__title">💊 Předepsané léky</div>
          {zdravi.leky.map((lek, i) => (
            <div key={i} className="info-row" style={{ alignItems: 'flex-start', padding: '10px 0' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: '#222' }}>{lek.nazev}</div>
                {lek.stav === 'nevyzvednut' ? (
                  <div style={{ fontSize: 12, color: '#c47900', marginTop: 2 }}>
                    Nevyzvednut {lek.nevyzvednutoDni} dní · {lek.lekaren} ({lek.vzdalenost})
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
                    Vyzvednut {lek.datum}
                  </div>
                )}
              </div>
              <span className={`status-badge ${lek.stav === 'nevyzvednut' ? 'status-badge--warning' : 'status-badge--success'}`}>
                {lek.stav === 'nevyzvednut' ? '⚠️ Nevyzvednut' : '✅ Vyzvednut'}
              </span>
            </div>
          ))}
        </div>

        {/* Očkování */}
        <div className="info-card card-reveal" style={{ animationDelay: '160ms' }}>
          <div className="info-card__title">💉 Očkovací přehled</div>
          {zdravi.ockovani.map((o, i) => (
            <div key={i} className="info-row" style={{ alignItems: 'flex-start', padding: '10px 0' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#333' }}>{o.vakcina}</div>
                <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{o.osoba}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: '#888' }}>{o.datum || o.termin}</div>
                <span className={`status-badge ${o.stav === 'ok' ? 'status-badge--success' : 'status-badge--info'}`}
                  style={{ marginTop: 4, display: 'inline-flex' }}>
                  {o.stav === 'ok' ? '✅ OK' : '📅 Plánováno'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Zdravotní timeline */}
        <div className="info-card card-reveal" style={{ animationDelay: '240ms' }}>
          <div className="info-card__title">📅 Zdravotní přehled rodiny</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
            {[
              { osoba: 'Markéta', emoji: '👩', stav: '✅ Vše OK' },
              { osoba: 'Tomáš', emoji: '👦', stav: '✅ Vše OK' },
              { osoba: 'Eliška', emoji: '👧', stav: '📅 Očkování 12. 5.' },
            ].map((o) => (
              <div key={o.osoba} style={{
                flex: 1,
                textAlign: 'center',
                padding: '12px 8px',
                background: '#f9f9f9',
                borderRadius: 8,
              }}>
                <div style={{ fontSize: 24 }}>{o.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 500, marginTop: 4 }}>{o.osoba}</div>
                <div style={{ fontSize: 11, color: '#666', marginTop: 4 }}>{o.stav}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
