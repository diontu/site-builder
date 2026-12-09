# Emotion, tone, colour, type, shape and layout for SaaS landing pages

Researched 2026-12-08. Each rule cites a source key from the table at the end, or is marked [OPINION] where no credible evidence was found. "Read" in the table means the page or PDF was opened. "Summary only" means the claim rests on an abstract, an index record or a secondary summary. PubMed (cookie wall) and CXL (403) could not be fetched.

---

## 1. Emotional design and first impressions

**Summary.** Norman's three levels are visceral ("that initial impact, to its appearance"), behavioral ("the total experience of using a product") and reflective ("the message it tells others about the owner's taste") [jnd-emotional-design]. Visual appeal is judged in about 50 ms, and those judgements correlate highly with judgements made at 500 ms and after longer viewing [lindgaard-2006] [nature-lindgaard]. Tuch et al. tested 119 real sites and found that visual complexity and prototypicality shape aesthetic ratings within 17–50 ms: "websites with low VC and high PT were perceived as highly appealing" [tuch-2012]. Lindgaard's 2011 follow-up found that trustworthiness and perceived-usability judgements made at 50 ms are also "largely driven by visual appeal" [lindgaard-2011]. Users perceive attractive interfaces as more usable, which makes them forgive minor problems "but not … large ones" [nng-aesthetic-usability]. In Stanford's credibility study, 46.1% of comments cited design or look [fogg-credibility]. No published A/B test was found that isolates the effect of "emotion" on SaaS conversion, so the link from appeal to conversion runs through trust, which is an inference.

**Rules**
- E1. The first viewport must look simple and familiar. Use few elements, a clear grid, and the conventions of the category (logo top-left, nav top, headline, CTA, product image). Novelty in the hero layout costs appeal [tuch-2012].
- E2. Treat visual polish as a trust feature, not decoration. Appeal drives early trust and perceived-usability judgements [lindgaard-2011] [fogg-credibility].
- E3. Do not use polish to cover unclear copy or a broken flow. The aesthetic effect forgives minor problems only [nng-aesthetic-usability].
- E4. Design for each level. Visceral: the hero image and colour. Behavioral: fast load, an obvious CTA, no traps. Reflective: who else uses the product and what using it says about the buyer, through the customer logos and quotes in trust.md [jnd-emotional-design].

## 2. Tone of voice

**Summary.** NN/g defines four spectrums: formal–casual, serious–funny, respectful–irreverent and matter-of-fact–enthusiastic [nng-tone-dimensions]. In their study (100 US adults, matched copy in four industries), trustworthiness explained about 52% of the variance in desirability and friendliness only about 8%. "Casual, conversational, and moderately enthusiastic tones performed best." Casual banking copy beat formal copy on friendliness (+0.7), trust (+0.3) and recommendability (+0.4). Playful insurance copy was friendlier but less trustworthy (−0.3), because "friendliness and irreverence actually undermined … trustworthiness and professionalism." Humorous security copy won overall, though some users found its headlines corny and unclear [nng-tone-study]. Unbounce's SaaS benchmark reports that copy at a 5th–7th-grade reading level converted at 12.9%, against 2.1% for professional-level copy (correlational, vendor data) [unbounce-saas].

**Rules (per dimension)**
- T1. **Formal–casual: lean casual.** Use contractions, "we", and plain verbs. Casual tone won even in banking [nng-tone-study].
- T2. **Serious–funny: default to serious.** Humour is allowed in at most one low-stakes spot, such as the 404 page or an empty state, and never in a headline that has to explain the product. Humour cut trust for insurance and confused some readers for security [nng-tone-study]. Never use humour near pricing, security, data or billing [OPINION, extrapolated from the insurance result].
- T3. **Respectful–irreverent: stay respectful.** Irreverence was the named cause of lost trust [nng-tone-study]. Mocking "the old way" is fine. Mocking competitors or the buyer is not [OPINION].
- T4. **Matter-of-fact–enthusiastic: moderate.** Allow one note of enthusiasm per section at most and no stacked superlatives. "Moderately enthusiastic" performed best, and NN/g advises against tone extremes [nng-tone-study] [nng-tone-dimensions].
- T5. Write to a 5th–8th-grade reading level and limit long words [unbounce-saas].
- T6. Each brief records 3–4 tone words and 2–3 anti-tone words, for example "confident, plain, warm; not cute, not hype" [nng-tone-dimensions].
- T7. Adjust tone to the visitor's state. Error, billing and security text is always serious and matter-of-fact [nng-tone-dimensions].

