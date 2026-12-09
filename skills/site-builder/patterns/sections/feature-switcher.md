---
id: feature-switcher
kind: section
pillars: [explain]
evidence: strong (usability, a11y) / weak (conversion)
---
# Feature switcher (tabs or list + switching mock)

**Purpose:** show 7–12 features, grouped into ≤ 6 tabs, in one screen by switching a single large mock.

**Use:** clear groupings where the default tab is the most important. **Skip** when the groupings aren't distinct (use subheadings instead) or when critical content would hide in non-default tabs [nng-tabs].

**Required content:**
- Tab labels of 1–2 plain words.
- 1–2 sentences per tab.
- One app-frame mock whose focused component changes per tab.

**Rules**
- Fewer tabs is better. Never let the tab strip overflow [nng-tabs].
- No invented names ("Flow", "Pulse"), no icon-only tabs, no ALL CAPS [nng-tabs].
- The most valuable feature is first and selected. Key points are repeated elsewhere on the page [nng-tabs] [baymard-carousel].
- Unselected tabs stay clearly visible [nng-tabs].
- Follow the WAI-ARIA tabs pattern: `tablist` / `tab` / `tabpanel`, arrow keys, and `aria-selected` [apg-tabs].
- Pre-render every panel so selection is instant [apg-tabs].
- **No auto-advance.** Auto-advancing content gets missed, and it takes control away from the visitor [nng-autoforward] [baymard-carousel].
- Switching keeps the app frame still and swaps the focused component (crossfade ≤ 200 ms, instant under reduced motion) [OPINION].

**Mobile:** an accordion that allows several items open at once [nng-tabs] [nng-accordions-complex].

**Anti-patterns**
- An auto-rotating carousel with progress bars.
- A mock that doesn't change between tabs.
- Dots as the only navigation.

## Motion (2026-12-08)
- Panels share one spot and crossfade (≈ 250 ms) with a small rise; the frame never jumps in height.
- A sliding indicator follows the selected tab; the selected tab's description opens smoothly.
- The panel's mock replays its action each time its tab is chosen.

## The highlight stays on the chosen tab (2026-12-08, render check SWITCH)
- Choosing a tab must not move the tabs. The selected tab's description appears at full size at once and only fades in; animating its height shifts every tab below, and the sliding highlight then crosses and sits over the wrong one.
- After a click, exactly the chosen tab's panel is shown and the highlight sits on the chosen tab.
- The mock in each panel shows the place the feature happens: a Slack approval in a Slack frame with its channel list, a setting on the app's Settings screen. A panel that zooms in on one feature uses a bare frame (no sidebar); see shared/mocks.md "Frame".
