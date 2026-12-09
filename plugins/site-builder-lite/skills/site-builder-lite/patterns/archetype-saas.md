# Archetype: SaaS landing page (one page)

## Primary-action modes

The interview asks: **"Do people sign up themselves, or talk to you first?"**

| Mode | Primary CTA | Act section | Secondary CTA |
|---|---|---|---|
| Self-serve | "Start free trial" / "Create free account" | `pricing` on the page | "See pricing" (anchor) or "Watch 2-min tour" |
| Sales-led | "Book a demo" | `demo-block`, **plus a starting price or range** if one exists (`pricing` in compact form) | "Watch a demo" |
| Both | self-serve CTA stays primary | `pricing` with a "Talk to sales" top tier | "Book a demo", visibly weaker |

Why sales-led still shows a price: B2B buyers rank pricing as their top information need and go
to competitors when it is hidden [nng-showprice] [nng-b2btrust]. If the owner truly has no
number, show `[[NEEDS: starting price or range]]` and tell them why.

## Default order

The order is flexible; this is a starting point that passes the checklist. There is no separate
"problem → outcome" section: the problem each feature solves should be plain from its headline
and its mock (owner decision, 2026-12-08).

1. `nav` (Orient + Act)
2. `hero` (Explain + Act), with an inline `inline-rating` or `cta-quote` if one exists
3. `logo-bar` (Trust), placed directly under the hero [hubspot-logos]
4. Explain block, chosen by feature count (below)
5. `partner-quotes` or `case-study` (Trust)
6. `how-it-works` (Explain), when setup isn't obvious
7. `integrations` / `use-cases` (Explain), when they apply
8. `pricing` or `demo-block` (Act), with `guarantee-line` (Trust) inside
9. `faq` (Trust + Orient), right after pricing
10. `security-badges` / `founder-note` (Trust), when they apply
11. `final-cta` (Act)
12. `footer` (Orient)

`stat-strip` (Explain + Trust) can sit anywhere it fits, often between the hero and the
features. Keep the whole page to the sections that have real content. An empty pattern is
worse than none.

## Explain layout by feature count

The interview collects a **feature inventory** (one line per feature). The skill groups the
features by **the job the user is trying to get done**, not by how the product is built, and
shows the grouping to the owner before building. Chunking is the evidence-backed principle; the
exact thresholds are opinion [nng-chunking] [cowan] [OPINION].

| Features in a job | Layout | Notes |
|---|---|---|
| 1–3 | `feature-rows` | NN/g supports alternating rows for 2–3 rows with informative images [nng-zigzag] |
| 4–6 | `feature-grid` (cards or bento), or **aligned** rows if every feature needs a real mock | |
| 7–12 | `feature-switcher` (tabs, or a list with a switching mock), ≤ 6 tabs | becomes an accordion on mobile [nng-tabs] |
| > 12, or clearly separate jobs | one Explain section **per job**, each applying this table | long tail goes into `also-included` |

Count mocks, not features. More than about 6 distinct mocks on one page means the inventory
needs cutting [OPINION].

## Page-level rules (checked with references/checklist.md)

| # | Rule | Severity | Basis |
|---|---|---|---|
| L1 | Every section has `data-pillar` with 1–2 pillars | error | skill rule |
| L2 | The first viewport (desktop 1440×900, mobile 390×844) contains an Explain headline and the primary CTA | error | [nng-scroll] [nng-homepage] |
| L3 | A trust element is on screen near or before every primary ask (pricing, demo form, final CTA) | error | [nng-commitment] [nng-b2btrust] |
| L4 | One primary action per page: one primary label, a filled button; secondary CTAs visibly lighter | error | [nng-flatui] [nng-consistency] |
| L5 | An in-page primary CTA at least every ~2 viewport heights on desktop (the header CTA doesn't count, since it is always there). Desktop only: on mobile the header, with its CTA, stays on screen | **warning** | [OPINION]: no study of CTA frequency exists |
| L6 | Nav: has the primary CTA, ≤ 5 links, visible on desktop, all anchors resolve | error (count = warning) | [nng-hamburger] [OPINION for count] |
| L7 | Footer has contact, privacy, terms and product links | error | [nng-footers] |
| L8 | Moving content pauses on hover and focus; `prefers-reduced-motion` gives a still version | error | [wai-carousel-anim] [wcag-233] |
| L9 | No leftover lorem ipsum or placeholder logos; `[[NEEDS:]]` allowed until launch and listed in the hand-off | error | skill rule |
| L10 | Lighthouse performance ≥ 90, accessibility ≥ 95 | error | skill rule |
| L11 | At most 2 emphasis sections besides the hero, chosen from the buyer's biggest doubts (`shared/emphasis.md`) | error | [OPINION] [nng-visual-hierarchy] |
| L12 | The stat strip never comes directly after the logo bar; stats sit after the claim they prove | error | [OPINION] |
| L13 | The logo bar shows logo marks, not typed names; a logo marquee moves right to left | marks = warning, direction = error | [OPINION] |
| TILE | A card's visual fills the card: no empty band above the mock, no small mock in a large empty box | error | [OPINION] |
| SWITCH | Choosing a tab doesn't move the tabs; the highlight and the shown panel match the chosen tab | error | [wai-tabs] [OPINION] |
| FAM | The page follows its family: product-led has a centred hero; scroll-story has a 3–4 step scroll story; one scroll story per page | error | `references/dials.md` |
| IMP | Big moments within budget: standard 0, expressive 2, showcase 3 | error | [OPINION] [nng-animation-usability] |
| MOB | Mobile: a hamburger disclosure (Esc closes, height animation); the header CTA stays on screen; nothing fixed to the bottom; no horizontal scroll at 360, 390, 768 or 1024 px | error | [apg-disclosure-nav] [nng-hamburger] |
| MOT | Motion rules in `shared/motion.md`: hero story loops, feature mocks play once, reveals land, reduced motion shows end states | error | [wcag-233] [OPINION] |
