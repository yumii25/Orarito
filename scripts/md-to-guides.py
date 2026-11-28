"""Convert the approved copy docs into JSON the site renders (one source: the markdown).
ritual-pages-VOGUE-v1-28nov.md -> src/content/ritual-guides.json
oral-lab-*-article-*.md        -> src/content/lab-articles.json
Citation markers like [12] and editorial notes in brackets are stripped from display text."""
import json, re, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C = os.path.join(ROOT, "docs/05-content")

def clean(s):
    s = re.sub(r"\s*\[(\d+[a-z]?)(\]\[\d+[a-z]?)*\]", "", s)          # [12] [9][10]
    s = re.sub(r"\s*\[\d+(,\s*\d+)*\]", "", s)
    s = re.sub(r"\s*\((?:[^()]*?(?:evidence file|routine file|§|\[\d|trial regimen|UK strong)[^()]*)\)", "", s)
    s = re.sub(r"\s*\*\(\d+ words\)\*", "", s)
    return s.strip()

def ital(s):  # keep *x* for the renderer; strip **
    return s.replace("**", "")

# ---------- ritual pages ----------
def ritual():
    md = open(os.path.join(C, "ritual-pages-VOGUE-v1-28nov.md")).read()
    pages = []
    for part in re.split(r"\n## (?=\d+ · )", md)[1:]:
        lines = part.split("\n")
        p = {"name": lines[0].split("·", 1)[1].strip(), "routine": [], "blocks": [], "extras": [], "compare": None, "myths": [], "tonight": "", "when": [], "method": []}
        for l in lines:
            m = re.match(r"- \*\*(Slug|Tab label|Title|Dek):\*\* (.*)", l)
            if m:
                k = {"Slug": "slug", "Tab label": "tab", "Title": "title", "Dek": "dek"}[m.group(1)]
                p[k] = m.group(2).strip("`")
        secs = re.split(r"\n### ", part)[1:]
        for s in secs:
            h, *body = s.split("\n")
            body = [b for b in body if b.strip() and b.strip() != "---"]
            if h == "The routine":
                p["routine"] = [clean(re.sub(r"^\d+\.\s*", "", b)) for b in body if re.match(r"\d+\.", b)]
            elif re.match(r"\d\d$", h):
                blk = {"q": "", "title": "", "body": [], "strength": "", "np": "", "source": ""}
                for b in body:
                    if b.startswith('*"') or (b.startswith("*") and not b.startswith("**")):
                        blk["q"] = b.strip("*").strip('"')
                    elif b.startswith("**Strength:**"): blk["strength"] = clean(b.split("**", 2)[2])
                    elif b.startswith("**Not proven"): blk["np"] = clean(b.split("**", 2)[2].lstrip(" :"))
                    elif b.startswith("**Source:**"): blk["source"] = clean(b.split("**", 2)[2])
                    elif b.startswith("**") and not blk["title"]: blk["title"] = b.strip("*").replace("**", "")
                    else: blk["body"].append(clean(b))
                p["blocks"].append(blk)
            elif h == "Compare":
                rows = [r for r in body if r.startswith("|") and not re.match(r"\|\s*-", r)]
                cells = [[clean(c.strip()) for c in r.strip("|").split("|")] for r in rows]
                p["compare"] = {"head": cells[0], "rows": cells[1:]}
            elif h == "Myths":
                for b in body:
                    m = re.match(r"- \*\*Myth:\*\* (.*?) → \*\*What we know:\*\* (.*)", b)
                    if m: p["myths"].append({"myth": clean(m.group(1)).strip('"“”'), "know": clean(m.group(2))})
            elif h == "Tonight":
                p["tonight"] = clean(" ".join(body))
            elif h.startswith("When to see"):
                for b in body:
                    m = re.match(r"- \*\*(.*?):\*\* (.*)", b)
                    if m: p["when"].append({"level": m.group(1), "text": clean(m.group(2))})
            elif h.startswith("The Gum-Line Method"):
                p["method"] = [{"name": re.match(r"\d+\. \*\*(.*?)\.\*\*", b).group(1), "text": clean(re.sub(r"\d+\. \*\*.*?\*\*\s*", "", b))} for b in body if re.match(r"\d+\. \*\*", b)]
            else:
                items = [clean(re.sub(r"^(\d+\.|-)\s*", "", b)).replace("**", "") for b in body if not b.startswith("Video label") and not b.startswith("Button")]
                p["extras"].append({"heading": re.sub(r"\s*\(.*?\)", "", h), "items": items})
        pages.append(p)
    return pages

