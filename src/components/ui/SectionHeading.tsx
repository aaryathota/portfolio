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
      <span className="sr-only">{eyebrow}: </span>
      <Reveal delay={0.06}>
        <h2 id={id} className="text-balance text-[clamp(2.75rem,7.4vw,5.75rem)] leading-[0.95]">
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
