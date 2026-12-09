---
id: feature-grid
kind: section
pillars: [explain]
evidence: moderate (cards) / none (bento)
permits: [three-up-cards]
---
# Feature grid / bento

**Purpose:** present 4–6 features of similar weight compactly, so people can browse.

**Use:** 4–6 features. Use **bento** (mixed tile sizes) only when 1–2 features clearly matter more; size must signal importance. **Skip** for 7 or more, or when visitors need to compare (lists beat cards) [nng-cards].

**Required content (per card)**
- A visible text title.
- One concrete sentence.
- A micro-mock, or a distinct, literal icon **with its label**.
- Bento: large tiles hold a real mock.

**Rules**
- Every card has the same internal structure: title in the same spot, same type sizes [nng-cards].
- Never an icon alone. If an icon takes more than ~5 s to think of, use a micro-mock instead [nng-icons].
- Icons are distinct from one another and literal [nng-picture].
- The most important feature goes top-left or in the largest tile [nng-cards].
- Cards look clickable (shadow plus hover lift) only if they link somewhere [nng-cards].

**Permits:** `three-up-cards`, when there are really 3–6 peer features, each with a specific title and a concrete sentence. It is the right layout for peers; it is a tell only when padded with vague filler.

**Mobile:** one column, ordered by importance. Consider a plain list for 5–6 features.

**Anti-patterns**
- Identical cards with emoji in pastel circles, titled "Lightning Fast" / "Secure" / "Seamless".
- Equal-weight "bento".
- Hover-tilt 3D.
- Padding the grid to a "nice" number of cards.

## Card visuals fill the card (2026-12-08, render check TILE)
- Cards in a row are the same height, so the visual takes **all the space left under the text**. No empty band between the text and the mock, and no mock floating in a big empty box.
- Balance the row: a mock with 2 small rows next to one with 6 leaves holes. Give each mock enough real content (rows, fields, a status line) to fill its card, or move the busy feature to a wider card.
- A mock never changes size while it plays (swap things in place with `.mock-swap`), or the whole row grows and empties the neighbours.
