# Pattern library evidence: Act + Orient pillars

Scope: conversion-focused one-page SaaS landing pages (self-serve or sales-led).
Researched 2026-12-08. Sources limited to NN/g, Baymard, W3C/WCAG, academic papers, and A/B write-ups that publish a test design. Every rule carries a source URL or is marked [OPINION].

How to read the tags:
- [URL] = the source states this directly (paraphrased).
- [URL, inferred] = the rule is our application of the source's finding to SaaS landing pages; the source does not test SaaS pages specifically.
- [OPINION] = no credible evidence found; common practice or reasoning only.
- "Evidence strength" rates the whole pattern: strong = controlled study or large eyetracking/usability research plus standards; moderate = solid usability research not specific to this exact context, or several A/B tests with bundled changes; weak = vendor data, single unreplicated tests, or opinion.

Caveats that apply throughout:
- Much NN/g work is 2010-2018 and not SaaS-specific. Its principles have held up in later NN/g studies, but the exact numbers are dated.
- GoodUI.org publishes test designs and sample sizes, but effect sizes sit behind a paywall. GoodUI is cited only to show a pattern has been tested repeatedly, never for direction or size.
- CXL blog pages returned 403 to our fetcher. CXL figures below come from search-result extracts of those pages and are flagged "(not fetched)".
- Single-company A/B write-ups (GoCardless, Conversion Rate Experts) rarely give sample sizes. Read them as "this can matter", not "this will lift X%".

---

## Cross-cutting evidence (referenced by several patterns)

| Finding | Source |
|---|---|
| 57% of viewing time is above the fold, 74% in the first two screenfuls, 81% in the first three (2018 eyetracking, 120 participants, 1920x1080). Down from 80% above the fold in 2010. | https://www.nngroup.com/articles/scrolling-and-attention/ |
| The 100px just above the fold got 102% more views than the 100px just below it. Users scroll only when visible content gives them a reason to. | https://www.nngroup.com/articles/page-fold-manifesto/ |
| "False floors" (sparse first screen, full-bleed image) make users think the page has ended. Don't rely on scroll arrows. | https://www.nngroup.com/articles/page-fold-manifesto/ ; https://www.nngroup.com/articles/scrolling-and-attention/ |
| Layer-cake scanning: on well-structured pages users read headings and subheadings and dip into body text only where relevant. It is the most efficient pattern. The F-pattern appears on unstructured text and makes users miss content. | https://www.nngroup.com/articles/layer-cake-pattern-scanning/ |
| A homepage needs a one-sentence tagline that says what the company does. Only 36% of sites in one NN/g review complied. | https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/ ; https://www.nngroup.com/articles/most-violated-homepage-guidelines/ |
| A generic "Get Started" CTA drew clicks but misled users. In eyetracking, users who saw it above the fold stopped looking for information below it. | https://www.nngroup.com/articles/get-started/ |
| Weak signifiers (ghost buttons, links styled like text) caused ~22% longer find time and ~25% more fixations (71 participants, between-subjects, p<0.05). | https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/ |
| Decorative and stock images are ignored ("hot potato" pattern). Real product and people photos are scrutinized. | https://www.nngroup.com/articles/photos-as-web-content/ ; https://www.nngroup.com/articles/zigzag-page-layout/ |
| Zigzag image-text layouts make decorative images harder to ignore and scanning less efficient. | https://www.nngroup.com/articles/zigzag-page-layout/ |
| Choice overload meta-analysis (50 experiments, N=5,036): mean effect is about zero, with high variance between studies. "Fewer options always convert better" is not established. | https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf ; https://ideas.repec.org/a/oup/jconrs/v37y2010i3p409-425.html |
| Decoy (asymmetric dominance) effect: Huber, Payne & Puto 1982. Compromise / extremeness aversion: Simonson 1989. Replication across 5 studies with realistic stimuli failed to find a reliable decoy effect ("The Limits of Attraction", JMR 2014). | https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf ; https://www.gsb.stanford.edu/insights/itamar-simonson-what-influences-shoppers |

---

## 1. Hero / first screen

### Hero: what-it-is headline + specific CTA
- Pillar(s): Orient (primary), Act
- Purpose (one line): In the first screen, tell a first-time visitor what the product is, who it's for, and the one thing to do next.
- Use when / don't use when: Always, on every landing page. Even well-known brands need it, because the page exists to reach new users [https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/].
- Required content:
  - Headline: plain statement of what the product does, in the user's words (category + outcome). Not a slogan.
  - Subhead: one or two sentences on who it's for and how it differs, or the key mechanism.
  - Primary CTA: a specific verb-led label naming the next step (e.g. "Start free trial", "Book a 20-min demo").
  - Optional secondary CTA, visually lighter (e.g. "See pricing", "Watch 2-min demo").
  - Friction-reducing microcopy under the CTA (see CTA section).
  - A real product visual: UI screenshot or short clip of the product in use.
  - The start of the next section visible above the fold, to avoid a false floor.
