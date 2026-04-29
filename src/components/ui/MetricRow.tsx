/**
 * MetricRow — TAM/SAM/SOM horizontal display
 */

interface Metric {
  value: string
  label: string
  sublabel: string
  color: string
}

const defaultMetrics: Metric[] = [
  { value: '$30B', label: 'TAM',  sublabel: 'Global HR Tech Market',            color: '#001027' },
  { value: '$2.1B', label: 'SAM', sublabel: 'MENA + Francophone Africa',         color: '#0087F8' },
  { value: '$42M', label: 'SOM',  sublabel: 'Tunisia, Morocco & Algeria — 5yr', color: '#00B8B3' },
]

export default function MetricRow({
  metrics = defaultMetrics,
  compact = false,
}: {
  metrics?: Metric[]
  compact?: boolean
}) {
  const f = compact ? { value: 28, label: 10, sub: 9 } : { value: 36, label: 12, sub: 10 }
  return (
    <div className="flex gap-3 items-stretch">
      {metrics.map((m, i) => (
        <div key={i} className="flex-1 flex flex-col gap-1 text-center">
          <div className="font-extrabold leading-none" style={{ fontSize: f.value, color: m.color }}>
            {m.value}
          </div>
          <div className="font-bold text-[#001027]" style={{ fontSize: f.label }}>{m.label}</div>
          <div style={{ fontSize: f.sub, color: '#6B7280' }}>{m.sublabel}</div>
        </div>
      ))}
    </div>
  )
}
