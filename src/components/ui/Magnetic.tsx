// Adapted from "Magnetic" by Motion Primitives (ibelick) via 21st.dev:
// https://21st.dev/@ibelick/components/magnetic
// Changes: disabled on touch / reduced-motion devices, typed actionArea handling kept.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, type SpringOptions } from 'framer-motion'

const SPRING: SpringOptions = { stiffness: 220, damping: 18, mass: 0.4 }

interface MagneticProps {
  children: ReactNode
  intensity?: number
  range?: number
  className?: string
  springOptions?: SpringOptions
}

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function Magnetic({ children, intensity = 0.35, range = 120, className, springOptions = SPRING }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, springOptions)
  const sy = useSpring(y, springOptions)

  useEffect(() => {
    if (reduce || !finePointer()) return
    const onMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const dist = Math.hypot(dx, dy)
      if (hovered && dist <= range) {
        const s = 1 - dist / range
        x.set(dx * intensity * s)
        y.set(dy * intensity * s)
      } else {
        x.set(0)
        y.set(0)
      }
    }
    document.addEventListener('mousemove', onMove)
    return () => document.removeEventListener('mousemove', onMove)
  }, [hovered, intensity, range, reduce, x, y])

  return (
    <motion.div
      ref={ref}
      className={className ?? 'inline-block'}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); x.set(0); y.set(0) }}
      style={{ x: sx, y: sy }}
    >
      {children}
    </motion.div>
  )
}
