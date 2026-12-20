# Project notes for Claude

Freelance portfolio for Aarya Thota (web developer, Breach Candy, Mumbai). The main goal is getting business owners to send a WhatsApp message asking for a **free website mockup**. Read `README.md` for the stack, commands and where content lives.

## Ground rules (from the owner, non-negotiable)

- Never fabricate projects, credentials, testimonials, metrics, screenshots, outcomes or contact details.
- Never show service prices. The FAQ says cost depends on scope and starts with a free mockup.
- Keep the free-mockup WhatsApp CTA prominent. The pre-filled message in `src/config/site.ts` is exact; don't reword it.
- Don't buy a domain or hosting, or start any paid plan, without asking.
- Coded previews (Flint, AEGIS, part of JARVIS) must stay labelled "Interface preview". There is no repo or real screenshot for Flint or AEGIS.

## Status

The design/build, SEO, accessibility and performance work is done and approved through Phase 2. All Phase 3 checks passed:
- `npm run build` and `npm run lint` pass.
- Lighthouse: mobile 94–96 performance with 100 for accessibility, best practices and SEO; desktop 100 across the board.
- No horizontal overflow from 320 to 1920 px.
- All links were checked.

## Next steps

1. Run it locally: `npm install`, then `npm run dev`.
2. Create a GitHub repo (`portfolio`, private) on the owner's chosen account, then push. The git history may be missing if this came from a zip; if so, run `git init`.
3. Deploy on Vercel (free Hobby plan) by importing the repo. `vercel.json` is ready. Once a domain exists, set `SITE_URL`.
4. Ask the owner:
   - for their LinkedIn URL (`linkedin` in `src/config/site.ts`; the icon appears when it is set);
   - whether the site's GitHub links should stay at github.com/aaryathota.
5. The contact form uses FormSubmit (aaryathota2@gmail.com). The first real submission sends an activation email, and the owner must click it once.
