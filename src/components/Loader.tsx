import { useEffect, useRef, useState } from 'react'
import { cards, MOBILE_CARDS } from '../data/cards'
import {
  archPose, blend, clamp01, cos, easeInOut, easeOut, handoff, IDLE, measure, mix, paint, prefersReduced, sin, slot, smooth,
  type Geometry, type Pose,
} from '../lib/ring'
import { CardFaces } from './intro/CardFaces'

const LOAD = 2350 // 0 → 100 %
const EXIT = 1350 // camera move after 100 %
const TURN = 330 // degrees the wheel turns before it settles as the hero arch
const LAND = 0.075 // when the deck hits the ground, as a share of LOAD
const SEEN = 'intro-seen'

interface LoaderProps {
  /** The camera starts moving in: show the page underneath. */
  onReveal: () => void
  /** The loader has gone. */
  onDone: () => void
}

/** Deck slams down → bursts at the viewer → fan → wheel swinging upright → the wheel opens out until only its top is in view: the hero arch.
    t = 0 → 1 over LOAD, e = 0 → 1 over the camera move (eased), spin = where the hero takes over. */
function pose(g: Geometry, i: number, t: number, e: number, turn: number): Pose {
  const u = slot(g, i)
  const Rw = Math.min(g.w * 0.36, g.h * 0.32)
  const sw = ((2 * Math.PI * (Rw - g.ch * 0.2)) / (g.n * g.cw * 1.12)) * 0.96
  const s = Math.min(sw, 1.15)
  const fall = clamp01((t - i * 0.0015) / LAND) ** 2
  const settle = clamp01((t - LAND) / 0.06)
  const hop = Math.sin(Math.PI * settle) * (1 - settle) * (10 + i * 5) // the cards jump apart as they land
  const deck: Pose = { x: u * 0.7, y: g.h / 2 - g.ch * s * 0.62 - i * 1.4 - (1 - fall) * g.h * 1.15 - hop, z: i, b: 540, c: ((i * 7) % 5) - 2, s: s * 1.2, o: 1 }
  const fanR = Math.min(g.w * 0.42, g.h * 0.46)
  const open = smooth((t - 0.16) / 0.36) // the fan keeps opening for as long as it is up
  const phi = (u / g.n) * mix(84, 138, open)
  // and a wave runs through it: each card jumps out of the row and drops back
  const wave = Math.sin(Math.PI * clamp01((t - 0.34 - (i / g.n) * 0.13) / 0.12))
  const out = fanR + wave * g.ch * s * 0.42
  const fan: Pose = { x: out * sin(phi), y: g.h * 0.24 - out * cos(phi), z: i, b: 0, c: phi, s: s * (1.06 + wave * 0.12), o: 1 }

  const rise = easeInOut((t - 0.5) / 0.4)
  const a = u * mix(360 / g.n, g.step, e) + turn
  const r = mix(Rw, g.R, e)
  const home = g.panel.top + g.panel.h / 2 + g.cy - g.h / 2 // the arch's centre, from the middle of the screen
  // the wheel starts lying almost flat, its near edge close to the viewer, and swings upright
  const tilt = 68 * (1 - easeInOut((t - 0.56) / 0.42))
  const wy = -r * cos(a)
  const wheel: Pose = {
    x: r * sin(a) + mix(0, g.panel.left + g.panel.w / 2 - g.w / 2, e),
    y: mix(mix(g.h * 0.34, 0, rise), home, e) + wy * cos(tilt),
    z: wy * sin(tilt) * 1.5, b: 0, c: a, s: mix(s, 1, e),
    o: mix(1, archPose(g, i, turn).o, smooth((e - 0.6) / 0.4)),
  }
  const fly = easeOut((t - 0.14 - i * (0.12 / g.n)) / 0.27)
  const p = blend(blend(deck, fan, fly), wheel, easeInOut((t - 0.5 - i * (0.05 / g.n)) / 0.28))
  p.y -= Math.sin(Math.PI * fly) * g.h * 0.05
  p.z += Math.sin(Math.PI * fly) * 560 // burst towards the viewer
  p.z += Math.sin(Math.PI * e) * 380 // and the camera pushes through on the way out
  return p
}

