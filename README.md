# site-builder

A Claude Code plugin that builds conversion-focused SaaS landing pages from a research-backed
pattern library.

**[Component gallery →](https://diontu.github.io/site-builder/)** Every component and variant in its raw form
(template code, default styling, placeholder text), with live previews, props and the skill's rules for each.

- **Every section has a job**: Explain, Trust, Act or Orient. A section with none doesn't ship.
- **Three dials** (`references/dials.md`): page family (classic, product-led, scroll story),
  mood (calm, warm, energetic, bold, precise) and an opt-in impact level (standard, expressive,
  showcase) with a budget of big moments the linter enforces.
- **Responsive by rule**: hamburger menu with a height animation, header CTA always on screen,
  no fixed bottom bars; checked at 360, 390, 768, 1024 and 1440 px.
- **24 section patterns**. Each one cites its sources (NN/g, Baymard, W3C, published A/B tests,
  academic work) and marks unsupported rules `[OPINION]`. See `skills/site-builder/patterns/`.
- **The product is the visual.** Pages use HTML/CSS mocks of the product, never stock photos or illustrations.
  The hero mock plays a short looping story of the product doing its job; feature mocks play their one action once.
- **Motion with a reason.** Reveals, hover response and transitions from one small shared script (`template/src/scripts/motion.ts`), all off under reduced motion.
- **Emphasis where it counts.** At most two statement-size sections, picked from the buyer's biggest doubts.
- **Nothing invented.** Proof comes from the owner or appears as `[[NEEDS: …]]`.
- **Checked before hand-off**:
  - `lint.py`: pillars, one primary action, nav, footer, motion fallbacks, AI tells.
  - `render_check.mjs`: first screen, trust near every ask, CTA spacing, mobile overflow, screenshots.

## Install

In Claude Code:

```
/plugin install site-builder --marketplace diontu/site-builder
```

An instructions-only edition with no scripts, `site-builder-lite`, is in
`plugins/site-builder-lite/` (install it the same way with that name).

Then ask for a landing page for your SaaS product, or run the skill by name: `/site-builder`.
Needs Node 18+ and Python 3.9+; the browser checks use Chrome when it is installed, otherwise
`npx playwright install chromium`.

## What it runs and fetches

- **Reads and writes** only the site folder it builds (by default a new folder in your project).
- **Runs locally:** `npm install` and `npm run build` for the Astro site (packages from the npm
  registry, versions in the site's `package.json`), `python3 scripts/lint.py` and
  `node scripts/render_check.mjs`. The render check serves the built site on `127.0.0.1` and opens
  it in Chrome or Playwright's Chromium to take screenshots; nothing leaves your machine.
- **Network:** npm packages at install time, and Google Fonts if the chosen style uses them
  (the generated page links to fonts.googleapis.com). The plugin sends no data anywhere,
  has no telemetry and needs no API keys.

## Layout

```
skills/site-builder/
  SKILL.md            workflow
  AI-TELLS.md         what makes a page look generated, and the permits
  patterns/           archetype, shared rules, 24 section patterns, sources
  references/         interview, style step
  template/           Astro starter: one component per pattern, tokens.css, mock helpers
  scripts/            lint.py, render_check.mjs, preflight.sh
examples/
  planly/             self-serve example: classic, warm, standard (fictional)
  planly-showcase/    same product: product-led, warm, showcase
  paperhill/          sales-led example: scroll story, calm, expressive (fictional)
  clipdeck/           self-serve: product-led, energetic, expressive (fictional)
  tracewell/          self-serve + sales: classic, bold, standard (fictional)
  keyline/            sales-led: scroll story, precise, showcase (fictional)
gallery/              the component gallery (GitHub Pages); raw/ renders each component with placeholder content
tests/                lint fixtures: python3 tests/run_tests.py
research/             the raw research notes the patterns were written from
```

## Run an example

```
cd examples/planly && npm install && npm run dev
```

## Build the gallery

```
cd examples/planly && npm install && cd ../..
for d in examples/*/ gallery/raw/ gallery/; do [ -e "$d/node_modules" ] || ln -s "$PWD/examples/planly/node_modules" "$d/node_modules"; done
cd gallery && node scripts/build.mjs && npx astro preview
```

It builds the raw component pages and the examples, screenshots every component with Playwright,
then builds the site into `gallery/dist`. The `gallery` workflow does the same on every push to main.

## License

MIT. The example companies, people, logos and numbers are fictional.

## Known choices

- WCAG 2.2.2 (a pause button on moving content) is deliberately not applied. Marquees pause
  on hover and focus, and stop under `prefers-reduced-motion`.
