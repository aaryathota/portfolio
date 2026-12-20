import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { steps } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

/** Four steps; a coral progress line draws across as the section scrolls into view (GSAP scrub). */
export function Process() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-progress]', { scaleX: 0, scaleY: 0 }, {
        scaleX: 1, scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
      })
      gsap.from('[data-step]', {
        opacity: 0, y: 40, duration: 1, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: '[data-steps]', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="process" aria-labelledby="process-title" className="relative px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title={<>From first message to launch, <span className="serif-em text-coral">in four steps.</span></>}
          intro="You see your design before you commit to anything. That’s the point of the free mockup."
        />
        <div data-steps className="relative mt-16">
          {/* track: vertical on mobile, horizontal on desktop */}
          <div aria-hidden="true" className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-line lg:left-0 lg:right-0 lg:top-[19px] lg:h-px lg:w-full">
            <div data-progress className="size-full origin-top bg-coral lg:origin-left" />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li data-step key={s.step} className="relative pl-14 lg:pl-0 lg:pt-14">
                <span className={`absolute left-0 top-0 grid size-10 place-items-center rounded-full border font-mono text-xs ${i === 1 ? 'border-coral bg-coral text-ink' : 'border-line bg-ink text-ivory'}`}>
                  {s.step}
                </span>
                <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                {i === 1 && <p className="t-shimmer mt-3 font-mono text-xs uppercase tracking-[0.14em]" data-text="Free · no obligation">Free · no obligation</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
