import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { GithubIcon } from './ui/icons'
import { prefersReduced } from '../lib/ring'

interface Body { x: number; y: number; r: number; s: number; pos: number; fly: number; dir: number; vy: number }

const THROW = 0.34 // seconds a thrown card stays on its way out

/** A stack of project cards. Drag or click the top one to throw it to the back; the list and arrows do the same. */
export function ProjectDeck({ projects, colours }: { projects: Project[]; colours: Record<string, CSSProperties> }) {
  const n = projects.length
  const deck = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)
  const bodies = useRef<Body[]>(projects.map((_, i) => ({ x: i * 12, y: i * -14, r: i * 2.2 - 1.2, s: 1 - i * 0.03, pos: i, fly: 0, dir: 1, vy: 0 })))
  const drag = useRef<{ id: number; x: number; y: number; dx: number; dy: number; live: boolean } | null>(null)
  const wake = useRef(() => {})
  const swallow = useRef(false)
  const touched = useRef(false) // once someone plays with the deck, it stops showing itself off

  /** Put card i on top, keeping the order of the rest. */
  const bring = useCallback((i: number) => {
    const by = bodies.current[i].pos
    bodies.current.forEach((b) => { b.pos = (b.pos - by + n) % n; b.fly = 0 })
    setTop(i)
    wake.current()
  }, [n])

  const toss = useCallback((dir: number, vy = 0) => {
    const i = bodies.current.findIndex((b) => b.pos === 0)
    const b = bodies.current[i]
    if (b.fly) return
    if (prefersReduced()) return bring((i + 1) % n)
    Object.assign(b, { fly: THROW, dir, vy })
    wake.current()
  }, [bring, n])

  const back = () => {
    touched.current = true
    const i = bodies.current.findIndex((b) => b.pos === n - 1)
    if (!prefersReduced()) Object.assign(bodies.current[i], { x: -(deck.current!.offsetWidth * 1.05), y: -40, r: -18 })
    bring(i)
  }

  useEffect(() => {
    const el = deck.current!
    const cards = [...el.querySelectorAll<HTMLElement>('.deck-card')]
    const still = prefersReduced()
    let raf = 0, last = 0, visible = false, dealt = still, hint = 0
    // the cards wait below and are dealt onto the pile when the deck scrolls in
    if (!still) bodies.current.forEach((b, i) => { b.y = 460 + i * 50; b.x = i % 2 ? 220 : -220; b.r = i % 2 ? 24 : -24 })

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const w = el.offsetWidth, tight = w < 560 ? 0.55 : 1
      let busy = !!drag.current?.live
      bodies.current.forEach((b) => {
        let x = b.pos * 13 * tight, y = b.pos * -15 * tight, r = b.pos * 2.4 * tight - 1.2, speed = 5 + b.pos * 0.9
        const s = 1 - b.pos * 0.032
        if (b.fly) {
          b.fly -= dt
          x = b.dir * w * 0.95; y = b.vy - 50; r = b.dir * 20; speed = 11
          if (b.fly <= 0) {
            b.fly = 0
            bodies.current.forEach((o) => { o.pos = (o.pos + n - 1) % n })
            setTop(bodies.current.findIndex((o) => o.pos === 0))
          }
          busy = true
        } else if (b.pos === 0 && drag.current?.live) {
          x = drag.current.dx; y = drag.current.dy; r = x * 0.028; speed = 30
        }
        const q = still ? 1 : Math.min(1, dt * speed)
        if (Math.abs(x - b.x) + Math.abs(y - b.y) + Math.abs(r - b.r) > 0.15) busy = true
        b.x += (x - b.x) * q; b.y += (y - b.y) * q; b.r += (r - b.r) * q; b.s += (s - b.s) * q
      })
      paint()
      raf = busy && visible ? requestAnimationFrame(tick) : 0
    }
    const paint = () => bodies.current.forEach((b, i) => {
      cards[i].style.zIndex = String(n - b.pos)
      cards[i].style.transform = `translate3d(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px,0) rotate(${b.r.toFixed(2)}deg) scale(${b.s.toFixed(4)})`
    })
    wake.current = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }
    paint()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (!dealt && e.intersectionRatio > 0.2) {
        dealt = true
        hint = window.setTimeout(() => { if (!touched.current && visible) toss(1) }, 2200) // shows once that cards can be thrown
      }
      if (visible && dealt) wake.current()
    }, { threshold: [0, 0.22] })
    io.observe(el)
    return () => { clearTimeout(hint); cancelAnimationFrame(raf); io.disconnect(); wake.current = () => {} }
  }, [n, toss])

  const down = (e: PointerEvent) => {
    touched.current = true
    if (e.button) return
    swallow.current = false
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, live: false }
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.dx = e.clientX - d.x
    d.dy = e.clientY - d.y
    // capture only once it is really a drag, so the links on the card still work
    if (!d.live && Math.abs(d.dx) > 6) { d.live = true; swallow.current = true; deck.current!.setPointerCapture(d.id); wake.current() }
  }
  const up = (e: PointerEvent) => {
    const d = drag.current
    drag.current = null
    if (!d?.live) return
    if (e.type === 'pointerup' && Math.abs(d.dx) > Math.min(110, deck.current!.offsetWidth * 0.2)) toss(Math.sign(d.dx), d.dy)
    wake.current()
  }

  return (
    <>
      <div
        ref={deck} className="deck" role="group" aria-label="Project cards" data-cursor="Throw it" data-cursor-tone="#c23d1a"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => { if (swallow.current) { e.preventDefault(); e.stopPropagation(); swallow.current = false } }}
        onClick={(e) => { if (!(e.target as Element).closest('a')) toss(1) }}
      >
        {projects.map((p, i) => (
          <article key={p.slug} className="deck-card" style={colours[p.slug]} inert={i !== top} aria-label={p.name}>
            <p className="text-sm font-medium opacity-85">{p.category}</p>
            <h3 className="deck-name">{p.name}</h3>
            <p className="mt-3 max-w-[34em] text-pretty text-base leading-snug sm:text-lg">{p.headline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Link to={`/work/${p.slug}`} className="pill pill-solid" aria-label={`Case study: ${p.name}`}>Case study <ArrowUpRight className="size-4" aria-hidden /></Link>
              {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="pill pill-line" aria-label={`${p.name} code on GitHub`}><GithubIcon className="size-4" /> Code</a>}
            </div>
            <div className="deck-shot"><ProjectVisual project={p} compact className="aspect-[16/10]" /></div>
          </article>
        ))}
      </div>

      <div className="deck-side">
        <ul className="deck-list">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <button type="button" aria-pressed={i === top} onClick={() => { touched.current = true; bring(i) }} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { touched.current = true; bring(i) } }} style={colours[p.slug]}>{p.name}</button>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-2">
          <button type="button" className="deck-arrow" onClick={back} aria-label="Previous project"><ArrowLeft className="size-5" aria-hidden /></button>
          <button type="button" className="deck-arrow" onClick={() => { touched.current = true; toss(1) }} aria-label="Next project"><ArrowRight className="size-5" aria-hidden /></button>
        </div>
      </div>
    </>
  )
}
