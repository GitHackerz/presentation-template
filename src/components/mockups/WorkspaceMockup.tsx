/**
 * WorkspaceMockup — Generic workspace application placeholder
 * Shows a browser-like interface with UI components and dashboard
 */
import DataAnalysisMockup from './AIInsightMockup'

const items = [
  { stage: 'In Progress', name: 'Item A', score: 91, tags: ['Tag 1','Tag 2','Tag 3'] },
  { stage: 'Pending',     name: 'Item B', score: 78, tags: ['Tag 4','Tag 5'] },
  { stage: 'Review',      name: 'Item C', score: 88, tags: ['Tag 6','Tag 7'] },
]

export default function WorkspaceMockup() {
  return (
    <div className="rounded-xl overflow-hidden border border-[rgba(0,0,0,0.1)] shadow-xl" style={{ fontSize: 9 }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[rgba(0,0,0,0.08)]" style={{ background: '#F1F3F4' }}>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
        </div>
        <div className="flex-1 mx-2 h-5 rounded-md bg-white border border-[rgba(0,0,0,0.1)] flex items-center gap-1.5 px-2">
          <svg width="9" height="9" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
            <path d="M10 1.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17z" stroke="#9CA3AF" strokeWidth="1.4" />
            <path d="M7 10c0-3.3 1.3-6 3-6s3 2.7 3 6-1.3 6-3 6-3-2.7-3-6z" stroke="#9CA3AF" strokeWidth="1.2" />
            <path d="M1.5 10h17M2.5 6.5h15M2.5 13.5h15" stroke="#9CA3AF" strokeWidth="1.1" />
          </svg>
          <span style={{ fontSize: 9, color: '#6B7280', fontFamily: 'monospace' }}>app.example.com/workspace</span>
        </div>
        <div className="flex items-center gap-1">
          {[0,1].map(i => <div key={i} className="w-4 h-4 rounded bg-[rgba(0,0,0,0.06)]" />)}
        </div>
      </div>

      <div className="flex flex-col bg-[#F8FAFC] overflow-hidden">
        {/* App top nav */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.07)] px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-bold text-[#001027]" style={{ fontSize: 11 }}>My Application</div>
            <div className="flex items-center gap-1" style={{ fontSize: 9, color: '#6B7280' }}>
              <span>Dashboard</span>
              <span style={{ color: '#D1D5DB' }}>›</span>
              <span>Workspace</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2 py-0.5 rounded-full text-white font-semibold" style={{ background: 'linear-gradient(135deg,#00B8B3,#44C4F6)', fontSize: 8 }}>
              + New Item
            </div>
            <div className="w-5 h-5 rounded-full bg-[#E6FAF9] flex items-center justify-center text-[#009E9A] font-bold" style={{ fontSize: 8 }}>U</div>
          </div>
        </div>

        {/* Item Header */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.08)] px-4 py-2.5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[#001027]" style={{ fontSize: 13 }}>Sample Workspace Item</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0FDF4] text-[#059669] border border-[#A7F3D0]">Active</span>
            </div>
            <div style={{ fontSize: 9, color: '#6B7280' }}>Status: In progress · 3 items · Avg score 86%</div>
          </div>
          <div className="flex items-center gap-1.5">
            {['Edit', 'Share', 'More'].map(a => (
              <div key={a} className="px-2 py-1 rounded-lg border border-[rgba(0,0,0,0.1)] text-[#374151] font-medium" style={{ fontSize: 9 }}>{a}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab strip */}
      <div className="bg-white border-b border-[rgba(0,0,0,0.08)] flex">
        {['Overview', 'Items', 'Analytics', 'Activity', 'Settings'].map((tab, i) => (
          <div
            key={tab}
            className={`px-3 py-2 font-medium relative ${i === 0 ? 'text-[#001027]' : 'text-[#6B7280]'}`}
            style={{ fontSize: 9 }}
          >
            {tab}
            {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#00B8B3]" />}
          </div>
        ))}
      </div>

      {/* Content: Mini board + Drawer */}
      <div className="flex gap-0 overflow-hidden" style={{ height: 240 }}>
        {/* Board columns (compressed) */}
        <div className="flex-1 p-2 flex gap-1.5 overflow-hidden">
          {['Pending 5', 'In Progress 7', 'Review 4', 'Done 2', 'Archived 1'].map((col, i) => {
            const [name, count] = col.split(' ')
            const colors = ['#00B8B3','#6B7280','#FEC849','#FE595A','#10B981']
            return (
              <div key={col} className="flex flex-col gap-1" style={{ flex: 1, minWidth: 0 }}>
                <div className="flex items-center justify-between px-1.5 py-1 bg-white rounded border border-[rgba(0,0,0,0.06)]">
                  <div className="flex items-center gap-1">
                    <div className="w-[2px] h-2.5 rounded-full" style={{ background: colors[i] }} />
                    <span className="font-bold text-[#001027] truncate" style={{ fontSize: 8 }}>{name}</span>
                  </div>
                  <span className="font-bold text-white px-1 rounded-full" style={{ background: colors[i], fontSize: 7 }}>{count}</span>
                </div>
                {/* Placeholder cards */}
                {i < 3 && Array.from({ length: i === 0 ? 2 : 1 }).map((_, ci) => (
                  <div key={ci} className="bg-white rounded border border-[rgba(0,0,0,0.06)] p-1.5">
                    <div className="flex items-center gap-1 mb-1">
                      <div className="w-4 h-4 rounded-full flex items-center justify-center text-white font-bold" style={{ background: colors[i], fontSize: 6 }}>
                        {['SM','AK','YA'][ci + (i > 0 ? i : 0)]?.[0] || 'C'}
                      </div>
                      <div className="font-bold text-[#001027]" style={{ fontSize: 8 }}>Candidate</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span style={{ fontSize: 7, color: '#00B8B3' }}>✦</span>
                      <span className="font-bold px-1 rounded-full bg-[#E6FAF9] text-[#009E9A]" style={{ fontSize: 7 }}>{[91,78,88][ci] || 75}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>

        {/* Item Drawer (open) */}
        <div className="w-48 flex-shrink-0 border-l border-[rgba(0,0,0,0.08)] bg-white flex flex-col overflow-hidden">
          {/* Drawer header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-[rgba(0,0,0,0.06)]">
            <span className="font-bold text-[#001027]" style={{ fontSize: 10 }}>Sample Item A</span>
            <span style={{ fontSize: 12, color: '#6B7280', cursor: 'pointer' }}>×</span>
          </div>

          <div className="flex-1 overflow-hidden p-2 flex flex-col gap-2">
            {/* Status + meta */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 rounded-full font-semibold bg-[#E6FAF9] text-[#009E9A]" style={{ fontSize: 8 }}>In Progress</span>
              <span style={{ fontSize: 8, color: '#9CA3AF' }}>Created 3 days ago</span>
            </div>

            {/* Analysis panel (compact) */}
            <DataAnalysisMockup score={91} label="Item A" compact={true} />

            {/* Action buttons */}
            <div className="flex flex-col gap-1 mt-auto">
              {['Move to Review', 'Archive', 'View Details'].map((action, i) => (
                <div
                  key={i}
                  className="px-2 py-1 rounded-lg text-center font-semibold"
                  style={{
                    background: i === 0 ? 'linear-gradient(135deg,#00B8B3,#44C4F6)' : '#F3F4F6',
                    color: i === 0 ? 'white' : '#374151',
                    fontSize: 8,
                  }}
                >
                  {action}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}