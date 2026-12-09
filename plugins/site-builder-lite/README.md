# site-builder lite

A Claude plugin that builds conversion-focused SaaS landing pages from a research-backed
pattern library. This is the **instructions-only edition**: the same patterns, rules and
interview as [site-builder](https://github.com/diontu/site-builder), without the starter
template, linter or browser check. Claude writes the site itself and checks it against a
written checklist.

- **Every section has a job**: Explain, Trust, Act or Orient. A section with none doesn't ship.
- **Three dials**: page family (classic, product-led, scroll story), mood (calm, warm,
  energetic, bold, precise) and an opt-in impact level (standard, expressive, showcase) with a
  budget of big moments.
- **24 section patterns**, each citing its sources (NN/g, Baymard, W3C, published A/B tests,
  academic work); unsupported rules are marked `[OPINION]`.
- **The product is the visual**: HTML/CSS mocks of the product, never stock photos. The hero
  mock plays a short looping story; feature mocks play their one action once.
- **Nothing invented**: proof comes from the owner or appears as `[[NEEDS: …]]`.
- **Responsive by rule**: hamburger menu, header CTA always on screen, no fixed bottom bars.

## Use

Install in Claude Code with `/plugin install site-builder-lite --marketplace diontu/site-builder`
(or from the Claude plugin directory once it is listed).

Ask Claude for a landing page for your SaaS product, or call the skill by name:
`site-builder-lite`. It asks nine questions, shows you the section plan, then builds.

## What it runs and fetches

This plugin is Markdown only: it contains no scripts and runs nothing by itself. Claude
follows its instructions to write the site in a folder you choose. By default that's Astro, set
up with Astro's own instructions (https://docs.astro.build/en/install-and-setup/), and a plain
HTML page if Node isn't available. Installing Astro downloads packages from the npm registry,
and a chosen Google Font is loaded from fonts.googleapis.com. The plugin sends no data
anywhere, has no telemetry and needs no API keys.

## Full edition

The full plugin adds the Astro starter with one component per pattern, a linter, a browser
check at five widths with screenshots, and six example sites:
https://github.com/diontu/site-builder

## License

MIT.
