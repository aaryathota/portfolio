import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { asset } from '../lib/asset'

/* The whole site sits on the forest trail. One fixed copy of the hero's aerial
   photo (already cached by the hero) lies behind every section; as the page
   scrolls past the hero, the camera drifts slowly from the cabins back down the
   trail. A smoked scrim keeps text readable. Reduced motion: a still frame. */

const SRC = asset('/img/forest-path.webp')
const RATIO = 2160 / 3840
const MIN_TALL = 1.35 // on phones the photo is at least 1.35 screens tall, so it can still drift

export function ForestBackdrop() {
  const reduce = useReducedMotion()
  const travel = useMotionValue(0) // px the photo can move: its height minus the viewport
  const start = useMotionValue(0) // scrollY where the drift begins (end of the hero walk)
  const { scrollY } = useScroll()

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const width = Math.max(w, h * RATIO * MIN_TALL)
      travel.set(Math.max(0, width / RATIO - h))
      const hero = document.querySelector<HTMLElement>('[data-journey]')
      start.set(hero ? hero.offsetTop + hero.offsetHeight - h : 0)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [travel, start])

  const raw = useTransform([scrollY, travel, start], ([y, t, s]: number[]) => {
    if (reduce) return -t * 0.08
    const span = Math.max(1, document.documentElement.scrollHeight - window.innerHeight - s)
    const p = Math.min(1, Math.max(0, (y - s) / span))
    // the hero ends at the cabins (top of the photo); the rest of the page walks back down
    return -t * (0.04 + p * 0.92)
  })
  const smooth = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.6 })

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <motion.img
        src={SRC}
        crossOrigin="anonymous"
        alt=""
        decoding="async"
        className="absolute left-1/2 top-0 h-auto max-w-none [filter:grayscale(1)_contrast(1.05)_brightness(0.8)]"
        style={{ width: `max(100vw, calc(100lvh * ${RATIO} * ${MIN_TALL}))`, x: '-50%', y: reduce ? raw : smooth, willChange: 'transform' }}
      />
      {/* smoked scrim: darker at the edges, lighter through the middle of the trail */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 45%, rgb(5 7 6 / 0.56), rgb(5 7 6 / 0.78) 75%), linear-gradient(to bottom, rgb(5 7 6 / 0.35), transparent 25%, transparent 75%, rgb(5 7 6 / 0.55))',
        }}
      />
    </div>
  )
}
