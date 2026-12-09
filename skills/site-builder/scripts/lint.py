#!/usr/bin/env python3
"""Static linter for a site-builder site.

Reads the built HTML (dist/*.html) and CSS and checks the page-level rules from
patterns/archetype-saas.md (L1, L4, L6-L9) plus the tells in AI-TELLS.md.
Layout rules that need a browser (L2, L3, L5) live in render_check.mjs.

Usage: lint.py <site-dir> [--json]
Exit code 1 when any error remains.
"""
from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

PILLARS = {"explain", "trust", "act", "orient"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

AI_VOCAB = [
    "elevate", "unlock", "unleash", "seamless", "seamlessly", "empower", "revolutionize", "revolutionise",
    "transform your", "game-changer", "game changer", "cutting-edge", "next-level", "next level", "supercharge",
    "harness", "delve", "embark", "tapestry", "testament to", "realm", "beacon", "in today's fast-paced",
    "look no further", "world-class", "state-of-the-art", "best-in-class", "one-stop shop", "reimagined",
    "redefined", "effortless", "effortlessly", "next-gen", "all-in-one", "lightning-fast", "lightning fast",
    "take it to the next level", "we've got you covered", "your journey", "streamline your", "boost your productivity",
]
AI_SHAPES = [
    (r"\bnot just (?:a |an )?\w+[^.]{0,40}(?:it's|it is)\b", "“Not just X, it's Y”"),
    (r"\bmore than just\b", "“More than just”"),
    (r"\bwhether you're\b", "“Whether you're X or Y”"),
    (r"\bwhere \w+ meets \w+", "“Where X meets Y”"),
    (r"\bsay goodbye to\b", "“Say goodbye to”"),
    (r"\bimagine a world\b", "“Imagine a world”"),
    (r"^ready to [^?]{0,60}\?$", "“Ready to …?” heading"),
    (r"^(?:\w+\. ){2}\w+\.$", "“X. Y. Z.” staccato"),
    (r"\bpowered by ai\b", "“Powered by AI” is not a value proposition"),
]
GENERIC_CTA = {"get started", "learn more", "sign up", "submit", "try it now", "try now", "click here",
               "read more", "discover more", "explore", "start now", "let's go", "join now"}
PLACEHOLDERS = [
    (r"lorem ipsum", "lorem ipsum"), (r"logoipsum", "Logoipsum"), (r"\bacme\b", "Acme"),
    (r"\bjohn doe\b|\bjane doe\b|\bjane smith\b|\bjohn smith\b", "placeholder person"),
    (r"\bexample\.com\b", "example.com"), (r"\(555\)|\b555-\d{4}\b", "555 number"),
]
# Pictographic emoji only; typographic marks (✓ ✗ → ★) are fine.
EMOJI = re.compile("[\U0001F300-\U0001FAFF\U0001F000-\U0001F02F\u2728\u26A1\u2B50\u2705\u274C\u2764\u2600-\u2604\u2614\u2615\u2639\u263A\u26A0\u26BD\u26C4\u26FD]")
PURPLE_DEFAULTS = ["#6366f1", "#8b5cf6", "#a855f7", "#7c3aed", "#4f46e5", "#3b82f6", "#0f172a"]


class Node:
    __slots__ = ("tag", "attrs", "children", "parent", "text")

    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.children, self.text = tag, dict(attrs), parent, [], []

    def get(self, k, d=None):
        v = self.attrs.get(k, d)
        return d if v is None and k in self.attrs and d is not None else v

    def has(self, k):
        return k in self.attrs

    def classes(self):
        return (self.attrs.get("class") or "").split()

    def walk(self):
        yield self
        for c in self.children:
            yield from c.walk()

    def find_all(self, pred):
        return [n for n in self.walk() if pred(n)]

    def inner_text(self):
        out = list(self.text)
        for c in self.children:
            out.append(c.inner_text())
        return re.sub(r"\s+", " ", " ".join(out)).strip()

    def ancestors(self):
        p = self.parent
        while p is not None:
            yield p
            p = p.parent

    def hidden(self):
        return any(a.get("aria-hidden") == "true" or a.has("data-dup") for a in [self, *self.ancestors()])


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", [], None)
        self.cur = self.root
        self.styles: list[str] = []
        self._in_style = False
        self._in_script = False

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag == "style":
            self._in_style = True
        if tag == "script":
            self._in_script = True
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag == "style":
            self._in_style = False
        if tag == "script":
            self._in_script = False
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, data):
        if self._in_style:
            self.styles.append(data)
        elif not self._in_script:
            self.cur.text.append(data)


