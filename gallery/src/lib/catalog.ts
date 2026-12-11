// The catalog: every component, joined from three sources so nothing is typed twice.
//   - patterns/**/*.md       → name, purpose, when to use, pillars, guidance (the skill's own docs)
//   - template/src/**/*.astro → props and source notes (the skill's own code)
//   - generated/manifest.json → where each component appears on the example sites, with screenshots
import manifest from '../generated/manifest.json';
import { stories } from '../../raw/src/stories';

type Item = (typeof manifest.items)[number];
export type Site = (typeof manifest.sites)[number];

const docs = import.meta.glob<any>('../../../skills/site-builder/patterns/{sections,shared}/*.md', { eager: true });
const sources = import.meta.glob<string>('../../../skills/site-builder/template/src/components/**/*.astro', { eager: true, query: '?raw', import: 'default' });
const pages = import.meta.glob<string>('../../../examples/*/src/pages/index.astro', { eager: true, query: '?raw', import: 'default' });
const moodFiles = import.meta.glob<string>('../../../skills/site-builder/template/src/styles/moods/*.css', { eager: true, query: '?raw', import: 'default' });

export const u = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p}`;
export const sites: Site[] = manifest.sites;
export const siteById = Object.fromEntries(sites.map((s) => [s.id, s]));
export const moods = Object.fromEntries(Object.entries(moodFiles).map(([p, css]) => [p.split('/').pop()!.replace('.css', ''), css]));
export const repoUrl = 'https://github.com/diontu/site-builder';

const doc = (name: string) => Object.entries(docs).find(([p]) => p.endsWith(`/${name}.md`))?.[1];
const src = (file: string) => Object.entries(sources).find(([p]) => p.endsWith(`/components/${file}`))?.[1] ?? '';
const pageSrc = (site: Site) => Object.entries(pages).find(([p]) => p.includes(`/${site.dir.split('/').pop()}/src/pages/`))?.[1] ?? '';

const pascal = (id: string) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');

export const groups = [
  { id: 'orient', title: 'Orient', blurb: 'Tell visitors where they are and where they can go.', ids: ['nav', 'footer'] },
  { id: 'explain', title: 'Explain', blurb: 'Show what the product does, in the product’s own screens.', ids: ['hero', 'feature-rows', 'feature-grid', 'feature-switcher', 'scroll-story', 'how-it-works', 'use-cases', 'integrations', 'also-included'] },
  { id: 'trust', title: 'Trust', blurb: 'Prove it works, with names, numbers and sources.', ids: ['logo-bar', 'partner-quotes', 'case-study', 'founder-note', 'faq'] },
  { id: 'act', title: 'Act', blurb: 'Ask for the one thing the page is for, and say what happens next.', ids: ['pricing', 'demo-block', 'final-cta'] },
  { id: 'inline', title: 'Inline pieces', blurb: 'Small proof and reassurance placed inside sections, next to a claim or a CTA.', ids: ['stat-strip', 'cta-quote', 'guarantee-line', 'security-badges', 'inline-rating'] },
  { id: 'mocks', title: 'Product mocks', blurb: 'HTML product screens built from the site’s tokens. No screenshots, no stock images.', ids: ['mock-frame-sidebar', 'mock-frame-bare', 'mock-zoom'] },
  { id: 'parts', title: 'Building blocks', blurb: 'The pieces every section is made of.', ids: ['button', 'icon'] },
];

// Components that are not a pattern doc of their own.
const extra: Record<string, { name: string; file: string; doc?: string; purpose: string; use: string; selector: string }> = {
  'mock-frame-sidebar': { name: 'App frame with sidebar', file: 'mock/MockFrame.astro', doc: 'mocks', selector: '.mock-frame--side', purpose: 'A whole app screen: the product’s sidebar with its nav, a project or channel list and the signed-in person, beside the main view.', use: 'When the mock needs “where am I”: the hero, or a scene inside another tool such as Slack. Under 560 px wide the sidebar narrows to an icon rail; it never disappears.' },
  'mock-frame-bare': { name: 'App frame without sidebar', file: 'mock/MockFrame.astro', doc: 'mocks', selector: '.mock-frame:not(.mock-frame--side)', purpose: 'One part of the product up close, with the content taking the whole frame.', use: 'For a single feature, a panel or a scene in a scroll story. The sidebar is all or nothing: never a half sidebar.' },
  'mock-zoom': { name: 'Feature close-up', file: 'mock/MockZoom.astro', doc: 'mocks', selector: '.mock-zoom', purpose: 'One component at full detail on a plain backdrop, with no app frame at all.', use: 'Feature rows and grid tiles, where the frame would only add noise. Can play its beats once when it comes into view.' },
  button: { name: 'Button', file: 'Button.astro', doc: 'cta', selector: '[data-gallery="button"]', purpose: 'The one component every CTA uses, so the checks can find each ask on the page.', use: 'Primary for the page’s one conversion goal, secondary for the lighter alternative. The label is a verb and the outcome.' },
  icon: { name: 'Icons', file: 'Icon.astro', selector: '[data-gallery="icon"]', purpose: 'The line icons used in mocks, feature lists and the also-included checklist.', use: 'Next to a label, never instead of one. Pick by meaning, not decoration.' },
};

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const line = (raw: string, label: string) => {
  // The paragraph after "**Purpose:**", which may wrap onto several lines.
  const m = raw.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]+?)(?:\\n\\s*\\n|\\n\\*\\*|\\n- |$)`));
  return m ? cap(m[1].replace(/\s*\[[a-z0-9-]+\]/g, '').replace(/\*\*/g, '').replace(/`/g, '').replace(/\s+/g, ' ').trim()) : '';
};

export interface Instance extends Item { siteName: string; usage: string }
export interface Variant { variant: string; label: string; note?: string; impact?: string; file: string; w: number; h: number; page: string }
export interface Component {
  id: string; name: string; group: string; kind: string; pillars: string[];
  purpose: string; use: string; selector: string; file: string;
  props: string; notes: string; Guidance?: any; docPath?: string; variants: Variant[]; instances: Instance[];
}

// Props: the interface/type declarations in the component's frontmatter, verbatim.
function propsOf(source: string) {
  const fm = source.split('---')[1] ?? '';
  const out: string[] = [];
  const lines = fm.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!/^(interface|type) /.test(lines[i])) continue;
    if (lines[i].trimEnd().endsWith('{')) { const start = i; while (i < lines.length && lines[i] !== '}') i++; out.push(lines.slice(start, i + 1).join('\n')); }
    else out.push(lines[i]);
  }
  return out.join('\n').replace(/; /g, ';\n  ').replace(/\{ (?=\w)/g, '{\n  ').replace(/ \}$/gm, '\n}');
}
// Notes: the comment block at the top of the component.
const notesOf = (source: string) => (source.split('---')[1] ?? '').split('\n').filter((l) => l.startsWith('//')).map((l) => l.replace(/^\/\/ ?/, '')).join(' ').replace(/\s+/g, ' ').trim();

// Usage: the nth <Component …> call in that site's page, as written.
function usageOf(page: string, tag: string, n: number) {
  const re = new RegExp(`<${tag}[\\s/>]`, 'g');
  let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(page))) {
    if (k++ !== n) continue;
    let i = m.index + tag.length + 1, depth = 0, q = '';
    for (; i < page.length; i++) {
      const c = page[i];
      if (q) { if (c === q) q = ''; continue; }
      if (c === '"' || c === "'" || c === '`') q = c;
      else if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === '>' && depth === 0) break;
    }
    let end = i + 1;
    if (page[i - 1] !== '/') { const close = page.indexOf(`</${tag}>`, i); if (close > 0) end = close + tag.length + 3; }
    const start = page.lastIndexOf('\n', m.index) + 1;
    const block = page.slice(start, end).split('\n');
    const indent = Math.min(...block.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length));
    return block.map((l) => l.slice(indent)).join('\n');
  }
  return '';
}

