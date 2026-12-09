# CTA rules (every Act element)

## Primary CTA
- Pick one conversion goal per page: trial/signup (self-serve) or demo (sales-led) [nng-getstarted].
- The label is a verb plus the outcome and says what happens next ("Start 14-day trial", "Book a 20-min demo"). Never a bare "Get started", "Learn more" or "Submit" [nng-getstarted] [nng-3ia].
- The label is a promise. Don't style a sales call as a self-serve trial [nng-getstarted].
- Use the same label everywhere on the page: nav, hero, pricing, final band [nng-consistency].
- A filled, high-contrast button. No ghost, outline or text-only primary button: weak signifiers took about 22% longer to find [nng-flatui].
- Keep the primary colour for primary actions only [nng-flatui].
- Contrast: label 4.5:1, button edge against the background 3:1 [wcag].
- Touch target at least 24×24 CSS px; aim for about 44 px tall on mobile [wcag-258].

## Secondary CTA
- Outlined or tonal, visibly lighter than the primary but still clearly a button [nng-buttonstates] [nng-flatui].
- It gives information ("See pricing", "Watch 2-min tour"), never "Learn more" [nng-3ia].
- At most one secondary next to a primary [OPINION].
- Only add one when visitors need more information first. Never add it just for symmetry.

## Reassurance microcopy
- One line directly under the CTA covering the real objection (card, cancellation, setup time) [goodui-15] [nng-b2btrust].
- Only true statements. "No credit card required" must hold for the whole signup flow [nng-getstarted].
- Text contrast ≥ 4.5:1. No fine-print grey [wcag].
- Lift data is from single, bundled tests (+7% [cre-6-7], +29% [cre-microcopy]). Treat it as "can matter".

## Anti-patterns
- Two equal-weight buttons ("Get started" + "Learn more").
- Gradient pill with arrow and glow.
- A different label on every repeat.
- A CTA under every section, including the logo bar and FAQ items.
