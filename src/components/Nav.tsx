import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { site, whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui/icons'
import { LiquidLayers, liquidPointer } from './ui/Liquid'
import { scrollToId } from '../lib/scroll'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'faq', label: 'FAQ' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const go = (id: string) => {
    setOpen(false)
    if (pathname !== '/') navigate(`/#${id}`)
    else scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-4 pr-1.5 transition-all duration-500 ease-[var(--ease-smooth)] ${
          scrolled || open ? 'border-line bg-ink/75 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-ivory font-serif text-lg italic leading-none text-ink">a</span>
          <span className="text-[15px] font-medium tracking-tight">{site.name}<span className="sr-only">, home</span></span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHover(null)}>
          {links.map((l) => (
            <li key={l.id} className="relative">
              {hover === l.id && (
                // one soft pill that glides between links, stretching like a droplet
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-coral/12 ring-1 ring-coral/25"
                  transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.7 }}
                />
              )}
              <button
                onClick={() => go(l.id)}
                onPointerEnter={() => setHover(l.id)}
                onFocus={() => setHover(l.id)}
                className="relative rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:text-ivory focus-visible:text-ivory"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={liquidPointer}
            className="btn-liquid relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-wa pl-3 pr-4 text-sm font-medium text-wa-ink transition-transform active:scale-95"
          >
            <LiquidLayers />
            <WhatsAppIcon className="relative size-[18px]" />
            <span className="relative hidden min-[380px]:inline">WhatsApp me</span>
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full text-ivory md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-ink/95 p-3 backdrop-blur-xl md:hidden"
          >
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <button onClick={() => go(l.id)} className="flex w-full items-baseline justify-between rounded-2xl px-4 py-3.5 text-left">
                    <span className="font-serif text-3xl">{l.label}</span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
