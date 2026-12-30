import { useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { WipeHeading } from '../ui/SectionHeading'
import { WhatsAppButton } from '../ui/Buttons'
import { asset } from '../../lib/asset'

// Every entry comes from Aarya's resume or the project data in src/data/projects.ts.
// Dates are only shown where they are known; ask before adding any.
interface Stop { org: string; role: string; when?: string; body: string; g: string; i: string; say?: string; img?: string; preview?: boolean }
const stops: Stop[] = [
  { org: 'K. J. Somaiya College of Engineering', role: 'B.Tech, Information Technology', when: 'Studying', say: 'The foundation', g: '#5b7cf5', i: '#fff',
    body: 'The engineering foundation under all of it: programming, data structures, databases and software design.' },
  { org: 'Impactshaala', role: 'UI/UX Designer', say: 'Design first, then code', g: '#f6b8d0', i: '#1c1738',
    body: 'Designing user interfaces, which is where my habit of designing before I code comes from.' },
  { org: 'P.Sonkar House of Ventures', role: 'Freelance: founder website and admin panel', img: '/work/pshov-hero.webp', g: '#2f4fc4', i: '#fff6e4',
    body: 'A multi-page site for a founder running several ventures, with an admin panel that lets him edit and publish every page himself, plus Supabase-backed enquiries.' },
  { org: 'Deloitte India, SAP Deployment Cell', role: 'Business Analyst & Technology Intern', say: 'Business goal before technology', g: '#ffc83d', i: '#1c1738',
    body: 'Turned business requirements into clear technical plans. It is where I learned to start every project from the goal.' },
  { org: 'TeamFlint, for the Law Offices of Mary Kennedy, Illinois', role: 'Full-Stack Developer, paid contract', img: '/cards/flint.webp', preview: true, g: '#4a2338', i: '#ffd9c2',
    body: 'Flint turns a U.S. law firm’s daily client calls into transcripts in a structured database. I owned AWS, the API, the front end and the database. It is now part of the firm’s daily workflow.' },
  { org: 'Runtime Solutions', role: 'Full-Stack Developer Intern', when: 'Nov 2026 – now', say: 'Where I am now', g: '#ff7f5c', i: '#1c1738',
    body: 'My current role: full-stack development, day to day, inside a working product team.' },
]

const QUERY = '(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)'
const usePinned = () => useSyncExternalStore(
  (cb) => { const m = matchMedia(QUERY); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) },
  () => matchMedia(QUERY).matches,
)

/** The career so far as a strip that travels sideways with the scroll (a plain swipe on phones). */
export function Career() {
  const pinned = usePinned()
  const root = useRef<HTMLElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  useLayoutEffect(() => {
    const measure = () => setTravel(Math.max(0, row.current!.offsetWidth - root.current!.clientWidth))
    const ro = new ResizeObserver(measure)
    ro.observe(row.current!)
    ro.observe(root.current!)
    return () => ro.disconnect()
  }, [])
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => -v * travel)
  const drawn = useTransform(scrollYProgress, (v) => `inset(0 ${(1 - Math.min(1, 0.24 + v * 0.8)) * 100}% 0 0)`)

  return (
    <section
      ref={root} id="experience" aria-labelledby="experience-title" className="trail contours on-night" data-pin={pinned}
      style={pinned ? { height: `calc(100svh + ${travel}px)` } : undefined}
    >
      <div className="trail-pin" tabIndex={pinned ? undefined : 0} role={pinned ? undefined : 'group'} aria-label={pinned ? undefined : 'Career, scrolls sideways'}>
        <motion.div ref={row} className="trail-row" style={pinned ? { x } : undefined}>
          <motion.div className="trail-line" aria-hidden="true" style={pinned ? { clipPath: drawn } : undefined}>
            <svg viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
              <path d="M0 78C60 78 90 20 150 22S250 70 310 58 400 8 470 24 560 84 640 70 730 14 800 26 900 72 1000 40" stroke="#ff9272" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </motion.div>
          <div className="trail-head relative">
            <WipeHeading id="experience-title">Classroom to courtroom software, <span className="tint">one stop at a time.</span></WipeHeading>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">Consulting taught me to listen to the business. Client work taught me to deliver.</p>
          </div>
          {stops.map((s) => (
            <article key={s.org} className="trail-stop relative">
              <div className="trail-shot" style={{ '--g': s.g, '--i': s.i } as CSSProperties}>
                {s.img ? <img src={asset(s.img)} alt="" loading="lazy" decoding="async" width={1500} height={938} /> : <span className="relative">{s.say}</span>}
                {s.preview && <span className="sky-chip">Interface preview</span>}
              </div>
              <h3 className="mt-4 text-lg leading-snug">{s.org}</h3>
              <p className="mt-1 text-[15px] text-coral">{s.role}{s.when && `, ${s.when}`}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </article>
          ))}
          <div className="trail-stop relative self-center" onFocus={() => {
            // tabbing here while the strip is off to the side: bring its end into view
            const el = root.current!
            if (pinned && el.getBoundingClientRect().bottom > innerHeight * 1.2) window.scrollTo(0, el.offsetTop + el.offsetHeight - innerHeight)
          }}>
            <p className="font-display text-4xl leading-none">Next stop: your website.</p>
            <p className="mb-6 mt-4 leading-relaxed text-muted">A free homepage mockup in 24–48 hours, no obligation.</p>
            <WhatsAppButton size="md" label="Get a free mockup" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
