#!/usr/bin/env node
// Browser checks for a built site-builder site: the rules that need real layout.
//   L2  first viewport (desktop 1440x900, mobile 390x844) shows the hero <h1> and the primary CTA
//   L3  a trust element is on screen near or before every ask (pricing, demo, final CTA)
//   L5  a primary CTA at least every ~2 viewport heights (warning)
//   MOB no horizontal overflow on mobile
// It also saves screenshots to <site>/.site-builder/shots/.
//
// Usage: node render_check.mjs <site-dir>
// Needs playwright, which the site template's devDependencies install. Uses installed Chrome when
// present, else Playwright's Chromium (npx playwright install chromium).
import { createServer } from 'node:http';
import { readFile, mkdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const site = path.resolve(process.argv[2] || '.');
const dist = path.join(site, 'dist');
const shots = path.join(site, '.site-builder', 'shots');
const require = createRequire(path.join(site, 'package.json'));
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  console.log('playwright is not installed in the site. Run: npm i -D playwright'); process.exit(2);
}

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(dist, p);
  try {
    if (!file.startsWith(dist)) throw new Error('outside');
    const s = await stat(file).catch(() => null);
    const f = s?.isFile() ? file : file + '.html';
    const body = await readFile(f);
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); } catch { browser = await chromium.launch(); }
await mkdir(shots, { recursive: true });

const results = [];
const add = (level, rule, msg, where) => results.push({ level, rule, msg, where });

const VIEWS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1024, height: 768, extra: true },
  { name: 'tablet', width: 768, height: 1024, isMobile: true, hasTouch: true, deviceScaleFactor: 2, extra: true },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: 'small', width: 360, height: 740, isMobile: true, hasTouch: true, deviceScaleFactor: 2, extra: true },
];

