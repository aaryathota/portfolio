# Design system: Aarya Thota portfolio

This file documents what is actually built. The tokens live in `src/index.css` (`@theme`). Change them there and every section follows.

## Direction

**Darkroom** (Hallmark theme, colourway amber), chosen 21 Dec 2026. A print room with the lights off: a warm print-black ground stepped by lightness, fibre-white ink, hairline extra-condensed capitals over Barlow, radius 0, and one amber safelight. Photographs (the portrait, the forest path) are printed black and white with CSS `grayscale` and a little extra contrast; project screenshots stay in colour because they show real work. The free-mockup WhatsApp CTA keeps its green, as the one colour that is not the theme's.

## Colour tokens

Defined in `src/index.css` (`@theme`). Token names are kept from the first theme so every component follows.

| Token | Value | Role |
|---|---|---|
| `ink` | oklch(12.5% 0.008 55) | The ground; dark text on light fills |
| `ink-2`, `surface`, `surface-2` | oklch 16% / 16% / 20.5% | Lighter steps for panels; depth is lightness, never shadow or glow |
| `line` | oklch(29% 0.01 55) | 1px hairline rules |
| `ivory` / `ivory-2` | oklch 92% / 80% | Ink, and the quieter second line of a heading (`.serif-em`) |
| `muted` | oklch(68% 0.012 65) | Captions, labels, secondary text |
| `coral` / `coral-soft` | oklch(73% 0.15 58) / oklch(50% 0.11 52) | The amber safelight: a number, an active state, a link on hover. Never a section, wash or heading |
| `wa` / `wa-ink` | #25d366 / #06301a | WhatsApp CTA only |

## Typography

- **Display:** Sofia Sans Extra Condensed (`font-display`, `--font-serif` aliases it). `h1`/`h2` are capitals at 200, `h3` capitals at 400, set in `@layer base`. Buttons use it at 400.
- **Body:** Barlow 400 (`font-sans`), 300 for leads, 500 for emphasis.
- **Labels:** Barlow, sentence case, untracked, about 13px. No eyebrow labels above headings (the `eyebrow` text of `SectionHeading` is kept for screen readers only).
- **Poster name:** AARYA along the bottom of the hero stays in Geist 900 (`--font-poster`), after the SYLVE reference.
- Geist Mono remains only inside the coded interface previews.

## Layout & spacing

- **Containers:** `max-w-6xl` (72 rem), centred. Side padding is `px-4` on phones and `px-8` from `sm`.
- **Sections:** `py-24` on phones, `py-28` to `py-32` from `sm`.
- **Grids:** 1 column on phones, then 2 (`sm`, 640 px), then 3–4 (`lg`, 1024 px). Panel grids use `gap-px` on a `bg-line` parent for hairline dividers.
- **Breakpoints:** Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. The hero photo switches layout at `lg`:
  - Phones: full width across the top 62 %, fading out downward.
  - From `lg`: anchored right, fading in from the left.

## Components

- **Buttons:** `WhatsAppButton` is a green pill with a magnetic hover. It appears in the hero, the mid-page CTA, the contact section and the floating FAB, which shows after 0.7 viewport heights. Secondary links are mono uppercase with a hairline underline.
- **Cards:**
  - `rounded-3xl`, `border-line`, `bg-ink-2`.
  - Hover moves to `surface-2`.
  - `TiltCard` is used for photos and has a glare at 50 %.
- **Chips:** `rounded-full`, `border-line`, mono 11 px.
- **Timeline (Experience):** a left hairline with ring dots.
  - Each entry has the org name (Geist), the role (serif italic) and a description.
  - Dates appear only when they are known.
- **Navigation:** a floating pill nav (Work, Services, Process, About, Experience, FAQ) with the WhatsApp pill on the right. On phones it becomes a menu sheet.
- **Shadows:** none. Depth comes from tone steps (`ink` → `ink-2` → `surface-2`), hairlines and photography.

## Motion

| Pattern | Where | Spec |
|---|---|---|
| Liquid portrait | Opening screen (`LiquidPortraitHero`, WebGL) | Poster layout after the SYLVE reference. Aarya's portrait (`aarya-hero-wide.webp`) fills the screen, uncovered from below, and the pointer ripples it through a small fluid simulation. Top-left: a two-line serif statement rising line by line. Top-right: what he does, a green WhatsApp pill and a "See the work" link. Along the bottom: AARYA in heavy Geist, fitted edge to edge with an SVG text, drifting up slightly on scroll. Phones get extra shade behind the text. Reduced motion: still photo, no reveals. |
| Journey hero | Below the portrait (`JourneyHero`, WebGL) | Adapted from Forest Passage Hero. Scroll drives a camera up one 2160×3840 aerial photo; a depth map lets the crowns slide against the forest floor, with mist on three depths and a landing tilt at the cabins. Eight stops, each with role, headline, a short factual paragraph and tags, roll through line masks; the trail line fills and lights a dot per stop. Starts after the preloader. Falls back to a panning image without WebGL. Reduced motion shows the still photo with every stop listed. |
| Project scenes | Work cards (`ProjectScene`) | Each frame opens out of an inset mask with a 1.12→1 image settle. Real screenshots behind it take a per-project shape: a fan (Ember), layered pages (PS-HOV), floating panels with parallax (Placement Portal). Coded previews lean back from 14°. Pointer tilt ±5–7°, hover spreads the layers. The name and headline rise out of line masks. |
| Liquid buttons | WhatsApp CTAs, nav CTA (`Liquid.tsx`, `.btn-liquid`) | A wobbling lighter liquid rises from below on hover or focus (0.9 s), with a cursor-following glint. Combined with `Magnetic`. |
| Nav pill | Desktop nav | One shared `layoutId` pill glides between links on a spring. |
| Forest backdrop | Every page (`ForestBackdrop`) | Fixed photo under all content. After the hero walk ends at the cabins, the photo drifts slowly back down the trail over the rest of the page (spring-smoothed). Reduced motion: a still frame. |
| Work ring | Before Work (`WorkRing`) | Sticky 420vh stage. 18 tiles (real screenshots and real workplaces) gather from a fixed scatter into a ring, turn 200°, then flatten into a wide arc; the centre headline changes four times. Screenshot tiles link to their case study. Reduced motion shows the ring still. |
| Reveal | All sections | `rise`: opacity 0→1, y 24→0, 0.8 s, `cubic-bezier(0.16,1,0.3,1)`, stagger 0.08 s |
| Page transition | Route change | Off-white curtain wipe, 0.95 s |
| Smooth scroll | Global | Lenis |

**Reduced motion.** The hero shows the still forest with every stop listed; the work ring stands still. CSS animations collapse to 0.001 ms. No content is ever hidden behind an animation.

## Content rules (from CLAUDE.md)

- Never fabricate projects, roles, dates, metrics or testimonials. The Experience section shows only resume facts.
- No prices anywhere.
- Flint, AEGIS and the JARVIS preview stay labelled "Interface preview".

## Assets

- `public/work/*.webp`: real 1600×1000 screenshots. The Ember Coffee House set (`cafe-hero`, `cafe-menu`, `cafe-visit`) was recaptured from the GitHub repo running locally.
- The hero scene has no image assets. It is drawn procedurally from a fixed seed, so it is identical on every visit.
- `public/img/aarya-face.webp`: a 480×600 colour face crop for the headline pill.
- `public/img/aarya-about-crop.webp`: the About photo, in colour, cropped above the sunglasses.
