import { trust } from '../../data/content'

/** Facts from the resume only — no invented logos or numbers. */
export function Trust() {
  const items = [...trust, ...trust]
  return (
    <section aria-label="Experience highlights" className="marquee relative border-y border-line bg-ink-2 py-5">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
