import { Reveal } from '../ui/Reveal'
import { TiltCard } from '../ui/TiltCard'
import { site } from '../../config/site'
import { asset } from '../../lib/asset'


export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
          <TiltCard max={7} cardClassName="!rounded-[28px]">
            <img
              src={asset('img/aarya-about-crop.webp')}
              alt="Aarya Thota standing outdoors in Mumbai, wearing a patterned kurta"
              width={504}
              height={630}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[28px] object-cover"
            />
          </TiltCard>
          <p className="mt-4 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted">{site.location}</p>
        </Reveal>

        <div>
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-coral">
              <span className="h-px w-8 bg-coral/60" aria-hidden="true" /> About me
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="about-title" className="mt-5 text-balance text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.04] tracking-[-0.035em]">
              Hi, I’m Aarya. <span className="serif-em text-coral">I build the whole thing.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I’m a developer and designer based in Breach Candy, Mumbai. I handle everything from the first sketch to the live
                site: design, front end, back end, database and deployment.
              </p>
              <p>
                I’ve delivered a production system for a <span className="text-ivory">U.S. law firm</span> that their team now uses every day, worked
                in <span className="text-ivory">Deloitte’s SAP practice</span> turning business requirements into technical plans, and I’m currently a
                full-stack developer intern at <span className="text-ivory">Runtime Solutions</span>. I study Computer Engineering at KJ Somaiya College of Engineering.
              </p>
              <p>
                What I care about: websites that look premium, load fast on any phone, and actually bring in customers.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <a href="#experience" className="mt-10 inline-flex items-center gap-2 border-b border-ivory/30 pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory">
              See my experience ↓
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
