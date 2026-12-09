# Style step

The patterns give structure. The look comes from the site's tokens file (CSS custom properties), and from a short
`site.css` for anything the tokens can't express.

## If a design-system-builder artifact exists
Read its tokens (colour scales, semantic colours, type, radius, shadow) and map them onto
`tokens.css` variables one for one. Don't invent new values.

## Otherwise
1. **Colour.** Start from the brand colour. Derive `--color-primary` (it must reach 4.5:1 against
   `--color-on-primary`), a hover shade, and neutrals tinted slightly toward the brand hue.
   Pick one accent at most. No framework defaults (VIS-02).
2. **Type.** One family is enough. Prefer a distinctive but readable sans (for example Inter
   Tight, Geist, Manrope, IBM Plex Sans, Instrument Sans, Figtree) over the system default.
   Load it in the page layout's `<head>`. Tighten tracking on display sizes only.
3. **Shape.** One radius scale for the whole site. Use `--shadow-float` only on product mocks, which float.
4. **Mocks.** `--mock-*` colours follow the product's real UI if it has one; otherwise a quiet
   neutral UI with the brand colour used only for the focus element.
5. **Contrast.** Body text and buttons must meet WCAG AA. Check every pair you changed.

## Feel words → levers
| Feel | Levers |
|---|---|
| calm, friendly | warmer neutrals, larger radius, softer weight (550–600) |
| precise, technical | cooler neutrals, small radius, mono for numbers, tighter grid |
| bold, energetic | saturated primary, heavier display weight, an inverse section |
| premium, quiet | low-chroma palette, generous space, restrained motion |

## Mood (2026-12-08)
The mood file (the values in `references/moods.md` for the chosen mood) owns easing, durations, reveal
distance, story pacing, hover lift, radius and display weight. `tokens.css` owns colour, fonts and
sizes, so don't set radius or easing there. Pick colours to match the mood: lower saturation on
large areas for calm, saturation on small elements for energy, one saturated accent for the CTA,
red only for errors (`references/dials.md`).
