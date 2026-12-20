import { trust } from '../../data/content'

/** Facts from the resume only — no invented logos or numbers. */
export function Trust() {
  const items = [...trust, ...trust]
  return (
    <section aria-label="Experience highlights" className="marquee relative border-y border-line py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32" />
      <div className="overflow-hidden">
        <ul className="marquee-track flex w-max items-center">
          {items.map((t, i) => (
            <li key={i} aria-hidden={i >= trust.length} className="flex items-center whitespace-nowrap px-6 text-[15px] text-ivory/80 sm:px-8">
              <span className="mr-6 text-coral sm:mr-8" aria-hidden="true">✦</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
