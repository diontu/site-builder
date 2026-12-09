# SaaS pattern library (v1)

The skill builds a one-page SaaS site from these files. Each section pattern says what the
section is for, when to use it, what content it needs, and the rules it must follow.

## Pillars

Every section declares one or two pillars with `data-pillar="…"`. A section with no pillar has no
reason to exist. A section with three is doing too much and should be split.

| Pillar | Job | Examples |
|---|---|---|
| **Explain** | What it is, what it does, how it works | hero, feature rows, how it works |
| **Trust** | Why believe it | logos, quotes, ratings, guarantees, FAQ |
| **Act** | The action to take | CTAs, pricing, demo booking |
| **Orient** | Where am I, where is everything | nav, footer |

All four carry equal weight. The order of sections is flexible. Trust can be a full section or
an **inline element** (a guarantee line, a quote under a CTA) inside another section.

## How to read a pattern

- **Kind**: `section` is a full page section; `inline` sits inside another section.
- **Rules** end with a source key such as `[nng-zigzag]`, which `shared/sources.md` maps to a
  URL. `[OPINION]` means no credible evidence was found: it is a default and may be overridden.
  `[UNVERIFIED]` sources were read through search summaries only.
- **Evidence**: strong / moderate / weak for the pattern as a whole.
- **Permits** lists conventions that usually look AI-made but are allowed in this pattern, with
  the reason. Anywhere else the linter still flags them.
- **Never invent facts.** Quotes, logos, stats, ratings, prices, certifications and names come
  from the owner or become `[[NEEDS: …]]`. Since 2024 this is also US law for testimonials and
  reviews (FTC 16 CFR 465) [ftc-465].

## Files

- `archetype-saas.md` covers the page recipe: section order, primary-action modes and the
  layout chosen by feature count.
- `shared/` holds rules that cover every section: CTA rules, copy, product mocks, motion and
  accessibility, emphasis (the 1–2 sections that carry the argument), and sources.
- `sections/` holds one file per section or inline pattern.

| Pillar | Patterns |
|---|---|
| Explain | hero · scroll-story · how-it-works · feature-rows · feature-grid · feature-switcher · also-included · use-cases · integrations |
| Trust | logo-bar · stat-strip · inline-rating · cta-quote · guarantee-line · partner-quotes · case-study · security-badges · founder-note · faq |
| Act | pricing · demo-block · final-cta |
| Orient | nav · footer |
