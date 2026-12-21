# Design system: Aarya Thota portfolio

This file documents what is actually built. The tokens live in `src/index.css` (`@theme`). Change them there and every section follows.

## Direction

**Forest path.** The whole site sits on one aerial photo of a forest trail. A fixed copy lies behind every page under a smoked scrim, and every card is dark smoked glass (blurred photo behind a near-black tint). There is no flat or green background anywhere. Type is bone white with a pale lichen accent; WhatsApp green is reserved for the free-mockup call to action.

The story is a walk. The hero is a drone flight up a forest trail to a clearing of cabins, and each stop on the trail is a real step in Aarya's path: K. J. Somaiya, Impactshaala, P.Sonkar House of Ventures, Deloitte India, TeamFlint, Runtime Solutions, and finally "Your website could be the next stop." Right after it, a ring of real screenshots and real workplaces gathers, turns and opens into an arc that leads into the project chapters. No photograph of Aarya is used as a background.

## Colour tokens

| Token | Value | Use |
|---|---|---|
| `ink` | `#0c1813` | Page background (deep forest) |
| `ink-2` | `#10201a` | Cards and raised panels |
| `surface` / `surface-2` | `#14271f` / `#1a3027` | Project cards, inner panels |
| `line` | `rgb(226 232 214 / 0.1)` | Hairlines, borders, dividers |
| `ivory` | `#ece8dc` | Primary text (bone) |
| `muted` | `#9cab9f` | Body copy, captions (sage) |
| `coral` | `#cddba6` | Accent: lichen. Italic serif emphasis, hero line 2. The name is historical. |
| `coral-soft` | `#a8b98a` | Secondary accent |
| `sea` | `#6f8a7a` | Tertiary / disabled |
| `bloom` / `lavender` | `#e6a7a0` / `#b7a6dc` | Plant colours, available for small details |
| `wa` / `wa-ink` | `#25d366` / `#06301a` | WhatsApp CTA only |

**Ambient background.** `html` has two faint warm light pools and a fixed 96 px grid at 2.5 % white. A static film grain (`.grain`, 6 %) sits over everything. No section ever renders on a flat, empty field.

## Typography

| Role | Family | Notes |
|---|---|---|
| Display / hero | Instrument Serif | The hero headline is measured at runtime. Line 2 is italic. |
| Headings & UI | Geist Variable | Medium weight, tracking from −0.02em to −0.035em |
| Emphasis | Instrument Serif italic (`.serif-em`) | One phrase per heading, in `text-coral` |
| Labels / meta | Geist Mono | 11–12 px, uppercase, tracking 0.12–0.18em |

**Type scale (fluid):**
- Section titles: `clamp(2.2rem, 5.6vw, 4.2rem)`, line-height 1.02.
- Hero: a sticky 100svh stage inside a 760vh walk (`JourneyHero`).
- Body: 16–18 px, line-height 1.6.
- Captions: 14 px.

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
| Liquid portrait | Opening screen (`LiquidPortraitHero`, WebGL) | Adapted from Ember Portrait Hero, kept to its layout. Aarya's portrait (`aarya-hero-wide.webp`) fills the screen, uncovered from below like a curtain; the pointer ripples it through a small fluid simulation. One soft gradient darkens the top and bottom edges. In front, centred: the free-mockup badge, a two-line headline with one italic serif word rising line by line, and a white WhatsApp button. A band of skills runs along the bottom. The simulation pauses off-screen. Reduced motion: still photo, no reveal, no band movement. |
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
