# atlasiris.dk

Atlas Iris' own marketing site — professional websites for local Danish
businesses, built in days. Danish-language funnel: hero, pain card, results
strip, bento grid, founders, two paths, FAQ, final CTA. Design follows the
NTC reference layout wearing the Atlas Iris Brand Book v2 skin (see
`REBUILD-BRIEF.md` and `design-reference/`).

Domain: **atlasiris.dk** (DNS switch happens at go-live — manager session).

## Stack

- **Next.js** (App Router, TypeScript, Tailwind CSS v4)
- **Vercel** — hosting
- Self-hosted fonts: Fraunces + Inter variable woff2 in `src/fonts/`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

The front page is the printed brochure (v4, August 2026), top to bottom:
cover, "Din side. Dit navn. Din tid.", the route ("Sådan foregår det"),
Bag scenen, "Fem løfter, sort på hvidt" + the 10-day card, "Uden at koste
ekstra" + Kampagne, "Én fast pris. Ingen binding." (Hele pakken), Jonas &
Fran, FAQ, back cover. Copy is the brochure's, generalised from salon to
any local business, with the 10-day promise everywhere.

- `src/app/page.tsx` — the landing page, section by section
- `src/app/layout.tsx` — fonts, Danish metadata, JSON-LD, `Header`/`Footer`,
  the boot script that arms the opening sequence (first load of a session)
- `src/components/` — `Cover`, `Monogram` (the self-drawing A·I mark,
  generated from the logo master via `make-line-art.mjs`), `Route`,
  `CountUp`, `IntroControl`, `PbWindow`, `Wordmark`, `Header`, `Footer`
- `src/styles/` — SCSS: `_tokens.scss` (colours, type mixins), one partial
  per brochure part, `_motion.scss` for the opening; `brochure.scss` is the
  entry imported by the layout
- `src/lib/site.ts` — contact channel + site constants
- `src/app/globals.css` — Tailwind + the CSS custom-property tokens (header,
  footer and privacy page still use Tailwind utilities)

## Brand law (do not deviate)

Fraunces never bold · one italic blue word per headline · blue `#1F5FD8`
only on click targets · Danish copy, no tech jargon. The logo is the A·I
monogram (since 2026-07-13, masters in `design-reference/logo/`) — anything
with rings or an eye is the retired mark, never render it. Full rules in
`REBUILD-BRIEF.md`.

## Deploying

Vercel, no environment variables. Do not switch DNS from this repo — go-live
is handled by the manager session.