class Report:
    def __init__(self, exceptions):
        self.items = []
        self.exceptions = exceptions

    def add(self, level, rule, msg, where=""):
        for ex in self.exceptions:
            if ex.get("rule") == rule and ex.get("scope") in ("*", where, None):
                level = "excepted"
        self.items.append({"level": level, "rule": rule, "msg": msg, "where": where})

    def err(self, rule, msg, where=""):
        self.add("error", rule, msg, where)

    def warn(self, rule, msg, where=""):
        self.add("warn", rule, msg, where)

    @property
    def errors(self):
        return [i for i in self.items if i["level"] == "error"]


def pillars_of(n: Node):
    return (n.get("data-pillar") or "").split()


def lint_page(path: Path, css: str, rep: Report, where: str):
    b = Builder()
    b.feed(path.read_text(encoding="utf-8"))
    root = b.root
    css_all = css + "\n".join(b.styles)
    html_el = next((n for n in root.walk() if n.tag == "html"), None)

    # ---- COD: document basics
    if not html_el or not html_el.get("lang"):
        rep.err("COD-04", "<html> has no lang attribute", where)
    metas = root.find_all(lambda n: n.tag == "meta")
    if not any(m.get("name") == "viewport" for m in metas):
        rep.err("COD-04", "missing viewport meta", where)
    desc = next((m.get("content") for m in metas if m.get("name") == "description"), None)
    if not desc:
        rep.err("COD-04", "missing meta description", where)
    title = next((n.inner_text() for n in root.walk() if n.tag == "title"), "")
    if not title or re.search(r"^(astro|document|vite app|react app|home|untitled)$", title.strip(), re.I):
        rep.err("COD-01", f"boilerplate or empty <title>: {title!r}", where)
    for a in root.find_all(lambda n: n.tag == "a"):
        if (a.get("href") or "").strip() in ("#", "javascript:void(0)", ""):
            rep.err("COD-02", f"placeholder link: “{a.inner_text()[:40]}”", where)
    for img in root.find_all(lambda n: n.tag == "img"):
        alt = img.get("alt")
        if alt is not None and re.fullmatch(r"(image|photo|picture|logo|img|image of .*)", alt.strip(), re.I):
            rep.err("COD-03", f"lazy alt text: {alt!r}", where)

    # ---- L1: every section has a pillar
    main = next((n for n in root.walk() if n.tag == "main"), None)
    if main is None:
        rep.err("L1", "no <main> element", where)
        return
    for s in main.find_all(lambda n: n.tag == "section"):
        if not s.has("data-pattern") and not any(a.has("data-pattern") for a in s.ancestors()):
            rep.err("L1", f"<section id={s.get('id')!r}> has no data-pattern/data-pillar", where)
    blocks = root.find_all(lambda n: n.has("data-pattern") or n.has("data-inline"))
    for n in blocks:
        name = n.get("data-pattern") or n.get("data-inline")
        ps = pillars_of(n)
        if not ps:
            rep.err("L1", f"{name}: no data-pillar", where)
        elif len(ps) > 2:
            rep.err("L1", f"{name}: {len(ps)} pillars ({' '.join(ps)}); a section does one or two jobs. Split it.", where)
        elif set(ps) - PILLARS:
            rep.err("L1", f"{name}: unknown pillar {sorted(set(ps) - PILLARS)}", where)

    h1s = root.find_all(lambda n: n.tag == "h1")
    if len(h1s) != 1:
        rep.err("L2", f"expected exactly one <h1>, found {len(h1s)}", where)
    hero = next((n for n in blocks if n.get("data-pattern") == "hero"), None)
    if hero is None:
        rep.err("L2", "no hero section (data-pattern=\"hero\")", where)

    # ---- L4: one primary action
    ctas = [n for n in root.find_all(lambda n: n.has("data-cta")) if not n.hidden()]
    prim = [n for n in ctas if n.get("data-cta") == "primary"]
    labels = {}
    for n in prim:
        labels.setdefault(n.inner_text().strip().lower(), []).append(n)
        if "btn--primary" not in n.classes():
            rep.err("L4", f"primary CTA “{n.inner_text()}” is not a filled button (btn--primary)", where)
    if not prim:
        rep.err("L4", "no primary CTA (data-cta=\"primary\")", where)
    elif len(labels) > 1:
        rep.err("L4", "more than one primary label: " + " / ".join(f"“{k}”" for k in labels) + ". Use one label everywhere.", where)
    for n in ctas:
        if n.get("data-cta") == "secondary" and "btn--primary" in n.classes():
            rep.err("L4", f"secondary CTA “{n.inner_text()}” is styled as primary", where)
        if n.inner_text().strip().lower().rstrip("!→ ") in GENERIC_CTA:
            rep.err("CPY-03", f"generic CTA label “{n.inner_text()}”: say what happens next", where)

    # ---- L6: nav
    nav = next((n for n in blocks if n.get("data-pattern") == "nav"), None)
    if nav is None:
        rep.err("L6", "no nav (data-pattern=\"nav\")", where)
    else:
        if not any(n.get("data-cta") == "primary" for n in nav.walk()):
            rep.err("L6", "nav has no primary CTA", where)
        ul = next((n for n in nav.walk() if "nav__links" in n.classes()), None)
        count = len([n for n in (ul.walk() if ul else []) if n.tag == "a"])
        if count > 5:
            rep.warn("L6", f"nav has {count} links; the default is 5 or fewer", where)
    ids = {n.get("id") for n in root.walk() if n.get("id")}
    for a in root.find_all(lambda n: n.tag == "a" and (n.get("href") or "").startswith("#") and len(n.get("href")) > 1):
        if a.get("href")[1:] not in ids:
            rep.err("L6", f"anchor {a.get('href')} does not resolve", where)

    # ---- Mobile header (sections/nav.md): a hamburger disclosure; no fixed bottom CTA bar.
    if nav is not None:
        burger = next((n for n in nav.walk() if n.tag == "button" and n.has("aria-expanded") and n.get("aria-controls")), None)
        if burger is None:
            rep.err("MOB-01", "nav has no menu button (a <button> with aria-expanded and aria-controls) for small screens", where)
    for n in root.find_all(lambda n: n.get("data-inline") == "sticky-cta" or "sticky-cta" in n.classes()):
        rep.err("MOB-02", "a fixed bottom CTA bar; on mobile the header keeps the CTA on screen instead", where)
        break
    if re.search(r"\{[^}]*position:\s*fixed[^}]*bottom:\s*0[^}]*\}", css_all) or re.search(r"\{[^}]*bottom:\s*0[^}]*position:\s*fixed[^}]*\}", css_all):
        rep.err("MOB-02", "CSS fixes something to the bottom of the screen; no bottom bars", where)

    # ---- L7: footer
    footer = next((n for n in blocks if n.get("data-pattern") == "footer"), None)
    if footer is None:
        rep.err("L7", "no footer (data-pattern=\"footer\")", where)
    else:
        links = [a for a in footer.walk() if a.tag == "a"]
        txt = " ".join(a.inner_text().lower() for a in links)
        if not any((a.get("href") or "").startswith(("mailto:", "tel:")) for a in links):
            rep.err("L7", "footer has no email or phone contact", where)
        for need in ("privacy", "terms"):
            if need not in txt:
                rep.err("L7", f"footer has no {need} link", where)
        if len(links) < 6:
            rep.warn("L7", f"footer has only {len(links)} links; repeat the main sections", where)

    # ---- L8: motion
    marquees = root.find_all(lambda n: n.has("data-marquee"))
    if marquees:
        if "prefers-reduced-motion" not in css_all:
            rep.err("L8", "marquee without a prefers-reduced-motion fallback", where)
        if not re.search(r"animation-play-state\s*:\s*paused", css_all):
            rep.err("L8", "marquee does not pause on hover/focus", where)
    for m in re.finditer(r"animation\s*:[^;}]*infinite", css_all):
        pass  # infinite animations are checked per element below via MOT-02
    if re.search(r"animate-bounce|@keyframes\s+bounce", css_all):
        rep.err("MOT-01", "bouncing animation (scroll arrow)", where)
    if root.find_all(lambda n: n.has("data-countup") or "countup" in " ".join(n.classes()).lower()):
        rep.err("MOT-01", "count-up numbers: put the final value in the HTML", where)

    # ---- Pattern permits and counts
    for n in blocks:
        p = n.get("data-pattern") or n.get("data-inline")
        visible_li = lambda root_: [x for x in root_.walk() if x.tag == "li" and not x.hidden() and x.parent and x.parent.tag in ("ul", "ol")]
        if p == "logo-bar":
            logos = [x for x in visible_li(n) if "logo-mark" in x.classes()]
            if any(x.has("data-marquee") for x in n.walk()) and len(logos) < 10:
                rep.err("LAY-01", f"logo marquee with {len(logos)} logos; use a static row under 10", where)
            if 0 < len(logos) < 5:
                rep.warn("LAY-01", f"only {len(logos)} logos: too little proof backfires; consider one named quote instead", where)
        elif p == "partner-quotes":
            fmt = n.get("data-format")
            quotes = [x for x in n.walk() if x.tag == "figure" and not x.hidden()]
            if fmt == "marquee" and len(quotes) < 6:
                rep.err("LAY-01", f"quote marquee with {len(quotes)} quotes; needs 6+", where)
            if fmt == "carousel" and not 3 <= len(quotes) <= 5:
                rep.err("LAY-01", f"quote carousel with {len(quotes)} quotes; carousels hold 3–5", where)
        elif p == "feature-grid":
            tiles = [x for x in n.walk() if "tile" in x.classes()]
            if not 3 <= len(tiles) <= 6:
                rep.warn("LAY-02", f"feature grid with {len(tiles)} cards; grids are for 4–6 peer features", where)
        elif p == "feature-rows":
            rows = [x for x in n.walk() if "row" in x.classes()]
            alt = any("rows--alternate" in x.classes() for x in n.walk())
            if alt and len(rows) > 3:
                rep.err("LAY-03", f"{len(rows)} alternating rows; use the aligned layout above 3", where)
        elif p == "feature-switcher":
            tabs = [x for x in n.walk() if x.get("role") == "tab"]
            if len(tabs) > 6:
                rep.err("LAY-04", f"{len(tabs)} tabs; group into 6 or fewer", where)
    for m in marquees:
        owner = next((a for a in m.ancestors() if a.has("data-pattern")), None)
        if owner is None or owner.get("data-pattern") not in ("logo-bar", "partner-quotes"):
            rep.err("LAY-01", "marquee outside logo-bar/partner-quotes", where)

    # ---- Mocks
    for mk in root.find_all(lambda n: "mock" in n.classes() and n.get("role") == "img"):
        if not mk.get("aria-label"):
            rep.err("VIS-05", "product mock without an aria-label", where)
    if re.search(r"\.mock[^{]*\{[^}]*(perspective|rotate[XY3]?\()", css_all):
        rep.err("VIS-05", "tilted or 3D mock frame", where)

    # ---- Motion (shared/motion.md)
    hero_node = next(iter(root.find_all(lambda n: n.get("data-pattern") == "hero")), None)
    def in_hero(n):
        return hero_node is not None and any(a is hero_node for a in n.ancestors())
    for b in root.find_all(lambda n: n.has("data-story") or n.has("data-play")):
        kind = "data-story" if b.has("data-story") else "data-play"
        steps = [x for x in (b.get("data-steps") or "").split(",") if x.strip()]
        if not steps:
            rep.err("MOT-02", f"{kind} mock has no data-steps", where)
            continue
        beats = []
        for x in b.walk():
            for a in ("data-at", "data-until", "data-on"):
                v = x.get(a)
                if v and v.isdigit():
                    beats.append(int(v))
        if beats and max(beats) > len(steps):
            rep.err("MOT-02", f"{kind} mock uses beat {max(beats)} but data-steps lists {len(steps)}", where)
        if kind == "data-story":
            if not in_hero(b):
                rep.err("MOT-03", "a looping story outside the hero; feature mocks play once (data-play)", where)
            total = sum(int(x) for x in steps if x.strip().isdigit())
            if total > 12000:
                rep.warn("MOT-03", f"hero story runs {total / 1000:.1f}s before it rests; keep one cycle to 8–10s", where)
        elif sum(int(x) for x in steps if x.strip().isdigit()) > 5000:
            rep.warn("MOT-02", "a play-once mock runs longer than 5s", where)
    for c in root.find_all(lambda n: n.has("data-cursor")):
        if not in_hero(c):
            rep.err("MOT-05", "a fake cursor outside the hero story", where)
    if hero_node is not None:
        hero_mocks = [x for x in hero_node.walk() if "mock" in x.classes() and x.get("role") == "img"]
        if hero_mocks and not any(x.has("data-story") for x in hero_mocks):
            rep.warn("MOT-06", "the hero mock is a still picture; make it a story that shows the product doing its main job", where)
        for x in hero_node.walk():
            if x.has("data-reveal") or x.has("data-reveal-group"):
                rep.err("MOT-07", "reveal-on-scroll inside the hero: the first screen must be there at once", where)
                break

    # ---- Proof placement and logo bar (sections/logo-bar.md, sections/stat-strip.md)
    order = [n.get("data-pattern") for n in root.find_all(lambda n: n.has("data-pattern") and n.get("data-pattern") not in ("nav", "footer"))]
    for a, b in zip(order, order[1:]):
        if a == "logo-bar" and b == "stat-strip":
            rep.err("L12", "the stat strip comes right after the logo bar: two strips of proof in a row; put the stats after the claim they prove", where)
    for lb in root.find_all(lambda n: n.get("data-pattern") == "logo-bar"):
        words = [x for x in lb.walk() if "logo-mark__word" in x.classes()]
        if words:
            rep.warn("L13", f"logo bar shows {len(words)} typed names instead of logo marks; use SVG logos ([[NEEDS:]] until they arrive)", where)
        if any("marquee__track--reverse" in x.classes() for x in lb.walk()):
            rep.err("L13", "logo marquee runs left to right; logos move right to left", where)
    if re.search(r"\.logos[^{]*\.marquee__track[^{]*\{[^}]*animation-direction:\s*reverse", css_all):
        rep.err("L13", "logo marquee runs left to right; logos move right to left", where)

    # ---- Dials (references/dials.md): family, mood, impact, and the budget of big moments.
    fam = (html_el.get("data-family") if html_el else None) or "classic"
    moodv = (html_el.get("data-mood") if html_el else None) or "calm"
    imp = (html_el.get("data-impact") if html_el else None) or "standard"
    if fam not in ("classic", "product-led", "scroll-story"):
        rep.err("DIAL", f"unknown family {fam!r}", where)
    if moodv not in ("calm", "warm", "energetic", "bold", "precise"):
        rep.err("DIAL", f"unknown mood {moodv!r}", where)
    if imp not in ("standard", "expressive", "showcase"):
        rep.err("DIAL", f"unknown impact {imp!r}", where)
    hero_layout = hero_node.get("data-layout") if hero_node is not None else None
    stories = root.find_all(lambda n: n.get("data-pattern") == "scroll-story")
    if fam == "product-led" and hero_layout != "centered":
        rep.err("FAM", "product-led family: the hero is centred with one large product mock (layout=\"centered\")", where)
    if fam == "classic" and hero_layout == "centered":
        rep.warn("FAM", "classic family with a centred hero; use the product-led family for that shape", where)
    if fam == "scroll-story" and not stories:
        rep.err("FAM", "scroll-story family without a scroll-story section", where)
    if len(stories) > 1:
        rep.err("FAM", f"{len(stories)} scroll stories; one per page", where)
    for st in stories:
        n_steps = len([x for x in st.walk() if "story__step" in x.classes()])
        if not 3 <= n_steps <= 4:
            rep.err("FAM", f"scroll story with {n_steps} steps; 3–4 keep it readable", where)
    moments = root.find_all(lambda n: n.has("data-moment"))
    budget = {"standard": 0, "expressive": 2, "showcase": 3}.get(imp, 0)
    if len(moments) > budget:
        names = ", ".join(m.get("data-moment") for m in moments)
        rep.err("IMP", f"{len(moments)} big moments ({names}) at impact {imp!r}; the budget is {budget}", where)
    if hero_node is not None and any(x.has("data-type-reveal") for x in hero_node.walk()):
        rep.err("MOT-07", "a headline reveal in the hero; the first screen is there at once", where)

    # ---- Emphasis (shared/emphasis.md)
    emph = root.find_all(lambda n: n.has("data-emphasis"))
    if len(emph) > 2:
        names = ", ".join(e.get("data-pattern") or "?" for e in emph)
        rep.err("L11", f"{len(emph)} emphasis sections ({names}); at most 2 besides the hero", where)

    # ---- Copy tells (visible text outside mocks)
    def text_nodes(n, in_mock=False):
        in_mock = in_mock or ("mock" in n.classes())
        if n.tag in ("script", "style"):
            return
        for t in n.text:
            if t.strip():
                yield t, in_mock, n
        for c in n.children:
            yield from text_nodes(c, in_mock)

    body_text = []
    for t, in_mock, owner in text_nodes(root):
        low = t.lower()
        body_text.append(t)
        for w in AI_VOCAB:
            if re.search(r"(?<![\w-])" + re.escape(w) + r"(?![\w-])", low):
                rep.err("CPY-01", f"AI vocabulary “{w}” in: “{t.strip()[:70]}”", where)
        for pat, label in AI_SHAPES:
            if re.search(pat, t.strip(), re.I | re.M):
                rep.err("CPY-02", f"{label}: “{t.strip()[:70]}”", where)
        for pat, label in PLACEHOLDERS:
            if re.search(pat, low):
                rep.err("CPY-04", f"placeholder ({label}): “{t.strip()[:60]}”", where)
        if EMOJI.search(t) and not in_mock:
            rep.err("VIS-04", f"emoji in copy: “{t.strip()[:60]}”", where)
    for a in root.find_all(lambda n: n.tag == "a"):
        href = a.get("href") or ""
        for pat, label in PLACEHOLDERS:
            if re.search(pat, href.lower()):
                rep.err("CPY-04", f"placeholder link ({label}): {href}", where)
    # Proof-shaped claims outside a stat strip or mock: check each one against brief.md → facts.
    for t, in_mock, owner in text_nodes(root):
        if in_mock or any((a.get("data-pattern") or a.get("data-inline")) == "stat-strip" for a in [owner, *owner.ancestors()]):
            continue
        for m in re.finditer(r"\b\d[\d,.]*\s*(?:\+|k\+|%)?\s+(?:companies|customers|teams|users|businesses|clients|organizations|organisations|reviews)\b", t, re.I):
            rep.warn("CPY-10", f"proof-shaped claim “{m.group(0)}”: confirm it is in brief.md facts", where)
    words = sum(len(t.split()) for t in body_text)
    dashes = sum(t.count("—") for t in body_text)
    if words and dashes / words * 1000 > 3:
        rep.warn("CPY-07", f"{dashes} em dashes in {words} words; prefer full stops and colons", where)
    needs = sum(t.count("[[NEEDS:") for t in body_text) + sum(
        (n.get("content") or "").count("[[NEEDS:") + (n.get("alt") or "").count("[[NEEDS:") for n in root.walk())
    if needs:
        rep.add("info", "L9", f"{needs} [[NEEDS:]] placeholders to fill before launch", where)

    # ---- Visual tells (CSS)
    if re.search(r"background-clip\s*:\s*text", css_all):
        rep.err("VIS-01", "gradient text (background-clip: text)", where)
    if re.search(r"linear-gradient\([^)]*(#6366f1|#8b5cf6|#a855f7|#7c3aed|violet|purple|indigo)", css_all, re.I):
        rep.err("VIS-01", "purple/indigo gradient", where)
    for hexv in PURPLE_DEFAULTS:
        if re.search(re.escape(hexv) + r"\b", css_all, re.I):
            rep.err("VIS-02", f"framework default colour {hexv} as a brand colour", where)
    if re.search(r"backdrop-filter\s*:\s*blur", css_all):
        rep.err("VIS-03", "glass panel (backdrop-filter: blur)", where)
    if re.search(r"filter\s*:\s*blur\(\s*[4-9]\d|filter\s*:\s*blur\(\s*\d{3}", css_all):
        rep.err("VIS-03", "large blurred blob (filter: blur)", where)


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 2
    site = Path(argv[1]).resolve()
    as_json = "--json" in argv
    cfg_path = site / ".site-builder.json"
    cfg = json.loads(cfg_path.read_text()) if cfg_path.exists() else {}
    dist = site / "dist"
    pages = sorted(dist.glob("**/*.html")) if dist.exists() else []
    if not pages:
        print(f"No built pages in {dist}. Run the build first (npm run build).")
        return 2
    css = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in dist.glob("**/*.css"))
    rep = Report(cfg.get("exceptions", []))
    for p in pages:
        lint_page(p, css, rep, str(p.relative_to(dist)))
    if as_json:
        print(json.dumps(rep.items, indent=2))
    else:
        order = {"error": 0, "warn": 1, "info": 2, "excepted": 3}
        for i in sorted(rep.items, key=lambda i: order[i["level"]]):
            print(f"{i['level'].upper():8} {i['rule']:7} {i['msg']}  [{i['where']}]")
        e = len(rep.errors)
        w = sum(1 for i in rep.items if i["level"] == "warn")
        print(f"\n{'PASS' if not e else 'FAIL'}: {e} error(s), {w} warning(s)")
    return 1 if rep.errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
