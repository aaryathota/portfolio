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

`preview.html` is a single-file copy of the site you can open by double-clicking (no install needed).

## Where to change things

| What                                         | File                     |
| -------------------------------------------- | ------------------------ |
| Phone, WhatsApp, email, socials, LinkedIn    | `src/config/site.ts`     |
| WhatsApp pre-filled message                  | `src/config/site.ts`     |
| Projects (featured and "More projects")      | `src/data/projects.ts`   |
| Services, process steps, FAQ, about timeline | `src/data/content.ts`    |
| Your photos                                  | `public/img/`            |
| Project screenshots                          | `public/work/`           |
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

- Liquid portrait hero (`src/components/ui/LiquidPortraitHero.tsx`) adapted from the Ember Portrait Hero on [21st.dev](https://21st.dev): WebGL fluid simulation over the photo.
- Journey hero (`src/components/ui/JourneyHero.tsx`) adapted from systra-tools' Forest Passage Hero on [21st.dev](https://21st.dev); its forest photo and depth map are self-hosted in `public/img/forest-path*.webp`.
- Work ring (`src/components/sections/WorkRing.tsx`) is original, inspired by the scroll-morph hero ("The future is built on AI") on 21st.dev.
- Project scenes (`src/components/ProjectScene.tsx`) and liquid buttons (`src/components/ui/Liquid.tsx`) are original to this project; liquid-fill and scroll-reveal patterns on 21st.dev were used as references.
- Design tokens, type, motion and layout rules: see [DESIGN.md](DESIGN.md).
- Stacking cards adapted from Khoa Phan's component on [21st.dev](https://21st.dev); magnetic buttons adapted from Motion Primitives on 21st.dev.
- Card tilt, text reveal, accordion, success check, error shake, shimmer and link-hover recipes from [Transitions.dev](https://transitions.dev) (`src/transitions/`).
