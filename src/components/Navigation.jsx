import { Home, Bell, CreditCard, Heart, Euro, Car, Building2 } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Domů', Icon: Home },
  { id: 'doklady', label: 'Doklady', Icon: CreditCard },
  { id: 'zdravi', label: 'Zdraví', Icon: Heart },
  { id: 'finance', label: 'Finance', Icon: Euro },
  { id: 'mobilita', label: 'Auto', Icon: Car },
]

const ALL_NAV_ITEMS = [
  { id: 'dashboard', label: 'Domů', Icon: Home },
  { id: 'aktivita', label: 'Aktivita agenta', Icon: Bell },
  { id: 'doklady', label: 'Moje doklady', Icon: CreditCard },
  { id: 'zdravi', label: 'Zdraví', Icon: Heart },
  { id: 'finance', label: 'Finance', Icon: Euro },
  { id: 'mobilita', label: 'Mobilita', Icon: Car },
  { id: 'obec', label: 'Moje obec', Icon: Building2 },
]

export function BottomNav({ active, onNavigate }) {
  return (
    <nav className="app-nav-bottom">
      {NAV_ITEMS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`nav-item ${active === id ? 'active' : ''}`}
          onClick={() => onNavigate(id)}
        >
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export function SidebarNav({ active, onNavigate }) {
  return (
    <aside className="app-sidebar">
      <div style={{ padding: '8px 20px 16px', borderBottom: '1px solid #f0f0f0', marginBottom: 8 }}>
        <div style={{ fontSize: 11, color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Gov.cz</div>
      </div>
      {ALL_NAV_ITEMS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`sidebar-item ${active === id ? 'active' : ''}`}
          onClick={() => onNavigate(id)}
        >
          <Icon size={18} />
          {label}
        </button>
      ))}
    </aside>
  )
}
