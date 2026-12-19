#!/usr/bin/env python3
"""Re-generate src/content/book.json + public/img/* from the two source .docx files.
Usage: python3 tools/import_docx.py BOOK.docx WORKBOOK.docx   (needs pandoc, bs4, Pillow)"""
import sys, re, json, subprocess, tempfile, os
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "img"; IMG.mkdir(parents=True, exist_ok=True)
COMP = {"Mochi": "🐱", "Boba": "🐰", "Koko": "🐻", "Pip": "🐦"}

def pandoc(docx, tag, tmp):
    out = Path(tmp) / f"{tag}.html"
    subprocess.run(["pandoc", docx, "-t", "html5", "--wrap=none", f"--extract-media={tmp}/{tag}", "-o", out], check=True, cwd=tmp)
    return BeautifulSoup(out.read_text(), "html.parser"), Path(tmp)

def webp(src, name):
    im = Image.open(src).convert("RGB")
    if im.width > 1200: im = im.resize((1200, round(im.height * 1200 / im.width)))
    im.save(IMG / f"{name}.webp", "WEBP", quality=78)
    return f"img/{name}.webp"

def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def text(el): return re.sub(r"\s+", " ", el.get_text(" ", strip=True))

def sections(soup):
    """Split top-level elements into [(h1_text, [elements])]."""
    out, cur = [("", [])], None
    for el in list(soup.contents):
        if isinstance(el, NavigableString): continue
        if el.name == "h1":
            out.append((text(el), []))
        else: out[-1][1].append(el)
    return out

def clean(els, tmp, prefix, hero=False):
    wrap = BeautifulSoup("<div></div>", "html.parser").div
    for e in els: wrap.append(e.extract() if hasattr(e, "extract") else e)
    html_hero = None
    # images
    imgs = wrap.find_all("img")
    for i, img in enumerate(imgs):
        p = Path(tmp) / img["src"]
        p = p if p.exists() else Path(tmp) / img["src"].split("/", 1)[-1]
        rel = webp(p, f"{prefix}-{p.stem}")
        if hero and i == 0:
            html_hero = (rel, "")
            para = img.find_parent("p"); nxt = para.find_next_sibling() if para else None
            if nxt and nxt.name == "p" and nxt.find("em") and "illustration" in nxt.get_text().lower() or (nxt and "interlude" in nxt.get_text().lower()):
                html_hero = (rel, re.sub(r"^Chapter \d+ illustration: ", "", text(nxt))); nxt.decompose()
            (para or img).decompose()
        else:
            img.attrs = {"src": rel, "alt": "", "loading": "lazy"}
    for cg in wrap.find_all("colgroup"): cg.decompose()
    for tag in wrap.find_all(True): tag.attrs.pop("style", None)
    for p in wrap.find_all("p"):
        if text(p).startswith("Workbook: Now do"): p.decompose()
    # callouts + GYR tables
    for t in wrap.find_all("table"):
        cells = t.find_all(["td", "th"]); rows = t.find_all("tr")
        t0 = text(cells[0]) if cells else ""
        if len(cells) == 1:
            m = re.match(r"(💛|📖|⚠️|💡|🌿)\s*(From (\w+)|[^:]+):\s*(.*)", t0)
            kind = "note"; label = ""; body = t0
            if m:
                label, body = m.group(2), m.group(4)
                kind = "companion" if m.group(3) in COMP else ("warn" if m.group(1) == "⚠️" else "note")
                icon = COMP.get(m.group(3), m.group(1))
            else: icon = "💡"
            a = BeautifulSoup("", "html.parser").new_tag("aside"); a["class"] = f"callout callout-{kind}"
            a.append(BeautifulSoup(f'<div class="callout-icon">{icon}</div><div><p class="callout-label">{label}</p><p>{body}</p></div>', "html.parser"))
            t.replace_with(a)
        else:
            if "GREEN" in t0 or "🟢" in t0: t["class"] = "gyr"
            w = BeautifulSoup('<div class="table-wrap"></div>', "html.parser").div
            t.replace_with(w); w.append(t)
    for h in wrap.find_all(re.compile("^h[1-6]$")):
        if not text(h): h.decompose()
    return wrap.decode_contents(), html_hero, wrap

def main(book_docx, wb_docx):
    with tempfile.TemporaryDirectory() as tmp:
        soup, _ = pandoc(book_docx, "b", tmp)
        secs = sections(soup)
        data = {"title": "Active & Graceful Aging", "subtitle": "Small steps. Steady strength. A kinder, more joyful way to grow older.", "author": "Sean Wong", "chapters": []}
        # cover = first image anywhere before chapter 1
        cover = soup.find("img")
        data["cover"] = webp(Path(tmp) / cover["src"], "book-cover")
        week = None
        for title, els in secs:
            if title.startswith("How This Book"):
                data["howItWorks"], _, _ = clean(els, tmp, "b")
                for e in list(els): pass
            elif title.startswith("A Gentle Safety"):
                data["safety"], _, _ = clean(els, tmp, "b")
            elif title.startswith("Your Gentle Week"):
                week, _, _ = clean(els, tmp, "b")
            elif title.startswith("A Closing Letter"):
                data["letter"], _, _ = clean(els, tmp, "b")
            elif title.startswith("Chapter"):
                m = re.match(r"Chapter (\d+) — (.*)", title)
                n = int(m.group(1))
                html, hero, w = clean(els, tmp, "b", hero=True)
                first = w.find("p")
                summary = text(first)[:170] if first else ""
                data["chapters"].append({"n": n, "title": m.group(2), "slug": f"{n:02d}-{slug(m.group(2))}", "image": hero[0] if hero else None, "imageCaption": hero[1] if hero else "", "summary": summary, "html": html, "workbookHtml": ""})
        data["chapters"][-1]["html"] += week or ""
        # workbook
        soup, _ = pandoc(wb_docx, "w", tmp)
        part = "pre"; wb_secs = []
        trackers = []
        cur = None
        for title, els in sections(soup):
            if title.startswith("PART ONE"): part = "one"; continue
            if title.startswith("PART TWO"): part = "two"; trackers += els; continue
            if part == "one" and title.startswith("Chapter"):
                n = int(re.match(r"Chapter (\d+)", title).group(1))
                body = [e for e in els]
                html, _, _ = clean(body, tmp, "w", hero=True)
                for c in data["chapters"]:
                    if c["n"] == n: c["workbookHtml"] = html
            elif part == "two": trackers += els
        data["trackersHtml"], _, _ = clean(trackers, tmp, "w")
        (ROOT / "src/content/book.json").write_text(json.dumps(data, ensure_ascii=False, indent=1))
        print("chapters", len(data["chapters"]), "with workbook", sum(1 for c in data["chapters"] if c["workbookHtml"]))

if __name__ == "__main__": main(*sys.argv[1:3])
