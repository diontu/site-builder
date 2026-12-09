# The three dials: family, mood, impact

Every site sets three dials in `.site-builder.json`. They are chosen in the interview (Q7–Q9),
recorded in `brief.md` with a one-line reason each, and enforced by the linter. The section
library stays the same; the dials change the page's shape, its feeling and how far the effects go.

```json
{ "family": "classic", "mood": "calm", "impact": "standard" }
```

## 1. Family: the page's shape

No controlled study compares these families with each other; the choice follows the product and
the buyer [OPINION]. Page length follows complexity, price and how well buyers know the
category [cxl-long-short] [nng-scrolling-attention].

| Family | Hero | Main Explain block | Pick it when |
|---|---|---|---|
| **classic** (default) | `split`: copy left, mock right | feature grids, rows, a switcher, by feature count | most products; buyers compare features |
| **product-led** | `centered`: centred headline, then one large product mock across the container | dense grid or bento, then proof | the UI itself sells it; the product is easy to show in one screen |
| **scroll-story** | `split` or `centered` | `scroll-story`: one pinned visual, 3–4 steps scrolling past | the product is a sequence (arrives → checked → approved → paid) |

Rules
- One family per page. Any family may include **one** `scroll-story` section at impact
  `expressive` or above; the scroll-story family requires it (lint FAM).
- Important copy sits on the left on wide screens: ~80% of fixations land on the left half
  [nng-left-attention]. The product-led centred headline is the exception, and it is short
  (≤ 2 lines) [OPINION]. On phones every family is left-aligned.
- The first screen stays simple and conventional: logo top-left, nav top, headline, CTA, product.
  Novelty in the hero layout lowers appeal judged in the first 50 ms [tuch-2012] [lindgaard-2006].
- Later (not in v1): **editorial** (one reading column, the argument as a story) and
  **comparison-led** ("old way vs. us", a ≤ 5-column comparison table [nng-comparison-tables]).

## 2. Mood: the feeling

A mood is a bundle, so the feeling is consistent: motion personality, shape, display weight and
copy voice. `src/styles/mood.css` is a copy of one file from `src/styles/moods/`. Tokens own
colour, fonts and sizes; the mood owns easing, durations, reveal distance, story pacing
(`--beat-scale`), hover lift, radius and display weight.

| Mood | For | Motion | Shape and type | Colour (style step) | Voice |
|---|---|---|---|---|---|
| **calm** (calm & assured) | finance, health, compliance | productive curves, 200 ms, slow reveals, stories ×1.15 | 10 px radius, 600 weight | low saturation, light grounds, one saturated accent | casual, serious, matter-of-fact |
| **warm** (warm & human) | small teams, services | gentle, 220 ms, soft rise | 16–24 px radius, 650 | warm neutrals, soft accent | casual, friendly, moderately enthusiastic |
| **energetic** | creators, consumer, growth | expressive curves, quick staggers, overshoot on hover only | 14–22 px radius, 750 | higher saturation on small elements | casual, enthusiastic (one note per section) |
| **bold** (bold & confident) | category leaders, dev tools | short, decisive, 160 ms | 3–6 px radius, 800, larger statements | high contrast, near-black and one accent | plain, matter-of-fact, confident |
| **precise** (precise & technical) | infrastructure, data, security | short productive, 150 ms | 4–8 px radius, 600, mono for figures | neutral, cool | formal-leaning, exact, no superlatives |

Evidence behind the bundle
- Motion personality: Carbon's **productive** motion (≈ 150–240 ms, restrained curves) reads as
  efficient and calm; **expressive** motion (≈ 240–400 ms) is for significant moments and reads
  as more energetic [carbon-motion]. Keep UI responses 100–500 ms [nng-duration].
- Colour: saturation and brightness move arousal and pleasantness more than hue does. Calm =
  lower saturation on large areas; energy = saturation on small elements [wilms-oberfeld]
  [valdez-mehrabian]. Hue-meaning claims ("orange = urgency") are weak; don't make them.
- Shape: rounded forms read as friendlier and angular as harder or more durable [bar-neta-2006]
  [aps-jiang]. A weak cue that copy can override; radius follows it [OPINION].
- Type: typeface personality changes perceived character [shaikh-2006] [hazlett-2013]; match it
  to the content, never against it.
- Voice: casual, respectful, moderately enthusiastic copy scored best on trust, and trust drove
  desirability far more than friendliness. Humour and irreverence cost trust; never near pricing,
  security or billing [nng-tone-study] [nng-tone-dimensions]. Write at a 5th–8th grade reading
  level [unbounce-saas]. The brief lists 3–4 tone words and 2–3 anti-tone words.
- Polish is a trust feature: visual appeal drives early trust judgements [lindgaard-2011]
  [fogg-credibility], but it forgives only minor problems [nng-aesthetic-usability].

The mood comes from the feel words (interview Q7). The builder names the mood it picked and why.

## 3. Impact: how far the effects go (opt-in)

Default `standard`. A **big moment** is an effect that takes over attention for a beat; each is
marked `data-moment` and the linter counts them (lint IMP): standard 0, expressive ≤ 2,
showcase ≤ 3.

| Level | Adds | Big moments available |
|---|---|---|
| **standard** | everything in `shared/motion.md`: reveals, hero story, play-once mocks, hover response | none |
| **expressive** | emphasis bands open out to full width as they enter (ambient, not counted); deeper hover | **scroll story** (pinned); **line-by-line statement** on an emphasis section marked `moment` |
| **showcase** | everything in expressive; deeper mock shadows | **hero unfold** (product-led: the hero product grows into place as you scroll, its backdrop drifts); **word-by-word statement** instead of lines |

Guardrails (every level)
- Scrolling is never taken over: pinned content moves 1:1 with the user's scroll; no snapping,
  no speed or direction changes [nng-scrolljacking]. 3–4 steps, below the hero, one visual per
  step [mckenna-narrative-flow].
- No parallax on text or product UI; only a backdrop layer may drift [nng-parallax] [wcag-233]
  [ala-vestibular].
- Scroll-linked effects use CSS scroll timelines on `transform`, `opacity` and `clip-path`, inside
  `@supports (animation-timeline: view())`, with the finished state as the fallback [chrome-sda]
  [mdn-animation-timeline] [webdev-animations] [lh-noncomposited].
- The first screen is there at once: no headline reveal, no fade from 0 in the hero; it delays
  LCP [shopify-lcp-animation] (lint MOT-07).
- `prefers-reduced-motion: reduce` turns every effect off and shows end states [webdev-reduced-motion].
- Phones and screens under 961 px fall back to standard: scroll stories stack, the hero doesn't unfold.
- Budgets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, Lighthouse performance ≥ 90 [webdev-vitals] [webdev-inp].
- Still banned at every level: tilt and glow, count-up numbers, scroll-jacking, looping feature mocks.

Pick `expressive` when there is one sequence worth telling (a workflow) or one statement worth
landing. Pick `showcase` only for launches and brand moments where the product UI is the hero.
