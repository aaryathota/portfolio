import { Reveal } from '../ui/Reveal'
import { TiltCard } from '../ui/TiltCard'
import { WipeHeading } from '../ui/SectionHeading'
import { ArrowButton } from '../ui/Buttons'
import { site } from '../../config/site'
import { asset } from '../../lib/asset'
import { scrollToId } from '../../lib/scroll'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="sect">
      <div className="wrap grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
        <div>
          <WipeHeading id="about-title">Hi, I’m Aarya. <span className="tint">I build the whole thing.</span></WipeHeading>
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I’m a developer and designer based in Breach Candy, Mumbai. I handle everything from the first sketch to the live
                site: design, front end, back end, database and deployment.
              </p>
              <p>
                I’ve delivered a production system for a <span className="text-ivory">U.S. law firm</span> that their team now uses every day, worked
                in <span className="text-ivory">Deloitte’s SAP practice</span> turning business requirements into technical plans, and I’m currently a
                full-stack developer intern at <span className="text-ivory">Runtime Solutions</span>. I study Information Technology at KJ Somaiya College of Engineering.
              </p>
              <p>What I care about: websites that look premium, load fast on any phone, and actually bring in customers.</p>
            </div>
            <div className="mt-8"><ArrowButton onClick={() => scrollToId('experience')}>See my experience</ArrowButton></div>
          </Reveal>
        </div>
        <Reveal className="w-full max-w-sm max-lg:order-first" delay={0.05}>
          <TiltCard max={7} cardClassName="!rounded-[28px]">
            <img
              src={asset('img/aarya-about-crop.webp')}
              alt="Aarya Thota standing outdoors in Mumbai, wearing a patterned kurta"
              width={504} height={630} loading="lazy" decoding="async"
              className="aspect-[4/5] w-full rounded-[28px] object-cover"
            />
          </TiltCard>
          <p className="mt-3 text-sm text-muted">{site.location}</p>
        </Reveal>
      </div>
    </section>
  )
}
