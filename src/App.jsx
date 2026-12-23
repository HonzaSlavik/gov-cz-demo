import { useState, useEffect } from 'react'
import './styles/tokens.css'

import { DeviceFrame, DeviceSwitcher } from './components/DeviceFrame'
import { BottomNav, SidebarNav } from './components/Navigation'
import { Header } from './components/Header'
import { Splash } from './components/Splash'
import { Dashboard } from './components/Dashboard'
import { Aktivita } from './components/Aktivita'
import { NotifTypA, NotifTypB, NotifTypC, NotifPanel } from './components/Notification'
import { Doklady } from './components/modules/Doklady'
import { Finance } from './components/modules/Finance'
import { Zdravi } from './components/modules/Zdravi'
import { Mobilita } from './components/modules/Mobilita'
import { Obec } from './components/modules/Obec'

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="toast">
      <span>✅</span>
      <span>{message}</span>
    </div>
  )
}

function AppShell({ device, screen, onNavigate, children, notifCount, onNotifClick, overlay }) {
  const showSidebar = device === 'desktop' || device === 'tablet'

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <Header notifCount={notifCount} onNotifClick={onNotifClick} />

      {showSidebar ? (
        <div className="desktop-layout">
          <SidebarNav active={screen} onNavigate={onNavigate} />
          <div className="desktop-main">
            {children}
          </div>
        </div>
      ) : (
        <div>
          {children}
          <BottomNav active={screen} onNavigate={onNavigate} />
        </div>
      )}

      {overlay}
    </div>
  )
}

export default function App() {
  const [device, setDevice] = useState('mobile')
  const [screen, setScreen] = useState('splash')
  const [notif, setNotif] = useState(null)
  const [toast, setToast] = useState(null)
  const [notifCount, setNotifCount] = useState(3)

  function showToast(msg) {
    setToast(msg)
  }

  function closeNotif() {
    setNotif(null)
  }

  function handleConfirmTypA() {
    closeNotif()
    showToast('Daňové přiznání bylo úspěšně podáno!')
    setNotifCount(n => Math.max(0, n - 1))
  }

  function handleConfirmTypB() {
    closeNotif()
    showToast('Žádost o obnovu OP byla odeslána.')
    setNotifCount(n => Math.max(0, n - 1))
  }

  const overlay = (() => {
    if (notif === 'panel') return (
      <NotifPanel
        onClose={closeNotif}
        onOpenTypA={() => setNotif('typa')}
        onOpenTypB={() => setNotif('typb')}
        onOpenTypC={() => setNotif('typc')}
      />
    )
    if (notif === 'typa') return <NotifTypA onClose={closeNotif} onConfirm={handleConfirmTypA} />
    if (notif === 'typb') return <NotifTypB onClose={closeNotif} onConfirm={handleConfirmTypB} />
    if (notif === 'typc') return <NotifTypC onClose={closeNotif} />
    return null
  })()

  const toastEl = toast ? <Toast message={toast} onDone={() => setToast(null)} /> : null

  if (screen === 'splash') {
    return (
      <>
        <DeviceFrame device={device}>
          <Splash onStart={() => setScreen('dashboard')} />
        </DeviceFrame>
        <DeviceSwitcher current={device} onChange={setDevice} />
      </>
    )
  }

  function renderScreen() {
    switch (screen) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigate={setScreen}
            onNotifAction={() => setNotif('typb')}
          />
        )
      case 'aktivita':
        return <Aktivita onBack={() => setScreen('dashboard')} />
      case 'doklady':
        return (
          <Doklady
            onBack={() => setScreen('dashboard')}
            onObnovitOP={() => setNotif('typb')}
          />
        )
      case 'finance':
        return (
          <Finance
            onBack={() => setScreen('dashboard')}
            onPriznaní={() => setNotif('typa')}
          />
        )
      case 'zdravi':
        return (
          <Zdravi
            onBack={() => setScreen('dashboard')}
            onRecept={() => setNotif('typc')}
          />
        )
      case 'mobilita':
        return <Mobilita onBack={() => setScreen('dashboard')} />
      case 'obec':
        return <Obec onBack={() => setScreen('dashboard')} />
      default:
        return (
          <Dashboard
            onNavigate={setScreen}
            onNotifAction={() => setNotif('typb')}
          />
        )
    }
  }

  return (
    <>
      <DeviceFrame device={device}>
        <AppShell
          device={device}
          screen={screen}
          onNavigate={setScreen}
          notifCount={notifCount}
          onNotifClick={() => setNotif('panel')}
          overlay={
            <>
              {overlay}
              {toastEl}
            </>
          }
        >
          {renderScreen()}
        </AppShell>
      </DeviceFrame>
      <DeviceSwitcher current={device} onChange={setDevice} />
    </>
  )
}
