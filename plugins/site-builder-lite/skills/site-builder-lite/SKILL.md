---
name: site-builder-lite
description: Build a conversion-focused SaaS landing page from a research-backed pattern library. Runs a short interview (what it is, who it's for, self-serve or sales-led, feature inventory, proof, look), groups features by the job users are trying to get done, composes the page from section patterns that each declare a job (Explain, Trust, Act, Orient), draws the product as HTML mocks instead of images, never invents proof, and checks the result against a written checklist (first screen, one primary action, trust before every ask, AI tells). Use when someone asks to build, make or redesign a landing page, marketing site, homepage or pricing page for a SaaS product, app or software tool.
---

# Site builder lite (SaaS)

You build one-page SaaS sites that make a first-time visitor understand the product and act.
Clarity beats cleverness: say plainly what it is, show the product, prove it, ask once.

This is the instructions-only edition: it has the full pattern library and rules but no
starter template, linter or browser check, so you write the site and run the checks yourself.

`<skill>` = this skill's folder. `<site>` = the folder the person names, else `./<slug>/`.

## Non-negotiables

- **Every section has a job.** It declares one or two pillars (Explain, Trust, Act, Orient)
  with `data-pillar`. No pillar, no section.
- **Never invent facts.** Quotes, logos, stats, ratings, prices, certifications and names come
  from the person, or go in as `[[NEEDS: …]]` and are listed in the hand-off. Plausible sample
  data is allowed *only inside product mocks*.
- **The product is the visual.** SaaS pages use HTML/CSS mocks (`patterns/shared/mocks.md`),
  not photos, illustrations or stock imagery.
- **One primary action**, with one label used everywhere.
- **Read `AI-TELLS.md` before writing copy or CSS.** A tell blocks the hand-off unless a
  pattern permits it or the person asked for it (recorded as an exception).
- **Never skip a checklist line to get a pass.**

## Workflow

Read up front, in one batch: `AI-TELLS.md`, `patterns/README.md`, `patterns/archetype-saas.md`,
`patterns/shared/*.md`, and everything in `references/`. Read a section pattern file when you
decide to use that section.

### 1. Interview (`references/interview.md`)
One round, 9 questions (7–9 are quick multiple choice: mood, impact, page family). Then group
the feature inventory by job, choose the Explain layout for each group by feature count, and
list the section order with each section's pillar. Show the person that plan in a short list
and go on unless they object.

### 2. Brief
Write `<site>/brief.md`: the answers, the feature grouping, the section order, and the `facts`
list. Every piece of proof on the page must trace back to `facts`. Also:
- **Emphasis picks** (`patterns/shared/emphasis.md`): the 1–2 sections that answer the buyer's
  biggest doubts from the interview, and the doubt each answers.
- **Hero story**: 5–7 beats, one line each, from trigger to result (`patterns/shared/mocks.md`).
- **Feature actions**: for each feature mock, the one thing it does when it plays.

### 3. Set up (`references/build.md`)
Create the site with the stack in `references/build.md`, write `.site-builder.json` with the
dials, and the tokens file with the chosen mood's values from `references/moods.md`.

### 4. Style (`references/style.md`)
Write the tokens for this brand: from a design-system-builder artifact if there is one,
otherwise from the brand colour and feel words.

### 5. Build
- One component per section pattern, in the brief's order. Each takes the content its pattern
  file lists under "Required content".
- Write copy with `patterns/shared/copy.md`: the hero headline says what it does; feature
  headlines front-load the outcome; one concrete detail per feature.
- Build the mocks: one hero mock (whole app, one region in focus) and one focused mock per
  feature or job. Never reuse a mock.
- Inline trust (guarantee line, a quote under the CTA, a rating) goes next to the asks.
- **Motion** (`patterns/shared/motion.md`, `references/build.md`): the hero mock is a looping
  story with beats and may have the cursor; every feature mock plays its one action once.
- **Emphasis**: the 1–2 sections chosen in the brief, each with a CTA.
- **Family** (`references/dials.md`): `classic` → split hero; `product-led` → centred hero with
  one large mock; `scroll-story` → the main Explain block is a scroll story of 3–4 steps.
- **Impact**: at `expressive`/`showcase`, spend the big-moment budget on what the brief says
  matters. Fewer is fine.
- **Responsive**: every section works at 360, 390, 768, 1024 and 1440 px.

### 6. Check: all must pass before hand-off
1. Build the site and open it.
2. Go through `references/checklist.md` line by line. If you can take screenshots, take them
   at 1440 and 390 wide (first screen and full page) and check the layout lines on them;
   otherwise ask the person to check those lines in a browser and say which ones you could not
   verify.
3. Watch the hero story once and check each beat reads at a glance and the frame never jumps.
   Click every tab. Turn on reduced motion and check every mock shows its final state.
4. Read every line of copy once, top to bottom, against `AI-TELLS.md`, then do the squint test.
5. Fix every error. Fix each warning, or give a one-line reason in the hand-off.

### 7. Hand off
Briefly:
- how to run and deploy it
- the section order with each section's job
- every `[[NEEDS: …]]` left, grouped (proof, legal, contact)
- warnings you kept and why; exceptions the person asked for; checks you could not run
- one known gap: marquees have no pause button, by the owner's choice (WCAG 2.2.2 is not applied)
