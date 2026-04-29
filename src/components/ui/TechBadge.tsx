const TECH_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Next.js':    { bg: '#F3F4F6', text: '#111827', border: '#E5E7EB' },
  'NestJS':     { bg: '#FFF0F0', text: '#E0234E', border: '#FECDD3' },
  'TypeScript': { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  'PostgreSQL': { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' },
  'Prisma':     { bg: '#F5F3FF', text: '#5B21B6', border: '#DDD6FE' },
  'FastAPI':    { bg: '#F0FDF4', text: '#059669', border: '#A7F3D0' },
  'Python':     { bg: '#FEF9C3', text: '#92400E', border: '#FDE68A' },
  'Redis':      { bg: '#FFF0F0', text: '#DC2626', border: '#FECACA' },
  'BullMQ':     { bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
  'Docker':     { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  'Gemini':     { bg: '#E6FAF9', text: '#009E9A', border: '#99E6E4' },
  'pgvector':   { bg: '#EFF6FF', text: '#1E40AF', border: '#BFDBFE' },
  'Stripe':     { bg: '#F5F3FF', text: '#6D28D9', border: '#DDD6FE' },
  'React':      { bg: '#EFF6FF', text: '#0EA5E9', border: '#BAE6FD' },
  'Tailwind':   { bg: '#E6FAF9', text: '#009E9A', border: '#99E6E4' },
  'OpenAI':     { bg: '#F0FDF4', text: '#065F46', border: '#A7F3D0' },
}

export default function TechBadge({ name }: { name: string }) {
  const c = TECH_COLORS[name] ?? { bg: '#F3F4F6', text: '#374151', border: '#E5E7EB' }
  return (
    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border"
      style={{ background: c.bg, color: c.text, borderColor: c.border }}>
      {name}
    </span>
  )
}
