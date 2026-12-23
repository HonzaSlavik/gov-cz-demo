import { Bell } from 'lucide-react'
import { user } from '../data/mockData'

export function Header({ notifCount, onNotifClick }) {
  return (
    <header className="app-header">
      <div className="app-header__logo">
        Gov<span>.cz</span>
      </div>
      <div className="app-header__user">
        <span style={{ fontSize: 13, opacity: 0.9 }}>{user.firstName}</span>
        <button
          className="notif-badge"
          onClick={onNotifClick}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white', padding: 4 }}
        >
          <Bell size={22} />
          {notifCount > 0 && (
            <span className="notif-badge__count">{notifCount}</span>
          )}
        </button>
        <div className="avatar">{user.avatar}</div>
      </div>
    </header>
  )
}
