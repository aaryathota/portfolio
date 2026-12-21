import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui/icons'

/**
 * Persistent WhatsApp button. Appears once the hero CTA has scrolled away so it never
 * duplicates the hero button. On phones it's a wide thumb-reach pill; on desktop a round button.
 */
export function WhatsAppFab() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp about a free website mockup"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-14 items-center gap-3 rounded-none bg-wa pl-2 pr-5 font-medium text-wa-ink shadow-[0_12px_40px_-8px_rgb(37_211_102/0.65)] sm:right-6 sm:bottom-6 sm:pr-2 sm:hover:pr-5"
        >
          <span className="relative grid size-10 place-items-center rounded-full bg-wa-ink text-wa">
            <WhatsAppIcon className="size-5" />
            <span className="pulse-dot absolute right-0 top-0 size-2.5 rounded-full text-wa" />
          </span>
          <span className="text-[15px] max-sm:text-sm sm:max-w-0 sm:overflow-hidden sm:whitespace-nowrap sm:transition-[max-width] sm:duration-500 sm:group-hover:max-w-56">
            <span className="sm:hidden">Free mockup</span><span className="max-sm:hidden">Free mockup on WhatsApp</span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
