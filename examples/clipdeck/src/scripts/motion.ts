// Shared motion for every pattern (patterns/shared/motion.md). No library, about 3 KB.
//
//   [data-reveal]        fades and rises into place once, when scrolled into view.
//                        data-reveal="left" | "right" slides in from that side instead.
//   [data-reveal-group]  its children reveal one after another (stagger via --i).
//   [data-play]          a feature mock: plays its beats once, when scrolled into view.
//   [data-story]         a hero story: plays its beats, rests, fades and loops while on screen.
//
// Beats, on a [data-play] or [data-story] root:
//   data-steps="900,1200,…"   how long each beat holds (ms). The number of entries = beats.
//   data-rest="2400"           (stories) hold on the last beat before looping.
// Inside the root:
//   data-at="k"     hidden until beat k (data-fx="type" | "grow" | "pop" | "slide" changes how it enters)
//   data-until="k"  shown until beat k, then removed (the "before" state)
//   data-on="k"     gets .is-on from beat k (state changes: a highlight, a status, a moved card)
//   data-cursor     (hero stories only) moves along data-path="x,y;x,y;…" (% of the root, one point
//                   per beat, starting at beat 0) and clicks on the beats in data-clicks="3,6".
//   data-scene      the part that fades out and back in when a story loops.
//
// Under prefers-reduced-motion every root jumps to its last beat and nothing moves or loops.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Beats { el: HTMLElement; steps: number[]; rest: number; step: number; loop: boolean; timer?: number; visible: boolean; done: boolean; started: boolean }
const all = new Map<HTMLElement, Beats>();

const setStep = (b: Beats, n: number) => {
  b.step = n;
  b.el.dataset.beat = String(n);
  for (const e of b.el.querySelectorAll<HTMLElement>('[data-at]')) e.classList.toggle('is-shown', Number(e.dataset.at) <= n);
  for (const e of b.el.querySelectorAll<HTMLElement>('[data-until]')) e.classList.toggle('is-gone', Number(e.dataset.until) <= n);
  for (const e of b.el.querySelectorAll<HTMLElement>('[data-on]')) e.classList.toggle('is-on', Number(e.dataset.on) <= n);
  const cur = b.el.querySelector<HTMLElement>('[data-cursor]');
  if (cur) {
    const path = (cur.dataset.path || '50,50').split(';').map((p) => p.split(',').map(Number));
    const [x, y] = path[Math.min(n, path.length - 1)];
    cur.style.left = `${x}%`; cur.style.top = `${y}%`;
    if ((cur.dataset.clicks || '').split(',').map(Number).includes(n)) {
      cur.classList.remove('is-click'); void cur.offsetWidth; cur.classList.add('is-click');
    }
  }
};

const tick = (b: Beats) => {
  // Stories pause off screen; a play-once mock, once started, finishes (it lasts a few seconds).
  if (b.loop && !b.visible) return;
  if (b.step >= b.steps.length) {
    if (!b.loop) { b.done = true; return; }
    // Loop: fade the scene out, reset without transitions, fade back in.
    b.el.classList.add('is-fading');
    b.timer = window.setTimeout(() => {
      b.el.classList.add('is-resetting');
      setStep(b, 0);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        b.el.classList.remove('is-resetting', 'is-fading');
        b.timer = window.setTimeout(() => tick(b), 700);
      }));
    }, 320);
    return;
  }
  setStep(b, b.step + 1);
  b.timer = window.setTimeout(() => tick(b), b.step >= b.steps.length ? b.rest : b.steps[b.step - 1]);
};

const beatsIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const b = all.get(e.target as HTMLElement); if (!b) continue;
    b.visible = e.isIntersecting;
    if (!b.loop) {
      if (b.visible && !b.started) { b.started = true; b.timer = window.setTimeout(() => tick(b), 350); }
      continue;
    }
    clearTimeout(b.timer);
    if (b.visible && !b.done) b.timer = window.setTimeout(() => tick(b), b.step === 0 ? 500 : 900);
  }
}, { threshold: 0.4 });

