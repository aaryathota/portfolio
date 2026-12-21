/**
 * Liquid fill for pill buttons: on hover a slow, wobbling body of lighter
 * liquid rises from below (a rotating rounded square seen through the pill),
 * and a soft light follows the cursor across it. Pure CSS (styles in
 * index.css under .btn-liquid); the parent needs `btn-liquid relative overflow-hidden`
 * and its content needs `relative` to sit above the liquid.
 */
export function LiquidLayers() {
  return (
    <>
      <span aria-hidden="true" className="liquid-body" />
      <span aria-hidden="true" className="liquid-glint" />
    </>
  )
}

/** Feeds the cursor position to the glint as CSS variables. */
// oxlint-disable-next-line react/only-export-components -- tiny handler shared with the nav
export function liquidPointer(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
