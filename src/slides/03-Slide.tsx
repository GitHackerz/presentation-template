/**
 * 03-Slide.tsx — Template content slide with mockup
 * Shows how to use the built-in product mockup components.
 */
import { AnimatePresence, motion } from 'framer-motion'
import WorkspaceMockup from '../components/mockups/WorkspaceMockup'
import GradientText from '../components/ui/GradientText'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, stagger } from '../lib/animations'

interface Props { step: number }

export default function Slide03({ step }: Props) {
  return (
    <div className="slide-root">
      <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-5">

        <motion.div variants={stagger} initial="hidden" animate="visible" className="flex flex-col gap-2">
          <motion.div variants={fadeUp}>
            <SectionTag section="Product" number="2" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-px-navy">
            Product <GradientText variant="teal">Showcase</GradientText>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-sm text-px-muted max-w-xl">
            Replace this mockup with any of the built-in components or your own JSX.
          </motion.p>
        </motion.div>

        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Available mockups:
                  <WorkspaceMockup />
                  <CandidatePortalMockup />
                  <AIInsightMockup score={87} name="Sara M." />
                  <DashboardMockup />
                  <PipelineMockup />
              */}
              <WorkspaceMockup />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
