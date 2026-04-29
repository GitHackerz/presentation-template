import { motion } from 'framer-motion'

// Dark variant — teal/blue glowing orbs on navy background
const orbs = [
  { color: 'rgba(0,184,179,0.18)', size: 800, x: ['-10%','15%','-10%'], y: ['-15%','10%','-15%'], dur: 22 },
  { color: 'rgba(0,135,248,0.12)', size: 600, x: ['55%','35%','55%'],   y: ['35%','60%','35%'],   dur: 28 },
  { color: 'rgba(0,184,179,0.10)', size: 400, x: ['25%','45%','25%'],   y: ['60%','30%','60%'],   dur: 35 },
]

export default function DarkAurora() {
  return (
    <div data-aurora className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size, height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(120px)', left: 0, top: 0,
            translateX: orb.x[0], translateY: orb.y[0],
          }}
          animate={{ translateX: orb.x, translateY: orb.y }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        />
      ))}
    </div>
  )
}
