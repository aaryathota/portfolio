import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  id?: string
  eyebrow: string
  title: ReactNode
  intro?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ id, eyebrow, title, intro, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-coral ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-coral/60" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 id={id} className="mt-5 text-balance text-[clamp(2.2rem,5.6vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className={`mt-5 text-pretty text-lg leading-relaxed text-muted ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
