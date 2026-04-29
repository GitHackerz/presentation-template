/**
 * TimelineRoadmap — Phase 1→4 product roadmap
 */

interface Phase {
  number: string
  title: string
  period: string
  status: 'current' | 'next' | 'future'
  items: string[]
}

const phases: Phase[] = [
  {
    number: '1',
    title: 'MVP Launch',
    period: '2026 Q3–Q4',
    status: 'current',
    items: ['Core Platform', 'User Portal', 'AI Engine v1', 'Analytics'],
  },
  {
    number: '2',
    title: 'Feature Expansion',
    period: '2027 H1',
    status: 'next',
    items: ['Advanced Filters', 'Custom Reports', 'AI v2 Upgrade', 'Mobile App'],
  },
  {
    number: '3',
    title: 'Enterprise Ready',
    period: '2027 H2',
    status: 'future',
    items: ['Full API', 'SSO/SAML', 'Advanced Analytics', 'Integrations'],
  },
  {
    number: '4',
    title: 'Market Leadership',
    period: '2028+',
    status: 'future',
    items: ['Global Scale', 'New Markets', 'Ecosystem', 'Enterprise +'],
  },
]

const statusStyles = {
  current: { dot: '#00B8B3', line: '#00B8B3', cardBorder: 'rgba(0,184,179,0.3)', cardBg: '#E6FAF9', textColor: '#009E9A', label: 'Current Focus' },
  next:    { dot: '#FEC849', line: '#FEC849', cardBorder: 'rgba(254,200,73,0.3)', cardBg: '#FFFBEB', textColor: '#B78300', label: 'Next Phase'    },
  future:  { dot: '#9CA3AF', line: '#E5E7EB', cardBorder: 'rgba(156,163,175,0.2)', cardBg: '#F9FAFB', textColor: '#6B7280', label: 'Future'       },
}

export default function TimelineRoadmap({ compact = false }: { compact?: boolean }) {
  const f = compact ? { title: 10, sub: 8, item: 8, label: 7 }
                    : { title: 11, sub: 9, item: 9, label: 8 }
  return (
    <div className="relative w-full">
      {/* Connecting line */}
      <div className="absolute left-0 right-0 flex items-center" style={{ top: compact ? 20 : 24, zIndex: 0 }}>
        <div className="flex-1 h-px bg-gradient-to-r from-[#00B8B3] via-[#FEC849] to-[#9CA3AF]" />
      </div>

      {/* Phases */}
      <div className="relative grid grid-cols-4 gap-2" style={{ zIndex: 1 }}>
        {phases.map((phase) => {
          const s = statusStyles[phase.status]
          return (
            <div key={phase.number} className="flex flex-col gap-2">
              {/* Dot + number */}
              <div className="flex items-center justify-center">
                <div
                  className="flex items-center justify-center rounded-full border-2 border-white font-extrabold text-white"
                  style={{
                    width: compact ? 32 : 40, height: compact ? 32 : 40,
                    background: s.dot,
                    fontSize: compact ? 11 : 13,
                    boxShadow: phase.status === 'current' ? '0 0 12px rgba(0,184,179,0.4)' : 'none',
                  }}
                >
                  {phase.number}
                </div>
              </div>

              {/* Card */}
              <div
                className="rounded-xl border p-2.5 flex flex-col gap-1"
                style={{ background: s.cardBg, borderColor: s.cardBorder }}
              >
                {/* Status label */}
                <div className="font-bold uppercase tracking-wide" style={{ fontSize: f.label, color: s.textColor }}>
                  {s.label}
                </div>

                <div className="font-extrabold text-[#001027]" style={{ fontSize: f.title }}>{phase.title}</div>
                <div style={{ fontSize: f.sub, color: '#6B7280' }}>{phase.period}</div>

                <div className="flex flex-col gap-0.5 mt-1">
                  {phase.items.map(item => (
                    <div key={item} className="flex items-start gap-1">
                      <div className="w-1 h-1 rounded-full flex-shrink-0 mt-1" style={{ background: s.dot }} />
                      <span style={{ fontSize: f.item, color: '#374151' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
