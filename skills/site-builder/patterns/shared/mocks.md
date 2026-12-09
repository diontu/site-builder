# Product mocks (SaaS uses no images)

Every product visual is an **HTML/CSS mock** built from the site's tokens. Users look at
visuals that carry information and ignore decorative ones; literal, product-specific visuals
beat abstract ones [nng-photos] [nng-picture] [nng-imagery].

## Kinds
- **Hero mock**: the whole app screen (full sidebar and main view) with one region in focus.
- **Feature mock**: zoomed in on *one* component at full detail (the approval queue, the chart with its annotation). Everything else is low-contrast skeleton bars.
- **Step mock** (`how-it-works`): a cropped UI state that changes from step to step, so the three read as one product progressing.

## Rules
- The mock shows what the copy says. If the headline is "Approve invoices in one click", the mock shows the approve button on an invoice [OPINION].
- Simplify to direct the eye, but keep enough of the frame that it is recognisably the product. Simplified UIs steer attention but don't improve understanding over full screenshots [simplified-ui-study].
- All mocks share one style: palette, radius, detail level [nng-imagery].
- Never reuse the same mock for two features [nng-zigzag].
- Text is real HTML, never text in an image [baymard-carousel].
- Each mock gets `role="img"` and an `aria-label` describing what it shows. Skeleton bars are `aria-hidden` [OPINION].
- **Sample data:** plausible names, numbers and task titles are allowed *only inside a mock*, because it is clearly product UI. Not allowed: real company names, real people, or claims dressed up as data ("Saved 40% time"). A stat outside a mock follows the `stat-strip` rules.
- Mobile: crop, don't scale. Show the focal component at near-real size. A whole app shrunk to 360 px is unreadable [OPINION].

## Frame (`MockFrame`)
- **No browser bar.** No traffic-light dots, no URL. The product's own UI says where you are.
- **The sidebar is all or nothing.** Pass `sidebar` when the mock shows a whole screen (the hero)
  or when *where* it happens is the point (a Slack channel). Leave it out for one feature up close:
  the content then takes the whole frame. Never a thin, half-empty sidebar.
- **A sidebar is detailed:** app mark and name, workspace, search, nav with icons and counts,
  a second list (`group`: projects, channels, accounts) and the signed-in `user`. The names agree
  with the rest of the page (the hero's user is the person in the story).
- **It never disappears.** In a frame under 560 px it narrows to an icon rail (a container query),
  so phones still see the same screen.
- **The main view sets the height.** The sidebar fills it and never stretches the frame; items that
  don't fit are dropped whole, never cut in half. Give a sidebar mock enough content to show the
  channel or project list it is there for.
- **Fit the frame to the content.** No fixed min-heights that leave empty bands; a scene that looks
  sparse gets more real detail (the trim bar, the earlier messages, the composer), not more padding.

## Motion (see `shared/motion.md` for the hooks)
- **Mocks should show the product working, not sit still.** A still screenshot shows what the
  product looks like; a short sequence shows what it does, which is what the visitor is trying
  to work out [OPINION] [nng-anim-purpose].
- **Hero: a story.** Write it as 5–7 beats before building, in `brief.md`, as one line each:
  the trigger ("an invoice arrives"), what the product does ("fields fill in", "it matches the PO"),
  the human moment ("Rachel approves in one click") and the result ("bill created in NetSuite").
  The last beat is the end state that reduced motion and the `aria-label` describe.
- **Feature mocks: one action, once.** The mock does the thing its headline claims: a duplicate
  warning slides in, a bar goes over capacity, a status flips to "Ready to start".
- **Realistic detail.** Real-looking names, amounts, dates and statuses that agree across mocks
  (the same invoice number in the hero, the audit trail and the toast). Skeleton bars only for
  the parts that don't matter.
- **The frame stays still.** Only the content inside moves. Fix heights so the frame never
  jumps while cards move, and swap states in place (`.mock-swap`) instead of adding rows.
- **The frame and its highlight tell the truth.** The highlighted sidebar item is the screen on
  show. A feature that happens in another tool (approving from Slack, a digest email, a phone
  notification) is shown in that tool's frame, not inside the product's own app frame.
- **A mock fills the space it is given.** In a card, the mock takes the rest of the card; give it
  enough real content to look full, never a small widget in a big empty box (render check TILE).

## Permits
- `faux-app-frame`: a browser or app frame around the mock is allowed, because it tells the visitor "this is the product". Not allowed: a tilted, glowing or floating device frame.

## Anti-patterns
- Lorem ipsum or "Metric 1" data.
- Gradient mesh behind the mock.
- Orbiting icons.
- Pulsing dots.
- Abstract illustration standing in for the product.
- Stock people at laptops.
