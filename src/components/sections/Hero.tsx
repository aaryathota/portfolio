import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowDown, MapPin } from 'lucide-react'
import { site } from '../../config/site'
import { asset } from '../../lib/asset'
import { WhatsAppButton } from '../ui/Buttons'
import { TiltCard } from '../ui/TiltCard'
import { LearnChevron } from '../ui/icons'
import { scrollToId } from '../../lib/scroll'

const lines = [
  <>I build websites</>,
  <>that turn visitors</>,
  <>into <span className="serif-em text-coral">customers.</span></>,
]

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.set('[data-line] > span', { yPercent: 110, rotate: 2 })
      gsap.set('[data-fade]', { opacity: 0, y: 18 })
      gsap.set('[data-portrait]', { clipPath: 'inset(100% 0% 0% 0% round 28px)' })
      gsap.set('[data-chip]', { opacity: 0, scale: 0.8 })
    }, el)
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    const el = root.current
    if (!el || !ready) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.to('[data-line] > span', { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.11 })
        .to('[data-portrait]', { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.inOut' }, 0.05)
        .to('[data-fade]', { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.45)
        .to('[data-chip]', { opacity: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: 'back.out(1.6)' }, 0.9)

      // Gentle parallax on the portrait while scrolling out of the hero.
      gsap.to('[data-parallax]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, el)
    return () => ctx.revert()
  }, [ready])

  // Cursor-following light (desktop only; CSS variables, no re-renders).
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !root.current) return
    const r = root.current.getBoundingClientRect()
    root.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    root.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section
      ref={root}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:min-h-[100svh] lg:pb-16"
    >
      {/* Background lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-drift absolute -right-[20%] -top-[30%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(closest-side,rgb(255_106_61/0.35),transparent)] blur-2xl" />
        <div className="glow-drift absolute -left-[25%] bottom-[-35%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,rgb(63_184_175/0.16),transparent)] blur-2xl [animation-delay:-9s]" />
        <div className="absolute inset-0 hidden bg-[radial-gradient(500px_circle_at_var(--mx,70%)_var(--my,30%),rgb(243_238_228/0.06),transparent_60%)] md:block" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(243_238_228/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(243_238_228/0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_0.75fr] lg:gap-14">
        <div>
          <div data-fade className="mb-7 flex flex-wrap items-center gap-2.5">
            {site.available && (
              <span className="inline-flex items-center gap-2 rounded-full border border-wa/30 bg-wa/10 py-1.5 pl-2.5 pr-3.5 text-[13px] text-ivory">
                <span className="pulse-dot relative size-2 rounded-full bg-wa text-wa" />
                Taking on new projects
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line py-1.5 pl-2.5 pr-3.5 text-[13px] text-muted">
              <MapPin className="size-3.5" aria-hidden="true" />
              {site.location}
            </span>
          </div>

          <h1 id="hero-title" className="text-[clamp(2.75rem,8.4vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            {lines.map((l, i) => (
              <span key={i} data-line className="line-mask lg:whitespace-nowrap">
                <span>{l}</span>
              </span>
            ))}
          </h1>

          <p data-fade className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
            Custom websites, web apps and AI tools for businesses that want more enquiries — not just a nicer homepage.
            Designed and built end-to-end by <span className="text-ivory">{site.name}</span>.
          </p>

          <div data-fade className="mt-9 flex flex-wrap items-center gap-3">
            <WhatsAppButton />
            <button
              onClick={() => scrollToId('work')}
              className="t-learn group inline-flex h-14 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-ivory underline-offset-4 hover:underline"
            >
              Explore my work <LearnChevron />
            </button>
          </div>
          <p data-fade className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Free homepage mockup in {site.mockupTurnaround} · No obligation
          </p>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div data-parallax>
            <TiltCard max={8} cardClassName="!rounded-[28px]">
              <div data-portrait className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-surface">
                <img
                  src={asset('img/aarya-portrait.webp')}
                  srcSet={`${asset('img/aarya-portrait-sm.webp')} 440w, ${asset('img/aarya-portrait.webp')} 880w`}
                  sizes="(min-width: 1024px) 400px, 88vw"
                  alt="Aarya Thota, freelance web developer, seated in a white shirt"
                  width={880}
                  height={1085}
                  fetchPriority="high"
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                  <div>
                    <p className="font-serif text-3xl italic leading-none">Aarya Thota</p>
                    <p className="mt-1.5 text-sm text-ivory/75">Web developer · Mumbai</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          <div data-chip className="absolute -left-4 top-10 hidden rounded-2xl border border-line bg-ink/80 px-4 py-3 shadow-2xl backdrop-blur-md sm:block lg:-left-14">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">From idea to launch</p>
            <p className="mt-1 text-sm">Design → Build → Deploy</p>
          </div>
          <div data-chip className="absolute -right-3 bottom-24 hidden rounded-2xl border border-line bg-ink/80 px-4 py-3 shadow-2xl backdrop-blur-md sm:block lg:-right-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Delivered for</p>
            <p className="mt-1 text-sm">A U.S. law firm 🇺🇸</p>
          </div>
        </div>
      </div>

      <button
        data-fade
        onClick={() => scrollToId('work')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted lg:flex"
        aria-label="Scroll to selected work"
      >
        <span className="font-mono uppercase tracking-[0.2em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ivory" />
        </span>
        <ArrowDown className="sr-only" />
      </button>
    </section>
  )
}
