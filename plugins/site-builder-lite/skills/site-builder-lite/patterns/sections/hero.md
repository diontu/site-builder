---
id: hero
kind: section
pillars: [explain, act]
evidence: strong
permits: [faux-app-frame]
---
# Hero

**Purpose:** in the first screen, tell a first-time visitor what the product is, who it's for and the one thing to do next.

**Use:** always.

**Required content**
- Headline: what it does, in plain words (see `shared/copy.md`).
- Subhead: who it's for and how it differs, in 1–2 sentences.
- Primary CTA, plus at most one lighter secondary.
- One line of reassurance microcopy under the CTA.
- Hero mock (`shared/mocks.md`).
- Optional inline trust: `inline-rating` or `cta-quote`.

**Rules**
- Headline, subhead and primary CTA fit in the first viewport on desktop and mobile. 57% of viewing time is above the fold [nng-scroll].
- Put the headline top-left or top-centre, not low in a tall hero [nng-scroll].
- Surface key facts (price model, what you get) near the CTA. Users who saw a generic CTA stopped looking for information below it [nng-getstarted].
- No false floor. The next section peeks into the first viewport, and there is no full-bleed visual with a scroll arrow [nng-fold].
- The visual carries information: the product, not blobs or stock people [nng-photos].
- On mobile, the mock may drop below the CTA.

**Anti-patterns**
- Slogan headlines ("Work, reimagined").
- An eyebrow pill ("New: AI-powered ✨") over a giant centred headline with two equal buttons.
- A bouncing scroll arrow.
- Glowing orbs.

## Hero story (2026-12-08)
- The hero mock is a **story**: 5–7 beats that show the product doing its main job end to end, looping while on screen (`shared/motion.md`, `shared/mocks.md`). Write the beats in `brief.md` first.
- Nothing in the hero reveals on scroll (MOT-07): headline, CTA and mock are there at once.

## Layouts (2026-12-08)
- `split` (classic family): copy left, product right.
- `centered` (product-led family): a short centred headline (≤ 2 lines), sub, CTAs, then one
  large product mock across the container on a soft backdrop. Left-aligned on phones. Centred
  text is an [OPINION] choice: most fixations land on the left [nng-left-attention].
- At impact `showcase` the centred hero's product grows into place as the page scrolls (one big moment).
