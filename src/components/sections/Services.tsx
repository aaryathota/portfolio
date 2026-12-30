import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services, type Service } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/Buttons'

const TINTS = [['#2f4fc4', '#fff6e4'], ['#ff8a68', '#1c1738'], ['#ffc83d', '#1c1738'], ['#6a55d9', '#ffffff'], ['#b5e6d4', '#0c3a37'], ['#f6b8d0', '#1c1738'], ['#1c1738', '#fff6e4']]
const tint = (i: number) => ({ background: TINTS[i][0], color: TINTS[i][1] })

function Detail({ s }: { s: Service }) {
  return (
    <>
      <p className="text-xl leading-snug sm:text-2xl">{s.what}</p>
      <dl className="mt-7 grid gap-5 sm:grid-cols-2 sm:gap-8">
        <div><dt className="text-sm font-medium">The problem</dt><dd className="mt-1.5 leading-relaxed opacity-90">{s.problem}</dd></div>
        <div><dt className="text-sm font-medium">What you gain</dt><dd className="mt-1.5 leading-relaxed">{s.gain}</dd></div>
      </dl>
    </>
  )
}

/** Desktop: a list drives one large coloured panel. Phones: every service is its own card, nothing hidden. */
export function Services() {
  const [active, setActive] = useState(0)
  const s = services[active]
  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    document.getElementById(`svc-tab-${(active + d + services.length) % services.length}`)?.focus()
  }

  return (
    <section id="services" aria-labelledby="services-title" className="sect">
      <div className="wrap">
        <SectionHeading
          id="services-title"
          title={<>What I can build <span className="tint">for your business.</span></>}
          intro="Not sure which one you need? Tell me what’s going wrong and I’ll suggest the simplest fix."
        />

        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          <div role="tablist" aria-label="Services" aria-orientation="vertical" className="border-b border-line" onKeyDown={onKey}>
            {services.map((sv, i) => (
              <button
                key={sv.title} role="tab" id={`svc-tab-${i}`} aria-selected={active === i} aria-controls="svc-panel" tabIndex={active === i ? 0 : -1}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                className="svc-tab" style={{ '--dot': TINTS[i][0] } as CSSProperties}
              >{sv.title}</button>
            ))}
          </div>
          <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`} className="relative overflow-hidden rounded-[36px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active} style={tint(active)}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ opacity: 0.999 }}
                transition={{ duration: 0.6, ease: [0.65, 0, 0.076, 1] }}
                className="absolute inset-0 flex flex-col p-10"
              >
                <s.icon className="mb-auto size-14" strokeWidth={1.25} aria-hidden="true" />
                <Detail s={s} />
                <div className="mt-8">
                  <WhatsAppButton size="md" label="Ask about this" message={`Hi Aarya! I saw your portfolio and I'm interested in ${s.title.toLowerCase()} for my business. Could we discuss a free mockup?`} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:hidden">
          {services.map((sv, i) => (
            <Reveal as="li" key={sv.title}>
              <article className="svc-card h-full rounded-[28px] p-6" style={tint(i)}>
                <sv.icon className="size-9" strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mb-3 mt-8 font-display text-3xl leading-none">{sv.title}</h3>
                <Detail s={sv} />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
