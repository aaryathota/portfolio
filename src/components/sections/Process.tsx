import type { CSSProperties } from 'react'
import { steps } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const TINTS = [['#b5e6d4', '#0c3a37'], ['#ffc83d', '#1c1738'], ['#ff8a68', '#1c1738'], ['#2f4fc4', '#fff6e4']]

/** Four steps that climb across the page. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="contours sect !pt-0">
      <div className="wrap">
        <SectionHeading
          id="process-title"
          title={<>First message to launch, <span className="tint">in four steps.</span></>}
          intro="You see your design before you commit to anything. That’s the point of the free mockup."
        />
        <ol className="steps mt-12 sm:mt-16">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 0.08} y={60}>
              <div className="step" style={{ '--g': TINTS[i][0], '--i': TINTS[i][1], '--k': i } as CSSProperties}>
                <b aria-hidden="true">{i + 1}</b>
                <h3 className="mt-auto pt-8 text-xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
