import { Reveal } from '../ui/Reveal'
import { WhatsAppButton } from '../ui/Buttons'
import { site } from '../../config/site'

export function MidCta() {
  return (
    <section aria-label="Free mockup offer" className="px-4 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-coral/25 bg-[linear-gradient(135deg,rgb(255_255_255/0.016),rgb(255_255_255/0.003)_60%)] px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden="true" className="glow-drift absolute -right-24 -top-24 size-72 rounded-full bg-coral/30 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_auto]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-coral">Like what you see?</p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4.6vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                See your business here — <span className="serif-em">free mockup</span> in {site.mockupTurnaround}.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted">
                Send me a message about your business. I’ll design what your homepage could look like, before you spend anything.
              </p>
            </div>
            <WhatsAppButton label="Request my free mockup" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
