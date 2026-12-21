import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects, moreProjects } from '../../data/projects'
import StackingCards, { StackingCardItem } from '../ui/StackingCards'
import { motion, useReducedMotion } from 'framer-motion'
import { ProjectScene } from '../ProjectScene'
import { EASE } from '../../lib/motion'
import { Reveal } from '../ui/Reveal'
import { GithubIcon, LearnChevron } from '../ui/icons'
import { SectionHeading } from '../ui/SectionHeading'

/** A line of type that rises out of its own mask when it scrolls into view. */
function MaskLine({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className={`line-mask ${className}`}>
      <motion.span
        initial={reduce ? false : { y: '105%', rotate: 2 }}
        whileInView={{ y: '0%', rotate: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative px-4 pt-24 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title={<>Real projects, <span className="serif-em text-coral">built end-to-end.</span></>}
          intro="Websites for businesses, internal software for a U.S. law firm, and AI products. Each one designed, built and shipped by me."
        />

        <StackingCards totalCards={projects.length} scaleMultiplier={0.025} className="mt-14 pb-[10vh]">
          {projects.map((p, i) => (
            <StackingCardItem key={p.slug} index={i} className="pb-6 sm:pb-10">
              <article
                className="group relative overflow-hidden rounded-[28px] border border-line bg-[rgb(10_12_11/0.9)] p-4 backdrop-blur-xl sm:p-6 lg:p-8"
                style={{ backgroundImage: `radial-gradient(120% 80% at 100% 0%, rgb(205 219 166 / 0.07), transparent 55%)` }}
              >
                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                      <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{p.category}</span>
                    </div>
                    <h3 className="mt-6 text-3xl font-medium tracking-tight sm:text-4xl lg:mt-10"><MaskLine>{p.name}</MaskLine></h3>
                    <Reveal delay={0.1} y={14}><p className="mt-1.5 text-sm text-muted">{p.client}</p></Reveal>
                    <p className="mt-5 font-serif text-2xl leading-snug sm:text-[28px]"><MaskLine delay={0.12}>{p.headline}</MaskLine></p>
                    <Reveal delay={0.22} y={18}><p className="mt-4 hidden text-[15px] leading-relaxed text-muted sm:block">{p.summary}</p></Reveal>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {p.stack.slice(0, 5).map((s) => (
                        <li key={s} className="rounded-full bg-ivory/5 px-2.5 py-1 font-mono text-[11px] text-ivory/70">{s}</li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-2 lg:mt-auto lg:pt-8">
                      <Link
                        to={`/work/${p.slug}`}
                        className="t-learn inline-flex h-11 items-center gap-2 rounded-full bg-ivory px-5 text-sm font-medium text-ink transition-transform active:scale-95"
                      >
                        View case study <LearnChevron />
                      </Link>
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm text-muted transition-colors hover:text-ivory">
                          <GithubIcon className="size-4" /> Code
                        </a>
                      )}
                    </div>
                  </div>
                  <Link to={`/work/${p.slug}`} className="block">
                    <ProjectScene project={p} className="aspect-[16/11] sm:aspect-[16/10]" />
                  </Link>
                </div>
              </article>
            </StackingCardItem>
          ))}
        </StackingCards>

        {/* More projects */}
        <div className="mt-6">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">More projects</h3>
          </Reveal>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {moreProjects.map((m, i) => {
              const inner = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-medium">{m.name}</p>
                      <p className="text-xs text-muted">{m.kind}</p>
                    </div>
                    {m.repo && <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" />}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{m.body}</p>
                  <p className="mt-4 font-mono text-[11px] text-ivory/50">{m.stack.join(' · ')}</p>
                </>
              )
              return (
                <Reveal as="li" key={m.name} delay={i * 0.06}>
                  {m.repo ? (
                    <a href={m.repo} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-2xl border border-line bg-ink-2 p-5 transition-colors hover:border-ivory/25 hover:bg-surface">
                      {inner}
                    </a>
                  ) : (
                    <div className="h-full rounded-2xl border border-line bg-ink-2 p-5">{inner}</div>
                  )}
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
