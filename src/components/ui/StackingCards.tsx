// Adapted from "Stacking Cards" by Khoa Phan (fancycomponents.dev) via 21st.dev:
// https://21st.dev/@danielpetho/components/stacking-cards
// Changes: no Next.js / cn dependency, typed for this project, reduced-motion aware.
import { createContext, useContext, useRef, type HTMLAttributes, type PropsWithChildren } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface Ctx { progress: MotionValue<number>; scaleMultiplier: number; totalCards: number }
const StackingCardsContext = createContext<Ctx | null>(null)

interface StackingCardsProps extends PropsWithChildren, HTMLAttributes<HTMLDivElement> {
  totalCards: number
  scaleMultiplier?: number
}

export default function StackingCards({ children, totalCards, scaleMultiplier = 0.03, ...props }: StackingCardsProps) {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start start', 'end end'] })
  return (
    <StackingCardsContext.Provider value={{ progress: scrollYProgress, scaleMultiplier, totalCards }}>
      <div ref={targetRef} {...props}>{children}</div>
    </StackingCardsContext.Provider>
  )
}

interface ItemProps extends PropsWithChildren, HTMLAttributes<HTMLDivElement> {
  index: number
  topPosition?: string
}

export function StackingCardItem({ index, topPosition, className = '', children, ...props }: ItemProps) {
  const ctx = useContext(StackingCardsContext)
  if (!ctx) throw new Error('StackingCardItem must be used within StackingCards')
  const reduce = useReducedMotion()
  const isDesktop = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  const { progress, scaleMultiplier, totalCards } = ctx
  const scaleTo = 1 - (totalCards - index) * scaleMultiplier
  const scale = useTransform(progress, [index * (1 / totalCards), 1], [1, scaleTo])
  const top = topPosition ?? `calc(5.5rem + ${index * 14}px)`
  return (
    <div className={`lg:sticky lg:top-0 ${className}`} {...props}>
      <motion.div className="relative origin-top" style={{ top: isDesktop ? top : 0, scale: reduce || !isDesktop ? 1 : scale }}>
        {children}
      </motion.div>
    </div>
  )
}
