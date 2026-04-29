/**
 * 01-Cover.tsx — Template cover slide
 * Replace this with your own content.
 *
 * Each slide receives:
 *   step: number  — current sub-step (0 = initial, max = slide.steps - 1)
 */
import { motion } from 'framer-motion'
import DarkAurora from '../components/background/DarkAurora'
import GridBackground from '../components/background/GridBackground'
import Logo from '../components/layout/Logo'
import { fadeUp, stagger } from '../lib/animations'

interface Props { step: number }

export default function Cover({ step: _step }: Props) {
  return (
    <div className="slide-root slide-dark">
      <DarkAurora />
      <GridBackground dark />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center gap-6"
      >
        <motion.div variants={fadeUp}>
          <Logo height={48} variant="white" />
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-3">
          <h1 className="text-5xl font-extrabold tracking-tight text-white leading-tight">
            Presentation Title
          </h1>
          <p className="text-lg font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Subtitle · Context · Year
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="px-4 py-2 rounded-full text-sm font-semibold border"
          style={{ borderColor: 'rgba(0,184,179,0.4)', color: '#00B8B3', background: 'rgba(0,184,179,0.1)' }}
        >
          Presentation Date
        </motion.div>
      </motion.div>
    </div>
  )
}
