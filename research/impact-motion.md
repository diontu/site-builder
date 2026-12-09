# Impact & motion — evidence for scroll, animation and mobile-nav rules

Scope: one-page, conversion-focused SaaS landing pages. Research date: 2026-12-08. Every rule cites a source key (table at the end) or is marked [OPINION]. "Read" in the table means the page itself was opened. "Summary only" means the source was seen only through search results or a secondary summary.

Honest gaps: no controlled study of pinned "sticky product + scrolling text steps" on *marketing* pages turned up. The closest evidence is data-story research (McKenna et al.) and NN/g's scrolljacking study. No study measures headline text-reveal effects on comprehension. Material 3 and Apple HIG motion pages render with JavaScript and could not be read, so their numbers are not used. Carbon and NN/g supply the numbers instead.

---

## 1. Scroll-telling / pinned sections vs. scroll-jacking

**Evidence.** Two different things. *Scroll-telling* (a pinned visual that changes while text steps scroll at normal speed) leaves the user's scroll alone. *Scroll-jacking* changes scroll speed or direction. NN/g's study of scrolljacked sites found most participants at least mildly disoriented. Some clicked away or refreshed. Problems were worst when scroll rate changed while users had to read text, worse on mobile, and worse when the scrolljack was long. Short scrolljacks that progressively disclose relevant information worked best [nng-scrolljacking]. In a 240-person crowdsourced study of a data story, versions with visuals and animated transitions scored higher on engagement than text-only and static-visual versions. Stepper vs. scroller made no significant difference to engagement, and comprehension did not differ across conditions (about 4/5 everywhere). In observation, every scroller participant scrolled back and forth to line up text with the visual, and three said finding the "perfect" view was hard [mckenna-narrative-flow]. So pinned scroll-telling can lift engagement. It does not lift understanding, and it costs some control.

