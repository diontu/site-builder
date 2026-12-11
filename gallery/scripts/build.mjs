// Builds the component gallery.
//   0. Builds raw/: every template component and variant on its own page, placeholder content,
//      default tokens. These are what the gallery shows first.
//   1. Builds every example site with its own Astro project (shown as "on the example sites").
//   2. Opens each built page in Playwright and screenshots every section ([data-pattern]),
//      inline piece ([data-inline]), mock frame and specimen ([data-gallery]).
//   3. Writes src/generated/manifest.json and copies pages + shots into public/.
//   4. Builds the gallery itself (skip with --no-site, e.g. while running `astro dev`).
// Nothing in the gallery is redrawn: every image is the real output of the skill's components.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const gallery = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(gallery, '..');
const work = path.join(gallery, '.work');
const pub = path.join(gallery, 'public');
const args = new Set(process.argv.slice(2));

// Display order. Each entry is an Astro project; its .site-builder.json gives the dials.
const sites = [
  ['planly', 'examples/planly'],
  ['planly-showcase', 'examples/planly-showcase'],
  ['paperhill', 'examples/paperhill'],
  ['clipdeck', 'examples/clipdeck'],
  ['tracewell', 'examples/tracewell'],
  ['keyline', 'examples/keyline'],
];

const log = (...a) => console.log('[gallery]', ...a);
fs.rmSync(work, { recursive: true, force: true });
fs.mkdirSync(path.join(work, 'sites'), { recursive: true });
fs.mkdirSync(path.join(work, 'shots'), { recursive: true });

// 0. Raw component pages (served under /site-builder/raw/, the base set in raw/astro.config.mjs).
log('build raw');
execFileSync('npx', ['astro', 'build', '--outDir', path.join(work, 'raw')], { cwd: path.join(gallery, 'raw'), stdio: ['ignore', 'ignore', 'inherit'] });

// 1. Build each site. Root-absolute paths ("/logos/x.svg", "/_assets/…") become relative so
//    the pages work from any folder, including GitHub Pages' /site-builder/ prefix.
const meta = [];
for (const [id, dir] of sites) {
  const root = path.join(repo, dir);
  const out = path.join(work, 'sites', id);
  log('build', id);
  execFileSync('npx', ['astro', 'build', '--outDir', out], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
  const pubDir = path.join(root, 'public');
  if (fs.existsSync(pubDir)) fs.cpSync(pubDir, out, { recursive: true });
  const html = path.join(out, 'index.html');
  fs.writeFileSync(html, fs.readFileSync(html, 'utf8').replace(/((?:src|href|srcset)=")\/(?!\/)/g, '$1./'));
  const cfg = JSON.parse(fs.readFileSync(path.join(root, '.site-builder.json'), 'utf8'));
  const title = (fs.readFileSync(html, 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1] || id;
  meta.push({ id, dir, name: cfg.name || id, title, mode: cfg.mode, family: cfg.family, mood: cfg.mood, impact: cfg.impact });
}

// 2. Serve .work/ and shoot.
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = path.join(work, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/site-builder\//, '/'));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;

// Playwright's own Chromium (CI), or the installed Google Chrome when that isn't downloaded.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const raw = [];
for (const id of fs.readdirSync(path.join(work, 'raw')).filter((d) => !d.startsWith('_') && fs.statSync(path.join(work, 'raw', d)).isDirectory())) {
  for (const variant of fs.readdirSync(path.join(work, 'raw', id))) {
    await page.goto(`${base}/site-builder/raw/${id}/${variant}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: '.nav{position:relative!important;top:auto!important}' });
    const el = page.locator('[data-story]');
    const box = await el.boundingBox();
    const file = `raw--${id}--${variant}.jpg`;
    await el.screenshot({ path: path.join(work, 'shots', file), type: 'jpeg', quality: 85 });
    raw.push({ id, variant, file, w: Math.round(box.width), h: Math.round(box.height) });
  }
}
log(`shot ${raw.length} raw components`);

const items = [];
for (const site of meta) {
  log('shoot', site.id);
  await page.goto(`${base}/sites/${site.id}/index.html`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // The page's first screen, for the site cards.
  await page.screenshot({ path: path.join(work, 'shots', `site--${site.id}.jpg`), type: 'jpeg', quality: 82 });
  // Sticky headers would sit on top of every element screenshot.
  await page.addStyleTag({ content: '.nav{position:relative!important;top:auto!important}' });
  const found = await page.evaluate(() => {
    const out = [];
    const seen = {};
    const add = (el, kind, id) => {
      const n = (seen[id] = (seen[id] ?? -1) + 1);
      el.setAttribute('data-gallery-shot', `${id}--${n}`);
      const section = el.closest('[data-pattern]');
      out.push({ kind, id, n, section: section && section !== el ? section.getAttribute('data-pattern') : null, label: el.getAttribute('aria-label') || '' });
    };
    for (const el of document.querySelectorAll('[data-pattern], [data-inline], .mock-frame, .mock-zoom, [data-gallery]')) {
      if (el.matches('[data-pattern]')) add(el, 'section', el.getAttribute('data-pattern'));
      else if (el.matches('[data-inline]')) add(el, 'inline', el.getAttribute('data-inline'));
      else if (el.matches('.mock-frame--side')) add(el, 'mock', 'mock-frame-sidebar');
      else if (el.matches('.mock-frame')) add(el, 'mock', 'mock-frame-bare');
      else if (el.matches('.mock-zoom')) add(el, 'mock', 'mock-zoom');
      else add(el, 'part', el.getAttribute('data-gallery'));
    }
    return out;
  });
  for (const f of found) {
    const file = `${f.id}--${site.id}--${f.n}.jpg`;
    const el = page.locator(`[data-gallery-shot="${f.id}--${f.n}"]`);
    const box = await el.boundingBox();
    if (!box || box.width < 2 || box.height < 2 || !(await el.isVisible())) continue; // hidden (a closed menu, an off-screen slide)
    try { await el.screenshot({ path: path.join(work, 'shots', file), type: 'jpeg', quality: 82, timeout: 5000 }); }
    catch { log('skip (not visible)', site.id, f.id, f.n); continue; }
    items.push({ ...f, site: site.id, file, w: Math.round(box.width), h: Math.round(box.height) });
  }
}
await browser.close();
server.close();

// 3. Manifest + public copies (both git-ignored; CI regenerates them).
fs.mkdirSync(path.join(gallery, 'src', 'generated'), { recursive: true });
fs.writeFileSync(path.join(gallery, 'src', 'generated', 'manifest.json'), JSON.stringify({ sites: meta, raw, items }, null, 1));
for (const d of ['sites', 'shots', 'raw']) {
  fs.rmSync(path.join(pub, d), { recursive: true, force: true });
  fs.cpSync(path.join(work, d), path.join(pub, d), { recursive: true });
}
log(`${raw.length} raw + ${items.length} example shots`);

// 4. Build the gallery.
if (!args.has('--no-site')) {
  execFileSync('npx', ['astro', 'build'], { cwd: gallery, stdio: ['ignore', 'inherit', 'inherit'] });
  log('done: gallery/dist');
}
