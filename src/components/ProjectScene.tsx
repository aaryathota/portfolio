import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle } from 'framer-motion'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

/**
 * A project's visual as a small scroll-driven scene instead of a flat card.
 * The frame opens out of a mask as it enters, the real screenshots behind it
 * settle into a per-project arrangement (a fan for Ember, layered pages for
 * PS-HOV, floating dashboard panels for the Placement Portal), and the
 * pointer tilts it in 3D. Only real gallery screenshots are used; coded
 * previews keep their "Interface preview" label. Reduced motion: static frame.
 */

function Shot({ src, style, className = '' }: { src: string; style: MotionStyle; className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      style={style}
      className={`pointer-events-none absolute overflow-hidden rounded-xl border border-white/10 bg-[#0b0d0c] shadow-[0_30px_60px_-24px_rgb(2_10_6/0.9)] ${className}`}
    >
      <img src={src} alt="" loading="lazy" decoding="async" width={1600} height={1000} className="size-full object-cover object-top" />
    </motion.div>
  )
}

export function ProjectScene({ project, className = '' }: { project: Project; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'center 60%'] })
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const e = useSpring(enter, { stiffness: 120, damping: 26, mass: 0.4 })

  // pointer tilt and hover spread
  const tx = useMotionValue(0)
  const ty = useMotionValue(0)
  const hov = useSpring(0, { stiffness: 160, damping: 22 })
  const rx = useSpring(useTransform(ty, [-1, 1], [5, -5]), { stiffness: 140, damping: 18 })
  const ry = useSpring(useTransform(tx, [-1, 1], [-7, 7]), { stiffness: 140, damping: 18 })

  const clip = useTransform(e, [0, 1], ['inset(16% 12% 16% 12% round 28px)', 'inset(0% 0% 0% 0% round 16px)'])
  const zoom = useTransform(e, [0, 1], [1.12, 1])
  const lean = useTransform(e, [0, 1], [14, 0])
  // how far the layers behind the frame have opened: scroll, plus a little on hover
  const spread = useTransform(() => Math.min(1.3, e.get() + hov.get() * 0.3))
  const drift = useTransform(pass, [0, 1], [30, -30])
  const driftFast = useTransform(pass, [0, 1], [70, -70])
  const grow = useTransform(spread, (s) => 0.82 + Math.min(1, s) * 0.18)

  const fanLx = useTransform(spread, (s) => `${-s * 9}%`)
  const fanRx = useTransform(spread, (s) => `${s * 9}%`)
  const fanLr = useTransform(spread, (s) => -s * 7)
  const fanRr = useTransform(spread, (s) => s * 7)
  const fanY = useTransform(spread, (s) => `${s * 3}%`)
  const pageX = useTransform(spread, (s) => `${s * 7}%`)
  const pageY = useTransform(spread, (s) => `${s * 12}%`)

  if (reduce) return <ProjectVisual project={project} compact className={className} />

  const extra = project.gallery.slice(1, 3)
  const kind = project.preview ? 'preview' : project.slug === 'ember-cafe' ? 'fan' : project.slug === 'ps-hov' ? 'pages' : 'panels'
  const behind: { src: string; style: MotionStyle }[] = []
  const front: { src: string; style: MotionStyle }[] = []
  const sheet = { left: '8%', top: '6%', width: '84%', height: '84%', transformOrigin: '50% 100%' }

  if (kind === 'fan' && extra.length === 2) {
    behind.push({ src: extra[0].src, style: { ...sheet, x: fanLx, y: fanY, rotate: fanLr } }, { src: extra[1].src, style: { ...sheet, x: fanRx, y: fanY, rotate: fanRr } })
  } else if (kind === 'pages' && extra[0]) {
    behind.push({ src: extra[0].src, style: { left: '10%', top: '4%', width: '86%', height: '86%', x: pageX, y: pageY } })
  } else if (kind === 'panels' && extra.length === 2) {
    front.push(
      { src: extra[0].src, style: { right: '-3%', top: '8%', width: '38%', height: '34%', y: drift, scale: grow } },
      { src: extra[1].src, style: { left: '-3%', bottom: '-4%', width: '34%', height: '30%', y: driftFast, scale: grow } },
    )
  }

  const onMove = (ev: React.PointerEvent) => {
    if (ev.pointerType !== 'mouse') return
    const r = ev.currentTarget.getBoundingClientRect()
    tx.set(((ev.clientX - r.left) / r.width) * 2 - 1)
    ty.set(((ev.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => {
    tx.set(0)
    ty.set(0)
    hov.set(0)
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerEnter={() => hov.set(1)} onPointerLeave={onLeave} className="relative [perspective:1400px]">
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
        {behind.map((l, i) => (
          <Shot key={i} src={l.src} style={l.style} className="opacity-75" />
        ))}
        <motion.div style={{ clipPath: clip, rotateX: kind === 'preview' ? lean : 0 }} className="relative z-[1]">
          <motion.div style={{ scale: zoom }}>
            <ProjectVisual project={project} compact className={className} />
          </motion.div>
        </motion.div>
        {front.map((l, i) => (
          <Shot key={i} src={l.src} style={{ ...l.style, zIndex: 2 }} className="hidden sm:block" />
        ))}
      </motion.div>
    </div>
  )
}
