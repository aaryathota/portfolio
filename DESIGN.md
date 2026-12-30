# Design system: Aarya Thota portfolio

What is actually built. Tokens live in `src/index.css` (`@theme`); change them there and every section follows.

## Direction

"C Throw", chosen by the owner on 30 Dec 2026 from three sketches: cool paper, night-indigo ink, flat sunset colours, one professional typeface, and things you can grab, flick and throw. Layout spirit from landonorris.com. No forest, no all-blue sky, no oversized name.

## Colour

| Token | Value | Role |
|---|---|---|
| `ink` | #f7f6fb | The ground (the name is kept from the first theme) |
| `ink-2`, `surface`, `surface-2` | #efedf8, #ffffff, #e9e6f4 | Panels |
| `line` | #d8d4e8 | Rules |
| `ivory` | #1c1738 | Text |
| `muted` | #5b5574 | Secondary text |
| `coral` | #c23d1a | Accent, readable on paper |
| `--em` | per area | Second half of a heading (`.tint`) |
| `wa` | #25d366 | WhatsApp buttons only |

`.on-night` and `.on-dark` (`src/styles/page.css`) flip the tokens for dark areas and coded previews. Flat section colours: #ffc83d, #ff8a68, #2f4fc4, #6a55d9, #b5e6d4, #f6b8d0.

## Type

Geist for everything; Geist Mono only in the loader counter and coded previews. Headings (`.big`) 600 at -0.055em, `.font-display` 500 at -0.045em, body 400.

## Motion

| Pattern | Where | Behaviour |
|---|---|---|
| Loader | `Loader.tsx` | Night to sunrise in 3.7 s, once per session (every refresh in local preview): the deck lands, bursts at the viewer, fans out, becomes a wheel that swings upright, then a flash at 100% and the camera pushes through into the hero arch. Click or key skips. |
| Arch | `HeroCarousel.tsx`, `lib/ring.ts` | Cards float and turn. The one nearest the mouse stands up and turns to face it. Drag to spin, flick to coast, arrow keys, pause button. |
| Project deck | `ProjectDeck.tsx` | Drag or click the top card to throw it to the back. The list and the arrow buttons do the same. |
| Cursor label | `CursorLabel.tsx` | Follows the mouse and names the action. Add `data-cursor="…"` to any element, and `data-cursor-tone` for its colour. Mouse only. |
| Career strip | `Career.tsx` | Travels sideways with the scroll; a swipe on phones. |
| Heading wipe | `SectionHeading.tsx` | A colour block paints each line once. |

Reduced motion: no loader, a still arch, the deck changes card without flying, the career strip scrolls normally.

## Content rules

- Never fabricate projects, roles, dates, metrics or testimonials.
- No prices anywhere.
- Flint, AEGIS and the JARVIS preview stay labelled "Interface preview".
