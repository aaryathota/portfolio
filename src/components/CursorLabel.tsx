import { useEffect, useRef } from 'react'
import { prefersReduced } from '../lib/ring'

/**
 * A small label that trails the mouse and says what the thing under it does.
 * Put data-cursor="Drag to spin" on any element. Links and buttons without one hide it.
 * Idea from 21st.dev "Cursor" by @skyleen77. Mouse only; nothing depends on it.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const el = ref.current!
    const still = prefersReduced()
    let raf = 0, last = 0, x = 0, y = 0, k = 0, tx = 0, ty = 0, on = false

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const q = still ? 1 : Math.min(1, dt * 14)
      x += (tx - x) * q
      y += (ty - y) * q
      k += ((on ? 1 : 0) - k) * (still ? 1 : Math.min(1, dt * 11))
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(0.5 + k * 0.5).toFixed(3)})`
      el.style.opacity = k.toFixed(2)
      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 || Math.abs((on ? 1 : 0) - k) > 0.01
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }
    const read = (target: EventTarget | null) => {
      const hit = target instanceof Element ? target.closest<HTMLElement>('[data-cursor], a, button') : null
      const text = hit?.dataset.cursor
      on = !!text
      if (text && el.textContent !== text) el.textContent = text
      el.style.background = hit?.dataset.cursorTone ?? ''
    }
    const move = (e: PointerEvent) => {
      // keep the label on screen near the right and bottom edges
      tx = Math.min(e.clientX + 20, innerWidth - el.offsetWidth - 8)
      ty = Math.min(e.clientY + 22, innerHeight - el.offsetHeight - 8)
      if (k < 0.02) { x = tx; y = ty }
      read(e.target)
      wake()
    }
    const out = () => { on = false; wake() }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    addEventListener('scroll', out, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', out)
      removeEventListener('scroll', out)
    }
  }, [])
  return <div ref={ref} className="cursor-label" aria-hidden="true" />
}
