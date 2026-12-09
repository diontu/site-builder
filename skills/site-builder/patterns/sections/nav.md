---
id: nav
kind: section
pillars: [orient, act]
evidence: strong (visible nav) / weak (link count)
---
# Navigation (sticky header)

**Purpose:** show what's on the page, let evaluators jump to pricing or demo, and keep the primary CTA reachable.

**Required content**
- Logo, linking to the top.
- ≤ 5 anchor links whose labels match the section headings (Product, Pricing, Customers, FAQ).
- "Sign in" for existing users.
- The primary CTA on the right, with the same label as the hero.

**Rules**
- Links visible on desktop. A hamburger on desktop cut nav use to 27% and made tasks ≥ 39% slower [nng-hamburger].
- ≤ 5 links is our default [OPINION]. There is no proven magic number; what matters is clear, specific labels [nng-hamburger].
- The header is compact and opaque. No translucent blur. No jumpy shrink animation [nng-sticky].
- On mobile it stays on screen with the CTA (see "Mobile header" below).
- Use `scroll-padding-top` so anchor targets and focused elements aren't hidden [wcag-2411].
- A skip link [wcag].
- Anchor jumps move focus to the target heading. Smooth scroll is off under reduced motion [nng-inpage] [wcag-233].

**Mobile:** with ≤ 4 links, show them; otherwise a menu button. The primary CTA stays visible outside the menu [nng-hamburger] [OPINION].

**Anti-patterns**
- "Solutions / Platform / Resources" on a one-pager.
- Glassmorphism.
- A 100 px header.

## Layout (2026-12-08)
- The brand (mark + product name) sits alone on the left. Links, Sign in and the CTA are grouped on the right, with a thin divider between the links and the account actions.
- The header is see-through over the hero and gains a hairline and a soft shadow once the page scrolls.

## Mobile header (2026-12-08, lint MOB-01, render check MOB)
- Brand left; the primary CTA and a hamburger button right. Keeping the CTA visible beside the menu
  button matters: hiding navigation cut discoverability by more than 20% [nng-hamburger] [nng-find-nav-mobile].
- The menu is a disclosure, not an ARIA menu: a `<button aria-expanded aria-controls>`, links in a
  `<nav>`, Esc closes it and returns focus to the button, choosing a link closes it [apg-disclosure-nav].
- It opens with a height animation (rows 0fr → 1fr, ≈ 300 ms) and links fade in with a small
  stagger; the three bars turn into a close icon. Reduced motion: no animation [chrome-height-auto] [nng-duration].
- The header stays on screen on mobile (no hide-on-scroll), so the CTA is always one tap away.
- **No fixed bottom CTA bar** (owner decision 2026-12-08, lint MOB-02). Persistent bars cost screen
  space on small screens [nng-sticky-headers]; the evidence for them is agency case studies [cre-sticky-cta].
