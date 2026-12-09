# Hand-off checklist

This edition has no linter, so you run these checks yourself. Go through every line against
the built page (the HTML, the CSS and screenshots). **Error** lines block the hand-off.
**Warn** lines are fixed, or kept with a one-line reason in the hand-off. The IDs match the rules in
`AI-TELLS.md` and the pattern files.

## Page and code
- [ ] **COD-01** error: the `<title>` names the product and what it does (no "Astro", "Home", empty).
- [ ] **COD-02** error: no placeholder links (`#`, `javascript:`) on real controls.
- [ ] **COD-03** error: no lazy alt text ("image", "logo", "screenshot").
- [ ] **COD-04** error: `<html lang>`, a viewport meta tag and a meta description.

## Pillars and structure
- [ ] **L1** error: one `<main>`; every section has `data-pattern` and one or two known pillars.
- [ ] **L2** error: exactly one `<h1>`, in the hero. The first screen at 1440×900 and 390×844 shows the headline and the primary CTA without scrolling.
- [ ] **L3** error: a trust element (quote, rating, logos, guarantee, badges) is on screen near or before every ask: pricing, the demo block, the final CTA.
- [ ] **L4** error: one primary CTA label used everywhere, always a filled button; secondary actions never look primary.
- [ ] **CPY-03** error: no generic CTA labels (Get started, Learn more, Sign up, Submit, Try it now).
- [ ] **L5** warn: a primary CTA (the header counts while it is on screen) at least every ~2 screen heights.
- [ ] **L6** error: a nav with the primary CTA, 5 or fewer links (warn above), every anchor resolves.
- [ ] **L7** error: a full footer with email or phone, legal links (privacy, terms) and the main sections repeated (warn if few links).
- [ ] **L9** info: list every `[[NEEDS: …]]` left in the hand-off.
- [ ] **L11** error: at most 2 emphasis sections besides the hero.
- [ ] **L12** error: the stat strip never comes right after the logo bar.
- [ ] **L13** error: logo marks, not typed names (warn); a logo marquee moves right to left.

## Layout counts
- [ ] **LAY-01** error: logo marquee only with 10+ logos (warn under 4 logos); quote marquee only with 6+ quotes; a quote carousel holds 3–5; no marquee anywhere else.
- [ ] **LAY-02** warn: a feature grid holds 4–6 peer features.
- [ ] **LAY-03** error: alternating rows only for 1–3 rows.
- [ ] **LAY-04** error: 6 tabs or fewer.

## Dials (`dials.md`)
- [ ] **DIAL** error: family, mood and impact are known values.
- [ ] **FAM** error: product-led has a centred hero with one large mock; scroll-story has exactly one scroll story with 3–4 steps (warn: classic with a centred hero).
- [ ] **IMP** error: big moments (`data-moment`) within the budget: standard 0, expressive ≤ 2, showcase ≤ 3.

## Mobile
- [ ] **MOB-01** error: the nav has a menu button with `aria-expanded` and `aria-controls`; it opens with a height animation and Escape closes it.
- [ ] **MOB-02** error: nothing is fixed to the bottom of the screen.
- [ ] **MOB** error: at 360, 390, 768, 1024 and 1440 px nothing scrolls sideways and the header CTA stays on screen.

## Mocks and motion
- [ ] **VIS-05** error: every mock has an `aria-label`; no tilted or 3D frames.
- [ ] **TILE** error: a mock in a card fills the card; no small widget in a big empty box.
- [ ] **SWITCH** error: in a switcher, the highlight lands on the chosen tab and the panel shows that tab's mock; tabs never shift when chosen.
- [ ] **MOT-01** error: no bouncing arrows, count-up numbers or typewriter headlines.
- [ ] **MOT-02** error: every playing mock has `data-steps` covering every beat it uses (warn: a play-once mock longer than 5 s).
- [ ] **MOT-03** error: only the hero story loops (warn: one cycle longer than 10 s).
- [ ] **MOT-05** error: the fake cursor appears only in the hero story.
- [ ] **MOT-06** warn: the hero mock is a story, not a still picture.
- [ ] **MOT-07** error: no reveal or headline animation in the hero.
- [ ] **L8** error: marquees pause on hover and focus and stand still under reduced motion.
- [ ] Reduced motion on: every mock shows its final state and nothing moves on its own.

## Copy and visuals (`AI-TELLS.md`)
- [ ] **CPY-01** error: none of the AI vocabulary.
- [ ] **CPY-02** error: none of the AI sentence shapes.
- [ ] **CPY-04** error: no placeholders (Lorem ipsum, Acme, John Doe, example.com, 555 numbers).
- [ ] **CPY-07** warn: about 3 em dashes per 1,000 words at most.
- [ ] **CPY-10** warn: every proof-shaped claim (numbers, %, "trusted by") is in `brief.md` facts.
- [ ] **VIS-01** error: no gradient text and no purple or indigo gradients.
- [ ] **VIS-02** error: no framework default colour as the brand colour.
- [ ] **VIS-03** error: no glass panels or large blurred blobs.
- [ ] **VIS-04** error: no emoji in copy.
- [ ] The squint test in `AI-TELLS.md`, on the desktop and mobile screenshots.
