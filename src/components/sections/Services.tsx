import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/Buttons'

/**
 * Desktop: an index list on the left drives a large detail panel (hover or focus to switch).
 * Mobile: every service renders as its own card — no hidden content behind taps.
 */
export function Services() {
  const [active, setActive] = useState(0)
  const s = services[active]

  return (
    <section id="services" aria-labelledby="services-title" className="px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title={<>What I can build <span className="serif-em text-coral">for your business.</span></>}
          intro="Each service starts with the problem it solves. If you’re not sure which one you need, tell me what’s going wrong and I’ll suggest the simplest fix."
        />

        {/* Desktop */}
        <div className="mt-16 hidden gap-10 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
          <ul role="tablist" aria-label="Services" aria-orientation="vertical" className="border-t border-line">
            {services.map((sv, i) => (
              <li key={sv.title} role="presentation">
                <button
                  role="tab"
                  id={`svc-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="svc-panel"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-5 border-b border-line py-5 text-left"
                >
                  <span className={`font-mono text-xs transition-colors ${active === i ? 'text-coral' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`text-2xl tracking-tight transition-all duration-500 ease-[var(--ease-out-expo)] ${active === i ? 'translate-x-2 text-ivory' : 'text-ivory/45 group-hover:text-ivory/80'}`}>
                    {sv.title}
                  </span>
                  <sv.icon className={`ml-auto size-5 transition-all duration-500 ${active === i ? 'text-coral opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`} className="relative min-h-[30rem] overflow-hidden rounded-[28px] border border-line bg-surface p-10">
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-coral/15 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-full flex-col"
              >
                <s.icon className="size-9 text-coral" aria-hidden="true" />
                <h3 className="mt-6 font-serif text-5xl leading-none">{s.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-ivory/85">{s.what}</p>
                <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">The problem</dt>
                    <dd className="mt-2 leading-relaxed text-muted">{s.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-coral">What you gain</dt>
                    <dd className="mt-2 leading-relaxed text-ivory">{s.gain}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-10">
                  <WhatsAppButton size="md" label={`Ask about ${s.title.toLowerCase()}`} message={`Hi Aarya! I saw your portfolio and I'm interested in ${s.title.toLowerCase()} for my business. Could we discuss a free mockup?`} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & tablet */}
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:hidden">
          {services.map((sv, i) => (
            <Reveal as="li" key={sv.title} delay={(i % 2) * 0.05}>
              <article className="h-full rounded-3xl border border-line bg-surface p-6">
                <div className="flex items-center justify-between">
                  <sv.icon className="size-6 text-coral" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 text-2xl font-medium tracking-tight">{sv.title}</h3>
                <p className="mt-2 leading-relaxed text-ivory/85">{sv.what}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted"><span className="text-ivory/60">Problem: </span>{sv.problem}</p>
                <p className="mt-2 text-sm leading-relaxed text-ivory"><span className="text-coral">You gain: </span>{sv.gain}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
