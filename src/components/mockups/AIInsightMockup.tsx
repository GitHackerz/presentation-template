/**
 * DataAnalysisMockup — Generic data analysis insight panel placeholder
 * A generic mockup for displaying analytics and insights
 */

interface Props {
  score?: number
  label?: string
  compact?: boolean
}

const itemsIncluded = ['Item A', 'Item B', 'Item C', 'Item D', 'Item E']
const itemsExcluded = ['Item X', 'Item Y', 'Item Z']

export default function DataAnalysisMockup({ score = 87, label = 'Analysis', compact = false }: Props) {
  const sc = score >= 80 ? { color: '#00B8B3', label: 'Excellent', conf: 'High confidence' }
           : score >= 60 ? { color: '#FEC849', label: 'Good',      conf: 'Moderate confidence' }
           :               { color: '#FE595A', label: 'Fair',       conf: 'Low confidence' }

  const f = compact ? { heading: 11, sub: 9, label: 10, skill: 9, chip: 8 }
                    : { heading: 13, sub: 10, label: 11, skill: 10, chip: 9 }

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: 'rgba(0,184,179,0.25)', background: 'rgba(0,184,179,0.04)' }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,184,179,0.12)] bg-white/60">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,184,179,0.15)' }}>
          <span style={{ fontSize: 14, lineHeight: 1 }}>📊</span>
        </div>
        <div>
          <div className="font-bold text-[#001027]" style={{ fontSize: f.heading }}>Analysis — {label}</div>
          <div style={{ fontSize: f.sub, color: '#6B7280' }}>Data insights & metrics</div>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        {/* Score circle + label */}
        <div className="flex items-center gap-4">
          <div
            className="flex-shrink-0 flex items-center justify-center rounded-full bg-white font-extrabold"
            style={{
              width: compact ? 52 : 64, height: compact ? 52 : 64,
              border: `4px solid ${sc.color}`,
              color: sc.color,
              fontSize: compact ? 18 : 22,
            }}
          >
            {score}
          </div>
          <div>
            <div className="font-bold text-[#001027]" style={{ fontSize: f.label }}>{sc.label}</div>
            <div style={{ fontSize: f.sub, color: '#6B7280' }}>{sc.conf}</div>
            {/* Progress bar */}
            <div className="mt-1.5 w-28 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${score}%`, background: sc.color }} />
            </div>
          </div>
        </div>

        {/* Included items */}
        <div>
          <div className="font-bold uppercase tracking-wider mb-1.5" style={{ fontSize: f.sub, color: '#6B7280' }}>
            Included Items
          </div>
          <div className="flex flex-wrap gap-1">
            {itemsIncluded.map(s => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-full font-semibold border"
                style={{ fontSize: f.chip, background: '#E6FAF9', color: '#009E9A', borderColor: 'rgba(0,184,179,0.25)' }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Excluded items */}
        <div>
          <div className="font-bold uppercase tracking-wider mb-1.5" style={{ fontSize: f.sub, color: '#6B7280' }}>
            Excluded Items
          </div>
          <div className="flex flex-wrap gap-1">
            {itemsExcluded.map(s => (
              <span
                key={s}
                className="px-2 py-0.5 rounded-full font-semibold border"
                style={{ fontSize: f.chip, background: '#FFF0F0', color: '#E03E3F', borderColor: 'rgba(254,89,90,0.25)' }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* View explanation */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border cursor-pointer"
          style={{ borderColor: 'rgba(0,184,179,0.2)', background: 'rgba(0,184,179,0.04)' }}
        >
          <span style={{ fontSize: f.chip, color: '#009E9A', fontWeight: 600 }}>View detailed analysis</span>
          <span style={{ fontSize: f.chip, color: '#009E9A' }}>›</span>
        </div>

        {/* Disclaimer */}
        <div style={{ fontSize: 8, color: '#9CA3AF' }}>All insights are suggestions. Manual review recommended.</div>
      </div>
    </div>
  )
}
