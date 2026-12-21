import { site, whatsappLink } from '../../config/site'
import { WhatsAppButton } from '../ui/Buttons'
import { WhatsAppIcon } from '../ui/icons'
import { useReducedMotion } from 'framer-motion'
import { asset } from '../../lib/asset'
import { GooButton, JourneyHero, type JourneyStop } from '../ui/JourneyHero'
import { LiquidPortraitHero, type PortraitSource } from '../ui/LiquidPortraitHero'

// Aarya's real path, told as stops on a trail. Facts only (see Experience.tsx);
// the order of the three undated roles is the order they appear on the résumé.
const stops: JourneyStop[] = [
  {
    place: `Start · ${site.location.split(',').pop()?.trim()}`,
    role: 'Web developer · websites, web apps, AI tools',
    from: 0,
    lines: ['Design, code and AI,', 'built end to end.'],
    detail:
      'I’m Aarya. I take an idea from the first sketch to a fast, live website, web app or AI tool that turns visitors into customers. Scroll to walk the path that got me here.',
    cta: 'start',
  },
  {
    place: 'K. J. Somaiya · B.Tech',
    role: 'B.Tech, Information Technology · studying',
    from: 0.11,
    lines: ['Computer engineering', 'is where it took root.'],
    detail:
      'The engineering foundation under everything I build: programming, data structures, databases and software design. I study here alongside real client and product work.',
    tags: ['Programming', 'Data structures', 'Databases', 'Software design'],
  },
  {
    place: 'Impactshaala · UI/UX',
    role: 'UI/UX Designer',
    from: 0.22,
    lines: ['Designing interfaces first,', 'so I design before I code.'],
    detail:
      'Designing user interfaces is where my habit comes from: I design the key screens first, so we agree on the experience before anything is built.',
    tags: ['UI/UX', 'Interface design'],
  },
  {
    place: 'P.Sonkar House of Ventures',
    role: 'Freelance · founder website & admin panel',
    from: 0.33,
    lines: ['A founder’s website', 'he can edit himself.'],
    detail:
      'A multi-page site for a founder running several ventures, with an admin panel that lets him edit and publish every page himself, plus enquiries stored in Supabase.',
    tags: ['React', 'Supabase', 'GSAP', 'Admin panel'],
  },
  {
    place: 'Deloitte India · SAP',
    role: 'Business Analyst & Technology Intern · SAP Deployment Cell',
    from: 0.45,
    lines: ['Deloitte taught me to start', 'from the business goal.'],
    detail:
      'In Deloitte’s SAP practice I turned business requirements into clear technical plans. Since then, every project I take on starts with the goal, not the technology.',
    tags: ['Requirements', 'SAP', 'Analysis'],
  },
  {
    place: 'TeamFlint · U.S. law firm',
    role: 'Full-Stack Developer · paid contract · Law Offices of Mary Kennedy, Illinois',
    from: 0.57,
    lines: ['Flint turns a law firm’s calls', 'into structured transcripts.'],
    detail:
      'I delivered Flint, an internal system that turns the firm’s daily client calls into transcripts stored in a structured database. I owned the AWS infrastructure, the API, the front-end UI and the database integration. It is now part of the firm’s daily workflow.',
    tags: ['AWS', 'REST API', 'Database', 'Front end'],
  },
  {
    place: 'Runtime Solutions · now',
    role: 'Full-Stack Developer Intern · Nov 2026 – now',
    from: 0.69,
    lines: ['Full-stack, every day,', 'inside a product team.'],
    detail:
      'My current role: full-stack development, day to day, inside a working product team. Alongside it, I design and build websites and web apps for businesses.',
    tags: ['Full stack', 'Product team', 'Current'],
  },
  {
    place: 'Next stop',
    role: 'Free homepage mockup · no obligation',
    from: 0.8,
    lines: ['Your website', 'could be the next stop.'],
    detail: `Tell me about your business on WhatsApp and I’ll design a free homepage mockup in ${site.mockupTurnaround}. No obligation.`,
    cta: 'end',
  },
]

// The hero portrait: an AI-edited version of a real photo of Aarya.
const photo: PortraitSource = { src: asset('/img/aarya-hero-wide.webp'), focus: [0.5, 0.42] }
const GROUND = '#0b0d07' // sampled from the photo's edges

const linkCls =
  'inline-flex min-h-11 items-center gap-2 border-b border-current pb-0.5 font-mono text-[11.5px] uppercase tracking-[0.16em] transition-colors duration-300'

export function Hero({ ready }: { ready: boolean }) {
  const reduced = !!useReducedMotion()
  return (
    <>
      <LiquidPortraitHero
        photo={photo}
        ground={GROUND}
        alt={`Portrait of ${site.name}`}
        start={ready}
        reduced={reduced}
        titleId="hero-title"
        name={site.name.split(' ')[0].toUpperCase()}
        srTitle={`${site.name}, web developer in Mumbai: websites, web apps and AI tools that bring your business customers.`}
        lines={[<>Built to bring</>, <>you customers.</>]}
        intro={
          <p className="max-w-[30rem] text-[15.5px] leading-relaxed text-ivory/85 md:text-[16.5px]">
            I’m {site.name.split(' ')[0]}, a web developer in Mumbai. I design and build websites, web apps and AI tools for businesses,
            end to end. Your first homepage mockup is free, in {site.mockupTurnaround}.
          </p>
        }
        links={
          <>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-wa px-5 py-2.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-wa-ink shadow-[0_8px_30px_-8px_rgba(37,211,102,0.6)] transition-colors duration-300 hover:bg-ivory hover:text-ink">
              <WhatsAppIcon className="size-4" aria-hidden />
              Get your free mockup
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
            <a href="#work" className={`${linkCls} text-ivory/85 hover:text-coral`}>
              See the work
            </a>
          </>
        }
      />
      <JourneyHero
      stops={stops}
      start={ready}
      title={`${site.name}: web developer in Mumbai building websites, web apps and AI tools that turn visitors into customers`}
      startCta={
        <div className="flex flex-col items-start gap-3">
          <WhatsAppButton />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/70">
            Free homepage mockup in {site.mockupTurnaround} · No obligation
          </p>
        </div>
      }
      endCta={<GooButton label="Get Your Free Website Mockup" href={whatsappLink()} external />}
    />
    </>
  )
}
