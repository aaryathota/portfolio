# Aarya Thota — Portfolio

Freelance web developer portfolio. Its main goal is getting business owners to ask for a **free website mockup on WhatsApp**.

Built with React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger and Lenis.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # once
npm run dev      # opens at http://localhost:5173
```

Other commands:

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run build`   | Type-checks and builds the production site to `dist/` |
| `npm run preview` | Serves the production build locally                 |
| `npm run lint`    | Lints the code with oxlint                          |


## Where to change things

| What                                         | File                     |
| -------------------------------------------- | ------------------------ |
| Phone, WhatsApp, email, socials, LinkedIn    | `src/config/site.ts`     |
| WhatsApp pre-filled message                  | `src/config/site.ts`     |
| Projects (featured and "More projects")      | `src/data/projects.ts`   |
| Services, process steps, FAQ, about timeline | `src/data/content.ts`    |
| Your photos                                  | `public/img/`            |
| Project screenshots                          | `public/work/`           |
| Loader and hero cards | Put a 640×400 .webp in `public/cards/`, then change its `image` line in `src/data/cards.ts` |
| Link-preview image (WhatsApp/LinkedIn shares) | `public/og-image.jpg`   |
| Colours and fonts                            | `src/index.css` (`@theme`) |

**LinkedIn:** paste your profile URL into `linkedin` in `src/config/site.ts` and the icon appears automatically.

## Contact form

The form sends to `aaryathota2@gmail.com` through [FormSubmit](https://formsubmit.co), which is free and needs no account or backend. **The first real submission sends an activation email to that inbox; click the link once** and every message after that is delivered. If sending ever fails, the form offers "Send on WhatsApp instead".

## Deploying to Vercel (free Hobby plan)

`vercel.json` is already set up: it makes `/work/...` links work on refresh, caches assets for a year and adds basic security headers.

1. Put this folder in a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository and press **Deploy**. Vercel detects Vite automatically.
3. Optional, once you own a domain: add it under **Project → Settings → Domains**, then add an environment variable `SITE_URL` = `https://yourdomain.com` and redeploy.

### SEO

At build time `vite.config.ts` adds Open Graph and Twitter share tags, JSON-LD structured data (Person + ProfessionalService), `robots.txt` and `sitemap.xml`. Absolute URLs (canonical, `og:url`, sitemap) use `SITE_URL`, or Vercel's production URL when that isn't set.

## Credits

- Loader, hero arch and project deck (`src/components/Loader.tsx`, `HeroCarousel.tsx`, `ProjectDeck.tsx`, `src/lib/ring.ts`) are original plain CSS 3D.
- Cursor label idea from "Cursor" by skyleen77, heading wipe from "Text Reveal Block" by soralabs, both on [21st.dev](https://21st.dev).
- Running text from ScrollVelocity and row fills from FlowingMenu, [React Bits](https://reactbits.dev) (MIT + Commons Clause). Arrow button from [Uiverse](https://uiverse.io) (MIT).
- Project scenes (`src/components/ProjectScene.tsx`) and liquid buttons (`src/components/ui/Liquid.tsx`) are original to this project; liquid-fill and scroll-reveal patterns on 21st.dev were used as references.
- Design tokens, type, motion and layout rules: see [DESIGN.md](DESIGN.md).
- Card tilt, text reveal, accordion, success check, error shake, shimmer and link-hover recipes from [Transitions.dev](https://transitions.dev) (`src/styles/transitions.css`).
