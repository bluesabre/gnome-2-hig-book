#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Sean Davis
"""Check the Hugo build in public/ against the archived pages in original/.

Usage: python3 tools/verify.py [original_dir] [public_dir]

  urls     every original page and asset is served at the same path
  text     each page's book text is unchanged (navigation excluded)
  markup   the same inline DocBook classes, links and images, in order
  links    every internal link resolves, fragment included
  nav      prev/next follow the book order; no page links to itself

Exits non-zero on any failure.
"""

import collections
import re
import sys
from pathlib import Path
from urllib.parse import urldefrag, urlparse

from bs4 import BeautifulSoup

ORIG = Path(sys.argv[1] if len(sys.argv) > 1 else "original")
PUB = Path(sys.argv[2] if len(sys.argv) > 2 else "public")
STATIC = Path("static")

NAV_CLASSES = ("linktrail", "autotoc", "navbar", "docbook-legal-stuff", "sidebar")
SPECIAL_SPACES = "\u00a0\u2002\u2003"
# Added to every <title> but the home page's, unless the result would be longer
# than TITLE_MAX (params.titleSuffix and params.titleMaxLength in hugo.toml).
TITLE_SUFFIX = " - GNOME HIG 2.2.1"
TITLE_MAX = 70
BLOCKS = ["address", "blockquote", "dd", "div", "dl", "dt", "h1", "h2", "h3", "h4",
          "li", "ol", "p", "pre", "table", "td", "th", "tr", "ul"]

failures = collections.defaultdict(list)


def fail(check, msg):
    failures[check].append(msg)


def soup(path):
    return BeautifulSoup(path.read_text(encoding="utf-8"), "lxml")


def book_text_root(doc, new):
    """The element holding the page's book text, navigation removed."""
    root = doc.find("main", class_="content") if new else doc.find("div", class_="content")
    root = BeautifulSoup(str(root), "lxml")
    for cls in NAV_CLASSES:
        for el in root.find_all(class_=cls):
            el.decompose()
    for el in root.find_all("details"):
        el.decompose()
    # Block boundaries separate words even where the HTML has no whitespace
    # between the tags (Hugo's minifier removes it).
    for el in root.find_all(BLOCKS):
        el.insert_before(" ")
        el.insert_after(" ")
    return root


def norm(text):
    return re.sub(r"\s+", " ", text).strip()


def inline_classes(root):
    """DocBook inline markup in document order. Emphasis may be a span or
    Markdown's <em>/<strong>, so all italic and bold runs are compared as such."""
    keep = []
    for el in root.find_all(["span", "em", "strong"]):
        cls = " ".join(el.get("class", []))
        style = re.sub(r"\s", "", el.get("style", "")).rstrip(";")
        if el.name == "em" or cls == "emphasis" or (not cls and style == "font-style:italic"):
            keep.append("italic")
        elif el.name == "strong" or cls == "emphasis emphasis-bold":
            keep.append("bold")
        elif cls and cls not in ("title", "label", "para"):
            keep.append(cls)
    return keep


def links(root):
    return [a["href"] for a in root.find_all("a", href=True)]


def images(root):
    return [(i["src"], i.get("width")) for i in root.find_all("img")]


