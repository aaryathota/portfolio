import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

// Every entry comes from Aarya's resume or the project data in src/data/projects.ts.
// Dates are only shown where they are known; ask before adding any.
const roles = [
  {
    org: 'Runtime Solutions',
    role: 'Full-Stack Developer Intern',
    when: 'Nov 2026 – now',
    body: 'My current role: full-stack development, day to day, inside a working product team.',
    tags: ['Full stack', 'Current'],
  },
  {
    org: 'TeamFlint · Law Offices of Mary Kennedy, Illinois',
    role: 'Full-Stack Developer (paid contract)',
    when: '',
    body: 'Delivered Flint, an internal system that turns a U.S. law firm’s daily client calls into transcripts stored in a structured database. Owned delivery across AWS infrastructure, API development, front-end UI and database integration. It is now part of the firm’s daily workflow.',
    tags: ['AWS', 'REST API', 'Database', 'Front end'],
  },
  {
    org: 'Deloitte India · SAP Deployment Cell',
    role: 'Business Analyst & Technology Intern',
    when: '',
    body: 'Worked in Deloitte’s SAP practice, turning business requirements into clear technical plans. It is where I learned to start every project from the business goal, not the technology.',
    tags: ['Requirements', 'SAP', 'Analysis'],
  },
  {
    org: 'P.Sonkar House of Ventures',
    role: 'Freelance: founder website & admin panel',
    when: '',
    body: 'Designed and built a multi-page site for a founder running several ventures, with an admin panel that lets him edit and publish every page himself, plus Supabase-backed enquiries.',
    tags: ['React', 'Supabase', 'GSAP'],
  },
  {
    org: 'Impactshaala',
    role: 'UI/UX Designer',
    when: '',
    body: 'Designing user interfaces, which is where my habit of designing before I code comes from.',
    tags: ['UI/UX'],
  },
  {
    org: 'K. J. Somaiya College of Engineering',
    role: 'B.Tech, Computer Engineering',
    when: 'Studying',
    body: 'The engineering foundation under all of it: programming, data structures, databases and software design.',
    tags: ['Education'],
  },
]

const approach = [
  { n: '01', t: 'Goal before pixels', b: 'Who is this for, and what should they do next? Every layout decision answers to that.' },
  { n: '02', t: 'Design, then code', b: 'I design the key screens first, so we agree on the experience before anything is built.' },
  { n: '03', t: 'Own the whole stack', b: 'Front end, back end, database and deployment in one pair of hands: fewer hand-offs, fewer surprises.' },
  { n: '04', t: 'Motion with a reason', b: 'Animation should explain, guide or delight. It never blocks the content, and it respects reduced-motion settings.' },
  { n: '05', t: 'Fast on a real phone', b: 'Optimised images, lean bundles and Lighthouse checks on mobile, not just on a fast laptop.' },
  { n: '06', t: 'Always building', b: 'AI agents, a voice assistant and fraud detection began as my own experiments. Side projects are how I stay sharp.' },
]

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title={<>Where I’ve shipped, <span className="serif-em text-coral">and what it taught me.</span></>}
          intro="Consulting taught me to listen to the business. Client work taught me to deliver. Building my own products taught me everything in between."
        />

        <ol className="relative mt-16 border-l border-line pl-6 sm:pl-10">
          {roles.map((r, i) => (
            <li key={r.org} className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border border-ivory/60 bg-ink sm:-left-[45px]"
              />
              <Reveal delay={i * 0.03}>
                <div className="grid gap-3 lg:grid-cols-[0.9fr_1.4fr] lg:gap-12">
                  <div>
                    {r.when && <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{r.when}</p>}
                    <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] sm:text-2xl">{r.org}</h3>
                    <p className="serif-em mt-1 text-lg text-coral-soft">{r.role}</p>
                  </div>
                  <div>
                    <p className="text-pretty leading-relaxed text-muted">{r.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {r.tags.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory/70">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-28">
          <SectionHeading
            eyebrow="How I work"
            title={<>An engineer’s discipline, <span className="serif-em text-coral">a designer’s eye.</span></>}
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal key={a.n} delay={i * 0.04} className="h-full">
                <div className="h-full bg-ink-2 p-7 transition-colors duration-500 hover:bg-surface-2 sm:p-8">
                  <span className="font-mono text-xs text-muted">{a.n}</span>
                  <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">{a.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{a.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
