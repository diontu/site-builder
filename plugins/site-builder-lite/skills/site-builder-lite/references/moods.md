# Moods: the values

The mood sets how the page moves and how its type and corners feel. Put the chosen row's values
in the site's tokens as CSS custom properties with these names, and read them everywhere
instead of hard-coding durations or radii. The palette and copy voice notes are guidance for
the style step (`style.md`).

| Token | calm | warm | energetic | bold | precise |
|---|---|---|---|---|---|
| `--ease` | cubic-bezier(0.2, 0, 0.38, 0.9) | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.4, 0.14, 0.3, 1) | cubic-bezier(0.7, 0, 0.2, 1) | cubic-bezier(0.2, 0, 0.38, 0.9) |
| `--ease-out` | cubic-bezier(0, 0, 0.38, 0.9) | cubic-bezier(0.22, 1, 0.36, 1) | cubic-bezier(0, 0, 0.3, 1) | cubic-bezier(0.16, 1, 0.3, 1) | cubic-bezier(0, 0, 0.38, 0.9) |
| `--ease-hover` | same as `--ease` | same as `--ease` | cubic-bezier(0.34, 1.56, 0.64, 1), hover and press only | same as `--ease` | same as `--ease` |
| `--dur` | 200ms | 220ms | 180ms | 160ms | 150ms |
| `--reveal-dur` | 760ms | 700ms | 520ms | 480ms | 420ms |
| `--reveal-y` | 10px | 16px | 20px | 24px | 8px |
| `--stagger` | 90ms | 80ms | 55ms | 60ms | 50ms |
| `--hover-lift` | 3px | 4px | 5px | 2px | 2px |
| `--beat-scale` (multiplies every beat) | 1.15 | 1 | 0.85 | 0.9 | 0.9 |
| `--radius-sm` / `md` / `lg` | 6 / 10 / 14px | 10 / 16 / 24px | 10 / 14 / 22px | 3 / 4 / 6px | 4 / 6 / 8px |
| `--weight-display` | 600 | 650 | 750 | 800 | 600 |
| `--tracking-display` | -0.02em | -0.025em | -0.035em | -0.04em | -0.02em |
| `--text-statement` | default | default | default | clamp(3rem, 1.6rem + 5.6vw, 6rem) | default |

Default `--text-statement` (emphasis sections only): clamp(2.75rem, 1.6rem + 4.6vw, 5.25rem).

## What each mood is for

- **calm**: finance, health, compliance. Productive motion, unhurried pacing, moderate radius,
  restrained weight. Low-saturation palette with one saturated accent for the CTA.
- **warm**: small teams, services, people-first tools. Soft and rounded, gentle easing, a little
  more space. Warm neutrals; casual, friendly copy (never jokey near money).
- **energetic**: creators, consumer-facing, growth. Expressive curves, quicker staggers, a slight
  overshoot on hover and press only (never on content), heavier display weight.
- **bold**: category leaders, developer tools. Decisive, short motion, large heavy type, square
  corners, high contrast. Matter-of-fact copy.
- **precise**: infrastructure, data, security. Short productive motion, small radius, tabular
  figures, mono accents. Matter-of-fact, formal-leaning copy.
