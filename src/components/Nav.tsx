import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { site, whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui/icons'
import { scrollToId } from '../lib/scroll'

const links = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 items-center justify-between rounded-full border pl-4 pr-1.5 transition-[max-width,background-color,border-color] duration-700 ease-[var(--ease-smooth)] ${
          scrolled || open ? 'max-w-5xl border-line bg-ink' : 'max-w-[120rem] border-transparent bg-transparent'
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <span className="whitespace-nowrap text-[1.0625rem] font-medium tracking-[-0.025em] leading-none">{site.name}<span className="sr-only">, home</span></span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHover(null)}>
          {links.map((l) => (
            <li key={l.id} className="relative">
              {hover === l.id && (
                // one soft pill that glides between links, stretching like a droplet
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-ivory"
                  transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.7 }}
                />
              )}
              <button
                onClick={() => go(l.id)}
                onPointerEnter={() => setHover(l.id)}
                onFocus={() => setHover(l.id)}
                className="relative whitespace-nowrap rounded-full px-2.5 py-2 lg:px-3.5 text-sm text-muted transition-colors hover:text-ink focus-visible:text-ink"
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
            className="relative inline-flex rounded-full h-11 items-center gap-2 bg-wa pl-3 pr-4 text-sm font-medium leading-none text-wa-ink transition-[transform,background-color,color] duration-300 hover:bg-[#ffc83d] hover:text-[#1c1738] active:scale-[0.97]"
          >
            <WhatsAppIcon className="relative size-[18px]" />
            <span className="relative hidden whitespace-nowrap min-[380px]:inline">WhatsApp me</span>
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
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-ink p-3 md:hidden"
          >
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <button onClick={() => go(l.id)} className="flex w-full items-baseline justify-between rounded-2xl px-4 py-3.5 text-left">
                    <span className="font-display text-3xl">{l.label}</span>
                    <span className="text-[13px] text-muted">0{i + 1}</span>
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
