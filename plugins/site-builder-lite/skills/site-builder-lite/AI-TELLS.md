# AI-TELLS.md: what makes a SaaS page look generated

A conversion page uses known patterns on purpose: a hero with a CTA, logos, pricing cards.
Those aren't tells. A **tell** is a pattern used as filler: there because every page has it,
not because this product needs it. The test is always the same: is the element carrying
something true and specific about *this* product?

## How enforcement works

1. In this edition there is no linter. **[check]** marks the rules you check yourself, line by
   line, with `references/checklist.md`; layout rules are checked on screenshots. A failed
   check blocks the hand-off.
2. **Permits.** A pattern can allow a convention that's usually a tell, for a stated reason
   (`patterns/sections/*.md` → `permits`). It is allowed only inside that pattern, and
   only within that pattern's limits (10+ logos for a logo marquee, 6+ quotes for a quote marquee, and so on).
3. **Exceptions.** If the owner explicitly asks for something, record it in
   `.site-builder.json` → `exceptions`: `{"rule": "VIS-02", "scope": "*", "reason": "…",
   "requested": "…"}`. Only the owner creates exceptions. Never skip a check to get a pass.

## Hard tells: never allowed

- **Invented facts.** Quotes, logos, stats, ratings, prices, certifications, customer names. Use
  `[[NEEDS: …]]`. (FTC 16 CFR 465 bans fake testimonials outright.)
- **CPY-01 [check]: AI vocabulary.** *seamless, unlock, supercharge, elevate, empower,
  effortless, next-gen, all-in-one, game-changer, cutting-edge, world-class, best-in-class,
  revolutionize, reimagined, streamline your, boost your productivity, …* (and words like them).
- **CPY-02 [check]: AI sentence shapes.** "Not just X, it's Y", "Whether you're X or Y",
  "Where X meets Y", "Say goodbye to", "Imagine a world", a "Ready to …?" closing heading,
  "Fast. Simple. Secure." staccato, "Powered by AI".
- **CPY-03 [check]: Generic CTA labels.** *Get started, Learn more, Sign up, Submit, Try it now.*
  Say what happens: *Start 14-day trial*, *Book a 20-min demo*.
- **CPY-04 [check]: Placeholders.** Lorem ipsum, Acme, Logoipsum, John Doe, example.com, 555 numbers.
- **VIS-01 [check]: Purple/indigo gradients and gradient text.**
- **VIS-02 [check]: Framework default colours as the brand** (Tailwind indigo-500, violet-500, blue-500, slate-900).
- **VIS-03 [check]: Glass and glow.** `backdrop-filter: blur`, blurred colour blobs, aurora meshes.
- **VIS-04 [check]: Emoji** as icons, bullets or decoration.
- **VIS-05 [check]: Fake product visuals.** Tilted or 3D device frames, mocks with no label,
  abstract illustrations standing in for the product, stock people at laptops.
- **MOT-01 [check]: Stock motion.** Bouncing scroll arrows, count-up numbers, typewriter headlines.
- **MOT-02 [check]: Broken beats.** A playing mock with no `data-steps`, or beats it never reaches; a play-once mock longer than 5 s.
- **MOT-03 [check]: Loops outside the hero.** Only the hero story loops. A looping feature mock becomes noise.
- **MOT-04: Motion with no meaning.** The same fade-up on every element; hover lift on cards that can't be clicked; animation that shows nothing the copy claims.
- **MOT-05 [check]: A fake cursor outside the hero story.**
- **MOT-06 [check, warn]: A still hero mock.** The hero shows a screenshot instead of the product doing its job.
- **MOT-07 [check]: Reveal in the hero.** The first screen fades in on load instead of simply being there.
- **MOT-08: Effects for their own sake.** Scroll-jacking or snapping, parallax on text or product
  UI, a pinned section that holds the only copy of something, more big moments than the impact
  level allows (check IMP), effects that stay on under reduced motion.

## Layout tells: allowed only through a permit

| ID | Tell | Allowed when |
|---|---|---|
| LAY-01 [check] | Logo or quote marquee | `logo-bar` with 10+ real logos; `partner-quotes` with 6+ short quotes |
| LAY-02 [check, warn] | Three-up icon cards | `feature-grid` with 3–6 real peer features, each specific; `pricing` with three real plans |
| LAY-03 [check] | Endless zigzag | `feature-rows` alternates only for 1–3 rows |
| LAY-04 [check] | Tab or carousel overload | ≤ 6 tabs; carousels hold 3–5 quotes; never auto-advance |
| LAY-05 | Eyebrow pill over a centred giant headline with two equal buttons | never: use a kicker only when it adds information |
| LAY-06 | Every section the same: centred heading, grey subline, three cards | vary width, tone and layout by what the content needs |
| LAY-07 | Filler sections ("Why choose us", "Our values") | never: every section needs a pillar and real content |

## Copy tells (review by reading)

- **CPY-05: Adjectives instead of facts.** "Powerful", "intuitive", "robust". Name the thing it does.
- **CPY-06: The same heading template everywhere** ("X that Y", "The X you need").
- **CPY-07 [check, warn]: The em-dash habit.** More than about 3 per 1,000 words.
- **CPY-08: Restating the hero** in every section.
- **CPY-09: FAQ filler.** "What makes you different?", "Is it easy to use?"

## Squint test (look at the screenshots)

Blur your eyes at `.site-builder/shots/desktop-full.png`. If it could be any SaaS (same blue
button, same three cards, same purple glow, same grey sublines), the page is generic. The fix
is usually more product (bigger, more specific mocks) and more specific copy, not more decoration.
