---
id: how-it-works
kind: section
pillars: [explain]
evidence: moderate (format) / weak (conversion)
---
# How it works

**Purpose:** show the path from signup to first value as a short ordered sequence, so the product feels achievable.

**Use:** when setup or the workflow isn't obvious. **Skip** for generic filler ("Sign up → Use it → Succeed").

**Required content:** 3 (sometimes 4) real steps. Each has a verb-first title, one sentence with a concrete detail (time, tool, what appears), and a step mock.

**Rules**
- A numbered list (`<ol>`) [nng-f].
- The title's first words carry the action [nng-first2].
- Keep it to a few steps. Working memory holds about 4 chunks [cowan].
- Every visual has a text label [nng-picture].
- Whether the section lifts conversion is unknown; GoodUI's results are paywalled [goodui-52].

**Mobile:** a vertical list. Never a swipe carousel [nng-carousels].

**Anti-patterns**
- Three emoji cards: "Sign up / Customize / Succeed".
- Decorative connector arrows.
- Giant gradient numerals with no mock.

## Timeline layout (2026-12-08)
- `layout="timeline"` when time-to-value is the point: each step gets a `when` ("Day 1", "Days 2–5", "Day 14"). The line draws once in view and the steps follow it.
- When setup time is the buyer's main doubt, make this an **emphasis** section (`shared/emphasis.md`): statement headline ("Live in 14 days"), the condition in the sub ("our team does the setup with you"), a CTA under it.
