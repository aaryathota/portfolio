import { motion } from 'framer-motion'
import { toolGroups } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { rise, stagger } from '../../lib/motion'

export function Tools() {
  return (
    <section aria-labelledby="tools-title" className="px-4 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="tools-title"
          eyebrow="Tools I use"
          title={<>Modern, proven tools — <span className="serif-em text-coral">chosen for your project.</span></>}
          intro="You don’t need to know any of these. They’re here so you know your project is built on solid, current technology."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {toolGroups.map((g) => (
            <motion.div key={g.label} variants={rise} className="rounded-3xl border border-line bg-ink-2 p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-coral">{g.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1.5 text-sm text-ivory/85 transition-colors hover:border-ivory/30">{t}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
