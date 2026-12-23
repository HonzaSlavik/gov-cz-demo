import { agentStatus } from '../data/mockData'
import { ChevronRight } from 'lucide-react'

const taskIcon = { done: '✅', pending: '⏳', action: '💬' }
const taskColor = { done: '#158a42', pending: '#c47900', action: '#2362a2' }

export function AgentCard({ onActionClick }) {
  return (
    <div className="agent-status-card card-reveal" style={{ animationDelay: '0ms' }}>
      <div className="agent-status-card__header">
        <span className="agent-pulse-dot" />
        <span className="agent-status-card__title">🤖 Váš agent pracuje</span>
      </div>
      <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 8 }}>
        {agentStatus.ukoly.map((ukol, i) => (
          <div
            key={i}
            className={`agent-task ${ukol.stav === 'action' ? 'agent-task--action' : ''}`}
            style={{ cursor: ukol.stav === 'action' ? 'pointer' : 'default' }}
            onClick={ukol.stav === 'action' ? onActionClick : undefined}
          >
            <span style={{ fontSize: 14 }}>{taskIcon[ukol.stav]}</span>
            <span style={{ flex: 1, color: taskColor[ukol.stav] }}>{ukol.text}</span>
            {ukol.stav === 'action' && <ChevronRight size={14} style={{ opacity: 0.5 }} />}
          </div>
        ))}
      </div>
    </div>
  )
}
