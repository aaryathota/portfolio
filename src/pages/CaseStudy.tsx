import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/ui/Reveal'
import { WhatsAppButton } from '../components/ui/Buttons'
import { GithubIcon } from '../components/ui/icons'

export default function CaseStudy() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]

  useEffect(() => {
    if (!p) return
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevTitle = document.title
    const prevDesc = meta?.content ?? ''
    document.title = `${p.name} — case study · Aarya Thota`
    if (meta) meta.content = p.summary
    return () => {
      document.title = prevTitle
      if (meta) meta.content = prevDesc
    }
  }, [p])

  if (!p) return <Navigate to="/" replace />
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="px-4 pb-10 pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ivory">
          <ArrowLeft className="size-4" /> All work
        </Link>

        <header className="mt-8">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[15px] font-medium font-sans tracking-normal text-coral">
            {p.category}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="mt-4 text-[clamp(2.5rem,7.6vw,6.2rem)] leading-[0.98]"
          >
            {p.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.8 }} className="mt-3 text-muted">
            {p.client}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }} className="mt-8 max-w-3xl font-display text-2xl leading-snug sm:text-4xl">
            {p.headline}
          </motion.p>
        </header>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="mt-12">
          <ProjectVisual project={p} className="aspect-[4/3] sm:aspect-[16/9]" />
        </motion.div>

        {p.note && (
          <p className="mt-4 flex items-start gap-2 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {p.note}
          </p>
        )}

        <div className="mt-20 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="text-[15px] font-medium font-sans tracking-normal text-coral">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-ivory/85">{p.problem}</p>
            <h2 className="mt-10 text-[15px] font-medium font-sans tracking-normal text-coral">Built with</h2>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1.5 text-sm text-ivory/80">{s}</li>)}
            </ul>
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm transition-colors hover:border-ivory/30">
                <GithubIcon className="size-4" /> View the code on GitHub
              </a>
            )}
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-[15px] font-medium font-sans tracking-normal text-coral">What I built</h2>
            <ul className="mt-4 space-y-4">
              {p.built.map((b) => (
                <li key={b} className="flex gap-4 text-lg leading-relaxed text-ivory/85">
                  <span className="mt-3 h-px w-5 shrink-0 bg-coral" aria-hidden="true" />{b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <section aria-labelledby="features" className="mt-20">
          <Reveal><h2 id="features" className="text-[15px] font-medium font-sans tracking-normal text-coral">Key features</h2></Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 2) * 0.06}>
                <div className="h-full rounded-3xl border border-line bg-surface p-6">
                  <h3 className="text-xl font-medium tracking-tight">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        {p.gallery.length > 0 && (
          <section aria-labelledby="screens" className="mt-20">
            <Reveal><h2 id="screens" className="text-[15px] font-medium font-sans tracking-normal text-coral">Screens</h2></Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {p.gallery.map((g, i) => (
                <Reveal key={g.src} delay={(i % 2) * 0.06} className={i === 0 && p.gallery.length % 2 === 1 ? 'md:col-span-2' : ''}>
                  <figure>
                    <img src={g.src} alt={`${p.name}: ${g.caption}`} loading="lazy" decoding="async" width={1500} height={938} className="w-full rounded-2xl border border-line" />
                    <figcaption className="mt-2 text-sm text-muted">{g.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <Reveal className="mt-24">
          <div className="rounded-[32px] border border-line bg-surface p-8 sm:p-14">
            <h2 className="max-w-2xl text-balance text-[clamp(2rem,4.6vw,3.4rem)] leading-[0.95]">
              Want something like this <span className="tint">for your business?</span>
            </h2>
            <div className="mt-8 flex"><WhatsAppButton /></div>
          </div>
        </Reveal>

        <Link to={`/work/${next.slug}`} className="group mt-10 flex items-center justify-between gap-6 rounded-[28px] border border-line p-6 transition-colors hover:bg-surface sm:p-8">
          <div>
            <p className="text-[13px] text-muted">Next project</p>
            <p className="mt-2 font-display text-3xl leading-none sm:text-5xl">{next.name}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ivory text-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45">
            <ArrowRight className="size-5" />
          </span>
        </Link>
      </div>
    </article>
  )
}
