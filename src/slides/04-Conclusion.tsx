/**
 * 04-Conclusion.tsx — Template conclusion / closing slide
 * Replace content with your call-to-action.
 */
import { motion } from 'framer-motion'
import DarkAurora from '../components/background/DarkAurora'
import GridBackground from '../components/background/GridBackground'
import { fadeUp, stagger } from '../lib/animations'

interface Props { step: number }

export default function Conclusion({ step: _step }: Props) {
  return (
    <div className="slide-root slide-dark">
      <DarkAurora />
      <GridBackground dark />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center gap-8 max-w-2xl"
      >
        {/* Optional: Add your logo here */}
        {/* <motion.div variants={fadeUp}>
          <Logo height={40} variant="white" />
        </motion.div> */}

        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Your Closing Statement
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
            A memorable last line that sums up your vision.
          </p>
        </motion.div>

        {/* Contact / CTA */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col items-center gap-2 px-6 py-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>Get in touch</p>
          <p style={{ fontSize: 15, color: '#00B8B3', fontWeight: 700 }}>contact@yoursite.com</p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>www.yoursite.com</p>
        </motion.div>

        <motion.p
          variants={fadeUp}
          style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em', textTransform: 'uppercase' }}
        >
          Thank You · Questions?
        </motion.p>
      </motion.div>
    </div>
  )
}
