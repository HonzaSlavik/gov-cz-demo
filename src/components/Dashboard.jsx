import { agentActivity, doklady, finance, zdravi, mobilita } from '../data/mockData'
import { AgentCard } from './AgentCard'

const modules = (onNavigate) => [
  {
    id: 'doklady',
    icon: '🪪',
    title: 'Doklady',
    value: `OP platný do ${doklady.op.platnostDo}`,
    alert: `Vyprší za ${doklady.op.platnostDni} dní`,
    alertType: 'warning',
  },
  {
    id: 'zdravi',
    icon: '💊',
    title: 'Zdraví',
    value: '3 předepsané léky',
    alert: '1× nevyzvednut',
    alertType: 'warning',
  },
  {
    id: 'finance',
    icon: '💶',
    title: 'Finance',
    value: 'Přeplatek 2 340 Kč',
    alert: 'Čeká na vyplacení',
    alertType: 'info',
  },
  {
    id: 'mobilita',
    icon: '🚗',
    title: 'Auto',
    value: `STK za ${mobilita.vozidlo.stk.dniZbyva} dní`,
    alert: mobilita.vozidlo.stk.datum,
    alertType: 'warning',
  },
  {
    id: 'obec',
    icon: '🏘️',
    title: 'Praha 5',
    value: '1 otevřené hlášení',
    alert: 'Odstávka vody 20. 4.',
    alertType: 'info',
  },
  {
    id: 'aktivita',
    icon: '🤖',
    title: 'Aktivita agenta',
    value: '5 akcí tento týden',
    alert: null,
    alertType: null,
  },
]

export function Dashboard({ onNavigate, onNotifAction }) {
  return (
    <div className="screen module-screen">
      <div className="dashboard-section">
        <AgentCard onActionClick={onNotifAction} />

        <p className="section-title">Přehled</p>
        <div className="modules-grid">
          {modules(onNavigate).map((mod, i) => (
            <div
              key={mod.id}
              className="module-card card-reveal"
              style={{ animationDelay: `${50 + i * 50}ms` }}
              onClick={() => onNavigate(mod.id)}
            >
              <div className="module-card__icon">{mod.icon}</div>
              <div className="module-card__title">{mod.title}</div>
              <div className="module-card__value">{mod.value}</div>
              {mod.alert && (
                <div
                  className="module-card__alert"
                  style={{ color: mod.alertType === 'info' ? '#2362a2' : '#c47900' }}
                >
                  {mod.alert}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="section-title">Co agent dělal</p>
        <div className="timeline">
          {agentActivity.map((item, i) => (
            <div
              key={i}
              className="timeline-item card-reveal"
              style={{ animationDelay: `${300 + i * 60}ms` }}
            >
              <div className="timeline-item__icon">{item.ikona}</div>
              <div className="timeline-item__body">
                <div className="timeline-item__cas">{item.cas}</div>
                <div className="timeline-item__text">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
