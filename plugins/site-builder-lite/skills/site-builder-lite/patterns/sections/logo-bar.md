---
id: logo-bar
kind: section
pillars: [trust]
evidence: moderate
permits: [logo-marquee]
---
# Logo bar / logo marquee

**Purpose:** show at a glance that recognisable organisations, ideally the visitor's peers, already use the product.

**Use:** with at least ~5 real customer logos the audience will recognise, and permission to show them. With fewer, use one named `cta-quote` instead. Too little social proof backfires [nng-socialproof].

**Required content**
- SVG logos of real customers, each with permission.
- The company name as alt text.
- A truthful label: "Used by teams at" means customers, which is different from "Integrates with" or "As seen in".
- If missing: `[[NEEDS: customer logos (SVG) + permission to display]]`.

**Rules**
- **Static row by default** (5–8 logos). Use a **marquee** only when there are more logos than fit in one row (10–16) [OPINION]. Motion reads as an ad [nng-autoforward].
- Monochrome logos near a CTA or form. In one real A/B test, black-and-white logos beat colour by +34% in form submissions [workzone].
- Placed directly under the hero [hubspot-logos].
- **Logo marks, not typed names** (L13). A row of company names set in the site font reads as made up. Use each customer's SVG logo, monochrome; until they arrive, `[[NEEDS: SVG logo]]`. Example sites with fictional customers draw simple fictional marks (a glyph plus a wordmark) so the bar looks like the real thing.
- **A marquee moves right to left** (L13), the reading direction for the next logo to arrive from. One row, one speed, slow (`--marquee-duration` ≈ 60 s for 12 logos).
- **Nothing else follows it directly as more proof.** The stat strip goes later (L12).
- Logos don't stick in memory, so they can't be the only proof on the page [cxl-social] [UNVERIFIED].
- The label must not imply an endorsement that doesn't exist [ftc-465].

**Marquee behaviour**
- Slow and continuous.
- Pauses on hover and focus [wai-carousel-anim].
- Becomes a static wrapping grid under `prefers-reduced-motion` [wcag-233].
- Duplicate loop copies get `aria-hidden="true"` and empty alt text.
- No pause button (owner decision; see `shared/motion.md`).

**Permits:** `logo-marquee`, for 10 or more real logos.

**Mobile:** a 2–3 column grid at a legible size, or a slower single-row marquee.

**Anti-patterns**
- Logoipsum or Acme placeholders.
- Invented companies.
- 30 tiny logos.
- "Trusted by 10,000+ teams" with no source.