## 3. Colour and emotion

**Summary.** Controlled studies find that **saturation and brightness** matter more than hue. Valdez and Mehrabian (1994) found that brightness mainly drove pleasantness and saturation mainly drove arousal [valdez-mehrabian]. Wilms and Oberfeld (2018, N = 62, hue × saturation × brightness varied independently) found "saturated and bright colors were associated with higher arousal". Arousal rose from blue and green to red, and blue was rated more pleasant than other hues "only for highly saturated colors". Effects depended on interactions between the three dimensions [wilms-oberfeld]. In web studies, colour appeal predicted trust and satisfaction, and blue beat yellow on trust, but results varied by culture (Canada, Germany, Japan) [cyr-colour]. **Weak claims:** single-hue meanings ("orange = urgency", "green = growth", "the red button wins") rest on uncontrolled anecdotes or one-off A/B tests, and no study found supports them as general rules. Colour also creates hierarchy through contrast, not hue: "It's not the actual color of an element that creates the hierarchy" [nng-visual-hierarchy].

**Rules**
- C1. To make a page calm, lower saturation on large surfaces and keep backgrounds bright or light. To give it energy, raise saturation on small elements only [wilms-oberfeld] [valdez-mehrabian].
- C2. Use one saturated accent, reserved for the primary CTA and key highlights. Its job is contrast and hierarchy, not hue meaning [nng-visual-hierarchy] [OPINION on "one"].
- C3. Blue or blue-leaning neutrals are a safe default for trust-heavy products (finance, security, health), with modest evidence [cyr-colour]. Don't claim more than "safe default".
- C4. Keep red and other warm, bright colours for errors and destructive actions [nng-visual-hierarchy]. Never colour the primary CTA red.
- C5. Contrast: body text ≥ 4.5:1, large text (≥ 24 px, or ≥ 18.66 px bold) ≥ 3:1, UI components and focus rings ≥ 3:1. Never use colour as the only cue [wcag-contrast] [nng-visual-hierarchy].
- C6. Use about 2 primary and 2 secondary colours [nng-visual-hierarchy].
- C7. Never write copy or rationale that claims a hue "triggers" an emotion or action [OPINION, based on weak evidence].

## 4. Typography and emotion

**Summary.** People reliably attribute personality to typefaces. In Shaikh, Chaparro and Fox (561 participants, 20 fonts, 15 adjective pairs), personality clustered by font family, and serifs rated most stable, practical, mature and formal [shaikh-2006]. Brumberger showed that readers assign personas to both typeface and text [brumberger-2003]. Hazlett et al. found that readers process typeface personality instantly: they were faster at emotion-word decisions when the typeface was congruent with the word, and font personality shifted snap judgements of a page's emotional tone [hazlett-2013]. Morris's NYT experiment (about 45,000 readers) found slightly more agreement with a claim set in Baskerville than in other faces. The effect was small and the method was uncontrolled, so the evidence is weak [morris-baskerville]. **No study was found** on heading size or weight as a "confidence" signal. The scale guidance below comes from visual-hierarchy research, not from emotion research.

**Rules**
- Y1. Choose the typeface to match the content's personality. A mismatch slows processing and muddles tone [hazlett-2013] [brumberger-2003].
- Y2. Use a sans for UI and body text by default. A serif display face suits brands that want "stable, mature, formal", such as finance, legal and editorial products [shaikh-2006]. Avoid script and novelty faces in SaaS [shaikh-2006].
- Y3. Use at most 3 sizes in a section (header, subheader, body) and at most about 2 dominant large elements per view [nng-visual-hierarchy].
- Y4. Body text at least 16 px, left-aligned [nng-typography-terms] [nng-visual-hierarchy].
- Y5. Express confidence with one large, heavy headline and generous space, not with several competing bold lines [OPINION, derived from nng-visual-hierarchy].
- Y6. Don't claim a font raises belief or conversion [morris-baskerville is too weak].

## 5. Shape and radius

