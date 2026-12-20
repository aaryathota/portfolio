import type Lenis from 'lenis'

let lenis: Lenis | null = null

/** SmoothScroll registers its Lenis instance here so anchors can scroll through it. */
export const setLenis = (l: Lenis | null) => { lenis = l }
export const getLenis = () => lenis

/** Scroll to an in-page anchor, through Lenis when it's running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
