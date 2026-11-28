"""Turn the 3 core chapters (docs/05-content/core-0X-*.md) into src/content/core/*.json for the Boutique pages.
Internal sections (clinical-wording lists, idea scout, sources) and internal markers are left out of the page.
Run: python3 scripts/core-to-json.py   (needs: pip install markdown)"""
import json, re, markdown, pathlib
from bs4 import BeautifulSoup
ROOT = pathlib.Path(__file__).resolve().parent.parent
CH = [
    ("toothpaste-fluoride", "core-01-toothpaste-fluoride-28nov.md", "Toothpaste & fluoride", "Which toothpaste is *yours*?"),
    ("between-teeth-brushes", "core-02-between-teeth-brushes-28nov.md", "Between the teeth & brushes", "Floss, a small brush or *water*?"),
    ("mouthwash", "core-03-mouthwash-28nov.md", "Mouthwash", "Which rinse, and *when*?"),
]
SKIP = re.compile(r"(CLINICAL WORDING|IDEA SCOUT|SOURCES|NEEDING HER|POINTS NEEDING)", re.I)
def clean(t):
    t = re.sub(r"\[(VERIFY|HER APPROVAL NEEDED|RESERVED)[^\]]*\]", "", t)
    t = re.sub(r"\s?\[(\d+[a-z]?)(\s*[,–-]\s*\d+[a-z]?)*\]", "", t)          # [12] [3,4] citation numbers
    t = re.sub(r"\s?\(Source[s]?:[^)]*\)", "", t)
    t = re.sub(r"\s?\[(FOUNDER|HER|SE|MW|S,)[^\]]*\]", "", t)            # internal review flags
    t = re.sub(r"\s?\[[A-Z]{1,4}\d*(\s[A-Z0-9]+)*(,\s*VERIFY)?\]", "", t)   # [R02 A6], [BRC 32 S]
    t = t.replace("****", "(source to confirm)")
    t = re.sub(r"`[^`]*(docs/|\.md|\.csv)[^`]*`", "our market table", t)   # never show raw file paths
    return t

DROP = re.compile(r"(founder|Her line|Lines that are safe|Lines to avoid|her clinical wording|for the founder)", re.I)
def polish(html):
    soup = BeautifulSoup(html, "html.parser")
    for el in soup.find_all(["p", "li", "h3", "h4"]):
        if DROP.search(el.get_text()): el.decompose()
    for tbl in soup.find_all("table"):                       # phones: each row becomes a stacked card
        heads = [th.get_text(" ", strip=True) for th in tbl.find_all("th")]
        for tr in tbl.find_all("tr"):
            for i, td in enumerate(tr.find_all("td")):
                if i < len(heads): td["data-label"] = heads[i]
        tbl["class"] = "core-table"
    for p in soup.find_all("p"):
        if p.get_text(strip=True).lower().startswith("takeaway"): p["class"] = "takeaway"
    for li in soup.find_all("li"):
        if li.get_text(strip=True).lower().startswith("takeaway"): li["class"] = "takeaway"
    return str(soup)
out_index = []
for slug, fname, name, q in CH:
    md = (ROOT / "docs/05-content" / fname).read_text()
    parts = re.split(r"(?m)^## ", md)
    sections = []
    for p in parts[1:]:
        title, _, body = p.partition("\n")
        if SKIP.search(title): continue
        t = re.sub(r"^PART\s+\d+\s*·\s*", "", title).strip()
        t = re.sub(r"\s*\(.*?\)\s*$", "", t)
        ws = t.split(" ")
        KEEP = {"NHS", "ADA", "UK", "CPC", "HA", "WHO", "EFP"}
        ws = [w if w.strip(":,()") in KEEP else (w.lower() if w.isupper() else w) for w in ws]
        t = " ".join(ws); t = t[:1].upper() + t[1:]
        html = polish(markdown.markdown(clean(body), extensions=["tables"]))
        sid = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:40]
        sections.append({"id": sid, "title": t, "html": html})
    data = {"slug": slug, "name": name, "question": q, "sections": sections}
    (ROOT / "src/content/core" / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False))
    out_index.append({"slug": slug, "name": name, "question": q, "parts": [s["title"] for s in sections]})
    print(slug, len(sections), [s["title"][:30] for s in sections])
(ROOT / "src/content/core/index.json").write_text(json.dumps(out_index, ensure_ascii=False))