# ---------- lab articles ----------
def article(fname, slug):
    md = open(os.path.join(C, fname)).read()
    a = {"slug": slug, "door": {}, "explainer": "", "blocks": [], "tonightTitle": "", "tonight": [], "tonightNote": "", "when": []}
    door = re.search(r"## Door card.*?\n(.*?)\n---", md, re.S).group(1)
    pick = re.search(r"\*\*Option ([A-C])[^\n]*PICK", door) or re.search(r"HER PICK[^\n]*Option ([A-C])", door)
    if pick:
        o = re.search(r"\*\*Option " + pick.group(1) + r"[^\n]*\n(.*?)(?=\n\*\*Option|\Z)", door, re.S).group(1)
        door = o
    t = re.search(r"Title: (.*)", door); d = re.search(r"Dek: (.*)", door)
    a["door"] = {"title": clean(t.group(1)) if t else "", "dek": clean(d.group(1)) if d else ""}
    ex = re.search(r"## (?:What GLP-1 is|Explainer)[^\n]*\n(.*?)\n---", md, re.S)
    if ex: a["explainer"] = clean(" ".join(l for l in ex.group(1).split("\n") if l.strip() and not l.startswith("-") and not l.startswith("*(")))
    for blk in re.findall(r"## Block \d+ · ([^\n]*)\n(.*?)(?=\n---|\Z)", md, re.S):
        name, body = blk
        b = {"name": name.strip(), "q": "", "title": "", "body": [], "bigs": [], "strength": "", "np": "", "bridge": ""}
        for l in body.split("\n"):
            s = l.strip()
            if not s or re.match(r"\*\(\d+ words\)\*", s): continue
            if s.startswith("*") and not s.startswith("**") and not b["q"]: b["q"] = s.strip("*")
            elif s.startswith("**") and not b["title"] and not s.startswith("**Big"): b["title"] = s.strip("*").replace("**", "")
            elif s.startswith("(If this line") or s.startswith("(If "): continue
            elif s.startswith("- **Big number:") or s.startswith("- **The name"):
                m = re.match(r"- \*\*(?:Big number|The name[^:]*): (.*?)\*\*\s*(.*)", s)
                if m and "none" not in m.group(1).lower(): b["bigs"].append({"big": clean(m.group(1)), "text": clean(m.group(2))})
            elif s.startswith("- Big number:") : continue
            elif re.match(r"- (\*\*)?Strength", s): b["strength"] = clean(re.sub(r"- (\*\*)?Strength:?(\*\*)?:?", "", s))
            elif re.match(r"- (\*\*)?Not proven", s): b["np"] = clean(re.sub(r"- (\*\*)?Not proven:?(\*\*)?:?", "", s))
            elif s.startswith("> Bridge"): b["bridge"] = clean(re.sub(r"^> Bridge[^:]*:", "", s))
            elif s.startswith(">"): continue
            elif re.match(r"(Strength|Source)[^:]*:", s) and len(s) < 60: continue
            elif s.startswith("- "): continue
            else: b["body"].append(clean(s))
        if b["strength"].lower().startswith("n/a"): b["strength"] = ""
        a["blocks"].append(b)
    tn = re.search(r"\n## Tonight[^\n]*\n(.*?)(?=\n## |\Z)", md, re.S)
    if tn:
        tt = tn.group(1)
        m = re.search(r"\*\*(.*?\*.*?\*.*?)\*\*", tt); a["tonightTitle"] = m.group(1).replace("**", "") if m else "Tonight"
        a["tonight"] = [{"name": clean(re.match(r"\d+\. \*\*(.*?)\*\*", l).group(1)), "text": clean(re.sub(r"\d+\. \*\*.*?\*\*\s*", "", l))} for l in tt.split("\n") if re.match(r"\d+\. \*\*", l)]
        n = re.search(r"Line under the steps: (.*)", tt); a["tonightNote"] = clean(n.group(1)) if n else ""
    wh = re.search(r"\n## When to[^\n]*\n(.*?)(?=\n## |\n---|\Z)", md, re.S)
    if wh:
        for l in wh.group(1).split("\n"):
            m = re.match(r"- \*\*(.*?):?\*\*:? (.*)", l)
            if m: a["when"].append({"level": m.group(1).rstrip(":"), "text": clean(m.group(2))})
    return a

if __name__ == "__main__":
    json.dump(ritual(), open(os.path.join(ROOT, "src/content/ritual-guides.json"), "w"), indent=1, ensure_ascii=False)
    arts = []
    for f, slug in [("oral-lab-sensitivity-article-v1-28nov.md", "sensitivity"), ("oral-lab-glp1-article-v2-28nov.md", "glp1-weight-loss-and-your-mouth"), ("oral-lab-glp1-article-v1-28nov.md", "glp1-weight-loss-and-your-mouth")]:
        if os.path.exists(os.path.join(C, f)) and slug not in [x["slug"] for x in arts]:
            arts.append(article(f, slug))
    json.dump(arts, open(os.path.join(ROOT, "src/content/lab-articles.json"), "w"), indent=1, ensure_ascii=False)
    print("ritual", len(ritual()), "articles", [x["slug"] for x in arts])
