/**
 * 02-Slide.tsx — Template content slide
 * Rename this file and replace the content with your own.
 */
import { AnimatePresence, motion } from 'framer-motion'
import GradientText from '../components/ui/GradientText'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, stagger } from '../lib/animations'

interface Props { step: number }

const points = [
  { title: 'Point One', desc: 'Describe your first key point clearly and concisely.' },
  { title: 'Point Two', desc: 'Describe your second key point clearly and concisely.' },
  { title: 'Point Three', desc: 'Describe your third key point clearly and concisely.' },
]

export default function Slide02({ step }: Props) {
  return (
    <div className="slide-root">
      <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">

        {/* Header */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-2">
          <motion.div variants={fadeUp}>
            <SectionTag section="Section" number="1" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-px-navy">
            Your Slide <GradientText variant="teal">Title Here</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-sm text-px-muted max-w-xl">
            A short description of what this slide covers.
          </motion.p>
        </motion.div>

        {/* Content revealed step-by-step */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-3 gap-4"
            >
              {points.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card-elevated p-5 flex flex-col gap-2 rounded-xl"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#E6FAF9] flex items-center justify-center text-[#00B8B3] font-extrabold text-sm">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-px-navy">{p.title}</h3>
                  <p className="text-xs text-px-muted leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Extra content on step 2 */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-[#E6FAF9] border border-[rgba(0,184,179,0.2)] text-sm"
            >
              <strong className="text-px-navy">Key takeaway:</strong>{' '}
              <span className="text-px-muted">Add your takeaway here. What should the audience remember from this slide?</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