**Summary.** Bar and Neta (2006) found that people liked emotionally neutral objects with curved contours more than sharp-angled versions [bar-neta-2006]. Their 2007 fMRI follow-up found greater amygdala activation for sharp objects and gave "initial support" for a link to threat [bar-neta-2007]. Later work narrows this: the curvature preference appeared only for neutral or positive objects, and threat does not fully explain it [bar-neta-2006, per secondary review]. Jiang et al. (five experiments) found that circular logos raised perceived comfort and softness and angular logos raised perceived durability and hardness. The effect disappeared when visual working memory was occupied, and it weakened when a headline stressed other attributes [jiang-logo-2016] [aps-jiang]. **No study was found** on border-radius values in UI and conversion. The radius rules below are extrapolations.

**Rules**
- S1. Use rounded corners (moderate radius) for friendly, consumer or SMB products, where comfort and approachability matter [bar-neta-2006] [jiang-logo-2016]. The specific radius value is [OPINION].
- S2. Use tighter radii and more angular forms where the product must read as sturdy, precise or "hard", such as infrastructure, security and dev tools [jiang-logo-2016] (extrapolated from logos to UI).
- S3. Use one radius scale across the page so the shape signal is consistent [OPINION].
- S4. Shape is a weak cue that copy overrides [aps-jiang]. Never rely on it to carry a message.

## 6. Layout families

**Cross-cutting evidence.** About 57% of viewing time is above the fold and 74% in the first two screenfuls. More than 65% of above-the-fold time goes to the top half of the viewport [nng-scrolling-attention]. Around 80% of fixations land on the left half of the screen [nng-left-attention]. Without strong cues, users scan in an F-pattern. Front-loaded headings fix this [nng-f-pattern]. Users look at information-carrying images (real product, real people) and ignore decorative ones [nng-photos]. In zigzag image–text layouts, decorative images pull the eye back and forth. Informational images work either way, and zigzag is acceptable for 2–3 rows [nng-zigzag]. NN/g recommends left-aligned text as the default [nng-typography-terms], and centred logos hurt navigation [nng-centered-logos]. No controlled study was found comparing a centred and a left-aligned **hero headline**.

**When each family works** (choosing between families is [OPINION] unless a source is cited):

- **(a) Split hero with stacked sections.** The copy sits on the left, where attention is [nng-left-attention], and the product visual on the right. This is the safest default for most SaaS. Stack sections in a consistent alignment, and alternate (zigzag) only when every image carries information [nng-zigzag].
- **(b) Product-led: centred headline with a full-width product visual.** Use it when the UI itself is the selling point and is legible at a glance, because a real product screenshot is an information-carrying image [nng-photos]. Keep the centred block to a headline of at most 2 lines plus a one-line subhead. Left-align body text below the hero [nng-typography-terms].
- **(c) Scroll-story: a pinned product visual with steps scrolling past.** Use it only for a workflow of 3–5 steps on desktop, below the fold, with normal scroll speed and no direction change. Never put critical content only inside it. Provide a stacked static fallback on mobile and under reduced motion [nng-scrolljacking]. NN/g's verdict on scrolljacking is "more user pain than benefits".
- **(d) Editorial long-form.** Use it for new categories, high price or low-awareness buyers who need the argument made [cxl-long-short]. Use frequent descriptive subheads, front-loaded words and a CTA after each major section [nng-f-pattern].
- **(e) Comparison-led.** Use it when buyers are switching from a known alternative or choosing between plans (compensatory decisions). Put options as columns and attributes as rows. Use 5 columns at most (3–4 is best, 2 on mobile), sticky headers, highlighted differences and consistent attributes [nng-comparison-tables]. An "old way vs new way" section is an [OPINION] variant. Keep it factual (T3).

**Rules**
- L1. The headline, a one-line value statement, the primary CTA and a real product visual must all fit in the first viewport, within its top half to two-thirds [nng-scrolling-attention].
- L2. Put important copy on the left or centre-left. Right-side content needs extra prominence [nng-left-attention].
- L3. Left-align body copy everywhere. Centring is allowed only for a short hero headline and subhead and for section titles of 2 lines or fewer [nng-typography-terms] (the hero exception is [OPINION]).
- L4. Use only real product UI, real data and real people. Never use stock or decorative filler [nng-photos].
- L5. Page length follows complexity, price and awareness. Use a short page for a simple, cheap or well-known product and a long page for a complex, expensive or new-category one [cxl-long-short]. Unbounce found that 250–725 words converted best in SaaS (correlational) [unbounce-saas]. Order sections by importance, because attention decays after screenful 3 [nng-scrolling-attention].
- L6. Avoid false floors. Something visible must cross the bottom edge of the hero [nng-scrolling-attention].
- L7. Use one page family per site. Don't mix a scroll-story, a zigzag and a comparison wall in one page [OPINION].
- L8. Each section has one primary emphasis and passes the squint test [nng-visual-hierarchy].