for (const v of VIEWS) {
  const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: v.isMobile, hasTouch: v.hasTouch, deviceScaleFactor: v.deviceScaleFactor || 1, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  for (const e of errors) add('error', 'JS', `script error: ${e}`, v.name);

  const r = await page.evaluate((WIDTH) => {
    const vh = innerHeight;
    const rect = (el) => { const b = el.getBoundingClientRect(); return { top: b.top + scrollY, bottom: b.bottom + scrollY, left: b.left, right: b.right, w: b.width, h: b.height }; };
    const visible = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0 && !el.closest('[aria-hidden="true"]'); };
    const hero = document.querySelector('[data-pattern="hero"]');
    const h1 = hero?.querySelector('h1');
    const heroCta = hero ? [...hero.querySelectorAll('[data-cta="primary"]')].find(visible) : null;
    const pillarHas = (el, p) => (el.getAttribute('data-pillar') || '').split(/\s+/).includes(p);
    const trust = [...document.querySelectorAll('[data-pillar]')].filter((el) => pillarHas(el, 'trust') && visible(el));
    const asks = [...document.querySelectorAll('[data-ask]')].filter(visible).map((a) => {
      const ar = rect(a);
      const near = trust.filter((t) => t !== a).find((t) => { const tr = rect(t); return tr.bottom > ar.top - vh && tr.top < ar.bottom; });
      return { name: a.getAttribute('data-pattern'), ok: !!near, by: near ? (near.getAttribute('data-pattern') || near.getAttribute('data-inline')) : null };
    });
    const main = document.querySelector('main');
    const ctas = [...main.querySelectorAll('[data-cta="primary"]')]
      .filter((el) => visible(el) && !el.closest('.nav'))
      .map((el) => rect(el).top).sort((a, b) => a - b);
    const docH = document.documentElement.scrollHeight;
    const gaps = [];
    const points = [...ctas, docH];
    for (let i = 1; i < points.length; i++) if (points[i] - points[i - 1] > 2 * vh) gaps.push({ from: Math.round(points[i - 1]), to: Math.round(points[i]), screens: +((points[i] - points[i - 1]) / vh).toFixed(1) });
    return {
      vh, docH,
      h1: h1 ? rect(h1) : null,
      heroCta: heroCta ? rect(heroCta) : null,
      overflow: Math.max(document.documentElement.scrollWidth, innerWidth) - WIDTH,
      asks, gaps,
      needs: (document.body.innerText.match(/\[\[NEEDS:/g) || []).length,
    };
  }, v.width);

  // L2, L3: on the two main views (desktop, mobile); the extra widths check layout only.
  if (!v.extra) {
  // L2
  if (!r.h1) add('error', 'L2', 'no <h1> in the hero', v.name);
  else if (r.h1.bottom > r.vh) add('error', 'L2', `hero headline ends at ${Math.round(r.h1.bottom)}px, below the ${r.vh}px first screen`, v.name);
  if (!r.heroCta) add('error', 'L2', 'no visible primary CTA in the hero', v.name);
  else if (r.heroCta.bottom > r.vh) add('error', 'L2', `hero CTA ends at ${Math.round(r.heroCta.bottom)}px, below the ${r.vh}px first screen`, v.name);
  // L3
  for (const a of r.asks) {
    if (!a.ok) add('error', 'L3', `no trust element on screen near or before the ${a.name} ask`, v.name);
  }
  // L5 (desktop only; on mobile the header and its CTA stay on screen)
  if (v.name === 'desktop') for (const g of r.gaps) add('warn', 'L5', `${g.screens} screens without a primary CTA (from ${g.from}px to ${g.to}px)`, v.name);
  }
  // Mobile overflow
  if (r.overflow > 1) add('error', 'MOB', `page is ${r.overflow}px wider than the screen (horizontal scroll)`, v.name);

  await page.screenshot({ path: path.join(shots, `${v.name}-first.png`), animations: 'disabled' });

  // Scroll through like a reader so every reveal and play-once mock runs, then check they all landed.
  for (let y = 0; y < r.docH; y += Math.round(r.vh * 0.6)) { await page.evaluate((top) => scrollTo(0, top), y); await page.waitForTimeout(140); }
  await page.waitForTimeout(3500);
  const m = await page.evaluate(() => {
    const hidden = [...document.querySelectorAll('[data-reveal], [data-reveal-group] > *')]
      .filter((el) => el.getClientRects().length && Number(getComputedStyle(el).opacity) < 0.99)
      .map((el) => el.closest('[data-pattern]')?.getAttribute('data-pattern') || el.tagName);
    const unfinished = [...document.querySelectorAll('[data-play]')]
      .filter((el) => el.getClientRects().length && !el.closest('[data-off]'))
      .filter((el) => Number(el.dataset.beat || 0) < (el.dataset.steps || '').split(',').filter(Boolean).length)
      .map((el) => el.getAttribute('aria-label')?.slice(0, 50));
    return { hidden: [...new Set(hidden)], unfinished };
  });
  for (const h of m.hidden) add('error', 'MOT', `content in ${h} is still invisible after scrolling past it (reveal never fired)`, v.name);
  for (const u of m.unfinished) add('warn', 'MOT', `mock did not finish playing after it was scrolled past: “${u}…”`, v.name);
  // TILE: a card's visual fills the card. Empty space inside a card's visual (between the mock's
  // content and its edges) beyond 64px and a third of its height reads as a gap, not a layout.
  const tiles = await page.evaluate(() => [...document.querySelectorAll('.tile .tile__visual')].filter((v) => v.getClientRects().length).map((v) => {
    // Measure inside the mock's own padding: padding is design, not emptiness.
    const m = v.firstElementChild || v; const cs = getComputedStyle(m); const mr = m.getBoundingClientRect();
    const box = { height: mr.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth) };
    const leaves = [...v.querySelectorAll('*')].filter((e) => !e.children.length && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
    if (!leaves.length) return null;
    const top = Math.min(...leaves.map((e) => e.getBoundingClientRect().top)), bottom = Math.max(...leaves.map((e) => e.getBoundingClientRect().bottom));
    const empty = box.height - (bottom - top);
    const tile = v.closest('.tile'); const text = [...tile.children].filter((c) => c !== v).pop();
    const above = text ? mr.top - text.getBoundingClientRect().bottom : 0;
    return { empty: Math.round(Math.max(empty, above > 48 ? above + 999 : 0)), above: Math.round(above), h: Math.round(box.height), title: tile?.querySelector('h3')?.textContent?.trim() };
  }).filter((t) => t && t.empty > 56 && t.empty > t.h / 3));
  for (const t of tiles) add('error', 'TILE', t.above > 48
    ? `“${t.title}”: ${t.above}px of empty card between the text and its visual; the visual should fill the card`
    : `the visual in “${t.title}” leaves ${t.empty}px of its ${t.h}px empty; give the mock more real content or a layout that fills the card`, v.name);

  // MOB: on small screens the header (and its CTA) stays on screen, the menu opens with a height
  // animation and closes with Esc, and nothing is fixed to the bottom of the screen.
  if (v.width <= 860) {
    const mob = await page.evaluate(async () => {
      scrollTo(0, document.documentElement.scrollHeight / 2); await new Promise((r) => setTimeout(r, 400));
      const nav = document.querySelector('[data-pattern="nav"]');
      const nb = nav?.getBoundingClientRect();
      const cta = nav?.querySelector('[data-cta="primary"]');
      const ctaOn = !!cta && cta.getBoundingClientRect().top >= 0 && cta.getBoundingClientRect().bottom <= innerHeight && getComputedStyle(cta).visibility !== 'hidden';
      const bottomBars = [...document.querySelectorAll('body *')].filter((e) => { const st = getComputedStyle(e); if (st.position !== 'fixed' || st.display === 'none' || st.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom >= innerHeight - 2 && r.top > innerHeight / 2 && e.querySelector('a, button'); }).length;
      return { navTop: nb ? Math.round(nb.top) : null, ctaOn, bottomBars };
    });
    if (mob.navTop !== 0 || !mob.ctaOn) add('error', 'MOB', 'the header CTA is not on screen after scrolling; on mobile the header stays put', v.name);
    if (mob.bottomBars) add('error', 'MOB', 'something with a link or button is fixed to the bottom of the screen', v.name);
    const burger = page.locator('[data-pattern="nav"] button[aria-expanded]').first();
    if (await burger.count() && await burger.isVisible()) {
      const menuSel = '#' + await burger.getAttribute('aria-controls');
      await burger.click();
      await page.waitForTimeout(90);
      const mid = await page.locator(menuSel).evaluate((m) => m.getBoundingClientRect().height);
      await page.waitForTimeout(500);
      const open = await page.locator(menuSel).evaluate((m) => ({ h: m.getBoundingClientRect().height, links: [...m.querySelectorAll('a')].filter((a) => a.getBoundingClientRect().height > 0 && getComputedStyle(a).visibility !== 'hidden').length }));
      const expanded = await burger.getAttribute('aria-expanded');
      if (expanded !== 'true' || open.h < 40 || !open.links) add('error', 'MOB', 'the menu button does not open a visible menu', v.name);
      else if (!(mid > 0 && mid < open.h - 4)) add('warn', 'MOB', 'the menu appears at full height at once; open it with a height animation', v.name);
      await page.keyboard.press('Escape'); await page.waitForTimeout(450);
      const closed = await page.locator(menuSel).evaluate((m) => m.getBoundingClientRect().height);
      if (closed > 2 || (await burger.getAttribute('aria-expanded')) !== 'false') add('error', 'MOB', 'Esc does not close the menu', v.name);
    } else add('error', 'MOB', 'no visible menu button in the header on a small screen', v.name);
  }

  // SWITCH: choosing a tab must not move the tabs. If the chosen tab shifts after the click, the
  // highlight travels to where it was and sits over the wrong tab while things settle.
  if (v.name === 'desktop') {
    const sw = page.locator('[data-switcher]');
    for (let k = 0; k < await sw.count(); k++) {
      const tabsL = sw.nth(k).locator('[role="tab"]');
      const n = await tabsL.count();
      for (const i of [n - 1, 0, Math.floor(n / 2)]) {
        await tabsL.nth(i).scrollIntoViewIfNeeded();
        await tabsL.nth(i).click();
        await page.waitForTimeout(30);
        const t0 = await tabsL.nth(i).evaluate((e) => e.getBoundingClientRect().top);
        await page.waitForTimeout(600);
        const res = await sw.nth(k).evaluate((root, i) => {
          const tab = root.querySelectorAll('[role="tab"]')[i];
          const ind = root.querySelector('.switcher__ind')?.getBoundingClientRect();
          const tr = tab.getBoundingClientRect();
          const panel = document.getElementById(tab.getAttribute('aria-controls'));
          const shown = [...root.querySelectorAll('[role="tabpanel"]')].filter((p) => !p.hasAttribute('data-off') && getComputedStyle(p).visibility !== 'hidden');
          return { top: tr.top, ind: ind ? Math.abs(ind.top - tr.top) + Math.abs(ind.height - tr.height) : 0, right: shown.length === 1 && shown[0] === panel, label: tab.textContent.trim().slice(0, 30) };
        }, i);
        if (Math.abs(res.top - t0) > 2) add('error', 'SWITCH', `choosing “${res.label}” moves the tabs by ${Math.round(Math.abs(res.top - t0))}px; the highlight passes over the wrong tab`, v.name);
        if (res.ind > 3) add('error', 'SWITCH', `the highlight does not sit on “${res.label}” after it is chosen`, v.name);
        if (!res.right) add('error', 'SWITCH', `choosing “${res.label}” does not show exactly its own panel`, v.name);
      }
    }
  }

  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(shots, `${v.name}-full.png`), fullPage: true, animations: 'disabled' });
  results.push({ level: 'info', rule: 'SIZE', msg: `page is ${(r.docH / r.vh).toFixed(1)} screens tall`, where: v.name });
  await ctx.close();
}

