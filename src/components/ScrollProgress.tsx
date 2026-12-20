import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin coral reading-progress bar along the top edge (Framer Motion useScroll + useSpring). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-coral"
    />
  )
}
