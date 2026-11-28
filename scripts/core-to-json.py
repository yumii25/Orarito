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
    # QA 28 Nov: no internal working notes on a public page
    t = re.sub(r"\s?\((proposal for her yes|her original question|host blocked|my split|CSV[^)]*|the CSV[^)]*|R0\d[^)]*|from the CSV[^)]*|as in file)\)", "", t)
    t = re.sub(r"\s?\bR0\d\s?§[\d.]+", "", t); t = re.sub(r"\s?BRAND-SOURCE\s?§[\d./ §]+", "", t)
    t = re.sub(r"\s?\[\d+\s?[A-Z]\]", "", t)
    t = re.sub(r"\**Sources?:\**:?\s*·\s*", "", t); t = re.sub(r",\s*(my split|CSV)\)", ")", t); t = re.sub(r"\s?\(NHS paraphrase of R0\d\)", "", t); t = re.sub(r"(?m)^\s*[-*]?\s*\**Sources?:?\**\s*·?\s*$", "", t)
    t = re.sub(r"[ \t]+([.,;:])(?=\s|$|\*|\|)", r"\1", t)                 # "found ." -> "found."
    t = re.sub(r"\s?\(R\d[^)]*\)", "", t); t = t.replace("market CSV row 77, ", "")
    t = t.replace("R02 proposes the modified Bass method", "We teach the modified Bass method").replace('Proposed name: "The Gum-Line Method". ', "")
    t = re.sub(r"\|\s*·\s*", "| ", t); t = re.sub(r"(?m)^(\s*[-*]\s*)·\s*", r"\1", t)   # stray "·" left where a citation was
    lines, out = t.split("\n"), []
    for ln in lines:                                                         # list right after a paragraph line: give it a blank line
        if re.match(r"\s*-\s", ln) and out and out[-1].strip() and not re.match(r"\s*([-*]|\d+\.)\s", out[-1]) and not out[-1].startswith("|"): out.append("")
        if not ln.startswith("|") and not re.match(r"\s*[-*]\s", ln): ln = re.sub(r"(?<=[a-z.)])\s+(If you\b)", r"\n\n\1", ln)   # two decisions in one line -> two lines
        out.append(ln)
    return "\n".join(out)

DROP = re.compile(r"(founder|Her line|Lines that are safe|Lines to avoid|her clinical wording|for the founder|IQ line|Copied exactly|file's own note|Structure idea taken|Gaps in the market file|could not be reached|this session|CSV rows|Notes on the file|^From: our market table|BRAND-SOURCE allows|proposed in R0|R0\d proposes|Mechanism per row|Head size is listed)", re.I)
CUT = re.compile(r"^(sources?|source|date checked|date|spec in file|status.*|file status|flag.*)$", re.I)
NUM = re.compile(r"^\s*(\d+[A-Za-z](\.\d+)?\.?|\d+\.\d+)\s+")
def polish(html, edit=False):
    soup = BeautifulSoup(html, "html.parser")
    if edit:                                                  # "The Edit" replaces the comparison table; the per-type answers fold away
        h = soup.find("h3"); t = soup.find("table")
        if h: h.decompose()
        if t: t.decompose()
        det = soup.new_tag("details", attrs={"class": "core-more"}); sm = soup.new_tag("summary"); sm.string = "The full answer for each type"
        det.append(sm)
        for el in list(soup.contents): det.append(el.extract())
        soup.append(det)
    for el in soup.find_all(["p", "li", "h3", "h4"]):
        if DROP.search(el.get_text()): el.decompose()
    for el in soup.find_all(["h3", "h4", "strong"]):          # sub-numbers (2b.1, 5A) did not match the page's sections
        if el.string and NUM.match(el.string): el.string.replace_with(NUM.sub("", el.string))
    for el in soup.find_all(["p", "li"]):
        for x in el.find_all(string=re.compile(r"\(from the CSV[^)]*\)")): x.replace_with(re.sub(r"\s?\(from the CSV[^)]*\)", "", x))
    for tbl in soup.find_all("table"):
        heads = [th.get_text(" ", strip=True) for th in tbl.find_all("th")]
        cut = [i for i, h in enumerate(heads) if CUT.match(h)]
        for tr in tbl.find_all("tr"):                         # internal columns (sources left empty, file status, date, flags)
            cells = tr.find_all(["th", "td"])
            for i in sorted(cut, reverse=True):
                if i < len(cells): cells[i].decompose()
        market = any("KWD" in h for h in heads)
        for td in tbl.find_all("td"):
            if td.get_text(strip=True) in ("—", "-", "", "not listed", "Not listed"): td["class"] = "dash"
        if market:                                            # long product lists fold away (phone length)
            n = len(tbl.find_all("tr")) - 1
            det = soup.new_tag("details", attrs={"class": "core-more"}); sm = soup.new_tag("summary"); sm.string = f"Show the {n} listings · checked 25 Nov 2026"
            tbl.wrap(det); det.insert(0, sm)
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
    for el in soup.find_all(["p", "li"]):                    # every "If you…, choose…, because…" line is a visible decision
        if re.match(r"If you\b", el.get_text(" ", strip=True)) and el.find_parent("table") is None: el["class"] = "takeaway"
    return str(soup)
KEYW = ["story", "difference", "kids", "risk", "mouthwash", "spot", "water flosser", "facts", "Combinations", "everyday", "compared", "problems", "helps", "braces",
        "market", "Brushes", "method", "families", "Chlorhexidine", "hero", "Dentist-only", "notices", "Decision"]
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
        html = polish(markdown.markdown(clean(body), extensions=["tables"]), edit=(slug == "toothpaste-fluoride" and t.startswith("The difference")))
        sid = re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:40]
        kw = next((w for w in KEYW if re.search(r"\b" + re.escape(w) + r"\b", t)), None)   # key word in another colour (her rule)
        title_rich = re.sub(r"\b" + re.escape(kw) + r"\b", "*" + kw + "*", t, count=1) if kw else t
        sections.append({"id": sid, "title": title_rich, "plain": t, "html": html, "edit": slug == "toothpaste-fluoride" and t.startswith("The difference")})
    data = {"slug": slug, "name": name, "question": q, "sections": sections}
    (ROOT / "src/content/core" / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False))
    out_index.append({"slug": slug, "name": name, "question": q, "parts": [s["plain"] for s in sections]})
    print(slug, len(sections), [s["title"][:30] for s in sections])
(ROOT / "src/content/core/index.json").write_text(json.dumps(out_index, ensure_ascii=False))
