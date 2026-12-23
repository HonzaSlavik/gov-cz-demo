import { Smartphone, Tablet, Monitor } from 'lucide-react'

export function DeviceSwitcher({ current, onChange }) {
  const devices = [
    { id: 'mobile', label: 'Mobil', Icon: Smartphone },
    { id: 'tablet', label: 'Tablet', Icon: Tablet },
    { id: 'desktop', label: 'Desktop', Icon: Monitor },
  ]

  return (
    <div className="device-switcher">
      {devices.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`switcher-btn ${current === id ? 'active' : ''}`}
          onClick={() => onChange(id)}
        >
          <Icon size={20} />
          {label}
        </button>
      ))}
    </div>
  )
}

export function DeviceFrame({ device, children }) {
  if (device === 'desktop') {
    return (
      <div style={{ padding: '24px 16px', display: 'flex', justifyContent: 'center' }}>
        <div className="device-frame device-frame--desktop">
          <div className="browser-chrome">
            <div className="browser-dots" style={{ display: 'flex', gap: 6 }}>
              <span style={{ background: '#ff5f56' }} />
              <span style={{ background: '#ffbd2e' }} />
              <span style={{ background: '#27c93f' }} />
            </div>
            <div className="browser-url">gov.cz/app</div>
          </div>
          <div className="device-inner">
            {children}
          </div>
        </div>
      </div>
    )
  }

  if (device === 'tablet') {
    return (
      <div style={{ padding: '24px 16px', display: 'flex', justifyContent: 'center' }}>
        <div className="device-frame device-frame--tablet">
          <div className="device-inner">
            {children}
          </div>
        </div>
      </div>
    )
  }

  // mobile default
  return (
    <div style={{ padding: '24px 16px', display: 'flex', justifyContent: 'center' }}>
      <div className="device-frame device-frame--mobile">
        <div className="device-notch" />
        <div className="device-inner" style={{ paddingTop: 28 }}>
          {children}
        </div>
      </div>
    </div>
  )
}
