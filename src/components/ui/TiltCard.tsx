// React wrapper for the transitions.dev "Card hover tilt" recipe (src/transitions/card-tilt.md).
// The outer .t-tilt never transforms (stable hit area); the inner .t-tilt-card rotates.
import { useRef, type ReactNode, type PointerEvent } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  cardClassName?: string
  max?: number
}

export function TiltCard({ children, className = '', cardClassName = '', max = 10 }: TiltCardProps) {
  const wrap = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)

  const reset = () => {
    wrap.current?.classList.remove('is-hover')
    const c = card.current
    if (!c) return
    c.classList.remove('is-tilting')
    c.style.setProperty('--tilt-rx', '0deg')
    c.style.setProperty('--tilt-ry', '0deg')
  }

  const track = (e: PointerEvent<HTMLDivElement>) => {
    // Pointer-only: touch scrolls the page normally instead of tilting.
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const w = wrap.current, c = card.current
    if (!w || !c) return
    const r = w.getBoundingClientRect()
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
    w.classList.add('is-hover')
    c.classList.add('is-tilting')
    c.style.setProperty('--tilt-ry', `${((px - 0.5) * max).toFixed(2)}deg`)
    c.style.setProperty('--tilt-rx', `${((0.5 - py) * max).toFixed(2)}deg`)
    c.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`)
    c.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`)
  }

  return (
    // touch-action is restored so mobile users can scroll over the card.
    <div ref={wrap} className={`t-tilt ${className}`} style={{ touchAction: 'auto' }} onPointerMove={track} onPointerLeave={reset}>
      <div ref={card} className={`t-tilt-card ${cardClassName}`}>
        {children}
        <div className="t-tilt-glare" />
      </div>
    </div>
  )
}
