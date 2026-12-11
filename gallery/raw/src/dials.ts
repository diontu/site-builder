// Stand-in for the template's src/site.ts. Same exports, but the page sets the dials before it
// renders (Astro renders pages one at a time during a build, so this is safe there).
type Impact = 'standard' | 'expressive' | 'showcase';
export let family = 'classic';
export let mood = 'calm';
export let impact: Impact = 'standard';
const rank = { standard: 0, expressive: 1, showcase: 2 } as const;
export const atLeast = (level: Impact) => rank[impact] >= rank[level];
export function setDials(d: { family?: string; impact?: Impact }) {
  family = d.family ?? 'classic';
  impact = d.impact ?? 'standard';
}
