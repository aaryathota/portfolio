import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { projects } from '../../data/projects'

/* "Everything I've made, in one ring." Inspired by the scroll-morph hero on
   21st.dev ("The future is built on AI"), rebuilt for this site: real project
   screenshots and the real places Aarya has worked gather from a scatter into
   a ring, the ring turns while the headline changes, then it flattens into a
   wide arc that hands over to the project chapters below. */

type Tile =
  | { kind: 'shot'; src: string; label: string; to: string }
  | { kind: 'word'; label: string; sub: string; to?: string }

const TILES: Tile[] = (() => {
  const shot = (slug: string, i: number): Tile => {
    const p = projects.find((x) => x.slug === slug)!
    return { kind: 'shot', src: p.gallery[i].src, label: p.name, to: `/work/${slug}` }
  }
  const word = (label: string, sub: string, to?: string): Tile => ({ kind: 'word', label, sub, to })
  return [
    shot('ember-cafe', 0),
    word('Deloitte India', 'SAP Deployment Cell'),
    shot('placement-portal', 0),
    word('Flint', 'Interface preview', '/work/flint-legal'),
    shot('ps-hov', 0),
    word('Runtime Solutions', 'Full-stack intern'),
    shot('jarvis', 0),
    word('TeamFlint', 'U.S. law firm'),
    shot('ember-cafe', 1),
    word('AEGIS', 'Interface preview', '/work/aegis'),
    shot('placement-portal', 1),
    word('Impactshaala', 'UI/UX design'),
    shot('ps-hov', 1),
    word('P.Sonkar', 'Founder website'),
    shot('placement-portal', 2),
    word('K. J. Somaiya', 'B.Tech'),
    shot('ember-cafe', 2),
    shot('placement-portal', 3),
  ]
})()

const N = TILES.length
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// fixed scatter, so the first frame is the same on every visit
const SCATTER = TILES.map((_, i) => {
  const a = Math.sin(i * 12.9898 + 1) * 43758.5453
  const b = Math.sin(i * 78.233 + 1) * 12543.123
  const fa = a - Math.floor(a)
  return { x: fa * 2 - 1, y: (b - Math.floor(b)) * 2 - 1, r: fa * 50 - 25 }
})

const HEADLINES = [
  { at: 0, eyebrow: 'Selected work & experience', title: ['What I do,', 'and what I’ve done.'] },
  { at: 0.36, eyebrow: 'Websites · web apps · AI tools', title: ['Real projects,', 'built end to end.'] },
  { at: 0.6, eyebrow: 'Deloitte · a U.S. law firm · founders', title: ['For teams', 'that ship.'] },
  { at: 0.8, eyebrow: 'Keep scrolling', title: ['Now, the work', 'up close.'] },
]

function RingTile({ tile, i, p, sw, sh }: { tile: Tile; i: number; p: MotionValue<number>; sw: MotionValue<number>; sh: MotionValue<number> }) {
  const transform = useTransform([p, sw, sh], ([v, w, h]: number[]) => {
    const small = w < 720
    const R = Math.min(w, h) * (small ? 0.4 : 0.34)
    const gather = smooth(clamp01(v / 0.2))
    const turn = smooth(clamp01((v - 0.12) / 0.62)) * -200
    const morph = smooth(clamp01((v - 0.72) / 0.24))

    const a0 = (i / N) * 360 + turn
    const ar = (a0 * Math.PI) / 180
    const ringX = Math.cos(ar) * R
    const ringY = Math.sin(ar) * R

    const R2 = w * (small ? 1.6 : 1.15)
    const spread = 2 * Math.asin(Math.min(0.98, (w * 0.62) / R2))
    const t = (i + 0.5) / N - 0.5
    const aa = -Math.PI / 2 + t * spread
    const arcX = Math.cos(aa) * R2
    const arcY = Math.sin(aa) * R2 + R2 + h * 0.22

    const sx = SCATTER[i].x * w * 0.46
    const sy = SCATTER[i].y * h * 0.44
    const x = mix(mix(sx, ringX, gather), arcX, morph)
    const y = mix(mix(sy, ringY, gather), arcY, morph)
    const rot = mix(mix(SCATTER[i].r, a0 + 90, gather), (aa * 180) / Math.PI + 90, morph)
    const scale = mix(0.72, 1, gather) * mix(1, small ? 1.25 : 1.12, morph)
    return `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
  })
  const opacity = useTransform(p, (v) => mix(0.35, 1, smooth(clamp01(v / 0.16))))

  const inner =
    tile.kind === 'shot' ? (
      <img src={tile.src} alt="" loading="lazy" decoding="async" width={1600} height={1000} className="size-full object-cover object-top" />
    ) : (
      <span className="flex size-full flex-col justify-end bg-surface-2 p-2 text-left">
        <span className="font-serif text-[clamp(11px,1.15vw,17px)] leading-none text-ivory">{tile.label}</span>
        <span className="mt-1 hidden font-mono text-[7px] uppercase leading-tight tracking-[0.08em] text-coral/80 sm:block">{tile.sub}</span>
      </span>
    )
  const cls =
    'group absolute left-1/2 top-1/2 block w-16 overflow-hidden rounded-xl border border-ivory/10 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] transition-[border-color] duration-300 hover:z-10 hover:border-coral/60 sm:w-[clamp(84px,9vw,128px)]'
  const style = { transform, opacity, aspectRatio: '4 / 3' }
  const label = tile.kind === 'shot' ? `${tile.label} case study` : `${tile.label}, ${tile.sub}`
  return tile.to ? (
    <motion.div style={style} className={cls}>
      <Link to={tile.to} aria-label={label} className="block size-full transition-transform duration-500 group-hover:scale-110">
        {inner}
      </Link>
    </motion.div>
  ) : (
    <motion.div style={style} className={cls} role="img" aria-label={label}>
      {inner}
    </motion.div>
  )
}

export function WorkRing() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const sw = useMotionValue(1280)
  const sh = useMotionValue(800)
  const [head, setHead] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const spring = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5, restDelta: 0.0005 })
  const still = useMotionValue(0.5)
  const p = reduce ? still : spring

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      sw.set(e.contentRect.width)
      sh.set(e.contentRect.height)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [sw, sh])

  useMotionValueEvent(spring, 'change', (v) => {
    let k = 0
    while (k < HEADLINES.length - 1 && v >= HEADLINES[k + 1].at) k += 1
    setHead((h) => (h === k ? h : k))
  })

  const hl = HEADLINES[reduce ? 0 : head]

  return (
    <section aria-labelledby="ring-title" className="relative">
      <h2 id="ring-title" className="sr-only">
        Selected work and experience
      </h2>
      <div ref={ref} className={reduce ? 'relative' : 'relative h-[420vh]'}>
        <div ref={stage} className={`${reduce ? 'relative' : 'sticky top-0'} h-[100svh] overflow-hidden`}>
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 55% at 50% 45%, rgb(0 0 0 / 0.35), transparent 70%)' }} />
          {TILES.map((t, i) => (
            <RingTile key={i} tile={t} i={i} p={p} sw={sw} sh={sh} />
          ))}
          <div className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={hl.title.join()}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-[min(58vw,30rem)]"
                aria-hidden
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral">{hl.eyebrow}</p>
                <p className="mt-4 text-balance font-serif text-[clamp(30px,3.8vw,58px)] leading-[1.02] tracking-[-0.01em] text-ivory">
                  {hl.title[0]}
                  <br />
                  <span className="italic text-coral">{hl.title[1]}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
