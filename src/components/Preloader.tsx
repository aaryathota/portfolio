import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * A short intro curtain (~1s) on the first visit of a session. Skipped for reduced motion
 * and on repeat visits so it never gets in the way.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduce && !sessionStorage.getItem('intro-seen')
  })

  useEffect(() => {
    if (!show) { onDone(); return }
    sessionStorage.setItem('intro-seen', '1')
    const t = setTimeout(() => setShow(false), 1050)
    return () => clearTimeout(t)
  }, [show, onDone])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-110%' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl italic sm:text-7xl"
            >
              Aarya Thota
            </motion.p>
          </div>
          <motion.span
            className="absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 origin-left bg-coral"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
