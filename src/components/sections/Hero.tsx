import { Fragment, useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { site, whatsappLink } from '../../config/site'
import { HeroCarousel } from '../HeroCarousel'
import { ArrowButton, WhatsAppButton } from '../ui/Buttons'
import { prefersReduced, type Phase } from '../../lib/ring'
import { scrollToId } from '../../lib/scroll'

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  '--x': `${(i * 37 + 9) % 112}%`,
  '--s': `${7 + ((i * 5) % 8)}px`,
  '--d': `${13 + ((i * 7) % 11)}s`,
  '--w': `${-((i * 3.7) % 20)}s`,
  '--c': ['#ff7f5c', '#ffd34f', '#f59ac0', '#fff2cf'][i % 4],
}) as CSSProperties)

/** Splits a phrase into words that rise one after another; `at` is the first word's place in the sentence. */
const rise = (text: string, at: number) =>
  text.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span className="sky-word" style={{ '--i': at + i } as CSSProperties}>{w}</span></Fragment>)

/** In-page link inside the opening sentence, underlined in its own colour. */
function Word({ to, u, on, at, children }: { to: string; u: string; on?: string; at: number; children: string }) {
  return (
    <a href={`#${to}`} onClick={(e) => { e.preventDefault(); scrollToId(to) }} style={{ '--u': u, '--on': on } as CSSProperties}>{rise(children, at)}</a>
  )
}

/** Opening screen: project cards floating out of a sunset, and one sentence on what Aarya does. */
export function Hero({ phase }: { phase: Phase }) {
  const [paused, setPaused] = useState(prefersReduced)
  return (
    <section aria-labelledby="hero-title" className="sky-hero" data-shown={phase !== 'loading'}>
      <div className="sky-panel" data-live={phase === 'done' && !paused}>
        <div className="sky-bg" aria-hidden="true" />
        {!paused && <div aria-hidden="true">{PETALS.map((s, i) => <span key={i} className="sky-petal" style={s} />)}</div>}
        <HeroCarousel phase={phase} paused={paused} />
        <div className="sky-cloud" aria-hidden="true" />
        <button type="button" className="sky-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play animation' : 'Pause animation'}>
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </button>
      </div>
      <div className="sky-foot">
        <h1 id="hero-title" className="sky-lead">
          <span className="sr-only">{site.name}. </span>
          {rise('I build', 0)} <Word to="services" u="#5b7cf5" on="#fff" at={2}>websites</Word> {rise('that bring customers in,', 3)}{' '}
          <Word to="work" u="#ff7f5c" at={7}>AI</Word> {rise('that does the busywork and', 8)}{' '}
          <Word to="experience" u="#ffc83d" at={13}>apps</Word> {rise('teams open every day. Yours starts with a', 14)} <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" style={{ '--u': '#25d366' } as CSSProperties}>{rise('free mockup', 22)}</a>.
        </h1>
        <div className="sky-side">
          <p className="sky-sub">TY BTech IT, KJ Somaiya.<br />Freelance web developer, Mumbai.</p>
          <div className="sky-ctas">
            <ArrowButton onClick={() => scrollToId('work')}>See my work</ArrowButton>
            <WhatsAppButton size="md" label="WhatsApp me" />
          </div>
        </div>
      </div>
    </section>
  )
}
