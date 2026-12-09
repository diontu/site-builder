---
id: demo-block
kind: section
pillars: [act]
evidence: moderate (forms) / weak (schedulers)
---
# Demo booking block (sales-led)

**Purpose:** turn an interested evaluator into a booked call with little friction and clear expectations.

**Required content**
- A short form.
- "What happens next": who gets in touch, how fast, how long the call is, and what they'll see.
- An email or phone alternative.
- Optionally, a scheduler embed (Cal.com or Calendly URL).
- A compact price (see `pricing`).
- A trust element on screen (L3).
- If missing: `[[NEEDS: response time + call length + scheduler URL]]`.

**Rules**
- **3–5 fields.** Ask only for what you need to respond. At most 1–2 optional fields, labelled as optional [nng-contact] [nng-forms].
- Keep a field if it helps route or qualify the lead. Cutting fields isn't always a win [cxl-forms] [UNVERIFIED].
- One column. Labels visible, not placeholder-only. Use `autocomplete` and the correct input types [nng-forms] [wcag].
- Say when they'll hear back (most people expect 24 h). Speed matters: firms that replied within an hour were ~7× more likely to qualify the lead [nng-contact] [hbr-leads].
- Explain any field whose purpose isn't obvious [nng-b2btrust].
- Product information is never gated behind the form [nng-b2btrust].
- Offer "Watch a demo" as the weaker secondary CTA. In one test, a lower-commitment label won [gocardless].
- A scheduler embed has no independent evidence for or against [OPINION]. If used, it needs a keyboard-usable path and a fallback email link.

**Mobile:** "What happens next" sits above the form. The embed must not trap scrolling.

**Anti-patterns**
- 10+ required fields.
- A "Submit" button.
- No response time.
- Form → email → scheduler chains.
