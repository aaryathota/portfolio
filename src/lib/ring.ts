/* Shared maths for the loader and the hero arch. Every card sits on one big upright wheel:
   the loader shows the whole wheel, the hero shows only its top rising out of the clouds. */

export type Phase = 'loading' | 'reveal' | 'done'

export interface Pose { x: number; y: number; z: number; b: number; c: number; s: number; o: number }

export interface Geometry {
  /** Viewport. */
  w: number
  h: number
  /** The sky panel on the page. */
  panel: { left: number; top: number; w: number; h: number }
  /** Number of cards. */
  n: number
  /** Card width and height at scale 1. */
  cw: number
  ch: number
  /** Wheel radius, angle between cards, and the wheel's centre below the middle of the panel. */
  R: number
  step: number
  cy: number
}

export const IDLE = 2.6 // idle turn, degrees per second

/** Where the loader left the wheel; the hero carries on from here. */
export const handoff = { spin: 0 }

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t) }
export const easeOut = (v: number) => 1 - (1 - clamp01(v)) ** 4
export const easeInOut = (v: number) => { const t = clamp01(v); return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2 }
export const sin = (deg: number) => Math.sin((deg * Math.PI) / 180)
export const cos = (deg: number) => Math.cos((deg * Math.PI) / 180)

/** Sizes everything from the hero's sky panel, marked with [data-ring-stage]. */
export function measure(total: number, mobileCount: number): Geometry {
  const w = document.documentElement.clientWidth
  const h = window.innerHeight
  let left = 0, top = 0
  const el = document.querySelector<HTMLElement>('[data-ring-stage]')
  for (let p: HTMLElement | null = el; p; p = p.offsetParent as HTMLElement | null) { left += p.offsetLeft; top += p.offsetTop }
  const panel = { left, top, w: el?.offsetWidth || w, h: el?.offsetHeight || h }
  const small = w < 720
  const n = small ? Math.min(mobileCount, total) : total
  const cw = small ? Math.min(panel.w * 0.27, panel.h * 0.28) : Math.min(panel.w * 0.098, panel.h * 0.27)
  const ch = cw * 1.6
  // cards touch-close along the inner edge, and the ends of the row fall below the clouds
  const R = small ? Math.max(panel.w * 0.66, cw * 2.5) : panel.w * 0.52
  const step = (((cw * 1.06) / (R - ch / 2)) * 180) / Math.PI
  const crown = Math.max(ch / 2 + 18, panel.h * (small ? 0.27 : 0.29)) // centre of the top card, from the panel's top
  return { w, h, panel, n, cw, ch, R, step, cy: crown + R - panel.h / 2 }
}

/** Slot of card i, counted from the middle of the row. */
export const slot = (g: Geometry, i: number) => i - (g.n - 1) / 2

/** A resting card on the hero arch. `t` is seconds, `float` 0 → 1 how much it bobs. */
export function archPose(g: Geometry, i: number, spin: number, t = 0, float = 0): Pose {
  const span = g.n * g.step
  const a = ((((slot(g, i) * g.step + spin + span / 2) % span) + span) % span) - span / 2
  const bob = Math.sin(t * 0.9 + i * 1.7) * g.ch * 0.032 * float
  const r = g.R + bob
  return {
    x: r * sin(a),
    y: g.cy - r * cos(a),
    z: 0,
    b: Math.sin(t * 0.6 + i * 2.3) * 7 * float,
    c: a + Math.sin(t * 0.7 + i * 1.1) * 0.9 * float,
    s: 1,
    o: smooth((span / 2 - Math.abs(a)) / (g.step * 0.4)), // the ends swap sides out of sight
  }
}

export const blend = (p: Pose, q: Pose, t: number): Pose => ({
  x: mix(p.x, q.x, t), y: mix(p.y, q.y, t), z: mix(p.z, q.z, t),
  b: mix(p.b, q.b, t), c: mix(p.c, q.c, t), s: mix(p.s, q.s, t), o: mix(p.o, q.o, t),
})

/** Writes a pose to a card. Opacity goes to the two faces: on the card itself it would flatten the 3D. */
export function paint(el: HTMLElement, p: Pose) {
  el.style.transform =
    `translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,${p.z.toFixed(2)}px) ` +
    `rotateZ(${p.c.toFixed(2)}deg) rotateY(${p.b.toFixed(2)}deg) scale(${p.s.toFixed(4)})`
  const o = p.o < 0.02 ? '0' : p.o.toFixed(2)
  if (el.dataset.o !== o) {
    el.dataset.o = o
    el.style.visibility = o === '0' ? 'hidden' : 'visible'
    for (const face of el.children) (face as HTMLElement).style.opacity = o
  }
}

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
