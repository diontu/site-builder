// The site's three dials, read from .site-builder.json (references/dials.md).
//   family: classic | product-led | scroll-story   (the page's shape)
//   mood:   calm | warm | energetic | bold | precise (the feeling: motion, shape, type, voice)
//   impact: standard | expressive | showcase        (how far the effects go; opt-in)
import cfg from '../.site-builder.json';
type Impact = 'standard' | 'expressive' | 'showcase';
export const family: string = (cfg as any).family ?? 'classic';
export const mood: string = (cfg as any).mood ?? 'calm';
export const impact: Impact = ((cfg as any).impact ?? 'standard') as Impact;
const rank = { standard: 0, expressive: 1, showcase: 2 } as const;
export const atLeast = (level: Impact) => rank[impact] >= rank[level];
