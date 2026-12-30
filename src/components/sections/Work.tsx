import type { CSSProperties, PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, moreProjects } from '../../data/projects'
import { ProjectDeck } from '../ProjectDeck'
import { Reveal } from '../ui/Reveal'
import { WipeHeading } from '../ui/SectionHeading'

const paint = (g: string, i: string) => ({ '--g': g, '--i': i }) as CSSProperties
const COLOURS: Record<string, CSSProperties> = {
  'ember-cafe': paint('#ff8a68', '#1c1738'),
  'flint-legal': paint('#4a2338', '#ffe3d3'),
  'ps-hov': paint('#2f4fc4', '#fff6e4'),
  'placement-portal': paint('#6a55d9', '#ffffff'),
  aegis: paint('#b5e6d4', '#0c3a37'),
  jarvis: paint('#0d2b3e', '#c9f3ff'),
}
const ROWS = [paint('#ff8a68', '#1c1738'), paint('#ffc83d', '#1c1738'), paint('#2f4fc4', '#fff6e4'), paint('#f6b8d0', '#1c1738')]

/** Fill the row from the edge the pointer crossed. */
const from = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--from', e.clientY < r.top + r.height / 2 ? '50% 0' : '50% 100%')
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-[clamp(5rem,11vw,9.5rem)] pb-[clamp(5rem,11vw,9.5rem)]">
      <div className="px-[clamp(0.75rem,1.4vw,1.25rem)]">
        <div className="work-stage contours">
          <div className="wrap work-layout">
            <div>
              <WipeHeading id="work-title">Real projects, <span className="tint">built end to end.</span></WipeHeading>
              <p className="mt-5 max-w-sm text-pretty text-lg leading-snug">Websites for businesses, internal software for a U.S. law firm, and AI products. Open any one to see how it was made.</p>
            </div>
            <ProjectDeck projects={projects} colours={COLOURS} />
          </div>
        </div>
      </div>

      <div className="wrap">
        <Reveal className="mt-20 sm:mt-28"><h3 className="font-display text-3xl sm:text-[2.6rem]">And a few smaller ones</h3></Reveal>
        <ul className="mt-6 border-b border-line">
          {moreProjects.map((m, i) => {
            const inner = (
              <>
                <span className="font-display text-2xl leading-none">{m.name}<span className="mt-2 block font-sans text-sm tracking-normal text-muted">{m.kind}</span></span>
                <span className="leading-relaxed text-muted">{m.body}</span>
                <span className="text-sm text-muted">{m.stack.join(', ')}</span>
                {m.repo ? <ArrowUpRight className="size-5 max-[899px]:hidden" aria-hidden /> : <span />}
              </>
            )
            return (
              <li key={m.name}>
                {m.repo
                  ? <a href={m.repo} target="_blank" rel="noopener noreferrer" className="fill-row" data-cursor="See the code" style={ROWS[i]} onPointerEnter={from} onPointerLeave={from}>{inner}</a>
                  : <div className="fill-row" style={ROWS[i]} onPointerEnter={from} onPointerLeave={from}>{inner}</div>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