/**
 * Opening animation, once per visit. Plain CSS 3D: one requestAnimationFrame loop.
 * Click, Esc, Enter or Space skips. Reduced motion never sees it.
 */
export function Loader({ onReveal, onDone }: LoaderProps) {
  const [show, setShow] = useState(() => !prefersReduced() && (import.meta.env.DEV || !sessionStorage.getItem(SEEN))) // local preview: every refresh
  const [g, setG] = useState<Geometry | null>(null)
  const root = useRef<HTMLDivElement>(null)
  const skip = useRef(false)

  useEffect(() => {
    if (!show) { onReveal(); onDone(); return }
    const el = root.current!
    const pick = (name: string) => el.querySelector<HTMLElement>(`[data-l="${name}"]`)!
    const items = [...el.querySelectorAll<HTMLElement>('.sky-card')]
    const count = pick('count'), tally = count.parentElement!, scene = pick('scene'), panel = pick('panel'), sky = pick('sky'), night = pick('night'), flash = pick('flash'), front = pick('front'), ui = pick('ui')

    let geo = measure(cards.length, MOBILE_CARDS)
    setG(geo)
    let raf = 0, last = 0, load = 0, exit = 0, hold = 0, revealed = false, ended = false
    skip.current = false
    handoff.spin = 0

    /** The loader's sky and clouds are the hero panel's own, moved out to fill the screen. */
    const place = () => {
      const p = geo.panel
      panel.style.cssText = `left:${p.left}px;top:${p.top}px;width:${p.w}px;height:${p.h}px`
    }
    const finish = () => {
      if (ended) return
      ended = true
      cancelAnimationFrame(raf)
      sessionStorage.setItem(SEEN, '1')
      if (!revealed) onReveal()
      onDone()
      setShow(false)
    }

    const draw = () => {
      const t = clamp01(load / LOAD), e = easeInOut(exit / EXIT), p = geo.panel
      const done = (load + exit) / (LOAD + EXIT)
      const turn = -TURN * (1 - clamp01(done)) ** 1.6 + handoff.spin
      items.forEach((c, i) => { if (i < geo.n) paint(c, pose(geo, i, t, e, turn)) })
      const text = String(Math.round(t * 100))
      if (count.textContent !== text) count.textContent = text

      const out = 1 - e
      const push = 1 + Math.sin(Math.PI * e) * 0.3
      const k = mix(1, Math.max(geo.w / p.w, geo.h / p.h) * 1.03, out) * push
      const dx = (geo.w / 2 - p.left - p.w / 2) * out, dy = (geo.h / 2 - p.top - p.h / 2) * out
      sky.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k.toFixed(4)})`
      // the cloud bank rolls up from below as the cards lift off
      const bank = smooth((t - 0.42) / 0.42)
      const drop = (geo.h - p.top - p.h) * out + (1 - bank) * geo.h * 0.3
      front.style.transform = `translate3d(${dx.toFixed(1)}px,${drop.toFixed(1)}px,0) scale(${(mix(1, (geo.w / p.w) * 1.04, out) * push).toFixed(4)})`
      scene.style.clipPath = exit
        ? `inset(${(p.top * e).toFixed(1)}px ${((geo.w - p.left - p.w) * e).toFixed(1)}px ${((geo.h - p.top - p.h) * e).toFixed(1)}px ${(p.left * e).toFixed(1)}px round ${(28 * e).toFixed(1)}px)`
        : ''
      // lights down at the start, sunrise while the wheel comes up
      const dark = smooth(t / 0.05) * (1 - smooth((t - 0.44) / 0.36))
      night.style.opacity = dark.toFixed(3)
      ui.style.color = `color-mix(in oklab, #fff6e4 ${Math.round(smooth((dark - 0.82) / 0.14) * 100)}%, #1c1738)`
      const x = exit / EXIT
      flash.style.opacity = (x < 0.1 ? x * 8 : 0.8 * (1 - smooth((x - 0.1) / 0.38))).toFixed(3)
      // two knocks: the deck landing, and 100 %
      const since = Math.min(t > LAND ? (t - LAND) * LOAD : 1e4, exit ? exit : 1e4)
      const knock = 11 * Math.exp(-since / 90) * Math.sin(since / 13)
      scene.style.transform = Math.abs(knock) > 0.1 ? `translate3d(${(knock * 0.35).toFixed(1)}px,${knock.toFixed(1)}px,0)` : ''
      const beat = exit ? Math.exp(-exit / 160) * 0.16 : 0
      tally.style.transform = `scale(${(0.72 + t * 0.28 + beat).toFixed(4)})`
      ui.style.opacity = (1 - smooth(exit / EXIT / 0.4)).toFixed(3)
    }

    const tick = (now: number) => {
      const dt = Math.min(50, last ? now - last : 16)
      last = now
      if (load < LOAD) load += dt * (skip.current ? 7 : 1)
      else {
        if (!revealed) {
          revealed = true
          geo = measure(cards.length, MOBILE_CARDS) // fonts have settled; land exactly on the hero arch
          setG(geo)
          place()
          onReveal()
        }
        exit += dt * (skip.current ? 1.5 : 1)
        if (exit > EXIT * 0.7) handoff.spin += IDLE * smooth((exit / EXIT - 0.7) / 0.3) * (dt / 1000)
      }
      draw()
      if (exit >= EXIT) {
        // hand over, then stay two frames so the hero's own cards are painted before these go
        if (!hold) onDone()
        if (++hold > 3) { finish(); return }
      }
      raf = requestAnimationFrame(tick)
    }
    place()
    draw()

    // start once the pictures are decoded, but never wait long for a slow one
    const decoded = Promise.all([...el.querySelectorAll('img')].map((i) => i.decode().catch(() => undefined)))
    void Promise.race([decoded, new Promise((r) => setTimeout(r, 900))]).then(() => {
      // then wait for the page's own start-up work to finish, so the first frames are smooth
      const giveUp = performance.now() + 1500
      let prev = performance.now(), calm = 0
      const settle = (now: number) => {
        calm = now - prev < 34 ? calm + 1 : 0
        prev = now
        raf = requestAnimationFrame(calm > 5 || now > giveUp ? tick : settle)
      }
      if (!ended) raf = requestAnimationFrame(settle)
    })
    const failsafe = setTimeout(finish, 8000) // e.g. a background tab, where animation frames stop

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') { e.preventDefault(); el.querySelector('button')?.focus() } // the page is still covered
      if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); skip.current = true }
    }
    const still = (e: Event) => { e.preventDefault(); e.stopPropagation() }
    window.addEventListener('keydown', onKey)
    el.addEventListener('wheel', still, { passive: false })
    el.addEventListener('touchmove', still, { passive: false })
    return () => {
      ended = true
      cancelAnimationFrame(raf)
      clearTimeout(failsafe)
      window.removeEventListener('keydown', onKey)
      el.removeEventListener('wheel', still)
      el.removeEventListener('touchmove', still)
    }
  }, [show, onReveal, onDone])

  if (!show) return null
  return (
    <div ref={root} className="sky-loader" role="status" aria-label="Loading Aarya Thota’s portfolio" onClick={() => { skip.current = true }}>
      <div data-l="scene" className="sky-scene" aria-hidden="true">
        <div data-l="panel" className="sky-loader-panel">
          <div data-l="sky" className="sky-bg" />
        </div>
        <div data-l="night" className="sky-night" />
        <div className="sky-stage" style={{ '--cw': `${g?.cw ?? 0}px` } as React.CSSProperties}>
          <div className="sky-ring">
            {cards.map((c, i) => (
              <div key={i} className="sky-card" hidden={!!g && i >= g.n}><CardFaces card={c} /></div>
            ))}
          </div>
        </div>
        <div className="sky-loader-panel" style={g ? { left: g.panel.left, top: g.panel.top, width: g.panel.w, height: g.panel.h } : undefined}>
          <div data-l="front" className="sky-cloud" />
        </div>
        <div data-l="flash" className="sky-flash" />
      </div>
      <div data-l="ui" className="sky-loader-ui">
        <button type="button">Skip intro</button>
        <p aria-hidden="true" className="sky-count"><span data-l="count">0</span>%</p>
      </div>
    </div>
  )
}