export const components: Component[] = groups.flatMap((g) => g.ids.map((id) => {
  const x = extra[id];
  const d = doc(x ? x.doc ?? '' : id);
  const raw = d?.rawContent?.() ?? '';
  const file = x ? x.file : `patterns/${pascal(id)}.astro`;
  const source = src(file);
  // "Feature switcher (tabs or list + switching mock)" → "Feature switcher"; "Use cases / who it's for" → "Use cases".
  const name = x ? x.name : (raw.match(/^# (.+)$/m)?.[1] ?? pascal(id)).replace(/\s*\(.*\)\s*$/, '').split(' / ')[0];
  const tag = file.split('/').pop()!.replace('.astro', '');
  const instances = manifest.items.filter((i) => i.id === id).map((i) => {
    const site = siteById[i.site];
    return { ...i, siteName: site.name, usage: i.kind === 'mock' || i.kind === 'part' ? '' : usageOf(pageSrc(site), tag, i.n) };
  });
  const variants = stories.filter((st) => st.id === id).map((st) => {
    const shot = manifest.raw.find((r) => r.id === id && r.variant === st.variant)!;
    return { ...st, file: shot.file, w: shot.w, h: shot.h, page: u(`raw/${id}/${st.variant}/`) };
  });
  return {
    id, name, group: g.id, variants,
    kind: x ? (g.id === 'mocks' ? 'mock' : 'part') : d?.frontmatter?.kind ?? 'section',
    pillars: d?.frontmatter?.pillars && !x ? d.frontmatter.pillars : [],
    purpose: x ? x.purpose : line(raw, 'Purpose'),
    use: x ? x.use : line(raw, 'Use'),
    selector: x ? x.selector : (d?.frontmatter?.kind === 'inline' ? `[data-inline="${id}"], [data-pattern="${id}"]` : `[data-pattern="${id}"]`),
    file, props: propsOf(source), notes: notesOf(source),
    Guidance: d?.Content, docPath: d ? `skills/site-builder/patterns/${d.file?.split('/patterns/')[1] ?? ''}` : undefined,
    instances,
  };
}));

export const totals = { components: components.length, variants: manifest.raw.length, shots: manifest.items.length, sites: sites.length };
export const dials = (s: Site) => `${s.family} · ${s.mood} · ${s.impact}`;
