import { useRef } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { trust } from '../../data/content'
import { asset } from '../../lib/asset'

const DOTS = ['#ff7f5c', '#ffc83d', '#5b7cf5', '#f28cb5', '#3fa796', '#6a55d9']
const does = [
  ['Websites', 'pshov-hero'], ['Online stores', 'cafe-menu'], ['Web apps', 'placement-recruiter'],
  ['Dashboards', 'placement-ai'], ['AI assistants', 'jarvis'], ['Landing pages', 'cafe-hero'],
]

/* Two lines of type that run against each other and speed up with the scroll.
   Adapted from React Bits ScrollVelocity (MIT + Commons Clause). */
function Row({ speed, children }: { speed: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const live = useInView(ref, { margin: '20%' })
  const reduce = useReducedMotion()
  const at = useMotionValue(0)
  const { scrollY } = useScroll()
  const push = useTransform(useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 }), [-2000, 0, 2000], [-4, 0, 4], { clamp: false })
  const x = useTransform(at, (v) => `${-((((v % 50) + 50) % 50))}%`)
  useAnimationFrame((_, dt) => {
    if (reduce || !live) return
    const p = push.get()
    at.set(at.get() + speed * (p < 0 ? -1 : 1) * (1 + Math.abs(p)) * (Math.min(dt, 50) / 1000))
  })
  return (
    <motion.div ref={ref} className="velo-row" style={{ x }}>
      <ul>{children}</ul>
      <ul aria-hidden="true">{children}</ul>
    </motion.div>
  )
}

/** What I make, over where I've done it. Facts from the resume only. */
export function Trust() {
  return (
    <section aria-label="What I do and where I have worked" className="velo">
      <Row speed={1.7}>
        {does.map(([t, img]) => <li key={t}>{t}<img src={asset(`/cards/${img}.webp`)} alt="" loading="lazy" decoding="async" width={640} height={400} /></li>)}
      </Row>
      <Row speed={-1.3}>
        {trust.map((t, i) => <li key={t}>{t}<i style={{ background: DOTS[i % DOTS.length] }} /></li>)}
      </Row>
    </section>
  )
}
