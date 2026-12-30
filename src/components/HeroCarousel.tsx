import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { cards, MOBILE_CARDS } from '../data/cards'
import { archPose, handoff, clamp01, IDLE, measure, paint, prefersReduced, slot, type Geometry, type Phase } from '../lib/ring'
import { CardFaces } from './intro/CardFaces'

/**
 * Project cards floating in an arch out of the clouds. Each one bobs on its own while the arch
 * turns slowly. It holds while a card is hovered or focused; drag or arrow keys turn it.
 */
export function HeroCarousel({ phase, paused }: { phase: Phase; paused: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [g, setG] = useState<Geometry | null>(null)
  // read by the animation loop without restarting it
  const live = useRef({ phase, paused, target: null as number | null, dragged: false })
  useEffect(() => { live.current.phase = phase; live.current.paused = paused }, [phase, paused])

  useEffect(() => {
    const el = stage.current!
    const items = [...el.querySelectorAll<HTMLElement>('.sky-card')]
    const reduced = prefersReduced()
    const S = live.current
    let geo = measure(cards.length, MOBILE_CARDS)
    let raf = 0, last = 0, spin = handoff.spin, speed = S.paused ? 0 : IDLE, visible = true, dirty = true
    let time = 0, float = 0
    let waited = S.phase !== 'done'
    let drag: { id: number; x: number; from: number; t: number } | null = null
    let held = false
    let px = -1e4, py = -1e4 // mouse, from the middle of the stage
    const lift = items.map(() => 0), turn = items.map(() => 0)

    const resize = () => {
      geo = measure(cards.length, MOBILE_CARDS)
      setG((o) => (o && o.cw === geo.cw && o.n === geo.n ? o : geo))
      dirty = true
    }
    resize()

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(50, last ? now - last : 16)
      last = now
      if (!visible) return
      if (S.phase !== 'done') { waited = true; el.style.visibility = 'hidden'; return }
      if (waited) { waited = false; spin = handoff.spin; dirty = true }
      el.style.visibility = 'visible'

      if (S.target !== null) {
        const d = S.target - spin
        spin = reduced || Math.abs(d) < 0.05 ? S.target : spin + d * Math.min(1, dt / 160)
        if (spin === S.target) S.target = null
        speed = 0
        dirty = true
      } else if (!drag) {
        const goal = S.paused || held || el.contains(document.activeElement) ? 0 : IDLE
        speed += (goal - speed) * Math.min(1, dt / (Math.abs(speed) > 12 ? 900 : 420)) // a flick coasts
        if (Math.abs(speed) > 0.02) { spin += speed * (dt / 1000); dirty = true }
      }
      if (!S.paused && !reduced) {
        time += dt / 1000
        float += (1 - float) * Math.min(1, dt / 1400) // eases in, so the hand-over from the loader is still
        dirty = true
      }
      if (!dirty) return
      dirty = false
      // the card nearest the mouse stands up, comes forward and turns to face it
      const near = Math.hypot(px, py - geo.cy)
      const over = !drag && Math.abs(near - geo.R) < geo.ch * 0.62 ? (Math.atan2(px, geo.cy - py) * 180) / Math.PI : null
      items.forEach((c, i) => {
        if (i >= geo.n) return
        const p = archPose(geo, i, spin, time, float)
        const span = geo.n * geo.step
        const a = ((((slot(geo, i) * geo.step + spin + span / 2) % span) + span) % span) - span / 2
        const off = over === null ? 1 : (over - a) / geo.step
        const hit = Math.abs(off) < 0.52
        const q = reduced ? 1 : Math.min(1, dt / 110)
        lift[i] += ((hit ? 1 : 0) - lift[i]) * q
        turn[i] += ((hit && !reduced ? off * 44 : 0) - turn[i]) * q
        const k = lift[i]
        if (k > 0.002 || Math.abs(turn[i]) > 0.05) {
          const up = geo.ch * 0.1 * k, r = (a * Math.PI) / 180
          p.x += up * Math.sin(r); p.y -= up * Math.cos(r); p.z += 60 * k
          p.c *= 1 - 0.7 * k; p.b = p.b * (1 - clamp01(k)) + turn[i]; p.s *= 1 + 0.12 * k
          dirty = true
        }
        paint(c, p)
      })
    }
    raf = requestAnimationFrame(tick)

    const cardOf = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>('.sky-card') : null)
    const hover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      px = e.clientX - r.left - r.width / 2
      py = e.clientY - r.top - r.height / 2
      dirty = true
    }
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') held = !!cardOf(e.target) }
    const leave = () => { held = false; px = py = -1e4; dirty = true }
    const down = (e: PointerEvent) => {
      if (e.button) return
      S.dragged = false
      S.target = null
      drag = { id: e.pointerId, x: e.clientX, from: e.clientX, t: performance.now() }
    }
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      // capture only once it is really a drag, so a plain click still reaches the card link
      if (!S.dragged && Math.abs(e.clientX - drag.from) > 6) { S.dragged = true; el.setPointerCapture(e.pointerId); el.dataset.drag = '' }
      if (!S.dragged) return
      const now = performance.now()
      const d = ((e.clientX - drag.x) * 57.3) / geo.R
      spin += d
      speed = Math.max(-260, Math.min(260, d / Math.max(0.008, (now - drag.t) / 1000)))
      drag.x = e.clientX
      drag.t = now
      dirty = true
    }
    const up = () => {
      if (drag && performance.now() - drag.t > 90) speed = 0
      drag = null
      delete el.dataset.drag
    }
    const noClick = (e: MouseEvent) => { if (S.dragged) { e.preventDefault(); e.stopPropagation(); S.dragged = false } }
    const bring = (i: number) => {
      const span = geo.n * geo.step
      const at = slot(geo, i) * geo.step + spin
      S.target = spin - ((((at + span / 2) % span) + span) % span - span / 2)
    }
    const focus = (e: FocusEvent) => {
      const c = cardOf(e.target)
      if (c?.matches(':focus-visible')) bring(items.indexOf(c))
    }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      S.target = (S.target ?? spin) + geo.step * (e.key === 'ArrowRight' ? -1 : 1)
    }
    const noDrag = (e: Event) => e.preventDefault()

    const events: [string, EventListener, AddEventListenerOptions?][] = [
      ['pointerover', over as EventListener], ['pointerleave', leave], ['pointerdown', down as EventListener], ['pointermove', hover as EventListener],
      ['pointermove', move as EventListener], ['pointerup', up], ['pointercancel', up], ['dragstart', noDrag],
      ['click', noClick as EventListener, { capture: true }], ['focusin', focus as EventListener], ['keydown', key as EventListener],
    ]
    events.forEach(([n, f, o]) => el.addEventListener(n, f, o))
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([x]) => { visible = x.isIntersecting })
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      events.forEach(([n, f, o]) => el.removeEventListener(n, f, o))
    }
  }, [])

  return (
    <div
      ref={stage}
      data-ring-stage
      className="sky-stage sky-stage-live"
      role="group"
      data-cursor="Drag to spin"
      aria-roledescription="carousel"
      aria-label="Projects. Use the left and right arrow keys to turn."
      style={{ '--cw': `${g?.cw ?? 0}px` } as React.CSSProperties}
    >
      <div className="sky-ring">
        {cards.map((c, i) => {
          // extra pictures of the same project stay clickable but are not extra tab stops
          const extra = cards.findIndex((o) => o.to === c.to) !== i
          return (
            <Link
              key={i}
              to={c.to}
              className="sky-card"
              data-cursor={c.to.startsWith('/work/') ? `Open ${c.name}` : `See ${c.name}`}
              hidden={!!g && i >= g.n}
              aria-label={`${c.name}: ${c.detail}${c.preview ? ' (interface preview)' : ''}`}
              tabIndex={extra ? -1 : undefined}
              aria-hidden={extra || undefined}
            >
              <CardFaces card={c} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