def main():
    orig_pages = sorted(p.name for p in ORIG.glob("*.html"))

    # urls ------------------------------------------------------------------
    for name in orig_pages:
        if not (PUB / name).is_file():
            fail("urls", f"missing page {name}")
    for asset in STATIC.rglob("*"):
        if asset.is_file() and not (PUB / asset.relative_to(STATIC)).is_file():
            fail("urls", f"missing asset {asset.relative_to(STATIC)}")

    ids = {}
    for page in PUB.glob("*.html"):
        d = soup(page)
        ids[page.name] = {el["id"] for el in d.find_all(id=True)} | \
                         {el["name"] for el in d.find_all("a", attrs={"name": True})}

    import json
    order = [k + ".html" for k in json.loads(Path("data/toc.json").read_text())["order"]]

    for name in orig_pages:
        o = soup(ORIG / name)
        if not (PUB / name).is_file():
            continue
        n = soup(PUB / name)
        orig_root = book_text_root(o, new=False)
        new_root = book_text_root(n, new=True)

        # text --------------------------------------------------------------
        ot, nt = norm(orig_root.get_text()), norm(new_root.get_text())
        if ot != nt:
            i = next((k for k in range(min(len(ot), len(nt))) if ot[k] != nt[k]),
                     min(len(ot), len(nt)))
            fail("text", f"{name}: differs at {i}:\n      orig …{ot[max(0, i-60):i+60]!r}\n"
                         f"      new  …{nt[max(0, i-60):i+60]!r}")
        for ch in SPECIAL_SPACES:
            a, b = orig_root.get_text().count(ch), new_root.get_text().count(ch)
            if a != b:
                fail("text", f"{name}: U+{ord(ch):04X} count {a} -> {b}")
        want = o.title.get_text().strip()
        if name != "index.html" and len(want + TITLE_SUFFIX) <= TITLE_MAX:
            want += TITLE_SUFFIX
        if want != n.title.get_text().strip():
            fail("text", f"{name}: <title> {o.title.get_text()!r} -> {n.title.get_text()!r}")

        # markup ------------------------------------------------------------
        if inline_classes(orig_root) != inline_classes(new_root):
            a, b = collections.Counter(inline_classes(orig_root)), collections.Counter(inline_classes(new_root))
            fail("markup", f"{name}: inline classes differ: -{dict(a - b)} +{dict(b - a)}")
        if links(orig_root) != links(new_root):
            a, b = links(orig_root), links(new_root)
            fail("markup", f"{name}: links differ: -{sorted(set(a) - set(b))} "
                           f"+{sorted(set(b) - set(a))} ({len(a)} vs {len(b)})")
        if images(orig_root) != images(new_root):
            fail("markup", f"{name}: images differ: {images(orig_root)[:3]} vs {images(new_root)[:3]}")

        # links -------------------------------------------------------------
        for a in n.find_all("a", href=True):
            href = a["href"]
            u = urlparse(href)
            if u.scheme or href.startswith("//"):
                continue
            path, frag = urldefrag(href)
            target = path or name
            if target not in ids:
                fail("links", f"{name}: {href} -> no such page")
            elif frag and frag not in ids[target]:
                fail("links", f"{name}: {href} -> no #{frag}")
        for el in n.select("link[href], img[src], script[src]"):
            ref = el.get("href") or el.get("src")
            if urlparse(ref).scheme:
                continue
            p = ref.split("#")[0].lstrip("/")
            p = re.sub(r"^gnome-2-hig-book/", "", p)
            if p and not (PUB / p).is_file():
                fail("links", f"{name}: {ref} -> missing file")

        # nav ---------------------------------------------------------------
        i = order.index(name)
        want_prev = order[i - 1] if i > 0 else None
        want_next = order[i + 1] if i + 1 < len(order) else None
        nb = n.find("div", class_="navbar")
        got_prev = nb.find("a", class_="navbar-prev")
        got_next = nb.find("a", class_="navbar-next")
        if (got_prev["href"] if got_prev else None) != want_prev:
            fail("nav", f"{name}: prev {got_prev and got_prev['href']} != {want_prev}")
        if (got_next["href"] if got_next else None) != want_next:
            fail("nav", f"{name}: next {got_next and got_next['href']} != {want_next}")
        for a in (got_prev, got_next):
            if a is not None and not a.get_text().strip():
                fail("nav", f"{name}: empty prev/next link text")
        for a in n.select("div.sidebar a, div.navbar a, ul.linktrail a"):
            if a["href"] == name:
                fail("nav", f"{name}: navigation links to itself")

    checks = ["urls", "text", "markup", "links", "nav"]
    for c in checks:
        status = "ok" if not failures[c] else f"FAIL ({len(failures[c])})"
        print(f"{c:7} {status}")
        for m in failures[c][:15]:
            print("   ", m)
        if len(failures[c]) > 15:
            print(f"    … {len(failures[c]) - 15} more")
    print(f"{len(orig_pages)} pages checked")
    sys.exit(1 if any(failures.values()) else 0)


if __name__ == "__main__":
    main()
