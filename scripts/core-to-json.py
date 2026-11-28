"""Turn the 3 core chapters (docs/05-content/core-0X-*.md) into src/content/core/*.json for the Boutique pages.
Internal sections (clinical-wording lists, idea scout, sources) and internal markers are left out of the page.
Run: python3 scripts/core-to-json.py   (needs: pip install markdown)"""
import json, re, markdown, pathlib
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
    return t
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
        html = markdown.markdown(clean(body), extensions=["tables"])
        sid = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:40]
        sections.append({"id": sid, "title": t, "html": html})
    data = {"slug": slug, "name": name, "question": q, "sections": sections}
    (ROOT / "src/content/core" / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False))
    out_index.append({"slug": slug, "name": name, "question": q, "parts": [s["title"] for s in sections]})
    print(slug, len(sections), [s["title"][:30] for s in sections])
(ROOT / "src/content/core/index.json").write_text(json.dumps(out_index, ensure_ascii=False))