// The mood paces every story: --beat-scale (moods/*.css) stretches or tightens each beat.
const beatScale = Number(getComputedStyle(document.documentElement).getPropertyValue('--beat-scale')) || 1;
const init = (el: HTMLElement) => {
  const steps = (el.dataset.steps || '').split(',').map(Number).filter((n) => n > 0).map((n) => Math.round(n * beatScale));
  const b: Beats = { el, steps, rest: Number(el.dataset.rest || 2400), step: 0, loop: el.hasAttribute('data-story'), visible: false, done: false, started: false };
  all.set(el, b);
  if (reduce) { setStep(b, steps.length); b.done = true; } else { setStep(b, 0); beatsIO.observe(el); }
};
document.querySelectorAll<HTMLElement>('[data-story], [data-play]').forEach(init);

// A pattern that reveals a hidden mock (a tab switch) can ask for it to play again.
document.addEventListener('motion:replay', (e) => {
  const root = e.target as HTMLElement;
  for (const el of root.matches('[data-play]') ? [root] : root.querySelectorAll<HTMLElement>('[data-play]')) {
    const b = all.get(el); if (!b || reduce) continue;
    clearTimeout(b.timer); b.done = false; b.started = true;
    el.classList.add('is-resetting'); setStep(b, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.remove('is-resetting'); b.visible = true; b.timer = window.setTimeout(() => tick(b), 250); }));
  }
});

// Reveal once.
const revealIO = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
for (const g of document.querySelectorAll<HTMLElement>('[data-reveal-group]')) {
  [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
}
for (const el of document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]')) {
  if (reduce) el.classList.add('is-in'); else revealIO.observe(el);
}

// The header gains a shadow once the page has scrolled.
const nav = document.querySelector('.nav');
if (nav) {
  const set = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', set, { passive: true }); set();
}

// Headline reveals (impact: expressive → lines, showcase → words). Never in the hero (MOT-07).
// The text stays one readable string for assistive tech: the pieces are aria-hidden copies.
for (const h of document.querySelectorAll<HTMLElement>('[data-type-reveal]')) {
  if (reduce) continue;
  const mode = h.dataset.typeReveal;
  const text = h.textContent || '';
  h.setAttribute('aria-label', text.trim());
  const words = text.trim().split(/\s+/);
  h.innerHTML = words.map((w) => `<span class="tr-w" aria-hidden="true">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  const ws = [...h.querySelectorAll<HTMLElement>('.tr-w')];
  const index = () => {
    if (mode === 'words') { ws.forEach((w, i) => w.style.setProperty('--k', String(i))); return; }
    let line = -1, top = -Infinity;
    for (const w of ws) { if (w.offsetTop > top + 2) { line++; top = w.offsetTop; } w.style.setProperty('--k', String(line)); }
  };
  index(); addEventListener('resize', index);
  h.classList.add('tr-ready');
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { h.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.6 });
  io.observe(h);
}

// Scroll story (patterns/sections/scroll-story.md): on wide screens with motion allowed, each
// step's visual moves into one pinned stage; the step in the middle of the screen picks the visual.
// Scrolling stays 1:1 and native. Narrow screens and reduced motion keep visuals inline.
for (const story of document.querySelectorAll<HTMLElement>('[data-scroll-story]')) {
  const stage = story.querySelector<HTMLElement>('.story__stage')!;
  const steps = [...story.querySelectorAll<HTMLElement>('.story__step')];
  const homes = steps.map((s) => s.querySelector<HTMLElement>('.story__visual'));
  const wide = matchMedia('(min-width: 961px)');
  let pinned = false;
  const show = (i: number) => {
    steps.forEach((s, j) => s.classList.toggle('is-active', i === j));
    homes.forEach((v, j) => { if (v) { v.toggleAttribute('data-off', i !== j); if (i === j) v.dispatchEvent(new Event('motion:replay', { bubbles: true })); } });
    story.style.setProperty('--progress', String(i / Math.max(1, steps.length - 1)));
  };
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) show(steps.indexOf(e.target as HTMLElement)); }, { rootMargin: '-45% 0px -45% 0px' });
  const layout = () => {
    const want = wide.matches && !reduce;
    if (want === pinned) return;
    pinned = want;
    story.classList.toggle('is-pinned', pinned);
    homes.forEach((v, j) => { if (!v) return; if (pinned) stage.append(v); else { v.removeAttribute('data-off'); steps[j].querySelector('.story__copy')!.after(v); } });
    if (pinned) { steps.forEach((s) => io.observe(s)); show(0); } else { io.disconnect(); steps.forEach((s) => s.classList.remove('is-active')); }
  };
  layout(); wide.addEventListener('change', layout);
}
