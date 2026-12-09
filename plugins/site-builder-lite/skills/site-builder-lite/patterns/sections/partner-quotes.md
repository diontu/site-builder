---
id: partner-quotes
kind: section
pillars: [trust]
evidence: strong (carousel, a11y) / moderate (credibility) / weak (marquee)
permits: [quote-marquee, quote-carousel]
---
# Partner quotes (grid, marquee or carousel)

**Purpose:** show a range of real customer voices, preferably from the companies in `logo-bar`, so the logos and the quotes back each other up. Quotes from other customers are fine too. The logo bar is **not** linked to the quotes.

**Format by count**

| Quotes | Format | Why |
|---|---|---|
| 2 | static grid | too few to move |
| 3–5 longer quotes | **carousel** | users rarely go past ~5 frames [nng-carousels] |
| 6+ short quotes (≤ ~20 words) | **marquee** | breadth is the point; long text can't be read while moving [nng-autoforward] |

**Required content (per quote)**
- Verbatim text.
- Full name, role and company.
- A real headshot.
- The company logo, matching `logo-bar` when it's there.
- If missing: `[[NEEDS: quote N — text, name, role, company, photo]]`.
- Never pad the count.

**Credibility rules**
- Name, role, company and photo [nng-b2btrust] [cxl-social] [UNVERIFIED].
- Real people only [nng-photos].
- Specific and concrete [whiterose-specificity].
- At least one quote with a reservation ("We doubted the migration, but…"). All-positive sets look curated [nng-b2btrust] [baymard-ratings].
- Vary the roles and company sizes [nng-b2btrust].
- Link to a case study where one exists [stanford].

**Marquee**
- Slow: readable at ~3 words per second [nng-carousels].
- Pauses on hover and focus.
- When paused, each quote is whole on screen, never cut off with "…".
- Static grid under reduced motion [wcag-233].
- Duplicate loop copies are `aria-hidden` and not focusable.
- An optional second row reversed, on desktop only [OPINION].
- No pause button (owner decision).

**Carousel**
- **No autoplay** [nng-autoforward].
- Previous/next as real buttons, plus numbered or labelled pickers and swipe.
- "3 of 5" is announced [wai-carousel-func] [apg-carousel].
- Controls sit next to the slides [nng-carousels].
- The strongest quote goes first; many users see only frame 1 [nng-carousels].
- On mobile, a peek of the next card [nng-mobile-carousels].

**Permits:** `quote-marquee` for 6+ real short quotes; `quote-carousel` for 3–5.

**Anti-patterns**
- A grid of identical 5-star cards with stock avatars.
- "— Jessica, Marketing".
- Truncated quotes in a fast marquee.
- Tiny dots as the only control.
