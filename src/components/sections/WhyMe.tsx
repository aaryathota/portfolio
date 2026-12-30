import type { CSSProperties } from 'react'
import { reasons } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const approach = [
  { title: 'Goal before pixels', body: 'Who is this for, and what should they do next? Every layout decision answers to that.' },
  { title: 'Design, then code', body: 'I design the key screens first, so we agree on the experience before anything is built.' },
  { title: 'Own the whole stack', body: 'Front end, back end, database and deployment in one pair of hands: fewer hand-offs, fewer surprises.' },
  { title: 'Motion with a reason', body: 'Animation should explain, guide or delight. It never blocks the content, and it respects reduced-motion settings.' },
  { title: 'Fast on a real phone', body: 'Optimised images, lean bundles and Lighthouse checks on mobile, not just on a fast laptop.' },
  { title: 'Always building', body: 'AI agents, a voice assistant and fraud detection began as my own experiments. Side projects are how I stay sharp.' },
]

const sides = [
  { tab: 'What you get', items: reasons, g: '#ff8a68', i: '#1c1738' },
  { tab: 'How I work', items: approach, g: '#322a63', i: '#fff6e4' },
]

export function WhyMe() {
  return (
    <section aria-labelledby="why-title" className="contours on-night sect rounded-[clamp(28px,4vw,56px)] [--lines-o:0.16] [--lines:#a99fe0]">
      <div className="wrap">
        <SectionHeading id="why-title" title={<>One person who gets <span className="tint">the code and the business.</span></>} />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {sides.map((s, k) => (
            <Reveal key={s.tab} delay={k * 0.08} className={k ? 'lg:mt-20' : ''}>
              <div className="folder p-6 sm:p-10" style={{ '--g': s.g, '--i': s.i } as CSSProperties}>
                <h3 className="folder-tab">{s.tab}</h3>
                <ul className="grid gap-7">
                  {s.items.map((r) => (
                    <li key={r.title}>
                      <h4 className="font-display text-[1.5rem] leading-tight">{r.title}</h4>
                      <p className="mt-1 max-w-md leading-relaxed">{r.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
