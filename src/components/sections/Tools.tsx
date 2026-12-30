import { toolGroups } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const DOTS = ['#ff7f5c', '#ffc83d', '#6a55d9', '#3fa796']

export function Tools() {
  return (
    <section aria-labelledby="tools-title" className="sect !pt-0">
      <div className="wrap">
        <SectionHeading
          id="tools-title"
          title={<>Solid tools, <span className="tint">picked for the job.</span></>}
          intro="You don’t need to know any of these. They’re here so you know your project is built on current, proven technology."
        />
        <dl className="mt-12 border-b border-line">
          {toolGroups.map((g, i) => (
            <Reveal key={g.label} y={16}>
              <div className="grid gap-x-10 gap-y-2 border-t border-line py-6 lg:grid-cols-[17rem_1fr] lg:items-baseline">
                <dt className="flex items-center gap-2.5 text-[15px] text-muted"><span className="size-2.5 rounded-full" style={{ background: DOTS[i] }} aria-hidden="true" />{g.label}</dt>
                <dd className="font-display text-[clamp(1.3rem,2.2vw,2rem)] leading-[1.22]">{g.items.join(', ')}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
