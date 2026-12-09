# Building the site

This edition ships no template or scripts: you write the site. Keep it small and plain.

## Stack

- **Default: Astro**, static output, CSS custom properties, no CSS framework. Set it up with
  Astro's own instructions (https://docs.astro.build/en/install-and-setup/) and add nothing
  else unless the person asks.
- **No Node available:** one `index.html` with one stylesheet and one small script. The rules
  are the same.
- No UI kit, no animation library, no icon font. Icons are one consistent stroke set drawn as
  inline SVG (24 px grid, 1.8 stroke, `currentColor`).

## Structure

- **One component (or one clearly marked block) per pattern** in `patterns/sections/`, named
  after it (Hero, LogoBar, FeatureRows, Pricing…). Each section element carries
  `data-pattern="<pattern-id>"` and `data-pillar="explain|trust|act|orient"` (one or two).
- **Tokens first.** One tokens file holds every colour, font, size, space, radius and shadow,
  plus the mood values from `moods.md`. Nothing else holds a raw colour or size.
- **Site settings** go in `.site-builder.json` at the site root: `name`, `mode`
  (`self-serve` / `sales-led` / `both`), `family`, `mood`, `impact`, and `exceptions` if the
  owner asks for any. Put the dials on `<html>` too: `data-family`, `data-mood`, `data-impact`.
- **The primary CTA** is a filled button with `data-cta="primary"` and the same label
  everywhere; secondary actions use `data-cta="secondary"` and an outline or text style.
- **Grids** use `minmax(0, 1fr)` columns so long content (code, URLs) can never push the page
  wider than the screen.

## Product mocks (`patterns/shared/mocks.md`)

- Each mock is HTML and CSS from the tokens, with `role="img"` and an `aria-label` that
  describes its end state. Skeleton bars are `aria-hidden`.
- **The app frame:** a flat bordered box, no browser bar. The sidebar is all or nothing (see
  "Frame" in `mocks.md`): pass it for whole screens and Slack-style scenes, leave it out for one
  feature up close. Make the frame a size container (`container-type: inline-size`) so a frame
  under 560 px turns the sidebar into an icon rail instead of hiding it.
- Feature mocks that are not a whole screen use a plain backdrop (no frame).

## Motion (`patterns/shared/motion.md`)

Write one small script and one CSS block, shared by every mock:

- **Reveal**: elements with `data-reveal` (or children of `data-reveal-group`) start hidden only
  once the script has run (put a `js` class on `<html>` first), fade and rise by `--reveal-y`
  over `--reveal-dur` when they scroll into view (IntersectionObserver), groups staggered by
  `--stagger`. Never inside the hero.
- **Beats**: a root with `data-story` (hero, loops while on screen, pauses off screen) or
  `data-play` (feature mocks, plays once when it first scrolls into view, finishes even if
  scrolled past, replays when its tab is chosen) reads `data-steps="900,1200,…"` (ms, each
  multiplied by `--beat-scale`) and sets the current beat on the root. Inside it:
  `data-at="k"` shows from beat k (with `data-fx` = `type`, `grow`, `pop`, `slide`, `drop` or
  `collapse`), `data-until="k"` hides from beat k, `data-on="k"` adds `.is-on` from beat k.
  A story rests about 2.5 s on its last beat, fades and starts again.
- **Reduced motion and no script**: every mock shows its final beat, reveals are already
  visible, the cursor is hidden, marquees stand still. Check this yourself.
- **Big moments** (impact `expressive`/`showcase`, `dials.md`) are marked `data-moment` and
  counted against the budget. The pinned scroll story picks the step in the middle of the
  screen; it never takes over scrolling.

## Mobile

- The header keeps the brand, the primary CTA and a menu button (a `<button>` with
  `aria-expanded` and `aria-controls`). The menu opens with a height animation and closes on
  Escape. No fixed bar at the bottom of the screen.
- Check 360, 390, 768, 1024 and 1440 px wide: nothing scrolls sideways, mocks crop rather than
  shrink.
