---
id: faq
kind: section
pillars: [trust, orient]
evidence: moderate
---
# FAQ (objection handling)

**Purpose:** answer the real pre-purchase questions (billing, cancellation, security, migration, limits) where the decision happens.

**Use:** placed right after `pricing` or `demo-block` [nng-b2btrust] [OPINION on exact placement].

**Required content**
- 5–10 real questions from sales or support, in the customers' own words.
- Frank answers.
- If missing: `[[NEEDS: the questions prospects ask before buying]]`.
- Never invent questions [nng-faq].

**Rules**
- Factual, not marketing. Admit limitations [nng-faq].
- Cover switching costs and pricing questions [nng-b2btrust].
- An accordion: the whole heading is clickable, several items can be open at once, and the question text describes the answer [nng-accordions].
- Markup: `<button aria-expanded aria-controls>` inside headings [apg-accordion].
- With ≤ 4 questions, show them all open [nng-accordions].
- Crucial terms (price, card, contract) never live *only* inside the FAQ [nng-getstarted].

**Anti-patterns**
- "What makes us different?" / "Why choose us?" filler.
- An accordion that allows only one item open.
- A CTA button inside each answer.

## Motion (2026-12-08)
- Answers open and close with a smooth height change where the browser supports it; the + turns into −.
