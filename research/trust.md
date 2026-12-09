# Pillar: Trust — pattern evidence for SaaS one-page landing sites

Researched 2026-12-08. Sources were limited to published research (NN/g, Baymard, Stanford Web Credibility, Spiegel Research Center, academic papers), published A/B tests with data (VWO/Wingify, GoodUI), W3C/WAI, and US FTC rules. Every rule is tagged with a source URL, or with [OPINION] where no credible evidence was found. Some secondary summaries are noted inline where a primary page could not be fetched (CXL returned 403 to automated fetch).

**Hard rule (skill-wide):** no invented facts. Every quote, logo, stat, rating, certification and name must come from the site owner. If one is missing, render `[[NEEDS: …]]`. This is a legal requirement as well as a credibility one. The FTC's Trade Regulation Rule on Consumer Reviews and Testimonials (16 CFR Part 465, in force since 2024-10-21) prohibits fake reviews and testimonials, including ones "by someone who does not exist, such as AI-generated fake reviews", and allows civil penalties [https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials] [https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465].

## Cross-cutting findings (apply to every pattern below)

1. **Users trust third parties more than the company's own claims.** NN/g: "People have learned to trust these external sources more than company-sponsored content." Users read on-site testimonials sceptically, and a site that is absent from review sites or the news "can seem hidden" [https://www.nngroup.com/articles/trustworthy-design/]. Users also suspect that on-site reviews are curated, and NN/g recommends cross-referencing other review sites [https://media.nngroup.com/media/reports/free/Presenting_Company_Information_on_Corporate_Websites_3rd_Edition.pdf].
2. **Make claims verifiable.** Stanford guideline 1 is "Make it easy to verify the accuracy of the information on your site", via third-party sources and links [https://credibility.stanford.edu/guidelines/index.html].
3. **Real people and a real organisation behind the site.** Stanford guidelines 2 and 4 [https://credibility.stanford.edu/guidelines/index.html]. NN/g: seeing "a physical location and humans behind the product or service bolsters their trust" [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
4. **Perfect looks fake.** Purchase likelihood peaks at an average of 4.2–4.5 stars and falls as ratings approach 5.0 [https://spiegel.medill.northwestern.edu/star-ratings-and-review-content/]. In Baymard's testing, users who see only overwhelmingly positive reviews speculate that they are fake [https://baymard.com/blog/user-ratings-distribution-summary].
5. **Motion reads as advertising and is ignored.** "because it moves, users automatically assume that it might be an advertisement" [https://www.nngroup.com/articles/auto-forwarding/]. NN/g lists "animation avoidance" among its top web design mistakes [https://www.nngroup.com/articles/top-10-mistakes-web-design/]. This bears directly on marquees.
6. **Too little social proof backfires.** "The most significant risk with using social proof is the perception that too few people approve" [https://www.nngroup.com/articles/social-proof-ux/].
7. **Trust is earned in order.** Don't ask for high-commitment actions (card details, recurring billing) before baseline trust is established. Testimonials serve levels 1–2 [https://www.nngroup.com/articles/commitment-levels/].
8. **Typos and broken links destroy credibility.** This applies to every trust element, including broken logo images and dead "Read the case study" links [https://credibility.stanford.edu/guidelines/index.html].

---

### Logo marquee / logo bar ("Trusted by")
- **Pillar(s):** Trust (primary), Clarity (shows who the product is for).
- **Purpose:** Show at a glance that recognisable organisations, ideally peers of the visitor, already use the product.
- **Use when / don't use when:** Use when the owner has written permission to show at least ~5 customer logos that the target audience will recognise or identify with. Don't use when the logos are unknown to the audience, the list is very short (risk of "too few people approve" [https://www.nngroup.com/articles/social-proof-ux/]), or permission is unclear. With fewer than ~5 logos, a single named quote may work better: one reported (secondary, unverified) test found a customer quote beat a logo bar by 35% [https://userevidence.com/?p=1103] (evidence weak).
- **Required content (and what becomes [[NEEDS:]] if missing):** Logo files (SVG preferred) for real customers, written permission to use each mark, and the company name as alt text. If missing, use `[[NEEDS: customer logos (SVG) + permission to display]]`. Never use placeholder "Acme/Globex" logos in shipped output. Optional: a label stating what the logos mean ("Used by teams at", "Customers include"), which needs `[[NEEDS: confirm these are paying customers / users / partners]]`.
- **Rules:**
  - Label the bar truthfully: customers, users, integrations or "as seen in" are different claims. Don't imply endorsement that doesn't exist [https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465] (Part 465 covers testimonials and endorsements. Applying it to logo labels is an inference).
  - Use monochrome or greyscale logos when they sit near a form or CTA. In WorkZone's VWO test, black-and-white logos instead of coloured ones gave +34% form submissions (99% significance, 22 days, new visitors) [https://wingify.com/success-stories/workzone/].
  - Place the bar near the hero or a CTA for first-time visitors. HubSpot's test placed logos directly under the hero for new-visitor pages [https://blog.hubspot.com/marketing/the-tiny-layout-tweak-that-led-to-more-conversions] (moderate). GoodUI pattern #117 "Company Logos" collects 5 tests (near CTA, homepage, pricing, replacing a testimonial), but the effect sizes are paywalled and per-test power is low (3–14% at a 2% MDE) [https://goodui.org/patterns/117] (inconclusive).
  - Prefer logos the visitor recognises. In Baymard's seal research, recognisable brands won because "people recognize these brands better" [https://baymard.com/blog/site-seal-trust]. Applying this to customer logos is an analogy.
  - Number of logos: no credible study found. Default to 5–8 in a static row and 10–16 for a marquee [OPINION].
  - **Static is the default.** Motion is associated with ads and ignored [https://www.nngroup.com/articles/auto-forwarding/] [https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/]. Use a marquee only when there are more logos than fit in one row [OPINION, derived from the NN/g findings].
  - Logos don't stick in memory. In CXL's eye-tracking and recall study, photos were memorable, "logos and numbers are not" (CXL study, reported via search summary because the primary page returned 403) [https://cxl.com/research-study/social-proof/]. The logo bar is a quick signal and cannot be the only proof on the page.
- **Motion/accessibility rules:**
  - Auto-scrolling content that lasts more than 5 seconds alongside other content must have a mechanism to pause, stop or hide it (WCAG 2.2.2, Level A). Pausing only while focused or hovered does not satisfy this, because the mechanism must "not tie up the user or the focus" [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html]. **A visible pause/play button is therefore required.** Hover-pause alone is not enough.
  - Also pause on hover and on keyboard focus [https://www.w3.org/WAI/tutorials/carousels/animations/].
  - Respect `prefers-reduced-motion: reduce` by rendering a static, wrapping grid (WCAG technique C39) [https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html]. 2.3.3 strictly covers interaction-triggered motion, so applying it to auto-play is best practice rather than a requirement there. 2.2.2 still applies.
  - Duplicate logos used for the seamless loop get `aria-hidden="true"` and empty alt text so screen readers read each company once [OPINION, standard practice].
  - One shared pause control is acceptable for all moving content on the page [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html].
- **Mobile behavior:** Static: a 2- or 3-column grid, or a wrapping row of 4–6 logos at a legible height (not shrunk to an unreadable size). Marquee: keep it, but at a slower speed, with a reachable pause button (at least 24×24 px). Never use horizontal swipe-only reveal for logos [OPINION].
- **Anti-patterns:** Placeholder "Logoipsum/Acme" marks. Logos of companies that only trialled the product, or that never agreed. Full-colour logos fighting with the CTA. A fast, infinite marquee with no pause button. Thirty tiny logos. "Trusted by 10,000+ teams" next to logos that are obviously not customers. AI-looking: identical-weight wordmarks in a made-up sans-serif, or invented company names.
- **Evidence strength:** moderate (placement and monochrome: one solid A/B test plus NN/g motion research. Logo count: none).

---

### Stat strip (numbers that explain performance and build trust)
- **Pillar(s):** Trust, Clarity (states the outcome).
- **Purpose:** Three or four owner-supplied numbers that show what the product achieves (outcomes) or how widely it's used (scale).
- **Use when / don't use when:** Use when the owner has real, sourced numbers (analytics, customer study, benchmark). Don't use when the numbers are small enough to read as "too few people approve" [https://www.nngroup.com/articles/social-proof-ux/], unsourced, or vanity metrics unrelated to the visitor's decision.
- **Required content (and what becomes [[NEEDS:]] if missing):** For each stat, the value, unit, a plain label of what was measured, and its source/basis (period, sample, "median across N customers"). If missing, use `[[NEEDS: stat value + what it measures + source/date]]`. Never round, inflate or "estimate" a number for the owner.
- **Rules:**
  - Prefer precise (sharp) numbers for analytical claims. Precise figures are perceived as coming from more confident, knowledgeable sources (Jerez-Fernandez, Angulo & Oppenheimer, *Psychological Science* 2014) [https://www.psychologicalscience.org/news/were-only-human/precisely-right-no-doubt-trust-me.html]. Sharp numbers in ad claims seem more factual (Schindler & Yalch 2006, *Advances in Consumer Research*) [https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_195849757/Details]. Caveat: round numbers can work better for emotional or early-stage decisions, and precision raises the expectation of accuracy [https://cmr.berkeley.edu/2024/11/unlocking-the-persuasive-power-of-numbers]. The effect appears mainly under deliberate processing [https://proceedings.emac-online.org/pdfs/A2025-125254.pdf].
  - Use a precise number only when it is actually that precise. False precision (inventing "37.4%") is fabrication and is banned by the skill rule. Precise numbers also invite scrutiny [https://en.wikipedia.org/wiki/Precision_bias] (summary source, weak).
  - Make each number verifiable: a footnote, "Source: …" or a link to the method/case study [https://credibility.stanford.edu/guidelines/index.html].
  - Keep content current. Stale stats ("as of 2021") hurt credibility [https://credibility.stanford.edu/guidelines/index.html]. Show the date or period.
  - Outcome stats ("cut close time from 9 days to 3") beat scale stats when the visitor's question is "will it work for me" [OPINION]. B2B buyers want "proof of business benefits" [https://www.nngroup.com/articles/b2b-usability/].
  - Avoid animating count-up numbers. Animation delays reading and reads as ad-like [https://www.nngroup.com/articles/scroll-animations/] [https://www.nngroup.com/articles/auto-forwarding/]. If used, the final value must be in the DOM and shown immediately under reduced motion [https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html].
- **Motion/accessibility rules:** No count-up animation by default. Under `prefers-reduced-motion`, render final values statically. The number and label must be one readable string for screen readers (e.g. "3× faster month-end close"), not a split visual with an unlabelled number [OPINION].
- **Mobile behavior:** 2×2 grid or a vertical stack. Don't use a horizontal scroll strip. Labels stay visible under each number [OPINION].
- **Anti-patterns:** "10x productivity", "99.9% happier teams", "1M+ users" with no source. Round, too-perfect numbers. Four stats that all say "+%". Count-up animations. AI-looking: generic "500+ customers, 99% satisfaction, 24/7 support, 50+ integrations".
- **Evidence strength:** moderate (precision effect is from lab studies of messages generally, not SaaS landing tests. Verifiability: Stanford guidelines).

---

### Inline rating ("4.8 on G2")
- **Pillar(s):** Trust.
- **Purpose:** One line near the hero or CTA that borrows third-party credibility from an independent review platform.
- **Use when / don't use when:** Use when the owner has a real profile on an independent platform (G2, Capterra, TrustRadius, App Store, Trustpilot) with a meaningful review count. Don't use when there are very few reviews or the rating is self-collected and unverifiable.
- **Required content (and what becomes [[NEEDS:]] if missing):** Platform, the exact average as shown on the platform, review count, a link to the public profile, and an as-of date. If missing, use `[[NEEDS: platform + rating + review count + profile URL]]`.
- **Rules:**
  - Link to the third-party profile. External sources are trusted more than company content [https://www.nngroup.com/articles/trustworthy-design/], and verifiability is key [https://credibility.stanford.edu/guidelines/index.html].
  - Show the review count next to the rating. Count matters, with steep gains in purchase likelihood over the first ~5 reviews [https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales].
  - Don't hide an honest sub-5.0 rating. Ratings of 4.2–4.5 outperform near-perfect ones, and 5.0 reads as "too good to be true" [https://spiegel.medill.northwestern.edu/star-ratings-and-review-content/].
  - Display the exact platform figure, with no rounding up (4.46 → "4.5" only if the platform shows 4.5) [Skill rule + https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465].
  - Don't present a self-hosted widget as independent. Part 465 bans company-controlled review sites that claim independence [https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials].
  - Verified reviews are a strength. "Verified buyer" badges improved purchase odds by 15% [https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales]. G2/Capterra verification is worth naming.
  - Ratings matter most for higher-priced, high-consideration purchases and new or unfamiliar brands, which describes most early SaaS [https://spiegel.medill.northwestern.edu/star-ratings-and-review-content/].
- **Motion/accessibility rules:** Stars are decorative. Text must carry the meaning ("Rated 4.6 out of 5 from 212 reviews on G2"). Never convey the rating only through star icons [OPINION, aligned with WCAG 1.1.1].
- **Mobile behavior:** A single line under the hero CTA. Wrap rather than truncate [OPINION].
- **Anti-patterns:** "★★★★★ Loved by users" with no platform or count. A 5.0 from 3 reviews. Platform logos without a link. A star row next to an invented average. AI-looking: a generic 5-star row with "Rated excellent".
- **Evidence strength:** strong for ratings in e-commerce (Spiegel, large datasets). Moderate when transferred to B2B SaaS.

---

### Single short quote under a CTA
- **Pillar(s):** Trust, Action (reduces hesitation at the decision point).
- **Purpose:** One named customer sentence next to the primary CTA that answers the visitor's biggest doubt.
- **Use when / don't use when:** Use when the owner has a real quote with name, role and company, ideally one that addresses a specific objection (setup time, switching cost). Don't use when the only available quotes are vague praise.
- **Required content (and what becomes [[NEEDS:]] if missing):** Quote text (verbatim, approved), full name, role, company, and a photo (with permission). If missing, use `[[NEEDS: customer quote (verbatim) + name + role + company + headshot]]`.
- **Rules:**
  - Include job title and company. NN/g eye-tracking shows readers look at "the author's job title and affiliation" [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Add a real headshot. Photos are the most memorable social-proof element and hold attention longest (CXL study, via secondary summary) [https://cxl.com/research-study/social-proof/]. Even non-probative photos increase how true claims seem (Newman et al. 2012) [https://pubmed.ncbi.nlm.nih.gov/22869334/]. Use only real photos of the real person, because stock faces are ignored [https://www.nngroup.com/articles/photos-as-web-content/].
  - Pick a quote with a doubt that turned into confidence. NN/g participants responded most to "testimonials that started out with some sort of reservation then turned to confidence" [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Specific beats vague. Perceived specificity is positively, and exaggeration negatively, related to perceived authenticity [https://eprints.whiterose.ac.uk/170896/1/I_M_reviews_epistemic_belief_PURE.pdf].
  - Placement near the CTA: CXL's WikiJob test of adding testimonials gave +34%, and rearranging testimonials gave +64.5% (CXL, reported via summary. Details are thin) [https://cxl.com/blog/how-why-you-should-invest-in-getting-good-testimonials-w-examples/] (weak–moderate).
  - Keep it to one or two sentences. Edit only with the customer's approval, and never change the meaning [Skill rule + https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465].
  - Disclose material relationships (investor, employee, paid) [https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465].
- **Motion/accessibility rules:** Use `<figure><blockquote>` + `<figcaption>`. The photo's alt text is the person's name, or empty if the name is adjacent [OPINION].
- **Mobile behavior:** Stacked directly under the CTA button: photo (32–40 px), quote, then attribution on one line [OPINION].
- **Anti-patterns:** "Game-changer for our team! — Sarah K." Initials-only names. Stock or AI avatars. Five stars above a quote that came from nowhere. Quotes that restate the headline. AI-looking: "This tool has completely transformed how we work. Highly recommend!"
- **Evidence strength:** moderate (attributes: NN/g plus academic work. Conversion lift: thin public A/B data).

---

### Guarantee / risk-reversal line beside price
- **Pillar(s):** Trust, Action.
- **Purpose:** One plain line by the price or CTA that removes the risk of committing ("Cancel anytime", "30-day refund", "No card required").
- **Use when / don't use when:** Use when the policy actually exists and is in the owner's terms. Don't use when the policy has conditions that the line would hide.
- **Required content (and what becomes [[NEEDS:]] if missing):** The exact policy (refund window, cancellation method, whether a card is required for trial) and a link to the terms. If missing, use `[[NEEDS: refund/cancellation policy as written in your terms + link]]`.
- **Rules:**
  - State conditions upfront. NN/g's trust factor "upfront disclosure": users dislike hidden fees and surprises [https://www.nngroup.com/articles/trustworthy-design/].
  - "No credit card required" is meaningful. NN/g: users "see right through" trials that demand a card, and it undermines goodwill [https://www.nngroup.com/articles/b2b-trust-from-b2c/]. Card details are a level 4 commitment and recurring billing a level 5 [https://www.nngroup.com/articles/commitment-levels/].
  - Place the line next to the price or CTA, where hesitation occurs [OPINION, consistent with GoodUI test placements at add-to-cart/checkout: https://goodui.org/patterns/103/].
  - Evidence on lift is mixed. GoodUI pattern #103 "Money Back Guarantee" has 5 tests, but effect sizes are paywalled and individual power is low [https://goodui.org/patterns/103/]. A VWO case study (a refund guarantee plus app store icons, tested together) reported +32.57% sales [https://static.wingify.com/vwo/uploads/2019/06/education-services-company-tests-value-elements-boosts-sales_2019-06-28-12-23-59.pdf]. Guarantees have also reduced conversion in some cases, e.g. replacing a free trial with a guarantee in a subscription app [https://www.revenuecat.com/blog/growth/money-back-guarantee]. Treat this as a pattern to test, not a guaranteed win.
  - Keep wording plain ("Cancel anytime from Settings. No fees.") rather than "Risk-free!" [OPINION; NN/g fancy-language-looks-like-promotion: https://www.nngroup.com/articles/fancy-formatting-looks-like-an-ad/].
- **Motion/accessibility rules:** None. The text must not be lighter than 4.5:1 contrast. "Fine-print grey" hides the claim [OPINION + WCAG 1.4.3].
- **Mobile behavior:** Directly under the CTA button, one line, wrapping allowed [OPINION].
- **Anti-patterns:** "100% risk-free guarantee!" badges with seals. Guarantees that don't exist in the terms. Asterisks pointing to conditions. Shield icons with fake "Certified" text.
- **Evidence strength:** weak–moderate for conversion lift (mixed, low-powered public tests). Moderate for the "upfront, no card" trust principle (NN/g).

---

### Partner quotes — marquee OR carousel
- **Pillar(s):** Trust.
- **Purpose:** Show breadth of real customer voices, preferably from the companies shown in the logo bar so the two signals reinforce each other.
- **Use when / don't use when:**
  - **Marquee** (6+ short quotes, ≤ ~20 words each): use when there are many short, attributable quotes and breadth is the point. Don't use for long quotes, because moving text can't be read [https://www.nngroup.com/articles/auto-forwarding/].
  - **Carousel** (3–5 longer quotes): use when there are a few richer quotes. Don't use for more than ~5 items, because users rarely engage with more and later frames are missed [https://www.nngroup.com/articles/designing-effective-carousels/].
  - **Static grid:** use for 2–6 quotes when space allows. It is the default when in doubt, because carousel content may go unseen ("people often immediately scroll past") [https://www.nngroup.com/articles/designing-effective-carousels/] [OPINION that the grid is the safer default].
- **Required content (and what becomes [[NEEDS:]] if missing):** For each quote, verbatim text, full name, role, company, headshot (permission), and ideally a company logo that matches the logo bar. If missing, use `[[NEEDS: quote N — text, name, role, company, photo]]`. Never pad the count with invented quotes.
- **Rules (credibility attributes):**
  - Full name, job title and company [https://www.nngroup.com/articles/b2b-trust-from-b2c/]. The CXL expert panel advice is "Picture, name, company, role" [https://cxl.com/blog/how-why-you-should-invest-in-getting-good-testimonials-w-examples/]. Note that one CXL test (WikiJob) lifted conversions with unnamed testimonials, so the conversion evidence is mixed, but the credibility evidence favours attribution.
  - A real photo improves recall and attention (CXL, secondary) [https://cxl.com/research-study/social-proof/] and perceived truth (Newman et al.) [https://pubmed.ncbi.nlm.nih.gov/22869334/]. Real people get looked at, stock people are ignored [https://www.nngroup.com/articles/photos-as-web-content/].
  - Specific and concrete over general (specificity raises authenticity, exaggeration lowers it) [https://eprints.whiterose.ac.uk/170896/1/I_M_reviews_epistemic_belief_PURE.pdf]. Concreteness and what/where/when details mark authentic reviews [https://eprints.whiterose.ac.uk/125055/1/DontBeDeceived_R2.doc].
  - Include at least one quote with a reservation ("We were sceptical about migrating, but…") [https://www.nngroup.com/articles/b2b-trust-from-b2c/]. All-positive sets trigger suspicion [https://baymard.com/blog/user-ratings-distribution-summary]. Two-sided messages are a studied persuasion technique (Eisend 2006 meta-analysis, *IJRM*) [https://data.zhenzhi.com/details/1/862192765] (effect sizes not verified here).
  - Vary sources (roles, company sizes, regions). NN/g: relevance from the same region or industry establishes fit [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Where possible, link to a case study or public source for the quote [https://credibility.stanford.edu/guidelines/index.html].
  - Quotes from logo-bar companies: no direct study found. It follows from verifiability and consistency [OPINION].
- **Motion/accessibility rules (marquee):**
  - A visible pause/play button is required (moving for more than 5 seconds = WCAG 2.2.2 Level A. Hover/focus-only pausing doesn't count) [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html].
  - Pause on hover and on focus inside [https://www.w3.org/WAI/tutorials/carousels/animations/].
  - Slow speed: readable at ~3 words per second (NN/g's reading-time guideline for rotating content) [https://www.nngroup.com/articles/designing-effective-carousels/]. When paused, the full quote and attribution must be on screen without truncation [OPINION].
  - Under `prefers-reduced-motion: reduce`, render a static grid or list [https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html].
  - Mark duplicated loop items `aria-hidden="true"` and make them non-focusable. Screen readers get one list of quotes [OPINION].
  - Optional second row reversed: no evidence. It doubles the motion on screen, so it shares the same pause control [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html recommends one control for all moving content] [OPINION on the design itself].
- **Motion/accessibility rules (carousel):**
  - **No autoplay** (preferred): "Accordions and carousels should show a new panel only when users ask for it" [https://www.nngroup.com/articles/auto-forwarding/]. Never auto-advance on mobile [https://www.nngroup.com/articles/designing-effective-carousels/]. If autoplay is used anyway, add a stop/start button placed before the slides in tab order, stop on hover/focus, and don't resume unless the user asks [https://www.w3.org/WAI/ARIA/apg/patterns/carousel/].
  - Prev/next as real `<button>`s. They don't move focus [https://www.w3.org/WAI/tutorials/carousels/functionality/].
  - Slide picker: numbered or labelled buttons with the active state shown visually and in hidden text. Announce "Item x of y" through a polite live region [https://www.w3.org/WAI/tutorials/carousels/functionality/]. `aria-roledescription="carousel"`, and slides are `role="group"` + `aria-roledescription="slide"` labelled "3 of 5" [https://www.w3.org/WAI/ARIA/apg/patterns/carousel/].
  - Dots are weak signifiers, so pair them with arrows and swipe and make them large enough to hit [https://www.nngroup.com/articles/mobile-carousels/]. Show position and total [https://www.nngroup.com/articles/designing-effective-carousels/].
  - Controls go inside or adjacent to the carousel, not below the fold [https://www.nngroup.com/articles/designing-effective-carousels/].
  - Put the strongest quote first. Many users only see frame 1 [https://www.nngroup.com/articles/designing-effective-carousels/] [https://www.nngroup.com/articles/mobile-carousels/].
- **Mobile behavior:** Carousel: swipe support is required. Peek the next card ("a strong carousel cue"). Leave a gutter so edge swipes don't trigger browser back. Last item reachable in 3–4 swipes [https://www.nngroup.com/articles/mobile-carousels/]. Marquee: one row only on mobile, slower, with the pause button reachable. Under reduced motion, a vertical stack of 3 quotes plus "Show more" [OPINION].
- **Anti-patterns:** A grid of identical 5-star cards with stock or AI avatars. First-name-only "— Jessica, Marketing". Vague praise ("Amazing product, great support!"). Fast marquee of truncated quotes with "…". Auto-rotating carousel with tiny dots and no pause. Quotes from companies that aren't customers. The same quote style repeated six times. Ratings attached to quotes that never had ratings.
- **Evidence strength:** strong for carousel/motion/accessibility rules (NN/g plus W3C). Moderate for credibility attributes (NN/g eye-tracking, academic studies). Weak for marquee-specific choices (no direct studies).

---

### Testimonial / case study section (long form)
- **Pillar(s):** Trust, Clarity (shows how the product is used).
- **Purpose:** One or two real customer stories in a challenge → solution → measurable result structure, linked to a full case study.
- **Use when / don't use when:** Use when the owner has at least one customer willing to be named with a before/after outcome. Don't use when there is no measurable outcome. A short quote is better than an empty "story".
- **Required content (and what becomes [[NEEDS:]] if missing):** Customer name and company, role, logo, photo, the problem (their words), what they did with the product, the result with numbers and period, a pull quote, and a link to the full story. Each missing part becomes `[[NEEDS: case study — <field>]]`.
- **Rules:**
  - Structure it as Challenge / Solution / Results. NN/g cites this structure as helping B2B buyers compare vendors [https://www.nngroup.com/articles/b2b-vs-b2c/].
  - Business-benefit proof (case studies) is a core B2B information need [https://www.nngroup.com/reports/b2b-websites-usability/].
  - Vary case studies to address a range of concerns. They "can also illustrate how to use the product… in ways that the customer did not already think of" [https://www.nngroup.com/articles/b2b-trust-from-b2c/].
  - Outcome numbers follow the stat-strip rules (sourced, dated, real precision) [https://credibility.stanford.edu/guidelines/index.html].
  - Use photos of the real customer or their real work. Authentic imagery is scrutinised, stock is ignored [https://www.nngroup.com/articles/photos-as-web-content/]. Photos of real completed work with the company's logo seemed more authentic [https://www.nngroup.com/articles/credibility-china/].
  - More detail means more authenticity. In NN/g's China study, participants even said they'd contact referenced customers [https://www.nngroup.com/articles/credibility-china/].
- **Motion/accessibility rules:** Video testimonials need captions and a transcript (WCAG 1.2.2 / 1.2.3) and no autoplay with sound [OPINION aligned with WCAG].
- **Mobile behavior:** Single column: photo + name, then the problem, the result number as a large figure, the quote, and a link. Collapse the "solution" detail behind "Read the full story" [OPINION].
- **Anti-patterns:** "How Company X increased productivity by 300%" with no baseline. Anonymous "a Fortune 500 company". Stock office photos. A wall of text with no result. AI-looking: a three-paragraph story with no names, numbers or dates.
- **Evidence strength:** moderate (NN/g B2B research. No conversion tests found).

---

### Security / compliance badges (SOC 2, GDPR, ISO 27001, HIPAA)
- **Pillar(s):** Trust.
- **Purpose:** Show, with proof, that the product meets the security and privacy standards a buyer's security team will check.
- **Use when / don't use when:** Use when the product handles customer data and sells to businesses, and the owner holds the certification or attestation. Don't use when the certification isn't actually held ("SOC 2 in progress" must say exactly that), or for a pure consumer or low-data tool where badges add clutter.
- **Required content (and what becomes [[NEEDS:]] if missing):** Exact certification name and type (e.g. "SOC 2 Type II"), auditor/date or scope, and a link to a trust or security page or a report-request process. If missing, use `[[NEEDS: certifications held + type + date + link to security page]]`. Note: GDPR has no official certification badge. Write it as text ("GDPR-compliant: DPA available") rather than a pseudo-seal [OPINION].
- **Rules:**
  - Security is a top B2B buying criterion. G2's 2024 survey (1,900+ buyers) ranked security features #1, 97% involve a security stakeholder, and 80% require a security/privacy assessment [https://company.g2.com/news/how-vendors-can-showcase-their-credentials]. Gartner Digital Markets ranked security second only to price (48% vs 49%) [https://gcom.pdo.aws.gartner.com/en/digital-markets/insights/2024-buying-trends-software-security]. These are industry surveys with commercial interests, not independent academic work.
  - Buyers want verifiable proof early, so link to the security page or trust center [https://company.g2.com/news/how-vendors-can-showcase-their-credentials] [https://credibility.stanford.edu/guidelines/index.html].
  - Recognisable marks carry more trust (Baymard seal studies, e-commerce) [https://baymard.com/blog/site-seal-trust]. Baymard also found that perceived security comes from "gut feeling" and visual cues, and even a made-up seal outperformed most real SSL seals [https://baymard.com/blog/perceived-security-of-payment-form]. That is why fake or self-made "Secure" badges are tempting and must never be used: only real, owned certifications.
  - Place security reassurance near sensitive steps. Baymard: 1–2 icons within the sensitive area [https://baymard.com/blog/perceived-security-of-payment-form]. On a landing page, that means near the sign-up form or pricing, plus a footer row [OPINION by extension].
  - Keep it to the certifications that matter, at small size, monochrome [OPINION, by analogy with the WorkZone monochrome logos test: https://wingify.com/success-stories/workzone/].
- **Motion/accessibility rules:** Badge images need alt text with the exact certification ("SOC 2 Type II certified"). No animated seals [OPINION].
- **Mobile behavior:** A wrapping row of 2–4 small badges plus a "Security →" link, near the final CTA and in the footer [OPINION].
- **Anti-patterns:** Generic shield icons with "Bank-level security". "Military-grade encryption". GDPR "certified" seals. SOC 2 logos with no report. A badge wall of 10 frameworks. Made-up "Verified Secure" seals.
- **Evidence strength:** moderate that security matters to B2B buyers (industry surveys). Weak for badge design and placement on landing pages (Baymard data is checkout/e-commerce, transferred by analogy).

---

### Team / founder credibility
- **Pillar(s):** Trust.
- **Purpose:** Show that real, accountable people with relevant expertise stand behind the product.
- **Use when / don't use when:** Use when the company is new or small, the brand is unknown, the product handles sensitive data or money, or founder expertise is a differentiator (e.g. "built by ex-tax accountants"). Don't use as a large section for an established brand with plenty of customer proof. A footer "About" link may suffice [OPINION, consistent with Baymard: well-known brands need less visual security emphasis, https://baymard.com/blog/perceived-security-of-payment-form].
- **Required content (and what becomes [[NEEDS:]] if missing):** Real names, real photos, roles, a one-line relevant credential each, a company address or contact method, and optional LinkedIn links. If missing, use `[[NEEDS: founder names + photos + one-line background]]` and `[[NEEDS: company address / contact email]]`.
- **Rules:**
  - "Show that honest and trustworthy people stand behind your site", with bios and images [https://credibility.stanford.edu/guidelines/index.html].
  - Name experts and credentials. Relevant affiliations help [https://credibility.stanford.edu/guidelines/index.html]. Endorsements from authorities in unrelated fields carry less weight [https://www.nngroup.com/articles/authority-principle/].
  - Show a physical location and real humans [https://www.nngroup.com/articles/b2b-trust-from-b2c/]. Show contact info: phone, address, email [https://credibility.stanford.edu/guidelines/index.html].
  - Use real photos. In NN/g eye-tracking, users looked at real team photos 10% longer than bios that took 316% more space. Stock people are ignored [https://www.nngroup.com/articles/photos-as-web-content/].
  - On a one-page site, a compact founder note (photo, name, 2–3 sentences of why, signature) is enough [OPINION].
- **Motion/accessibility rules:** None. Alt text is the person's name.
- **Mobile behavior:** Photo and name stacked with a short note. For more than 3 people, use a 2-column grid [OPINION].
- **Anti-patterns:** AI-generated headshots. "Our team of passionate experts" with no names. Grids of stock smiling faces. Invented credentials ("ex-Google" without basis). Founder quotes written by the builder.
- **Evidence strength:** moderate (Stanford guidelines plus NN/g eye-tracking. No conversion tests for SaaS landing pages).

---

## Gaps and weak spots (be honest in the skill)
- **Number of logos, marquee speed and the reversed second row:** no credible studies found. These are opinion defaults.
- **Logo bar conversion lift:** GoodUI's 5 tests are paywalled and low-powered. The only public, significant result is WorkZone's monochrome +34% (one test). Docsend's "+260%" and Mutiny's "quote beat logos by 35%" are secondary, unverifiable claims.
- **Guarantee lift:** mixed and low-powered evidence. Some published cases show decreases.
- **Security badges on SaaS landing pages:** buyer surveys (G2, Gartner, Capterra) show that security matters. Badge placement evidence comes from e-commerce checkout (Baymard), transferred by analogy.
- **Rating sweet spot:** from e-commerce (Spiegel/PowerReviews). Transfer to B2B SaaS is plausible but untested.
- **CXL social-proof study:** primary page blocked (403). Its findings (photos memorable, logos and numbers not) are cited via search summaries and should be re-verified by hand.
- **Precise vs round numbers:** lab research on general messages. Direction depends on decision type.
