// Site snapshot: catches changes nobody asked for (her order 30 Nov: "every new info breaks other things").
// Records, for every English page reachable from /en: the visible words, the photos/videos (+alt) and the section order.
//   node scripts/qa/site-snapshot.js --save   → writes docs/qa/site-snapshot/*.txt (the approved baseline)
//   node scripts/qa/site-snapshot.js --check  → lists every page that differs from the baseline, with the changed lines
// Needs the site running locally: npx next build && npx next start -p 3401   (BASE env to change the address)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const BASE = process.env.BASE || "http://localhost:3401";
const DIR = path.join(__dirname, "../../docs/qa/site-snapshot");
const mode = process.argv[2] || "--check";
const fileFor = (p) => path.join(DIR, (p.replace(/^\//, "").replace(/\//g, "__") || "root") + ".txt");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const seen = new Set(), queue = ["/en"], out = {};
  while (queue.length) {
    const p = queue.shift();
    if (seen.has(p)) continue; seen.add(p);
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    const data = await page.evaluate(() => {
      const links = [...document.querySelectorAll("a[href^='/en']")].map(a => a.getAttribute("href").split("#")[0].split("?")[0].replace(/\/$/, ""));
      const media = [...document.querySelectorAll("img,video,source")].map(m => {
        const s = m.getAttribute("src") || m.getAttribute("poster") || "";
        const real = decodeURIComponent((s.match(/url=([^&]+)/) || [, s])[1]);
        return `${m.tagName.toLowerCase()} ${real}${m.alt ? " | alt: " + m.alt : ""}`;
      }).filter(l => !/ $/.test(l));
      const sections = [...document.querySelectorAll("main section, main > div > section")].map(s => (s.className || "").toString().split(" ").slice(0, 3).join("."));
      // text nodes, not innerText: innerText changes with layout/animation timing and gave false alarms
      const root = document.querySelector("main") || document.body, tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), text = [];
      for (let n; (n = tw.nextNode());) { const p = n.parentElement; if (p && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) continue; const t = n.textContent.replace(/\s+/g, " ").trim(); if (t) text.push(t); }
      return { links, media, sections, text };
    });
    data.links.forEach(l => { if (l && !seen.has(l) && !l.startsWith("/en/go/")) queue.push(l); });
    out[p] = ["# " + p, "## SECTIONS", ...data.sections, "## MEDIA", ...[...new Set(data.media)], "## WORDS", ...data.text].join("\n") + "\n";
  }
  await browser.close();
  if (mode === "--save") {
    fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
    for (const [p, t] of Object.entries(out)) fs.writeFileSync(fileFor(p), t);
    console.log(`Saved ${Object.keys(out).length} pages to docs/qa/site-snapshot/`);
    return;
  }
  let changed = 0;
  const known = fs.existsSync(DIR) ? fs.readdirSync(DIR) : [];
  for (const [p, t] of Object.entries(out)) {
    const f = fileFor(p);
    if (!fs.existsSync(f)) { console.log(`NEW PAGE: ${p}`); changed++; continue; }
    const old = fs.readFileSync(f, "utf8").split("\n"), now = t.split("\n");
    if (old.join("\n") === now.join("\n")) continue;
    changed++;
    const gone = old.filter(l => !now.includes(l)), added = now.filter(l => !old.includes(l));
    console.log(`\nCHANGED: ${p}`);
    gone.slice(0, 8).forEach(l => console.log("  - " + l)); added.slice(0, 8).forEach(l => console.log("  + " + l));
    if (gone.length > 8 || added.length > 8) console.log(`  … ${gone.length} lines gone, ${added.length} lines added`);
  }
  for (const f of known) if (!Object.keys(out).some(p => fileFor(p).endsWith(f))) { console.log(`PAGE GONE: ${f}`); changed++; }
  console.log(changed ? `\n${changed} page(s) differ from the approved baseline.` : "No change: every page matches the baseline.");
})();