// Reduced motion: marquees must stop.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  const moving = await page.evaluate(() => [...document.querySelectorAll('*')].filter((el) => {
    const s = getComputedStyle(el); return s.animationName !== 'none' && s.animationIterationCount === 'infinite';
  }).length);
  if (moving) add('error', 'L8', `${moving} element(s) still animate under prefers-reduced-motion`, 'reduced-motion');
  // Reduced motion: everything visible at once, every mock and story on its last beat.
  const rm = await page.evaluate(() => ({
    hidden: [...document.querySelectorAll('[data-reveal], [data-reveal-group] > *, [data-at]')].filter((el) => el.getClientRects().length && Number(getComputedStyle(el).opacity) < 0.99).length,
    notEnd: [...document.querySelectorAll('[data-play], [data-story]')].filter((el) => Number(el.dataset.beat || 0) < (el.dataset.steps || '').split(',').filter(Boolean).length).length,
  }));
  if (rm.hidden) add('error', 'MOT', `${rm.hidden} element(s) stay hidden under prefers-reduced-motion`, 'reduced-motion');
  if (rm.notEnd) add('error', 'MOT', `${rm.notEnd} mock(s) don't show their end state under prefers-reduced-motion`, 'reduced-motion');
  await ctx.close();
}

await browser.close();
server.close();

const order = { error: 0, warn: 1, info: 2 };
for (const i of results.sort((a, b) => order[a.level] - order[b.level])) console.log(`${i.level.toUpperCase().padEnd(8)} ${i.rule.padEnd(5)} ${i.msg}  [${i.where}]`);
const e = results.filter((i) => i.level === 'error').length, w = results.filter((i) => i.level === 'warn').length;
console.log(`\n${e ? 'FAIL' : 'PASS'}: ${e} error(s), ${w} warning(s). Screenshots: ${shots}`);
process.exit(e ? 1 : 0);