**Rules**
- Never change scroll speed or direction. Pinned sections must move 1:1 with the user's scroll [nng-scrolljacking].
- Keep a pinned sequence short: 3–4 steps, at most about 2–3 viewport heights of pin [OPINION, from NN/g's "short scrolljacks worked best" and "lengthy" scrolljacks causing severe disorientation, nng-scrolljacking].
- Each step's text must be readable on its own and should not depend on catching an animation at the right moment. Make the visual's state change discrete, with one state per step, not continuous scrubbing [OPINION, from the McKenna observation that users struggled to find the "perfect" view, mckenna-narrative-flow].
- Place it below the hero, never in the first screen, and keep normal-scrolling sections around it [nng-scrolljacking].
- On mobile (<768px), unpin: stack each step as text + its own static visual [nng-scrolljacking: "avoid on mobile" or build a mobile-specific version].
- Under `prefers-reduced-motion: reduce`, render the same stacked, static layout [wcag-233, webdev-reduced-motion].
- Don't sell it as aiding comprehension. The evidence supports engagement only [mckenna-narrative-flow].

## 2. Parallax and scroll-driven animation

**Evidence.** NN/g found parallax causes blank screens while effects load, text moving too fast to read, and dizziness. Users are mostly indifferent to it, and praise appeared mainly when researchers prompted for it. Parallax is "safest" for leisurely browsing, not task-focused visits [nng-parallax]. WCAG 2.3.3 (AAA) requires that interaction-triggered motion can be disabled. It names parallax as typical non-essential motion and lists `prefers-reduced-motion` (C39) as a sufficient technique [wcag-233]. Large movement relative to the screen, parallax, and scrolljacking are "highly likely to be triggering" for vestibular disorders. About 8M US adults report chronic balance problems [ala-vestibular]. Performance: CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`, `animation-range`) can run off the main thread [chrome-sda]. `animation-timeline` is Baseline 2026 (newly available since October 2026) [mdn-animation-timeline]. Firefox 159 shipped it on 27 Oct 2026 [infoq-ff159, summary only]. Only `transform` and `opacity` stay on the compositor. Animating `top`/`left` dropped 50% of frames vs. 1% for `transform` in web.dev's demo [webdev-animations]. Non-composited animations can raise CLS and are flagged by Lighthouse [lh-noncomposited]. Shifts from scrolling never count as "recent input", so scroll-linked layout changes always count toward CLS [webdev-cls].

**Rules**
- No parallax on text or product UI. If used at all, limit it to background or decorative layers, with small travel [nng-parallax, ala-vestibular].
- Scroll-linked effects animate only `transform` and `opacity` [webdev-animations, lh-noncomposited].
- Prefer CSS `animation-timeline` over JS scroll listeners. Feature-detect with `@supports (animation-timeline: view())` and treat the static final state as the fallback [chrome-sda, mdn-animation-timeline].
- Reveal-on-scroll runs once. Content stays in its final position when users scroll back up [nng-parallax].
- Wrap all scroll-linked and reveal motion in `@media (prefers-reduced-motion: no-preference)`, so reduced-motion users and unsupported browsers get static content [webdev-reduced-motion, wcag-233].
- Provide in-page navigation (anchor links) on long pages, so scrolling isn't the only way through [nng-parallax].

## 3. Motion personality: easing and duration

**Evidence.** NN/g: most UI animation should be 100–500 ms. Use about 100 ms for simple feedback (toggles) and 200–300 ms for larger changes such as modals. 400 ms is "very slow", and beyond 500 ms animation feels like "a real drag". Enter slightly slower than exit (e.g. 300 ms in, 200–250 ms out). Use ease-out for entrances and avoid linear motion. Animations are more often too long than too short [nng-duration]. Feedback must start within 0.1 s of the action. Repeated animations become roadblocks [nng-animation-usability]. IBM Carbon splits motion into *productive* ("efficiency and responsiveness… subtle") and *expressive* ("enthusiastic, vibrant, highly visible", for significant moments). Its duration tokens are 70 / 110 / 150 / 240 / 400 / 700 ms, and duration scales with distance [carbon-motion].

| Carbon curve | Productive | Expressive |
|---|---|---|
| Standard | `cubic-bezier(0.2, 0, 0.38, 0.9)` | `cubic-bezier(0.4, 0.14, 0.3, 1)` |
| Entrance | `cubic-bezier(0, 0, 0.38, 0.9)` | `cubic-bezier(0, 0, 0.3, 1)` |
| Exit | `cubic-bezier(0.2, 0, 1, 0.9)` | `cubic-bezier(0.4, 0.14, 1, 1)` |

**Rules**
- Pick one personality per site and encode it as tokens [OPINION]. Use these mappings:
  - *Calm/confident*: productive curves, 150–240 ms, opacity plus short translate (≤16px) [carbon-motion; travel distance is OPINION].
  - *Energetic*: expressive curves, 240–400 ms, larger travel [carbon-motion].
- Default UI interactions (hover, tabs, menu) use productive motion. Reserve expressive motion for one or two moments, e.g. the primary CTA or a section's key visual [carbon-motion].
- Hard caps: feedback ≤100 ms to start; no single UI transition >500 ms; exits shorter than entrances; no linear easing on movement [nng-duration, nng-animation-usability].
- Stagger lists by 30–60 ms per item, total ≤400 ms [OPINION, kept under NN/g's 500 ms ceiling].

## 4. Headline text reveals and kinetic typography

**Evidence.** No study tests word-by-word headline reveals on web pages. Indirect evidence: NN/g users missed text that moved with scroll ("that happened so quickly I didn't even get to read it") [nng-parallax]. Sequences users must sit through are roadblocks [nng-animation-usability]. Data-story research found a benefit from *sequential presentation* (engagement), not from motion itself [mckenna-narrative-flow]. Performance is the concrete risk. Chrome excludes `opacity: 0` elements from LCP candidacy, so a fading-in hero headline or image delays LCP. Shopify reports 650–900 ms wasted on hero animations, and one store's mobile LCP fell from 3.6 s to 2.2 s once its hero fade was removed [shopify-lcp-animation]. LCP "good" is ≤2.5 s [webdev-vitals].

**Rules**
- First-screen content (headline, subhead, primary CTA, product visual) renders immediately with no entrance animation and no `opacity: 0` start [shopify-lcp-animation].
- No word-by-word or letter-by-letter reveal on any headline the visitor must read to understand the product [OPINION, from nng-parallax and nng-animation-usability].
- Below the fold, one subtle block reveal per section is fine: opacity plus small translate, ≤300 ms, once [nng-duration, nng-parallax].
- Never put text in motion while the user is reading it, e.g. a marquee of claims or scrolling text [nng-scrolljacking: worst case is altered motion while users must read].

## 5. View Transitions for in-page state changes (tabs)

**Evidence.** Same-document View Transitions (`document.startViewTransition`) became Baseline newly available on 14 Oct 2025 with Firefox 144. Firefox's first implementation lacks view-transition *types* [webdev-vt-baseline, summary only]. The page is frozen while the update callback runs. Only one transition runs at a time. Transitions should be progressive enhancement. Animating `width`/`height` on the group runs layout per frame. Reduced motion should mean subtler motion, not necessarily none [chrome-vt-same-doc]. MDN notes the API avoids focus confusion and live-region problems that come from old and new content coexisting in the DOM [mdn-vt].

**Rules**
- Use View Transitions for tab or panel swaps only as an enhancement: `if (!document.startViewTransition) update(); else document.startViewTransition(update)` [chrome-vt-same-doc].
- Keep the update callback synchronous with the data already loaded, so input never freezes. Keep the duration 150–250 ms with a cross-fade or short slide [chrome-vt-same-doc, nng-duration].
- Tabs keep standard ARIA tabs semantics and focus behaviour. The transition is visual only [OPINION; the VT docs do not cover focus].
- Under reduced motion, set `::view-transition-group(*) { animation: none }` or a plain cross-fade [chrome-vt-same-doc].

## 6. Mobile navigation (hamburger)

**Evidence.** In NN/g's study (179 users, 6 sites), hidden nav was used in 57% of mobile cases vs. 86% for combo (some links visible). Discoverability dropped more than 20%, tasks took 15% longer on mobile, and hidden nav was rated harder (2.6 vs. 2.3 combo vs. 2.1 visible) [nng-hamburger]. NN/g calls the hamburger "an imperfect answer" that "is not so universal that everyone knows it." It recommends a distinct, high-contrast menu control with a visible label, and in-page links to key content [nng-find-nav-mobile]. WAI-ARIA APG disclosure navigation: use a `<button>` with `aria-expanded` and `aria-controls`, not the `menu` role. Escape closes and returns focus to the button. Moving focus out closes the menu. Mark the current page with `aria-current="page"` [apg-disclosure-nav]. NN/g suggests 300–400 ms slide-ins for revealing headers [nng-sticky-headers]. `interpolate-size: allow-keywords` animates to `height: auto` in Chrome/Edge 129+ and falls back to no transition elsewhere [chrome-height-auto].

**Rules**
- On mobile, keep the primary CTA (e.g. "Start free") visible in the header beside the menu button. That is combo navigation [nng-hamburger].
- Label the menu button "Menu" next to the icon, and make it visually distinct from the logo [nng-find-nav-mobile].
- With ≤4 top-level links, consider showing them without a hamburger [nng-hamburger].
- Markup: `<nav>` > `<button aria-expanded="false" aria-controls="mnav">Menu</button>` + `<ul id="mnav">`. Toggle `aria-expanded`. Escape closes and focuses the button. No `role="menu"` [apg-disclosure-nav].
- Animate open in 200–300 ms ease-out and close faster (150–200 ms). Prefer `transform`/`opacity` or `grid-template-rows: 0fr→1fr`. If animating height, use `interpolate-size` as an enhancement [nng-duration, chrome-height-auto, webdev-animations].
- The menu animation must be skippable: a second tap mid-animation closes it [nng-animation-usability: unskippable hamburger zoom called out].

## 7. Sticky bottom CTA bars on mobile

**Evidence (brief; the owner has decided against them).** *For*: Conversion Rate Experts reported a mobile sticky bottom bar that scrolls back to the form lifted sales 8–25% across 4 variants. No sample size or significance was given [cre-sticky-cta]. Other agency and vendor tests (mostly e-commerce) report gains from 0 to over 250%, with likely publication bias [search-sticky-tests, summary only]. *Against*: NN/g says persistent elements cost screen space that content could use and should earn their place. It criticises a "duplicative" sticky bottom bar [nng-sticky-headers].

**Rule (owner decision):** No sticky bottom CTA bar. Instead, keep the CTA in the header on mobile (§6) and repeat it at section ends [owner decision; nng-sticky-headers supports the space concern].

## 8. Performance budgets for animated pages

**Evidence.** Core Web Vitals "good" at the 75th percentile: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 [webdev-vitals]. INP is poor above 500 ms [webdev-inp]. CLS is poor above 0.25. `transform` animations don't cause layout shifts [webdev-cls]. Long main-thread tasks, layout thrashing, and large DOMs hurt INP. `content-visibility` cuts rendering cost [webdev-inp].

**Rules**
- Budget: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 on mobile Lighthouse, plus zero "Avoid non-composited animations" findings [webdev-vitals, lh-noncomposited].
- No animation library for effects CSS can do. Any JS animation runs in `requestAnimationFrame`, never reads layout in scroll handlers, and loads after LCP [webdev-inp; library rule is OPINION].
- `will-change` only on elements about to animate, removed afterwards [webdev-animations].
- Reserve space for every animated or late element (fixed aspect ratios) [webdev-cls].
- Apply `content-visibility: auto` to long below-fold sections [webdev-inp].

---

## Sources

| key | URL | status |
|---|---|---|
| nng-scrolljacking | https://www.nngroup.com/articles/scrolljacking-101/ | read |
| mckenna-narrative-flow | https://users.cs.utah.edu/~miriah/publications/narrative-flow.pdf | read (PDF text extracted) |
| nng-parallax | https://www.nngroup.com/articles/parallax-usability/ | read |
| wcag-233 | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html | read |
| ala-vestibular | https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/ | read |
| chrome-sda | https://developer.chrome.com/docs/css-ui/scroll-driven-animations | read |
| mdn-animation-timeline | https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline | read |
| infoq-ff159 | https://infoq.com/news/2026/12/firefox-159-scroll-animations | summary only |
| webdev-animations | https://web.dev/articles/animations-guide | read |
| lh-noncomposited | https://developer.chrome.com/docs/lighthouse/performance/non-composited-animations | read |
| webdev-cls | https://web.dev/articles/cls | read |
| webdev-reduced-motion | https://web.dev/articles/prefers-reduced-motion | read |
| nng-duration | https://www.nngroup.com/articles/animation-duration/ | read |
| nng-animation-usability | https://www.nngroup.com/articles/animation-usability/ | read |
| carbon-motion | https://carbondesignsystem.com/elements/motion/overview/ | read |
| m3-motion | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs | not readable (JS-rendered); not used |
| apple-hig-motion | https://developer.apple.com/design/human-interface-guidelines/motion | not readable (JS-rendered); not used |
| shopify-lcp-animation | https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations | read |
| webdev-vt-baseline | https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available | summary only |
| chrome-vt-same-doc | https://developer.chrome.com/docs/web-platform/view-transitions/same-document | read |
| mdn-vt | https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API | read |
| nng-hamburger | https://www.nngroup.com/articles/hamburger-menus/ | read |
| nng-find-nav-mobile | https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ | read |
| apg-disclosure-nav | https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ | read |
| chrome-height-auto | https://developer.chrome.com/docs/css-ui/animate-to-height-auto | read |
| nng-sticky-headers | https://www.nngroup.com/articles/sticky-headers/ | read |
| cre-sticky-cta | https://conversion-rate-experts.com/sticky-cta-win-report/ | read |
| search-sticky-tests | https://convertica.org/ecommerce-case-study-sticky-cta/ ; https://convertibles.dev/blogs/optimization/does-sticky-add-to-cart-increase-conversions | summary only |
| webdev-vitals | https://web.dev/articles/vitals | read |
| webdev-inp | https://web.dev/articles/optimize-inp | read |
| frederick-parallax-2015 | https://uxpajournal.org/wp-content/uploads/sites/7/pdf/JUS_Frederick_Feb2015.pdf | summary only (PDF 404); not cited above |
