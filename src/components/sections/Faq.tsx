import { useState } from 'react'
import { faqs } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

/** Uses the transitions.dev "Accordion expand" recipe (grid-rows 0fr↔1fr, chevron flip). */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title={<>Questions <span className="serif-em text-coral">business owners ask.</span></>} />
        <Reveal>
          <ul className="border-t border-line">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <li key={f.q} className="t-acc border-b border-line" data-open={isOpen}>
                  <h3>
                    <button
                      className="t-acc-head flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-tight sm:text-xl"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      id={`faq-q-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      {f.q}
                      <span className="t-acc-chevron grid size-9 shrink-0 place-items-center rounded-full border border-line">
                        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 6.5L8 10.5L12 6.5" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div className="t-acc-panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <div className="t-acc-panel-inner">
                      <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
