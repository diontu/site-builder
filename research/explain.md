# Pillar: Explain — evidence-based patterns

Scope: one-page, conversion-focused SaaS landing pages. Explain sections turn the feature inventory (grouped by user job) into something a scanning visitor understands. Product visuals are HTML/CSS UI mocks.

Research date: 2026-12-08. Every rule carries a source URL or is marked [OPINION]. Where a source was read only through a secondary summary, it says so.

## How to read the evidence labels

- **strong**: several independent, high-quality sources (NN/g eyetracking or usability studies, W3C normative text, meta-analyses) agree and apply fairly directly.
- **moderate**: one good study or consistent NN/g guidance that applies by extension (for example, studied on content sites, applied to SaaS).
- **weak**: practitioner consensus, one small study, or psychology findings applied by analogy. Treat as defaults to test.

## Honest gaps (read first)

1. **No published, open A/B data on SaaS Explain sections.** GoodUI has a "How It Works" pattern (#52, 4 tests) and "Vague Or Specific Benefits" (#127, CXL test #417, 8,974 visitors), but the outcomes sit behind a paywall and could not be checked. [https://goodui.org/patterns/52/] [https://goodui.org/patterns/127/] No CXL, VWO or Optimizely write-up with data on zig-zag rows, bento grids, feature tabs, or problem/agitation sections turned up.
2. **Bento grids have no usability research.** NN/g has no article on them. Evidence comes by extension from NN/g's card research.
3. **The feature-count thresholds (1–3 / 4–6 / 7–12 / >12) are not empirically derived.** Working-memory and choice-overload research supports chunking and "fewer, grouped," but not these exact cut-offs (see Pattern 10).
4. **Simplified UI mocks vs. real screenshots:** one 2024 eyetracking study (tutorial context, not marketing) found simplified UIs steer attention but do not improve performance. There is no conversion data.
5. **"Benefit vs. feature" framing:** no controlled study was found. The closest evidence is NN/g's finding that concise, objective, non-promotional copy performs better, and NN/g's B2B guidance to lead with problems solved and then give specifics.

---

### 1. Problem → Outcome (before/after) section

- **Pillar(s):** Explain (also Hook when it sits right after the hero)
- **Purpose:** Name the job the visitor is stuck on in their own terms, then show what changes, so features land as answers.
- **Use when / don't use when:** Use when the problem isn't obvious from the hero, or the category is new and visitors don't yet see they have the problem. Skip when the hero already names the problem clearly and the product category is familiar. Then it repeats the hero and pushes product proof down, below where attention drops. Not tied to feature count.
- **Required content:** One plain sentence stating the problem in the user's words; 2–3 concrete symptoms (specific tasks, numbers, tools); the "after" state tied to the product, ideally shown as the steps between (links into How it works).
- **Rules:**
  - Describe the problem concretely and briefly. Problem-focused content draws early-stage visitors, but they then need specifics, so don't stop at the problem. [https://www.nngroup.com/articles/b2b-specs/]
  - Keep it short and high on the page, or drop it. Attention falls off sharply after the first screenful (57% of viewing time above the fold, 74% in the first two screenfuls, 2018 data). A long agitation block spends the most-viewed space on no product. [https://www.nngroup.com/articles/scrolling-and-attention/]
  - Prefer "show the steps" over bare before/after when the outcome plausibly takes time or visitors are skeptical. In seven experiments, progression ads (intermediate steps visible) were more credible and persuasive than before/after ads. The advantage reversed when consumers wanted fast results that were feasible, and vanished under cognitive load. Domain was consumer ads, not SaaS: transfer is by analogy. Read via the AMA summary of Cian, Longoni & Krishna (2020), *Journal of Marketing Research* 57(3). [https://ama.org/2020/06/12/bit-by-bit-step-by-step-why-and-when-consumers-need-to-see-it-to-believe-it-in-change-advertisements]
  - Don't expect "agitating" (loss framing) to out-persuade plain gain framing. Meta-analyses of 200+ studies find essentially no average persuasion difference between gain- and loss-framed messages (r ≈ .01–.02). Health-communication domain, read through citing sources. [https://pmc.ncbi.nlm.nih.gov/articles/PMC3397368/] [https://pubmed.ncbi.nlm.nih.gov/17934941/]
  - Problem framing can backfire when it feels personally threatening to the reader. Lab evidence, one thesis. [https://researchspace.auckland.ac.nz/handle/2292/6820]
  - No fear, urgency or manufactured loss in visuals or motion. NN/g classes animation used to create urgency or fear of loss as a dark pattern. [https://www.nngroup.com/articles/animation-purpose-ux/]
  - Use objective language. Removing promotional, boastful wording improved usability 27% in NN/g's rewrite study. [https://www.nngroup.com/articles/how-users-read-on-the-web/]
- **Mock guidance:** A split "before | after" comparison of the *same* screen is the clearest. Before: messy state (a spreadsheet-like table with overdue red cells, five tool tabs). After: the product component holding the same data, resolved. Same data both sides so the change is legible. Optionally a 3-step strip between them (process simulation). [OPINION, grounded in the Cian et al. progression finding above]
- **Mobile behavior:** Stack before above after, with clear "Before"/"After" labels as text, not color alone. Keep to one screen height. [OPINION]
- **Anti-patterns:** Long "Tired of X? Frustrated by Y?" rhetorical-question walls; sad-face emoji or red ✗ / green ✓ icon lists with vague items ("Wasted time" / "Save time"); stock photo of a stressed person at a laptop (users ignore generic stock people: [https://www.nngroup.com/articles/photos-as-web-content/]); fear-based countdowns; gradient blob behind the "after."
- **Evidence strength:** weak (no direct SaaS data. The framing and progression research is real but from other domains).

---

### 2. How it works (3 steps)

- **Pillar(s):** Explain (reduces perceived effort before the CTA)
- **Purpose:** Show the path from sign-up to first value as a short ordered sequence, so the product feels achievable.
- **Use when / don't use when:** Use when setup or the workflow is not obvious (connect data → configure → get output), or when visitors may doubt it's easy. Don't use when the steps are generic filler ("Sign up → Use it → Profit"). Then it adds no information and should be cut. Not a feature list. Keep it to the real steps (usually 3, sometimes 4).
- **Required content:** Numbered steps, each with a verb-first title (2–4 words) and one sentence with a concrete detail (time, tool, what appears); a small mock or UI fragment per step; optional time-to-value claim only if true.
- **Rules:**
  - Use a numbered list for sequential steps. NN/g recommends numbered lists for steps to counter F-pattern scanning. [https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/]
  - Start each step title with the information-carrying words (the action). Users often see only the first ~2 words / 11 characters of list items. [https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/]
  - Show intermediate steps to raise credibility for skeptical audiences. Process simulation raised credibility and persuasion. Consumer-ad domain, by analogy. [https://ama.org/2020/06/12/bit-by-bit-step-by-step-why-and-when-consumers-need-to-see-it-to-believe-it-in-change-advertisements]
  - Keep the count small. Working-memory capacity is about 3–5 chunks (Cowan). Supports "few steps," not an exact number. [https://pubmed.ncbi.nlm.nih.gov/11515286/] [https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034]
  - Whether a How it works section raises conversion is unverified. GoodUI's 4 tests of adding/removing it have hidden results. [https://goodui.org/patterns/52/]
  - Pair each step's visual with a text label. Images with text labels are better understood and remembered than either alone. [https://www.nngroup.com/articles/picture-superiority-effect/]
- **Mock guidance:** Three small mocks, each a cropped UI state that changes from step to step (e.g., 1 "Connect" shows an integration picker with one source checked; 2 "Set rules" shows a rule row being edited; 3 "Get report" shows the finished output card). Other areas as skeleton bars. The three should read as the same product progressing. [OPINION]
- **Mobile behavior:** Vertical numbered list, mock under each step title, or a compact numbered list with one shared mock. No horizontal swipe carousel. Dots are missed on mobile. [https://www.nngroup.com/articles/designing-effective-carousels/]
- **Anti-patterns:** Three-up cards with big emoji or generic line icons and "Sign up / Customize / Succeed"; decorative connector arrows that carry no information; steps that are actually features; numbers as giant gradient numerals with no mock.
- **Evidence strength:** moderate for format (numbered, front-loaded, short) / weak for the section's conversion effect.

---

### 3. Feature rows (alternating zig-zag)

- **Pillar(s):** Explain
- **Purpose:** Give each of 1–3 main jobs its own row (copy + a focused mock) so each gets full attention.
- **Use when / don't use when:** Use for **1–3** high-value features where each mock carries real information. NN/g found zig-zag acceptable on pages with only "2–3 rows of content." Don't use for 4+ rows, or when the visuals are decorative: users stumble over them ("images as obstacle course"). Then use an aligned layout (all mocks one side) or a grid. [https://www.nngroup.com/articles/zigzag-page-layout/]
- **Required content:** Per row: a short eyebrow/job label, a headline that front-loads the outcome, 1–2 sentences or 2–4 bullets with specifics, an informational mock of that feature. Optional inline link ("See how X works").
- **Rules:**
  - Every image must carry information. When images were informational, zig-zag and aligned layouts performed about the same. With decorative images, zig-zag caused stumbling. [https://www.nngroup.com/articles/zigzag-page-layout/]
  - Put the highest-information content on the left of the first row (users start scanning there), and make the first row's image strong. It sets whether users bother with the rest. [https://www.nngroup.com/articles/zigzag-page-layout/]
  - Top-align copy with its image. Don't set the image higher than the text. [https://www.nngroup.com/articles/zigzag-page-layout/]
  - Avoid overly complex mocks that compete with the copy. Complex screenshots near body text were avoided in testing (Splitwise). [https://www.nngroup.com/articles/zigzag-page-layout/]
  - For more than 3 rows, switch to an aligned layout. Zig-zag is "less predictable" and causes residual fixations as images replace text when scrolling. [https://www.nngroup.com/articles/zigzag-page-layout/]
  - Make headlines more prominent than body, and start them with key words. [https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/]
  - Prefer literal, product-specific visuals to abstract ones. Abstract images are harder to interpret and remember. [https://www.nngroup.com/articles/picture-superiority-effect/]
- **Mock guidance:** Zoom on one component (e.g., the approval queue, the chart with an annotation, the command palette with a query typed). Show realistic labels and data. The rest of the app frame as skeleton bars so the eye lands on the component. Simplified UIs do draw attention to the relevant area, though they did not improve task performance over unedited screenshots in a tutorial study. [https://ersearch2.cvtisr.sk/vufind/EdsRecord/eric,EJ1474453] (abstract only)
- **Mobile behavior:** Collapse to one column with a consistent order in every row (headline → copy → mock, or mock → headline → copy). Never alternate order on mobile. [OPINION] Keep mocks legible at phone width: crop tighter rather than shrinking the whole app. [OPINION] NN/g: on mobile, use images only if they add information, since they lengthen the page. [https://www.nngroup.com/videos/mobile-images/] (NN/g video, read through a search summary)
- **Anti-patterns:** 4–8 zig-zag rows ("the endless marketing scroll"); a decorative illustration or gradient blob in place of a mock; the same full-app screenshot reused in every row; headline puns ("Work smarter, not harder") with no noun saying what the feature is; images above the text line.
- **Evidence strength:** strong (direct NN/g comparative study of zig-zag vs aligned, ~30–35 users per variation).

---

### 4. Feature card grid / bento

- **Pillar(s):** Explain
- **Purpose:** Present 4–6 peer features compactly so visitors can browse and spot the ones they care about.
- **Use when / don't use when:** Use for **4–6** features of roughly similar weight, for browsing. A bento (mixed tile sizes) fits when 1–2 features clearly matter more and get large tiles with mocks. Don't use when visitors need to compare items or find one specific item: lists beat cards for scanning, search and comparison. [https://www.nngroup.com/articles/cards-component/] Don't use for 7+ features (cards take more space, so fewer fit on screen and users must hold more in short-term memory). [https://www.nngroup.com/articles/cards-component/]
- **Required content:** Per card: a visible text title (front-loaded noun or verb + object), one concrete sentence, and either a small informational mock or a labeled icon. For bento, large tiles must hold a real mock and small tiles a stat or micro-mock.
- **Rules:**
  - Cards are less scannable than lists because element positions vary. Keep a fixed internal structure: title always at the same spot, same type sizes. [https://www.nngroup.com/articles/cards-component/]
  - Cards should hold only a few short, related pieces of information. [https://www.nngroup.com/articles/cards-component/]
  - Never rely on an icon alone. Most icons are ambiguous. Pair every icon with a visible text label. [https://www.nngroup.com/articles/icon-usability/]
  - Icons in a feature grid should be distinct from one another. Lookalike visuals are harder to tell apart and remember. Literal beats abstract. [https://www.nngroup.com/articles/picture-superiority-effect/]
  - If an icon takes more than ~5 seconds to think up, it probably won't communicate. Use a micro-mock instead. [https://www.nngroup.com/articles/icon-usability/]
  - Card grids de-emphasize ranking, though top-left still gets more attention. Put the most important feature top-left, or make it the largest bento tile. [https://www.nngroup.com/articles/cards-component/]
  - Decorative imagery adds little and is skipped. A grid of identical decorative icons is filler. [https://www.nngroup.com/articles/imagery-in-visual-design/] [https://www.nngroup.com/articles/photos-as-web-content/]
  - Don't make cards look clickable (shadow + hover lift) unless they link somewhere. NN/g lists border, contrasting background and slight shadow as clickability signifiers. [https://www.nngroup.com/articles/cards-component/]
  - Bento: no usability research found. Treat it as a card grid with variable sizes. Size must encode importance, not decoration. [OPINION]
- **Mock guidance:** Small, cropped mocks per card (a toggle row, a single chart bar group, a notification chip), or one shared large mock in the biggest bento tile with the rest as labeled micro-mocks. Skeleton bars for everything non-essential. [OPINION]
- **Mobile behavior:** Single column (or 2-column for very short cards). Bento hierarchy disappears when all tiles stack full-width, so order tiles by importance and keep the large tile's mock first. [https://dev.to/dev48v/a-bento-grid-is-just-css-grid-with-intent-equal-tracks-a-row-height-one-hero-that-spans-2x2-27l9] (practitioner, weak) Consider converting to a plain list for 5–6 items. [OPINION]
- **Anti-patterns:** The archetypal AI section: three or six identical cards, each an emoji or generic line icon in a pastel circle, a two-word title ("Lightning Fast", "Secure", "Seamless") and a vague sentence ("Boost your productivity with powerful tools"); gradient blobs or glow behind the grid; bento tiles filled with abstract shapes instead of product; all tiles equal weight in a "bento" (just a grid with extra styling); hover-tilt 3D cards.
- **Evidence strength:** moderate (NN/g card and icon research is solid. Application to marketing feature grids is by extension. Bento itself unstudied).

---

### 5. Tabbed features / feature switcher (list + switching mock)

- **Pillar(s):** Explain
- **Purpose:** Show 7–12 features (or a few jobs with several features each) in one screen by switching a single large mock.
- **Use when / don't use when:** Use for **~4–7 distinct, non-critical-to-compare features**, or 7–12 when grouped into ≤6 tabs/jobs. Use when content groups are clear and of unequal importance (the default tab gets most attention). Don't use when users need to compare across items, or when critical content would sit in non-default tabs (users may never open them). [https://www.nngroup.com/articles/tabs-used-right/] Don't use if you can't find distinct groupings. A page with subheadings works better. [https://www.nngroup.com/articles/tabs-used-right/] For >12 or for genuinely different jobs, split into separate Explain sections instead [OPINION, extends the tab-count guidance].
- **Required content:** A visible tab list (or vertical feature list) with short, plain labels; per item a 1–2 sentence description visible when active; one mock that changes per item. The default item = the most important/most used feature.
- **Rules:**
  - Fewer tabs is better. Overflowing tab lists become carousels and hide tabs. [https://www.nngroup.com/articles/tabs-used-right/]
  - Labels: 1–2 words, plain language that predicts content, no made-up marketing terms, no all caps. [https://www.nngroup.com/articles/tabs-used-right/]
  - Put the highest-value feature first and selected by default. Non-default content should be supplemental. [https://www.nngroup.com/articles/tabs-used-right/]
  - Hidden content gets less attention. Headings/labels must be descriptive enough to earn the click. [https://www.nngroup.com/articles/accordions-complex-content/]
  - Unselected tabs must stay clearly visible (not faded), and the selected state must be obvious. [https://www.nngroup.com/articles/tabs-used-right/] [https://www.nngroup.com/articles/designing-effective-carousels/]
  - Implement the WAI-ARIA Tabs pattern: `role="tablist"` (with `aria-label`/`aria-labelledby`), `role="tab"` with `aria-selected` and `aria-controls`, `role="tabpanel"` with `aria-labelledby`; Left/Right arrows move between tabs (wrapping), Home/End optional, Tab moves into the panel; panels without focusable content get `tabindex="0"`; vertical lists set `aria-orientation="vertical"` and use Up/Down. [https://www.w3.org/WAI/ARIA/apg/patterns/tabs/]
  - Use automatic activation (panel shows on focus) only if panels render with no noticeable delay. Pre-render all HTML/CSS mocks so this holds. [https://www.w3.org/WAI/ARIA/apg/patterns/tabs/]
  - Do not auto-advance tabs. If you do, it counts as auto-updating content under WCAG 2.2.2 (needs pause/stop), must pause on hover and focus, and stop for good once the user picks a tab. [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html] [https://www.w3.org/WAI/tutorials/carousels/animations/] [https://baymard.com/research-articles/homepage-carousel]
  - Never put vital information only in a non-first slide/tab. Repeat key points elsewhere on the page. [https://baymard.com/research-articles/homepage-carousel]
- **Mock guidance:** One large app-frame mock. Switching a tab swaps the zoomed component (and maybe highlights the relevant nav item in the frame) while the frame stays put, so the visitor learns these are parts of one product. Crossfade ≤200ms, or instant under reduced motion. [OPINION; motion rules see Pattern 6]
- **Mobile behavior:** Switch to an accordion (or a plain stacked list with a mock per item). NN/g: accordions work better than tabs on mobile because of limited width. Allow several open at once and keep them open. [https://www.nngroup.com/articles/tabs-used-right/] [https://www.nngroup.com/articles/accordions-complex-content/] Never a horizontally scrolling tab strip with hidden tabs. [https://www.nngroup.com/articles/tabs-used-right/]
- **Anti-patterns:** Auto-rotating "feature carousel" with progress bars; tabs labeled with invented names ("Flow", "Pulse", "Spark"); tabs that are icon-only; 10 tabs overflowing into a scroller; dots as the only navigation (dots are weak cues, especially on mobile: [https://www.nngroup.com/articles/designing-effective-carousels/]); the mock not changing (only text changes).
- **Evidence strength:** strong for tab usability and accessibility (NN/g + W3C APG + WCAG) / weak for conversion effect vs. showing everything.

---

### 6. Product visuals (hero mock, feature mocks, motion)

- **Pillar(s):** Explain (also Hook for the hero mock)
- **Purpose:** Show the actual product so features are concrete. Mocks are information, not decoration.
- **Use when / don't use when:** Always for SaaS. Every Explain section needs a product visual unless the feature is invisible (e.g., security), in which case use a concrete artifact (an audit log row, a settings panel). [OPINION] Illustrations only for abstract concepts with no UI. [https://www.nngroup.com/articles/imagery-in-visual-design/]
- **Required content:** Hero: whole-app mock with realistic, domain-specific data. Feature mocks: one component zoomed, real labels and plausible values, other areas skeleton bars. Text alternative describing what the mock shows.
- **Rules:**
  - Users attend to information-carrying images and ignore decorative ones. [https://www.nngroup.com/articles/photos-as-web-content/]
  - Literal, realistic visuals (screenshots, recognizable objects) are easier to understand and remember than abstract illustrations. [https://www.nngroup.com/articles/picture-superiority-effect/]
  - "Specifics beat abstractions": show real content rather than describing it. [https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/]
  - Simplifying a UI (removing irrelevant parts) successfully draws attention to the relevant area but did not improve task performance vs unedited screenshots (tutorial context). So simplify to direct the eye, but keep enough real context that it's recognizably the product. [https://ersearch2.cvtisr.sk/vufind/EdsRecord/eric,EJ1474453] (abstract only) Older work found full-screen captures supported learning better than partial captures. [https://research.utwente.nl/en/publications/the-effects-of-screen-captures-in-manuals-a-textual-and-two-visua/] (abstract only)
  - Keep a consistent visual style across all mocks (palette, detail level). Mismatched styles break cohesion. [https://www.nngroup.com/articles/imagery-in-visual-design/]
  - Pair visuals with text labels. Visuals alone are less clear and memorable. [https://www.nngroup.com/articles/picture-superiority-effect/]
  - Motion: animation should be unobtrusive, brief and subtle. Irrelevant motion "can substantially degrade the user experience," and several simultaneous animations overwhelm. [https://www.nngroup.com/articles/animation-purpose-ux/]
  - Motion captures attention automatically (peripheral vision). Sliding grabs attention faster than fading. For background/ambient motion use slow fades without position change. No animation is the least distracting. [https://www.nngroup.com/articles/animation-usability/]
  - Repeated animations become roadblocks. Don't loop attention-grabbing motion. [https://www.nngroup.com/articles/animation-usability/]
  - Any motion that starts automatically, lasts >5 s and runs beside other content (looping mock animations, typing demos, auto-advancing states) needs a pause/stop/hide control (WCAG 2.2.2, Level A). "Starts automatically" includes scroll-into-view triggers. [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html]
  - Honor `prefers-reduced-motion`: interaction-triggered motion (scroll-linked, parallax, hover) must be disableable (WCAG 2.3.3, AAA; technique C39). Parallax and scroll-linked decorative motion can trigger vestibular symptoms. [https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html]
  - Don't run a mock animation in a way that looks like an ad. Ad-like motion is ignored (banner blindness). [https://www.nngroup.com/articles/designing-effective-carousels/] [https://baymard.com/research-articles/homepage-carousel]
  - Mock text must be real HTML (legible, scalable, accessible), not text baked into images. [https://baymard.com/research-articles/homepage-carousel] (carousel context, by extension)
  - Give the mock an accessible name / description, or mark purely decorative skeleton parts `aria-hidden`. [OPINION, standard practice]
- **Mock guidance:** Hero = whole app frame (sidebar, header, main view) with one clearly "interesting" region in focus. Feature mocks = crop or zoom on one component, ~1 focal element, realistic domain data (names, amounts, statuses), the rest as low-contrast skeleton bars. Optional motion: one short state change (a row turning "Approved," a chart bar growing) triggered once on scroll-in, ≤ 5 s total so it needs no control, static under reduced motion. [OPINION, built to satisfy WCAG 2.2.2's 5-second threshold]
- **Mobile behavior:** Crop rather than scale: a full-app mock shrunk to 360px is unreadable. Show the focal component at near-real size. Disable or simplify motion. Don't add decorative imagery, which only lengthens the page. [https://www.nngroup.com/videos/mobile-images/] (via summary) [OPINION for the cropping rule]
- **Anti-patterns:** Floating tilted 3D device frames with glare; gradient mesh/blob backgrounds behind mocks; "lorem ipsum" or "Metric 1 / Metric 2" data; identical mock reused per feature; continuous looping animations (pulsing dots, orbiting icons, ticker counters) without a pause control; parallax mock layers; abstract illustration standing in for product; stock photos of people looking at laptops.
- **Evidence strength:** strong for informational > decorative and for motion/accessibility rules / weak for simplified-mock vs screenshot (one tutorial study, no conversion data).

---

### 7. Use cases / "Who it's for"

- **Pillar(s):** Explain (also helps self-qualification)
- **Purpose:** Let distinct visitor groups see quickly that the product fits their job, without forcing them to self-identify first.
- **Use when / don't use when:** Use when the product serves clearly different roles/industries with *different* jobs or outcomes. Don't use when the content per audience would be the same (duplicate content makes people wonder what differs), or when people belong to several groups or none. [https://www.nngroup.com/articles/audience-based-navigation/] On a one-page site, never gate the main explanation behind an audience choice. [https://www.nngroup.com/articles/audience-based-navigation/] (users are task-oriented. Self-identifying adds effort and takes them out of their task)
- **Required content:** 2–4 audience labels in plain words ("For finance teams"), each with the specific job/outcome for that group and one concrete example (workflow, metric, template). Optional small mock per audience.
- **Rules:**
  - Segments must be mutually exclusive, plain language, and phrased "For X" so it's clear the content is *for* them. [https://www.nngroup.com/articles/audience-based-navigation/]
  - Create an audience block only when there is genuinely unique content for that group. [https://www.nngroup.com/articles/audience-based-navigation/]
  - Keep audience content secondary to task/feature-based explanation. [https://www.nngroup.com/articles/audience-based-navigation/]
  - B2B buyers need enough detail to judge whether the product applies to their circumstances. Use cases should give that detail, not slogans. [https://www.nngroup.com/articles/b2b-usability/]
  - If rendered as tabs, follow Pattern 5 rules. If as cards, Pattern 4. Make it easy to switch between audiences. [https://www.nngroup.com/articles/audience-based-navigation/]
- **Mock guidance:** Same product frame, different data per audience (finance: invoices; ops: tickets), proving the fit through content, not through a different illustration. [OPINION]
- **Mobile behavior:** Accordion or stacked list. Audience label first. [https://www.nngroup.com/articles/accordions-complex-content/]
- **Anti-patterns:** "For startups / For enterprises / For everyone" with identical copy; persona cards with stock headshots and invented names; emoji per persona; vague outcomes ("Grow faster").
- **Evidence strength:** moderate (NN/g audience-navigation guidance, applied from navigation to page sections).

---

### 8. Integrations section

- **Pillar(s):** Explain (also Trust/objection handling)
- **Purpose:** Answer "does it work with what I already use?" with specifics.
- **Use when / don't use when:** Use when the product connects to other tools, especially if integrations are central to the jobs explained. Skip or shrink to one line if there are only 1–2 trivial integrations. [OPINION]
- **Required content:** Named, recognizable tool logos *with names as text*; what each integration does (direction of data: "Sync contacts from HubSpot"); API/webhook availability; a link to the full list/docs.
- **Rules:**
  - Treat integrations as requirements information. Document APIs and data exchange, and publish details as HTML, not only PDF. [https://www.nngroup.com/articles/b2b-specs/]
  - B2B buyers look for deeper material on integration with existing systems during evaluation. [https://www.nngroup.com/articles/b2b-usability/]
  - Logos need text labels: brand marks are icons, and icons are ambiguous without labels except for the most familiar ones. [https://www.nngroup.com/articles/icon-usability/]
  - Group integrations by job (e.g., "Accounting," "Messaging") when there are many. Chunking helps scanning. [https://www.nngroup.com/articles/chunking/]
  - Integration logos can't stand in for the product. Show what happens with the connected data in a mock if integrations are a main job. [OPINION]
- **Mock guidance:** A settings-style "Connected apps" list with toggles and last-sync times, or a single flow (source tool → product component → output) with real field names. [OPINION]
- **Mobile behavior:** Logo grid 3–4 per row with names below, or a list. "See all integrations" link. [OPINION]
- **Anti-patterns:** Orbiting logo constellation around the product logo (animated, no information); a wall of 60 logos with no names or grouping; logos of tools with no real integration; "Integrates with everything."
- **Evidence strength:** moderate for content (NN/g B2B spec guidance) / weak for layout.

---

### 9. Feature copy (applies to every Explain pattern)

- **Pillar(s):** Explain
- **Purpose:** Make every feature understandable from its headline and first words alone, because most visitors scan.
- **Use when / don't use when:** Always.
- **Required content:** Per feature: a job/outcome headline that names the feature's object; a short supporting line with a concrete detail (number, example, tool, time); optional 2–4 bullets.
- **Rules:**
  - Assume scanning. 79% of NN/g test users always scanned new pages. Only 16% read word by word. [https://www.nngroup.com/articles/how-users-read-on-the-web/]
  - Write concise (≈ half the words: +58% usability), scannable (+47%), objective (+27%). All three combined: +124%. [https://www.nngroup.com/articles/how-users-read-on-the-web/]
  - Inverted pyramid: lead with the conclusion. The first sentence of each block carries the main point. [https://www.nngroup.com/articles/inverted-pyramid/]
  - Front-load: the first ~2 words (≈11 characters) of headlines and list items must carry meaning. Generic openers ("Introducing…", "Meet…", "Unlock…") fail. [https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/]
  - Users also scan in a "layer-cake" pattern (headings only), so headings alone should tell the story of the section. [https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/]
  - Benefit vs. feature: lead with the problem solved / outcome for early-stage interest, then give the specific capability and detail for evaluators. NN/g: "focus on high-level benefits rather than just on features" early, but spec lists "need to go beyond the product benefits." [https://www.nngroup.com/articles/b2b-specs/] No controlled study of benefit-vs-feature landing-page copy was found. Specific benefits likely beat vague ones (GoodUI #127), but the result is paywalled. [https://goodui.org/patterns/127/]
  - Avoid jargon and internal names. Explain for newcomers. [https://www.nngroup.com/articles/b2b-usability/] [https://www.nngroup.com/articles/tabs-used-right/]
  - Avoid hype intensifiers. They clutter copy and undermine credibility. [https://www.nngroup.com/articles/cringeworthy-words/]
  - Headline length: no study-backed character limit for feature headlines was found. Keep headlines to one line at desktop width (≈ 4–8 words). [OPINION] Body lines 50–75 characters. [https://www.nngroup.com/articles/chunking/]
  - Use bold sparingly for key words, and bullets for parallel items. [https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/]
- **Mock guidance:** Copy and mock must say the same thing. If the headline says "Approve invoices in one click," the mock shows the approve button on an invoice. [OPINION]
- **Mobile behavior:** Same copy. Don't truncate. Front-loading matters more because fewer words show per line. [OPINION]
- **Anti-patterns:** "Supercharge your workflow," "Seamless," "Powerful," "All-in-one," "Lightning-fast," "Effortless," "Next-gen" with no object; rhetorical questions as headlines; every headline the same template ("X that Y"); em-dash heavy, triplet-structured AI cadence ("Fast. Simple. Secure."); emoji bullets.
- **Evidence strength:** strong (NN/g reading research, multiple studies).

---

### 10. Choosing the Explain layout by feature count (cross-cutting)

- **Pillar(s):** Explain
- **Purpose:** Pick the layout that keeps each chunk small enough to scan and remember.
- **Use when / don't use when:** At planning time, after features are grouped by user job.
- **Required content:** The inventory grouped into jobs; a priority order; one "hero feature" per job.
- **Rules:**
  - Group features into meaningful chunks (jobs). Chunking is the evidence-backed principle. The exact count matters less than meaningful grouping. [https://www.nngroup.com/articles/chunking/]
  - Working memory holds about 4 chunks (≈3–5) in adults, per Cowan (2001) and later reviews. Miller's "7±2" was a rough estimate. [https://pubmed.ncbi.nlm.nih.gov/11515286/] [https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034] Applying this to page sections is analogy. Visitors can re-scan a page (recognition, not recall). NN/g explicitly warns that the "7 items" rule is misapplied to menus. [https://www.nngroup.com/articles/short-term-memory-and-web-usability/]
  - Choice overload is real but conditional. Iyengar & Lepper's jam study (24 vs 6 options) showed lower purchase with more options. [https://doi.org/10.1037/0022-3514.79.6.995] But a meta-analysis of 63 conditions found a mean effect near zero with high variance. [https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf] A later meta-analysis (99 observations, N = 7,202) found reliable overload when choice-set complexity, task difficulty, preference uncertainty, or an effort-minimizing goal are high. [https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/] Features on a landing page are not a choice set, so this applies only indirectly. First-time visitors with high preference uncertainty are the conditions where a flat list of many equal features is most likely to overwhelm.
  - Attention drops sharply below the first 2–3 screenfuls. Long Explain sections lose most readers, so put the strongest job first. [https://www.nngroup.com/articles/scrolling-and-attention/]
  - Mapping (all thresholds [OPINION], informed by the above):
    - **1–3 features:** alternating rows (Pattern 3). NN/g supports zig-zag at 2–3 rows with informative images.
    - **4–6:** card grid / bento (Pattern 4), or an aligned (non-alternating) row list if each feature needs a real mock.
    - **7–12:** tabs or list + switching mock (Pattern 5), grouped into ≤ ~6 tabs. Or a compact list (lists beat cards for scanning many similar items: [https://www.nngroup.com/articles/cards-component/]).
    - **>12 or distinct jobs:** separate Explain sections, one per job, each using the rule above for its own count. Lead with the most-used job. Consider moving the long tail to a compact "Also included" list.
  - Don't put critical features in places users may not reach (non-default tabs, later carousel slides). [https://www.nngroup.com/articles/tabs-used-right/] [https://baymard.com/research-articles/homepage-carousel]
- **Mock guidance:** One hero mock per job. Count mocks, not features: more than ~6 distinct mocks on one page usually means the inventory needs cutting. [OPINION]
- **Mobile behavior:** Everything collapses to one column. Tabs become accordions. Grids become lists. Order by priority. [https://www.nngroup.com/articles/tabs-used-right/] [https://www.nngroup.com/articles/accordions-complex-content/]
- **Anti-patterns:** Listing every feature at equal weight; padding to a "nice" number (three or six) with filler features; a "Features" mega-grid of 15 icon cards.
- **Evidence strength:** weak for the specific thresholds / moderate for "chunk and prioritize."

---

## Generic "AI-looking" Explain sections to avoid (summary)

- Three-up or six-up identical icon cards (emoji or generic line icons in tinted circles) with two-word abstract titles and vague one-liners. Icons need labels and must be distinct. Decorative imagery is ignored. [https://www.nngroup.com/articles/icon-usability/] [https://www.nngroup.com/articles/photos-as-web-content/]
- Gradient blobs, glows, mesh backgrounds, floating tilted device frames: decorative, no information. [https://www.nngroup.com/articles/imagery-in-visual-design/]
- Auto-rotating feature carousels and looping micro-animations without controls. They fail WCAG 2.2.2 if >5 s and are missed by users. [https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html] [https://baymard.com/research-articles/homepage-carousel]
- Hype copy with no object ("Supercharge," "Seamless," "Unlock"). Objective copy scored 27% better. [https://www.nngroup.com/articles/how-users-read-on-the-web/]
- Long zig-zag scrolls of 5+ rows with decorative art. [https://www.nngroup.com/articles/zigzag-page-layout/]

## Source list

NN/g
- https://www.nngroup.com/articles/zigzag-page-layout/
- https://www.nngroup.com/articles/icon-usability/
- https://www.nngroup.com/articles/tabs-used-right/
- https://www.nngroup.com/articles/accordions-complex-content/
- https://www.nngroup.com/articles/cards-component/
- https://www.nngroup.com/articles/how-users-read-on-the-web/
- https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/
- https://www.nngroup.com/articles/inverted-pyramid/
- https://www.nngroup.com/articles/chunking/
- https://www.nngroup.com/articles/short-term-memory-and-web-usability/
- https://www.nngroup.com/articles/scrolling-and-attention/
- https://www.nngroup.com/articles/animation-purpose-ux/
- https://www.nngroup.com/articles/animation-usability/
- https://www.nngroup.com/articles/designing-effective-carousels/
- https://www.nngroup.com/articles/photos-as-web-content/
- https://www.nngroup.com/articles/imagery-in-visual-design/
- https://www.nngroup.com/articles/picture-superiority-effect/
- https://www.nngroup.com/articles/b2b-specs/
- https://www.nngroup.com/articles/b2b-usability/
- https://www.nngroup.com/articles/audience-based-navigation/
- https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
- https://www.nngroup.com/articles/cringeworthy-words/ (via search summary)
- https://www.nngroup.com/videos/mobile-images/ (via search summary)

W3C / WAI
- https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://www.w3.org/WAI/tutorials/carousels/animations/

Baymard
- https://baymard.com/research-articles/homepage-carousel

A/B test databases (results paywalled, not verified)
- https://goodui.org/patterns/52/ (How It Works, 4 tests)
- https://goodui.org/patterns/127/ (Vague Or Specific Benefits, CXL test #417)

Academic
- Cowan (2001), magical number 4: https://pubmed.ncbi.nlm.nih.gov/11515286/ ; later review: https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034
- Iyengar & Lepper (2000), jam study: https://doi.org/10.1037/0022-3514.79.6.995 (cited from known record, not fetched)
- Scheibehenne, Greifeneder & Todd (2010) meta-analysis: https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf (via search summary)
- Chernev, Böckenholt & Goodman (2015) meta-analysis: https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/ (via search summary)
- Cian, Longoni & Krishna (2020), progression vs before/after ads (JMR): https://ama.org/2020/06/12/bit-by-bit-step-by-step-why-and-when-consumers-need-to-see-it-to-believe-it-in-change-advertisements
- Gain vs loss framing meta-analyses (O'Keefe & Jensen): https://pubmed.ncbi.nlm.nih.gov/17934941/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3397368/ (via citing sources)
- Problem-frame threat experiment (thesis): https://researchspace.auckland.ac.nz/handle/2292/6820 (abstract only)
- Simplified UIs in tutorials, eyetracking (Technical Communication, 2024): https://ersearch2.cvtisr.sk/vufind/EdsRecord/eric,EJ1474453 (abstract only)
- Full vs partial screen captures in manuals (Twente): https://research.utwente.nl/en/publications/the-effects-of-screen-captures-in-manuals-a-textual-and-two-visua/ (abstract only)

Practitioner (weak)
- Bento mobile stacking: https://dev.to/dev48v/a-bento-grid-is-just-css-grid-with-intent-equal-tracks-a-row-height-one-hero-that-spans-2x2-27l9