- Rules:
  - The headline or a one-line tagline must say what the company/product does. Avoid vague slogans. Test: swap taglines with three competitors and check whether people can still tell which company does what [https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/] [https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/].
  - "Powered by AI" (or any technology label) is not a value proposition. State the user benefit [https://www.nngroup.com/articles/powered-by-ai-is-not-a-value-proposition/].
  - Put the highest-priority content and the main CTA in the first screen, since 57% of viewing time lands there. But also design the second and third screens, which hold another ~24% [https://www.nngroup.com/articles/scrolling-and-attention/].
  - Within the first screen, most attention goes to the top half and the left. Put the headline top-left or top-center, not low in a tall hero [https://www.nngroup.com/articles/scrolling-and-attention/] [https://www.nngroup.com/articles/zigzag-page-layout/].
  - Don't let the CTA be the only information. Users who see a generic CTA may assume nothing useful lies below. Surface key facts (price model, what you get) near the CTA [https://www.nngroup.com/articles/get-started/].
  - The hero visual must carry information (real product UI, real output). Decorative or abstract visuals and stock people get ignored [https://www.nngroup.com/articles/photos-as-web-content/] [https://www.nngroup.com/articles/zigzag-page-layout/].
  - Avoid images that contain lots of text or are too complex. They compete with the headline [https://www.nngroup.com/articles/zigzag-page-layout/].
  - Avoid a false floor: don't fill the first screen with a full-bleed visual and a scroll arrow. Let the next section peek in [https://www.nngroup.com/articles/page-fold-manifesto/].
  - Text over images needs sufficient contrast (WCAG 1.4.3, 4.5:1 for body text) [https://www.nngroup.com/articles/text-over-images/] [https://www.w3.org/TR/WCAG22/].
  - Write the page `<title>` as company name + brief description [https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/].
  - Keep the hero to one primary CTA and at most one secondary [OPINION, consistent with https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/ "emphasize top 1-4 tasks"].
- Mobile behavior: The headline, subhead, and primary CTA must fit in the first mobile viewport. The product visual can move below the CTA. Keep the CTA full-width or large enough for touch: WCAG 2.5.8 minimum 24x24 CSS px [https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html], NN/g advises about 1cm x 1cm [https://www.nngroup.com/articles/sticky-headers/]. Fold position varies by device, so check real viewports [https://www.nngroup.com/articles/page-fold-manifesto/].
- Anti-patterns (incl. AI-looking versions):
  - Slogan headlines that could belong to any company ("Work, reimagined", "The future of X is here", "Unlock your potential").
  - Headline about AI or the technology instead of the outcome.
  - Abstract gradient blobs, 3D shapes, glowing orbs, or stock people with laptops in place of product UI.
  - Centered hero with eyebrow pill ("New: AI-powered ✨"), giant headline, two equal-weight buttons, and a faux browser mockup with lorem-like UI.
  - Two CTAs of identical weight ("Get started" + "Learn more").
  - "Get Started" with no information about what starts.
  - A full-viewport hero with a bouncing scroll arrow.
- Evidence strength: strong (tagline, attention distribution, images). Moderate on exact layout.

---

## 2. CTA design

### Primary CTA: one action, specific label
- Pillar(s): Act
- Purpose (one line): Make the single conversion action obvious, and make clear what happens when it's clicked.
- Use when / don't use when: Every page. Choose one conversion goal per page (trial/signup for self-serve, demo for sales-led). Hybrid pages still pick one primary.
- Required content: Verb + object label that names the outcome; a visually dominant filled button; optional one-line reassurance beneath.
- Rules:
  - Label says what will happen next. Avoid generic "Get Started", "Learn more", "Submit" [https://www.nngroup.com/articles/get-started/] [https://www.nngroup.com/articles/3-ia-mistakes/].
  - Labels should be brief, informative, verb-led, and free of branded terms [https://www.nngroup.com/articles/ux-writing-study-guide/].
  - Treat the CTA as a promise. If it leads to a sales call, don't label it like a self-serve trial. Mismatches raise clicks short-term and erode trust [https://www.nngroup.com/articles/get-started/].
  - Label wording can matter a lot. GoCardless changed "Request a demo" to "Watch a demo" and reported +139% conversions (7 days, 95% confidence, sample size not published). Lower-commitment wording can win, but this is a single test [https://gocardless.com/blog/one-word-abtest].
  - The primary button must be a filled, high-contrast button. Don't use ghost/outline or text-only styling for the primary action [https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/].
  - Reserve the primary button color for primary actions only, so it keeps its meaning [https://www.nngroup.com/articles/flat-design-best-practices/].
  - Use one consistent label for the same action everywhere on the page [https://www.nngroup.com/articles/consistency-and-standards/].
  - Button text contrast at least 4.5:1, and button boundary against background at least 3:1 (WCAG 1.4.3 / 1.4.11) [https://www.w3.org/TR/WCAG22/].
- Mobile behavior: Full-width or near full-width in narrow viewports; min 24x24 CSS px (WCAG 2.5.8) [https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html], ideally ~1cm square or larger [https://www.nngroup.com/articles/sticky-headers/].
- Anti-patterns: "Get started" / "Try it now" / "Let's go" with no object; a different label on every repeat; gradient pill buttons with an arrow icon and glow; a primary CTA that opens a modal asking for a phone number.
- Evidence strength: strong (label specificity, signifier strength). Weak on any specific % lift.

### Secondary CTA: lighter weight
- Pillar(s): Act, Orient
- Purpose (one line): Give not-yet-ready visitors a lower-commitment path (see pricing, watch demo) without competing with the primary.
- Use when / don't use when: Use when a meaningful share of visitors need information before committing (most B2B). Don't add one just for symmetry.
- Required content: Specific label ("See pricing", "Watch 2-min product tour"), lower visual weight.
- Rules:
  - Secondary actions get medium emphasis (outlined or tonal), primary gets the strongest (filled) [https://www.nngroup.com/articles/button-states-communicate-interaction/].
  - Don't make the secondary so faint it reads as non-clickable. Ghost buttons reduce findability and confidence [https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/].
  - Prefer an information-giving secondary (pricing, tour) over "Learn more". "Learn more" has low information scent [https://www.nngroup.com/articles/3-ia-mistakes/].
- Mobile behavior: Stack below the primary, full width, visibly secondary.
- Anti-patterns: Two identical buttons; "Learn more" as secondary; a secondary that leads to the same form as the primary.
- Evidence strength: moderate.

### Reassurance microcopy near CTA ("No credit card required")
- Pillar(s): Act
- Purpose (one line): Remove the specific fear that stops the click (cost, card, lock-in, spam, sales pressure).
- Use when / don't use when: Use when the statement is true and addresses a real objection. Don't list claims that aren't true (e.g. "no credit card" when a card is required at step 2).
- Required content: 1 line, 2-4 short reassurances, directly under or beside the CTA.
- Rules:
  - Don't require a credit card for a free trial if you can avoid it. B2B users read the requirement as a tactic to make them forget to cancel. Use a low-friction identifier such as email [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - If you ask for information, say why [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Reassurance placed right next to the CTA has been tested repeatedly (GoodUI "Bulleted Reassurances", 19 tests, effect sizes paywalled) [https://goodui.org/patterns/15/].
  - Conversion Rate Experts added "No credit card required. Cancel anytime." above a free-plan CTA, bundled with a new proof line: +7% sign-ups (sample size not published, changes not isolated) [https://conversion-rate-experts.com/six-seven-win-report/].
  - A money-back guarantee line under an "Enroll Now" button was reported at +29% sales (single test, not SaaS) [https://conversion-rate-experts.com/button-microcopy-win-report/].
  - Surface important terms (price, fees, commitment) near the CTA, not in the footer. Users who discover them late feel misled [https://www.nngroup.com/articles/get-started/].
- Mobile behavior: Keep it on one or two lines directly under the button; don't hide it behind an info icon.
- Anti-patterns: A row of 5+ checkmark badges; "Trusted by 10,000+ teams" with no source; tiny grey text below contrast minimums; reassurances that contradict the signup flow.
- Evidence strength: moderate for the principle (NN/g trust research). Weak for size of lift (bundled single tests).

### CTA repetition down the page
- Pillar(s): Act
- Purpose (one line): Let visitors act at the point they become convinced, without scrolling back up.
- Use when / don't use when: Use on any page longer than ~3 screens. A short page needs only hero + final CTA.
- Required content: The same primary label after major persuasive sections (after product/benefits, after pricing, final band).
- Rules:
  - Attention falls off sharply after the first 2-3 screens (74% in the first two, 81% in the first three), so users who read further are evaluating. Give them an action where they are [https://www.nngroup.com/articles/scrolling-and-attention/, inferred].
  - Repeat the same label; don't invent new labels per section [https://www.nngroup.com/articles/consistency-and-standards/].
  - Frequency: roughly after every second or third major section, plus pricing and the final band [OPINION; no controlled study of frequency found].
- Mobile behavior: Same placement; consider a sticky CTA instead of many repeats (see below).
- Anti-patterns: A CTA button under every single section, including FAQ items and the logo strip; a different color or label each time.
- Evidence strength: weak (reasoned from attention data; no direct test of repetition frequency found).

### Sticky CTA (header button or mobile bottom bar)
- Pillar(s): Act
- Purpose (one line): Keep the primary action reachable on long pages.
- Use when / don't use when: Use on long pages, especially mobile. Don't use if it covers content or focused elements, or on short pages.
- Required content: The primary CTA label; compact height.
- Rules:
  - Sticky CTAs are among the most-tested patterns (GoodUI #41: 29 tests meta-analyzed, mostly product/cart pages; results paywalled, so direction is unverified) [https://goodui.org/patterns/41/].
  - Keep persistent bars as small as possible, opaque, and non-animated [https://www.nngroup.com/articles/sticky-headers/].
  - A sticky header or footer must never fully hide a keyboard-focused element (WCAG 2.2 SC 2.4.11, AA). Use `scroll-padding` to offset [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html] [https://www.w3.org/WAI/WCAG22/Techniques/failures/F110].
  - Show the mobile sticky CTA only after the hero CTA scrolls out of view, so it doesn't duplicate it on screen [OPINION; matches several GoodUI test designs at https://goodui.org/patterns/41/].
- Mobile behavior: Bottom bar, one button, min 44-48px tall, safe-area padding. Hide while the keyboard is open.
- Anti-patterns: Sticky bar plus chat bubble plus cookie banner stacking on mobile; translucent or blurred bars that reduce readability [https://www.nngroup.com/articles/sticky-headers/].
- Evidence strength: weak to moderate (tested a lot, results not public; accessibility rules are strong).

---

## 3. Pricing section (self-serve)

### Pricing tiers with visible prices
- Pillar(s): Act, Orient
- Purpose (one line): Let visitors self-qualify on price and pick a plan without contacting anyone.
- Use when / don't use when: Use for self-serve and hybrid. For sales-led products, still show a starting price, a range, or sample scenarios rather than nothing.
- Required content: Plan name, price, billing period, who it's for (one line), key included features, CTA per plan, what's included in higher plans, all fees/limits.
- Rules:
  - Show prices. In B2B studies pricing was the top-ranked information need, and participants went to competitors when prices were hidden [https://www.nngroup.com/articles/show-price/] [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - If prices vary, show a starting price, a range, or prices for common scenarios. Expose all relevant line items (minimums, fees) [https://www.nngroup.com/articles/show-prices-for-common-scenarios/].
  - Prefer a few sample scenarios to a complex calculator. Calculators were complex and error-prone and mainly used by highly engaged buyers [https://www.nngroup.com/articles/show-price/].
  - Number of tiers: a static side-by-side comparison suits about 5 options or fewer [https://www.nngroup.com/articles/comparison-tables/]. 3-4 tiers is common practice [OPINION]. Don't justify fewer tiers with "choice overload": the meta-analytic effect is about zero [https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf].
  - Say in one line who each plan is for, so users can self-select [OPINION, consistent with "price helps users identify product category" at https://www.nngroup.com/articles/show-price/].
  - Show what each higher tier adds, which can encourage upgrades [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - State customization or usage limits upfront [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Address switching costs (migration help, contract buyouts) on pricing or FAQ [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
- Mobile behavior: Stack plan cards vertically, recommended plan first or clearly marked; mobile comparison works for ~2 items at a time, so use tabs or a plan switcher for the feature table [https://www.nngroup.com/articles/comparison-tables/].
- Anti-patterns: "Contact us" on every tier; three identical cards with 12 checkmarks each where only the price differs; faded or crossed-out features with low contrast; marketing plan names ("Rocket", "Galaxy") with no audience line; prices shown only after a toggle click.
- Evidence strength: strong (show prices). Moderate (tier count, comparison format).

### Recommended / highlighted tier
- Pillar(s): Act
- Purpose (one line): Help undecided buyers choose quickly.
- Use when / don't use when: Use when one plan truly fits most buyers. Don't badge a plan only to steer people to the most expensive one.
- Required content: A short honest label ("Most popular" or "Best for teams of 5-50"), visual emphasis (border/background), same structure as other cards.
- Rules:
  - A "Most Popular" suggestion helps buyers who struggle to choose (NN/g example; one example only) [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Middle-option preference (compromise effect) is documented in lab research [https://www.gsb.stanford.edu/insights/itamar-simonson-what-influences-shoppers]. Don't rely on a decoy plan: a 5-study replication with realistic stimuli found no reliable decoy effect [https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf].
  - "Most popular" must be true. Fake popularity claims are a deceptive pattern [https://www.nngroup.com/articles/sneaking/, inferred].
- Mobile behavior: Badge remains visible on the stacked card; consider ordering the recommended plan first.
- Anti-patterns: Badge plus glow plus scale(1.1) plus gradient border; a fake "decoy" tier; "Best value" on every card.
- Evidence strength: moderate (behavioral science + one NN/g example; decoy is contested).

### Monthly/annual toggle
- Pillar(s): Act
- Purpose (one line): Let buyers compare billing options and see the annual saving.
- Use when / don't use when: Use only if both billing options exist. Skip for monthly-only products.
- Required content: Clear labels for both options; savings stated as an amount or %; the billed amount for annual shown plainly ("$96 billed yearly").
- Rules:
  - Never show a per-month figure that is only available on annual billing without saying so. Hidden or late-revealed costs mislead [https://www.nngroup.com/articles/get-started/] [https://www.nngroup.com/articles/show-prices-for-common-scenarios/].
  - Which default (monthly vs annual) converts better: no credible controlled evidence found. Vendor claims conflict: annual default raises annual share, total conversion effect mixed (e.g. Chargebee warns of price shock) [https://www.chargebee.com/blog/subscription-pricing-anchor-trap/]. Treat as test-it [OPINION].
  - Toggle must be a real control: keyboard operable, state announced (e.g. radio group or `aria-pressed`) [https://www.w3.org/TR/WCAG22/ SC 4.1.2].
- Mobile behavior: Place the toggle above the first plan card, sticky with the cards if the list is long.
- Anti-patterns: Tiny toggle with a "Save 20%" pill in neon; showing the annual monthly-equivalent as the headline price with "billed annually" in 10px grey.
- Evidence strength: weak (no rigorous data on default). Strong on disclosure.

### Feature comparison table
- Pillar(s): Orient, Act
- Purpose (one line): Let evaluators check specific capabilities across plans.
- Use when / don't use when: Use when plans differ on more than ~5 features. Skip if the cards already show every difference.
- Required content: Plans as columns, features as rows, consistent order, checkmark/X or numeric values, grouped by category.
- Rules:
  - Keep feature order consistent across plans [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Use high-contrast icons and text. Faded checkmarks hurt legibility [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Sticky column headers when the table is long; offer "show differences only" for long tables [https://www.nngroup.com/articles/comparison-tables/].
  - Don't rely on color alone for included/not included (WCAG 1.4.1) [https://www.w3.org/TR/WCAG22/].
  - On a one-pager, collapse the full table behind a "Compare all features" disclosure under the plan cards [OPINION].
- Mobile behavior: Show ~2 plans at a time or convert to per-plan tabs/lists [https://www.nngroup.com/articles/comparison-tables/].
- Anti-patterns: 40-row table with jargon feature names; check icons without text alternatives; horizontal scroll with no sticky first column.
- Evidence strength: moderate.

### Guarantee and risk-reversal line near price
- Pillar(s): Act
- Purpose (one line): Lower the perceived risk at the moment of price evaluation.
- Use when / don't use when: Use when a real guarantee, free trial, or cancel-anytime policy exists.
- Required content: One line under the plan cards or each CTA: trial length, card requirement, cancellation terms, refund window.
- Rules:
  - Reassurances next to the CTA are a frequently tested pattern [https://goodui.org/patterns/15/]; a guarantee line under a buy button was reported at +29% sales in one test [https://conversion-rate-experts.com/button-microcopy-win-report/].
  - Don't gate a trial behind a card unless necessary [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
- Mobile behavior: Directly under each plan's CTA.
- Anti-patterns: Shield icons and "100% risk-free" badges; a guarantee with fine print that contradicts it.
- Evidence strength: weak to moderate.

### Free trial vs freemium labels
- Pillar(s): Orient, Act
- Purpose (one line): Make clear whether the free option expires and what happens at the end.
- Use when / don't use when: Always when a free option exists.
- Required content: "Free plan" (no time limit) vs "14-day free trial" (time-limited), what happens at trial end (downgrade, pause, or charge), card requirement.
- Rules:
  - Labels must match what happens next; the CTA is a promise [https://www.nngroup.com/articles/get-started/].
  - Card-required vs no-card trial: no peer-reviewed comparison found. Vendor data (ChartMogul, Totango 2012) shows card-required trials convert a higher share of starters but get fewer starters; net effect unclear and partly selection [https://www.chargebee.com/blog/credit-card-trials-credit-card-trials-go/]. PhoneBurner's write-up reports 73% vs 22% paid conversion for card vs no-card signups [https://www.phoneburner.com/blog/what-removing-credit-cards-from-our-saas-signup-did-to-our-revenue]. NN/g's trust finding still favors no card [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
- Mobile behavior: Same text, under the CTA.
- Anti-patterns: "Free" in the CTA when it's a trial that auto-charges; "Start for free" leading to a card form.
- Evidence strength: weak on business outcome. Moderate on trust (NN/g).

---

## 4. Demo booking block (sales-led)

### Demo request form + what-happens-next
- Pillar(s): Act
- Purpose (one line): Turn an interested evaluator into a booked conversation with minimal friction and clear expectations.
- Use when / don't use when: Use when the product needs a sales conversation (high ACV, configuration, compliance). Don't force it on self-serve buyers. Offer it alongside published information and pricing [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
- Required content: Short form; a "What happens next" list (who will contact you, when, how long the call is, what you'll see); alternative channel (email/phone); optional scheduler.
- Rules:
  - Keep the form short: NN/g suggests 3-5 fields for contact forms and asking only for what's needed to respond [https://www.nngroup.com/articles/contact-us-pages/].
  - Remove fields that can be derived or collected later; at most 1-2 optional fields, clearly labeled [https://www.nngroup.com/articles/web-form-design/].
  - Single-column layout; labels above or beside fields, not placeholder-only labels [https://www.nngroup.com/articles/web-form-design/] [https://www.w3.org/TR/WCAG22/ SC 3.3.2].
  - Field count is not a universal law. Cutting 11 to 4 fields lifted conversion 120% in one case (ImageScape), but other tests saw drops when pivotal or qualifying fields were removed, and adding a qualifying step raised B2B lead conversion 20% in one CXL case [https://cxl.com/blog/reduce-form-fields/ (not fetched)] [https://cxl.com/blog/increase-conversions-lead-gen-forms/ (not fetched)]. Keep fields that help the visitor or route them; cut the rest.
  - Baymard's checkout research: field count matters more than step count; most checkouts could use ~8 fields vs an average 11.3 [https://baymard.com/blog/checkout-flow-average-form-fields]. (Checkout, not demo forms; directional.)
  - Tell users when they'll hear back. Most users expect a reply within 24 hours; state the window and meet it [https://www.nngroup.com/articles/contact-us-pages/].
  - Speed matters to the outcome: in an audit of 2,241 US firms, those contacting a web lead within an hour were ~7x as likely to qualify it as those waiting longer (HBR 2011) [https://scholarsarchive.byu.edu/facpub/9711]. An instant scheduler is one way to deliver that [inferred].
  - Explain why you ask for each non-obvious field [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Build trust before asking for details. Buyers fear pushy sales; don't gate product info behind the form [https://www.nngroup.com/articles/b2b-trust-from-b2c/] [https://www.nngroup.com/articles/content-behind-forms/].
  - Offer at least email and phone in addition to the form [https://www.nngroup.com/articles/b2b-trust-from-b2c/] [https://www.nngroup.com/articles/contact-us-pages/].
  - Use `autocomplete` attributes (WCAG 1.3.5) and visible, specific error messages that preserve input [https://www.w3.org/TR/WCAG22/] [https://www.nngroup.com/articles/web-form-design/].
  - Consider a lower-commitment demo alternative ("Watch a demo") next to "Book a demo" [https://gocardless.com/blog/one-word-abtest].
  - Scheduler embed (Calendly-style) after or instead of the form: no independent controlled evidence found; vendor data only [OPINION]. If embedded, make sure it is keyboard accessible and has a non-JS fallback (email link).
- Mobile behavior: Single column, full-width inputs, correct input types (`type="email"`, `tel`); the scheduler embed must not trap scroll; show "what happens next" above the form, not after submit only.
- Anti-patterns: 10+ fields including budget, timeline, and "How did you hear about us?" required; "Submit" button; no response time; a "Contact sales" form as the only way to learn the price; a "Book a demo" button that opens a form, then an email, then a scheduler.
- Evidence strength: moderate (NN/g forms + contact research; HBR lead study). Weak on scheduler embeds.

### "Contact sales" for top tier
- Pillar(s): Act, Orient
- Purpose (one line): Route large or custom buyers to sales without hiding all prices.
- Use when / don't use when: Use for an enterprise tier with negotiated terms. Don't use for every tier.
- Required content: "Starting at" or "custom" with what's included (SSO, SLA, volume), a contact CTA, and expected response time.
- Rules:
  - Avoid hiding prices behind "request a quote". If exact pricing is custom, show a starting price or range [https://www.nngroup.com/articles/b2b-trust-from-b2c/] [https://www.nngroup.com/articles/show-price/].
  - Label the CTA with the real next step ("Talk to sales") rather than "Get started" [https://www.nngroup.com/articles/get-started/].
- Mobile behavior: Same as other tiers.
- Anti-patterns: "Enterprise: Let's talk ✨" with no inclusions listed.
- Evidence strength: moderate.

---

## 5. Final CTA band

### Final CTA band
- Pillar(s): Act
- Purpose (one line): Give the visitor who read to the end a clear last action and a one-line reminder of the value.
- Use when / don't use when: Use on any page longer than ~3 screens. Skip on very short pages where the hero CTA is still near.
- Required content: One-sentence restatement of the outcome; the same primary CTA label; the same reassurance microcopy; optional secondary (e.g. "Talk to sales" on a self-serve page).
- Rules:
  - Users reach the bottom either because they're interested or because they haven't found what they need; the footer area is a "last chance to be persuaded" [https://www.nngroup.com/articles/footers/].
  - Same label and same promise as the hero CTA [https://www.nngroup.com/articles/consistency-and-standards/].
  - Headline must be specific, not a generic pep line [https://www.nngroup.com/articles/tagline-blues-whats-the-site-about/, inferred].
  - Keep it visually distinct from the footer so it's not read as footer furniture [OPINION].
- Mobile behavior: Full-width CTA; if a sticky mobile CTA exists, hide it while this band is in view to avoid duplicate buttons [OPINION].
- Anti-patterns: "Ready to get started?" / "Ready to transform your workflow?" over a purple gradient with two buttons; a new label that differs from the hero.
- Evidence strength: weak (no direct study of final CTA bands found).

---

## 6. Navigation

### Top navigation (one-pager)
- Pillar(s): Orient, Act
- Purpose (one line): Show what's on the page, let evaluators jump to pricing/demo, and keep the primary CTA reachable.
- Use when / don't use when: Use on every landing page. On paid-ad landing pages with a single goal, a minimal nav (logo + CTA) is common [OPINION; no credible public test found].
- Required content: Logo (links to top); 3-6 visible links to key sections (Product, Pricing, Customers, FAQ); sign-in link for existing users; primary CTA button at the right.
- Rules:
  - Show navigation visibly on desktop. Hidden (hamburger) navigation on desktop was used in 27% of cases vs 48-50% for visible/combo, discoverability dropped >20%, and tasks took ≥39% longer (179 participants) [https://www.nngroup.com/articles/hamburger-menus/].
  - No magic link count ("7 ± 2" is a myth); keep labels clear, specific, familiar, concise [https://www.nngroup.com/videos/number-items-navigation-menu/] [https://media.nngroup.com/media/articles/attachments/PDF_Menu-Design-Checklist.pdf].
  - Start link labels with the most important keyword [https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/].
  - Use the same nav, in the same order, on every page of the site (WCAG 3.2.3) [https://www.w3.org/TR/WCAG22/].
  - Provide a skip link to main content (WCAG 2.4.1) [https://www.w3.org/TR/WCAG22/].
  - Put the primary CTA in the nav with the same label as the hero CTA [OPINION; consistent with https://www.nngroup.com/articles/consistency-and-standards/].
- Mobile behavior: With 4 or fewer links, show them visibly; with more, a hidden menu is an acceptable tradeoff on mobile, backed by in-page links [https://www.nngroup.com/articles/hamburger-menus/]. Keep the primary CTA visible outside the menu [OPINION].
- Anti-patterns: Nav labels like "Solutions", "Platform", "Resources" on a one-pager; a hamburger on desktop; glassmorphism blurred nav over busy imagery.
- Evidence strength: strong (visible nav). Weak (CTA-in-nav, link count).

### Sticky header
- Pillar(s): Orient, Act
- Purpose (one line): Keep orientation and the CTA available while scrolling a long page.
- Use when / don't use when: Use when users need the nav or CTA often during the session; skip if it just takes space [https://www.nngroup.com/articles/sticky-headers/].
- Required content: Logo, section links, CTA; nothing else.
- Rules:
  - As small as possible while readable and tappable; opaque background clearly distinct from content; avoid translucency [https://www.nngroup.com/articles/sticky-headers/].
  - Avoid animation; if it shrinks, make it quick and smooth [https://www.nngroup.com/articles/sticky-headers/].
  - Partially persistent (hide on scroll down, reveal on scroll up) is often the best compromise on mobile; reveal with ~300-400ms slide [https://www.nngroup.com/articles/sticky-headers/].
  - Must not fully obscure focused elements; use `scroll-padding-top` equal to header height (WCAG 2.4.11 AA, technique C43, failure F110) [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html] [https://www.w3.org/WAI/WCAG22/Techniques/failures/F110].
- Mobile behavior: Partially persistent; compact height.
- Anti-patterns: 100px+ header with a big logo; translucent blur; header that grows/shrinks with janky animation; anchor jumps that land section headings under the header.
- Evidence strength: moderate (NN/g guidance) + strong (WCAG).

### Anchor (in-page) navigation
- Pillar(s): Orient
- Purpose (one line): Let users jump straight to pricing, FAQ, or demo on a long one-pager.
- Use when / don't use when: Use when the page is long and divides into distinct sections with clear headings; skip on short pages, where it only adds length [https://www.nngroup.com/articles/in-page-links-content-navigation/].
- Required content: Links matching section headings exactly; active-section indicator optional.
- Rules:
  - Sections must be distinct chunks that can be summarized with a heading [https://www.nngroup.com/articles/in-page-links-content-navigation/].
  - Users need to know these are in-page links; if not in the main nav, label them ("On this page") [https://www.nngroup.com/articles/in-page-links-content-navigation/].
  - Anchor navigation is recommended for long pages to encourage exploration below the fold [https://www.nngroup.com/articles/page-fold-manifesto/].
  - Move focus to the target heading and offset for the sticky header (WCAG 2.4.11, 2.4.3) [https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html].
  - Respect `prefers-reduced-motion` for smooth scrolling (WCAG 2.3.3 is AAA; good practice) [https://www.w3.org/TR/WCAG22/].
- Mobile behavior: In the menu or as a horizontally scrollable chip row under the header.
- Anti-patterns: Labels that don't match section headings; scroll-spy underline animations as the main visual flourish.
- Evidence strength: moderate.

---

## 7. Footer

### SaaS footer
- Pillar(s): Orient
- Purpose (one line): Catch lost and late-stage visitors with company, contact, legal, and key links.
- Use when / don't use when: Always.
- Required content:
  - Utility links: contact, support, privacy, terms (recommended for all sites) [https://www.nngroup.com/articles/footers/].
  - Doormat navigation repeating main sections (useful for long pages) [https://www.nngroup.com/articles/footers/].
  - Company info: About, careers, security/trust page if relevant [https://www.nngroup.com/articles/footers/] [https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/].
  - Contact details: email and/or phone, not just a form [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - FAQ link [https://www.nngroup.com/articles/faqs-deliver-value/].
  - Optional: newsletter signup, social links [https://www.nngroup.com/articles/footers/].
- Rules:
  - Users scroll to the footer on purpose for contact, company info, and social links, and as a last resort when lost [https://www.nngroup.com/articles/footers/].
  - Use conventional, specific labels; avoid vague ones like "Resources" [https://www.nngroup.com/articles/footers/].
  - Group links and use visual hierarchy; limit to first- and second-level items [https://www.nngroup.com/articles/footers/].
  - Legible type and sufficient contrast; don't collapse the footer on desktop [https://www.nngroup.com/articles/footers/].
  - Keep help/contact mechanisms in the same relative position on every page (WCAG 3.2.6 Consistent Help, Level A) [https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html].
  - Startups: a few testimonials or awards can help, but too many make a company look unestablished [https://www.nngroup.com/articles/footers/].
  - Don't bury key terms (fees, membership costs) only in the footer [https://www.nngroup.com/articles/get-started/].
  - Don't use infinite scroll above a footer [https://www.nngroup.com/articles/footers/].
- Mobile behavior: Stacked groups; collapsing groups into accordions on mobile is common [OPINION], but keep contact and legal links always visible.
- Anti-patterns: Low-contrast grey-on-grey 12px text; four columns of placeholder links ("Blog", "Careers", "Press") that go nowhere; a giant faded wordmark as the main footer element; "Made with ❤️" in place of company details.
- Evidence strength: moderate to strong.

---

## 8. FAQ (objection handling)

### FAQ near pricing
- Pillar(s): Orient, Act
- Purpose (one line): Answer the real pre-purchase questions (billing, cancellation, security, migration, limits) where buying decisions happen.
- Use when / don't use when: Use when prospects ask the same questions before buying [https://www.nngroup.com/articles/faqs-deliver-value/]. Don't invent questions to fill space.
- Required content: 5-10 real questions from sales/support logs, in users' wording; frank, factual answers; links to detail pages (security, docs).
- Rules:
  - Base questions on what users actually ask, in their words; don't invent questions [https://www.nngroup.com/articles/faqs-deliver-value/].
  - Answers factual and frank, not marketing copy; acknowledge limitations [https://www.nngroup.com/articles/faqs-deliver-value/].
  - Address switching costs and pricing questions on pricing or FAQ [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Accordions fit FAQs because items are independent and users need only a few [https://www.nngroup.com/articles/accordions-on-desktop/].
  - Don't hide crucial information (price, card requirement, contract terms) only inside a collapsed FAQ item [https://www.nngroup.com/articles/accordions-on-desktop/] [https://www.nngroup.com/articles/get-started/].
  - Question text must accurately describe the answer; use a clear expand icon; make the whole heading clickable; allow several open at once [https://www.nngroup.com/articles/accordions-on-desktop/].
  - Accordion headers are `<button>` elements inside headings with `aria-expanded` and `aria-controls` [https://www.w3.org/WAI/ARIA/apg/patterns/accordion/].
  - With very few items (≤4) consider showing them open; collapsing little content makes the page look empty [https://www.nngroup.com/articles/accordions-on-desktop/].
  - Placement right after pricing [OPINION; consistent with NN/g recommendation to put pricing questions on pricing or FAQ pages, https://www.nngroup.com/articles/b2b-trust-from-b2c/]. Also link the FAQ from the footer [https://www.nngroup.com/articles/faqs-deliver-value/].
- Mobile behavior: Accordion is a good fit on small screens with long content [https://www.nngroup.com/articles/accordions-on-desktop/]; keep targets ≥24x24 CSS px [https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html].
- Anti-patterns: Generic AI filler questions ("What makes us different?", "Is it easy to use?", "Why choose us?") with marketing answers; one-open-at-a-time accordion that closes the item being read; FAQ items that each end with a CTA button.
- Evidence strength: moderate (NN/g accordion and FAQ guidance; no SaaS-specific conversion data on placement).

---

## Gaps and weak areas

- No credible controlled data on: CTA repetition frequency; final CTA band effect; monthly vs annual default; card vs no-card trial net effect; scheduler embeds vs forms; nav removal on landing pages; sticky CTA direction (GoodUI results paywalled).
- Most A/B write-ups found (GoCardless, Conversion Rate Experts) don't publish sample sizes or bundle changes.
- Decoy-based pricing tactics are contested in the academic literature; don't build rules on them.
- NN/g has no dedicated, current SaaS pricing-page study; pricing guidance comes from general B2B research (2013-2020s).
- CXL pages could not be fetched directly (403); their numbers are taken from search extracts and should be rechecked before quoting.
