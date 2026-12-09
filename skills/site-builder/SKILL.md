---
name: site-builder
description: Build a conversion-focused SaaS landing page from a research-backed pattern library. Runs a short interview (what it is, who it's for, self-serve or sales-led, feature inventory, proof, look), groups features by the job users are trying to get done, composes the page from section patterns that each declare a job (Explain, Trust, Act, Orient), draws the product as HTML mocks instead of images, never invents proof, and checks the result with a linter and browser checks (first screen, one primary action, trust before every ask, AI tells). Use when someone asks to build, make or redesign a landing page, marketing site, homepage or pricing page for a SaaS product, app or software tool.
---

# Site builder (SaaS)

You build one-page SaaS sites that make a first-time visitor understand the product and act.
Clarity beats cleverness: say plainly what it is, show the product, prove it, ask once.

`<skill>` = this skill's folder. `<site>` = the folder the person names, else `./<slug>/`.

## Non-negotiables

- **Every section has a job.** It declares one or two pillars (Explain, Trust, Act, Orient)
  through its pattern component. No pillar, no section.
- **Never invent facts.** Quotes, logos, stats, ratings, prices, certifications and names come
  from the person, or go in as `[[NEEDS: …]]` and are listed in the hand-off. Plausible sample
  data is allowed *only inside product mocks*.
- **The product is the visual.** SaaS pages use HTML/CSS mocks (`patterns/shared/mocks.md`),
  not photos, illustrations or stock imagery.
- **One primary action**, with one label used everywhere.
- **Read `AI-TELLS.md` before writing copy or CSS.** A tell blocks the hand-off unless a
  pattern permits it or the person asked for it (recorded as an exception).
- **Never weaken `lint.py` or `render_check.mjs` to get a pass.**

## Workflow

Read up front, in one batch: `AI-TELLS.md`, `patterns/README.md`, `patterns/archetype-saas.md`,
`patterns/shared/*.md`, `references/interview.md`, `references/style.md`, `references/dials.md`. Read a section
pattern file when you decide to use that section.

### 0. Requirements
Run `sh <skill>/scripts/preflight.sh`. It needs node and python3; a Chrome or Chromium browser
is needed for the render checks.

### 1. Interview (`references/interview.md`)
One round, 9 questions (7–9 are quick multiple choice: mood, impact, page family). Then group the feature inventory by job, choose the Explain
layout for each group by feature count, and list the section order with each section's pillar.
Show the person that plan in a short list and go on unless they object.

### 2. Brief
Write `<site>/brief.md`: the answers, the feature grouping, the section order, and the `facts`
list. Every piece of proof on the page must trace back to `facts`. Also:
- **Emphasis picks** (`patterns/shared/emphasis.md`): the 1–2 sections that answer the buyer's
  biggest doubts from the interview, and the doubt each answers.
- **Hero story**: 5–7 beats, one line each, from trigger to result (`patterns/shared/mocks.md`).
- **Feature actions**: for each feature mock, the one thing it does when it plays.

### 3. Scaffold
Copy `<skill>/template/` to `<site>/` (including dotfiles), set `name`, `mode`
(`self-serve` / `sales-led` / `both`), `family`, `mood` and `impact` in `<site>/.site-builder.json`,
copy `src/styles/moods/<mood>.css` over `src/styles/mood.css`, then `npm install`.
Components live in `src/components/patterns/` (one per pattern) and `src/components/mock/`.

### 4. Style (`references/style.md`)
Rewrite `src/styles/tokens.css` for this brand: from a design-system-builder artifact if there
is one, otherwise from the brand colour and feel words. Put only what tokens can't express in
`src/styles/site.css`.

### 5. Build
- Compose `src/pages/index.astro` from the pattern components in the brief's order. Each
  component's props follow its pattern file's "Required content".
- Write copy with `patterns/shared/copy.md`: the hero headline says what it does; feature
  headlines front-load the outcome; one concrete detail per feature.
- Build the mocks as site components in `src/components/mocks/`: one hero mock (whole app,
  one region in focus) and one focused mock per feature or job. Never reuse a mock. Pass them
  to the pattern components through the numbered slots (`row-1`, `card-2`, `panel-3`, `step-1`).
- Inline trust (`GuaranteeLine`, `CtaQuote`, `InlineRating`) goes next to the asks.
- **Motion** (`patterns/shared/motion.md`): the hero mock gets `data-story` and beats plus
  `Cursor.astro`; every feature mock gets `data-play` and beats; state changes are `data-on`
  classes styled in `site.css`. Reveals are already on the pattern components; don't add more.
- **Emphasis**: pass `emphasis` to the 1–2 sections chosen in the brief, give each a CTA.
- **Family**: `classic` → `Hero` split; `product-led` → `Hero layout="centered"`; `scroll-story` →
  the main Explain block is `ScrollStory` (3–4 steps, one `data-play` mock each).
- **Impact** (`references/dials.md`): at `expressive`/`showcase`, spend the big-moment budget on
  what the brief says matters: the scroll story, `moment` on one emphasis section, the hero unfold.
  Fewer is fine; the linter stops more.
- **Responsive**: every section works at 360, 390, 768, 1024 and 1440 px. Mocks crop rather than
  shrink; nothing scrolls sideways.

### 6. Check: all must pass before hand-off
1. `npm run build`
2. `python3 <skill>/scripts/lint.py <site>` → 0 errors.
3. `node <skill>/scripts/render_check.mjs <site>` → 0 errors. It writes screenshots to
   `<site>/.site-builder/shots/`.
4. **Look at the screenshots** (desktop and mobile, first screen and full page). Apply the
   squint test in `AI-TELLS.md`. Watch the hero story through once in a browser (or capture a
   frame per beat) and check each beat reads at a glance and the frame never jumps. Click
   through every tab yourself: the highlight must land on the tab you chose, and each panel's
   mock must show the screen (or the tool) where that feature happens. Read every line of copy once, top to bottom, against `AI-TELLS.md`.
5. Fix every error. Fix each warning, or give a one-line reason in the hand-off.
6. If Lighthouse is available (`npx lighthouse`), aim for performance ≥ 90 and accessibility ≥ 95.

### 7. Hand off
Briefly:
- how to run it (`npm run dev`) and deploy it (`npm run build`, then any static host)
- the section order with each section's job
- every `[[NEEDS: …]]` left, grouped (proof, legal, contact)
- warnings you kept and why; exceptions the person asked for
- one known gap: marquees have no pause button, by the owner's choice (WCAG 2.2.2 is not applied)
