import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/Buttons'
import { WipeHeading } from '../ui/SectionHeading'
import { site } from '../../config/site'

export function MidCta() {
  return (
    <section aria-label="Free mockup offer" className="px-[clamp(0.75rem,1.4vw,1.25rem)]">
      <div className="sky-cta">
        <WipeHeading className="big max-w-[14ch]">See your business here in <span className="whitespace-nowrap">{site.mockupTurnaround}.</span></WipeHeading>
        <Reveal delay={0.1}>
          <p className="mb-7 mt-5 max-w-md text-lg leading-relaxed">
            Tell me about your business and I’ll design what your homepage could look like, before you spend anything.
          </p>
          <WhatsAppButton label="Request my free mockup" />
        </Reveal>
        <div className="sky-cloud" aria-hidden="true" />
      </div>
    </section>
  )
}