**Thin-evidence note.** The choice between (a) and (e) is practitioner opinion. No peer-reviewed or published A/B evidence compares these layout families for SaaS. The only evidence-backed inputs are attention distribution, image informativeness, scrolljacking costs and comparison-table design.

---

## Sources

| key | URL | status |
|---|---|---|
| jnd-emotional-design | https://jnd.org/emotional-design/ | read |
| nng-3-levels-video | https://www.nngroup.com/videos/3-levels-emotional-processing/ | read (no detail on page) |
| nng-aesthetic-usability | https://www.nngroup.com/articles/aesthetic-usability-effect/ | read |
| lindgaard-2006 | https://tandfonline.com/doi/abs/10.1080/01449290500330448 | summary only |
| nature-lindgaard | https://www.nature.com/news/2006/060109/full/news060109-13.html | read |
| tuch-2012 | https://research.google.com/pubs/archive/38315.pdf | read (abstract and intro) |
| lindgaard-2011 | https://doi.org/10.1145/1959022.1959023 | summary only |
| fogg-credibility | https://credibility.stanford.edu/research | summary only |
| nng-tone-dimensions | https://www.nngroup.com/articles/tone-of-voice-dimensions/ | read |
| nng-tone-study | https://www.nngroup.com/articles/tone-voice-users/ | read |
| unbounce-saas | https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/ | read |
| valdez-mehrabian | https://pubmed.ncbi.nlm.nih.gov/7996122/ | summary only |
| wilms-oberfeld | https://www.staff.uni-mainz.de/oberfeld/downloads/Wilms-Oberfeld2018_Article_ColorAndEmotionEffectsOfHueSat.pdf | read (abstract) |
| cyr-colour | https://doi.org/10.1016/j.ijhcs.2009.08.005 | summary only |
| wcag-contrast | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | read |
| shaikh-2006 | https://portfolio.erau.edu/en/publications/perception-of-fonts-perceived-personality-traits-and-uses/ | summary only |
| brumberger-2003 | https://www.ingentaconnect.com/contentone/stc/tc/2003/00000050/00000002/art00008 | summary only |
| hazlett-2013 | https://microsoft.com/en-us/research/uploads/prod/2021/06/Hazlett-Larson-Shaikh-Chaparo-2013-two-studies-on-how-a-typeface-congruent-with-content-can-enhance-onscreen-communication.pdf | read (abstract) |
| morris-baskerville | https://www.fastcompany.com/1670556/are-some-fonts-more-believable-than-others | summary only |
| bar-neta-2006 | https://pubmed.ncbi.nlm.nih.gov/16913943/ | summary only |
| bar-neta-2007 | https://canlab.unl.edu/sites/unl.edu.cas.psychology.cognitive-and-affective-neuroscience/files/media/file/BarNetaNeuropsych2007.pdf | read (abstract and intro) |
| jiang-logo-2016 | https://ira.lib.polyu.edu.hk/handle/10397/64985 | summary only |
| aps-jiang | https://www.psychologicalscience.org/news/minds-business/the-shape-of-a-logo-has-a-powerful-impact-on-consumers120911.html | read |
| nng-visual-hierarchy | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | read |
| nng-scrolling-attention | https://www.nngroup.com/articles/scrolling-and-attention/ | read |
| nng-left-attention | https://www.nngroup.com/articles/horizontal-attention-leans-left/ | read |
| nng-f-pattern | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ | read |
| nng-photos | https://www.nngroup.com/articles/photos-as-web-content/ | read |
| nng-zigzag | https://www.nngroup.com/articles/zigzag-page-layout/ | read |
| nng-scrolljacking | https://www.nngroup.com/articles/scrolljacking-101/ | read |
| nng-comparison-tables | https://www.nngroup.com/articles/comparison-tables/ | read |
| nng-typography-terms | https://www.nngroup.com/articles/typography-terms-ux/ | summary only |
| nng-centered-logos | https://www.nngroup.com/articles/centered-logos/ | summary only |
| cxl-long-short | https://cxl.com/blog/long-form-or-short-form/ | summary only (403) |
