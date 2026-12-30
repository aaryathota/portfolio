import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { Reveal } from './Reveal'
import { prefersReduced } from '../../lib/ring'

gsap.registerPlugin(SplitText)

/**
 * A heading whose lines are painted on by a sweep of colour, once, as it scrolls in.
 * Adapted from 21st.dev "Text Reveal Block" by @soralabs.
 */
export function WipeHeading({ id, children, className = 'big' }: { id?: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (prefersReduced()) return
    let split: SplitText | undefined, tl: gsap.core.Timeline | undefined
    el.style.visibility = 'hidden'
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      split = SplitText.create(el, { type: 'lines', linesClass: 'wipe-line' })
      tl = gsap.timeline({ onComplete: () => split?.revert() }) // plain text again, so it re-wraps on resize
      split.lines.forEach((line, i) => {
        const text = document.createElement('span')
        text.style.opacity = '0'
        text.append(...line.childNodes)
        const block = document.createElement('span')
        block.className = 'wipe-block'
        line.append(text, block)
        tl!.to(block, { scaleX: 1, duration: 0.55, ease: 'power4.inOut' }, i * 0.13)
          .set(text, { opacity: 1 })
          .set(block, { transformOrigin: '100% 50%' })
          .to(block, { scaleX: 0, duration: 0.55, ease: 'power4.inOut' })
      })
      el.style.visibility = ''
    }, { rootMargin: '0px 0px -12% 0px' })
    void document.fonts.ready.then(() => io.observe(el))
    return () => { io.disconnect(); tl?.kill(); split?.revert(); el.style.visibility = '' }
  }, [])
  return <h2 ref={ref} id={id} className={className}>{children}</h2>
}

interface Props { id?: string; title: ReactNode; intro?: string; className?: string }

/** Section opening: heading on the left, the short intro beside it on wide screens. */
export function SectionHeading({ id, title, intro, className = '' }: Props) {
  return (
    <div className={`grid items-end gap-x-16 gap-y-6 ${intro ? 'lg:grid-cols-[1.7fr_1fr]' : ''} ${className}`}>
      <WipeHeading id={id}>{title}</WipeHeading>
      {intro && <Reveal delay={0.12}><p className="max-w-md text-pretty text-lg leading-relaxed text-muted lg:pb-2">{intro}</p></Reveal>}
    </div>
  )
}
