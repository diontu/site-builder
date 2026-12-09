# Motion and accessibility (every section)

Motion has one job here: make the product easier to understand, and make the page feel made
with care. It is never decoration for its own sake. In this edition you write it
yourself, once, as one small shared script and one CSS block (`references/build.md` →
"Motion"); every mock uses those hooks rather than its own timers.

## Owner decisions (2026-12-08)
- **WCAG 2.2.2 (Pause, Stop, Hide) is not applied.** Marquees and the hero story have no visible
  pause button. This is a known gap against WCAG Level A; say so in the hand-off if the client
  must meet WCAG.
- **The hero story loops while it is on screen; feature mocks play once.** This replaces the
  earlier "never loop" rule for the hero only.
- **Motion is built with CSS and one small shared script, no animation library.**

## Impact levels
Everything below is the `standard` level. `expressive` and `showcase` add big moments (a pinned
scroll story, statement reveals, the hero unfold) under a budget; see `references/dials.md`.
The mood (`references/moods.md`) sets the easing, durations, reveal distance and story pacing.

## The four kinds of motion

| Kind | Hook | Where | Rule |
|---|---|---|---|
| **Reveal** | `data-reveal`, `data-reveal-group` | Section heads, card groups, rows, the final CTA panel | Once, when scrolled into view. Fade and rise 14 px, ~0.6 s; groups stagger 70 ms per item. Rows slide in from the mock's side. Never in the hero (MOT-07): the first screen is there at once. |
| **Play once** | `data-play` + beats | Feature, step and panel mocks | Shows the feature doing its one thing (a field fills, a status flips, a bar grows). ≤ 5 s. Once started it finishes, even if scrolled past. Tab panels replay when chosen. |
| **Story** | `data-story` + beats | The hero mock only (MOT-03) | 5–7 beats that tell the product's main job end to end, 8–10 s per cycle, then a ~2.5 s rest, a short fade and a loop. Pauses off screen. May include the cursor. |
| **Response** | CSS only | Buttons, clickable cards, tabs, toggles, FAQ, nav, the mobile menu | Hover lift (buttons 1 px, clickable cards 3–4 px with a deeper shadow), press scale 0.98, sliding tab indicator, price crossfade, FAQ height animation, nav shadow once scrolled, the mobile menu opens with a height animation. |

**Beats** (on a `data-play` or `data-story` root):
- `data-steps="900,1200,…"`: one duration per beat (ms); the count is the number of beats.
- Inside: `data-at="k"` enters on beat k (`data-fx`: default fade-rise, `type` reveals left to
  right like typing, `grow` scales from the left like a bar, `pop`, `slide`, `drop`, `collapse`
  opens its own space, up to `--collapse-max`, default 120px: raise it on taller items or they
  get cut off); `data-until="k"` is the "before" state, removed at beat k;
  `data-on="k"` adds `.is-on` from beat k for state changes you style in `site.css`.
- `.mock-swap` stacks a before and an after in one spot so a status can flip in place.
- `.mock-toast` is the small notification that confirms what just happened.
- The fake cursor (hero only, MOT-05): `path` gives one `x,y` point in % per beat, starting at beat 0;
  `clicks` lists the beats that click. Hidden on small screens and under reduced motion.

## Rules
- **Hover lift only on things that can be clicked** [nng-flatui] [OPINION]. A card that lifts but
  goes nowhere promises a click that doesn't come (MOT-04).
- **Vary the reveal by pattern, not by element.** Headings and groups reveal; single paragraphs
  don't. The same fade-up on every element is a tell (MOT-04).
- **No count-up numbers.** The final value is in the DOM from the start [nng-scroll-anim].
- **No scroll-scrubbed scenes, parallax or tilted 3D** [wcag-233] [nng-anim-purpose].
- Moving content pauses on hover and on focus inside [wai-carousel-anim].
- **`prefers-reduced-motion: reduce`**: nothing is hidden waiting for a reveal, every mock and
  story shows its last beat, marquees become static, the cursor disappears, smooth scroll is
  instant [wcag-233]. Check it with reduced motion turned on.
- Without JavaScript nothing is hidden: reveals only hide content once the script has marked the page.
- Motion reads as advertising when it has no point, and gets ignored [nng-autoforward] [nng-banner].
  If a beat doesn't show something the copy claims, cut it.

## Accessibility (unchanged)
- Sticky elements never fully cover a focused element: `scroll-padding-top` equals the header height [wcag-2411].
- Skip link to main content. The same nav order everywhere [wcag].
- Help and contact sit in the same place on every page [wcag-326].
- Inputs use `autocomplete` and visible labels, not placeholder-only labels [wcag] [nng-forms].
- Information is never carried by colour alone (✓/✗ need text) [wcag].
- A mock's `aria-label` describes the whole story or action, end state included.
