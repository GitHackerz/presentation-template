/**
 * CompetitorMatrix — Generic 2×2 positioning chart
 * X-axis: Premium ← → Budget
 * Y-axis: Basic Features ↓ ↑ Advanced Features
 */

interface Competitor {
  name: string
  x: number  // 0–100, 0=premium, 100=budget
  y: number  // 0–100, 0=basic, 100=advanced
  highlight?: boolean
}

const competitors: Competitor[] = [
  { name: 'Enterprise Pro', x: 10, y: 40  },
  { name: 'Platform X',    x: 12, y: 35 },
  { name: 'Standard Suite',x: 35, y: 50  },
  { name: 'Mid-Market',    x: 40, y: 48  },
  { name: 'DIY Tools',     x: 70, y: 10  },
  { name: 'Free Option',   x: 55, y: 30  },
  { name: 'Your Product',  x: 82, y: 88, highlight: true },
]

export default function CompetitorMatrix({ compact = false }: { compact?: boolean }) {
  const h = compact ? 200 : 260
  const w = compact ? 380 : 480
  const f = compact ? 8 : 9

  return (
    <div className="relative rounded-xl border border-[rgba(0,0,0,0.08)] overflow-hidden bg-white"
      style={{ width: w, height: h }}>

      {/* Grid lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 flex">
          <div className="flex-1 border-r border-[rgba(0,0,0,0.06)]" />
          <div className="flex-1" />
        </div>
        <div className="absolute inset-0 flex flex-col">
          <div className="flex-1 border-b border-[rgba(0,0,0,0.06)]" />
          <div className="flex-1" />
        </div>
      </div>

      {/* Axis labels */}
      <div className="absolute bottom-1.5 left-0 right-0 flex justify-between px-3">
        <span style={{ fontSize: f - 1, color: '#9CA3AF' }}>Premium</span>
        <span style={{ fontSize: f - 1, color: '#9CA3AF' }}>Budget</span>
      </div>
      <div className="absolute top-0 bottom-0 left-1.5 flex flex-col justify-between py-3">
        <span style={{ fontSize: f - 1, color: '#9CA3AF', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Advanced</span>
        <span style={{ fontSize: f - 1, color: '#9CA3AF', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Basic</span>
      </div>

      {/* Plot area */}
      <div className="absolute" style={{ inset: '16px 12px 24px 24px' }}>
        {competitors.map((comp) => {
          const left = `${comp.x}%`
          const bottom = `${comp.y}%`
          return (
            <div
              key={comp.name}
              className="absolute transform -translate-x-1/2 translate-y-1/2"
              style={{ left, bottom }}
            >
              {comp.highlight ? (
                <div className="flex flex-col items-center gap-0.5">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #00B8B3, #44C4F6)', boxShadow: '0 0 8px rgba(0,184,179,0.5)' }}
                  />
                  <span className="font-extrabold text-[#00B8B3]" style={{ fontSize: f, whiteSpace: 'nowrap' }}>
                    {comp.name} ★
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                  <span style={{ fontSize: f - 1, color: '#9CA3AF', whiteSpace: 'nowrap' }}>{comp.name}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Advantage zone shading */}
      <div
        className="absolute rounded-xl"
        style={{
          right: '2%', top: '2%',
          width: '35%', height: '40%',
          background: 'rgba(0,184,179,0.06)',
          border: '1px dashed rgba(0,184,179,0.3)',
        }}
      />
    </div>
  )
}
