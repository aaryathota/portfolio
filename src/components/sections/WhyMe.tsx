import { motion } from 'framer-motion'
import { reasons } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { rise, stagger } from '../../lib/motion'

export function WhyMe() {
  return (
    <section aria-labelledby="why-title" className="px-4 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="why-title"
          eyebrow="Why work with me"
          title={<>One person who understands <span className="serif-em text-coral">both the code and the business.</span></>}
        />
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((r, i) => (
            <motion.li key={r.title} variants={rise} className="group relative bg-ink-2 p-7 transition-colors duration-500 hover:bg-surface sm:p-8">
              <span className="font-mono text-xs text-coral">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-xl font-medium tracking-tight">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
              <span aria-hidden="true" className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-coral transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
