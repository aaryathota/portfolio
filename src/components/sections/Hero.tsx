import { site, whatsappLink } from '../../config/site'
import { WhatsAppButton } from '../ui/Buttons'
import { WhatsAppIcon } from '../ui/icons'
import { ArrowUpRight } from 'lucide-react'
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

const crafts = ['Websites', 'Web apps', 'AI tools', 'UI/UX design', 'Full stack', 'React', 'Supabase', 'AWS']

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
        lines={[
          <>Websites, web apps and AI tools,</>,
          <>
            built to bring your business <span className="font-serif font-normal italic">customers</span>.
          </>,
        ]}
        badge={
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
            <span className="grid h-6 place-items-center rounded-full bg-coral px-2 font-mono text-[10px] font-bold text-ink">Free</span>
            <span className="text-[12.5px] text-white/85">Homepage mockup in {site.mockupTurnaround}</span>
          </span>
        }
        cta={
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-[10px] bg-white px-6 py-3 text-[14px] font-medium text-neutral-950 transition-colors duration-300 hover:bg-wa focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <WhatsAppIcon className="size-[18px] text-[#128c4b] transition-colors duration-300 group-hover:text-neutral-950" aria-hidden />
            Get Your Free Website Mockup
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden
            />
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        }
        note={<p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65">No obligation · Scroll to walk my path</p>}
        crafts={crafts}
        monogram="AT"
        corner={site.location.split(',').pop()?.trim() ?? ''}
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
