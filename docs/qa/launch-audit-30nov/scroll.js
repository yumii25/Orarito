// Scroll test on the LIVE site: per page, per viewport, on a throttled network.
// Records for every photo: when it entered the screen and when it was fully visible (loaded + opacity 1).
const { chromium } = require("playwright");
const fs = require("fs");
const [user, pass] = fs.readFileSync("/tmp/claude-0/.cred", "utf8").split(":");
const BASE = "https://www.orarito.app";
const PAGES = (process.env.PAGES || "/en/,/en/p/about/,/en/rituals/,/en/rituals/toothpaste/,/en/daily-ritual/,/en/guide/,/en/boutique/,/en/boutique/toothpaste-fluoride/,/en/health/,/en/health/bleeding-gums/").split(",");
const VIEWS = { phone: { width: 390, height: 844, mobile: true }, desktop: { width: 1440, height: 900, mobile: false } };
const RECORD = process.env.RECORD || ""; // comma list of pages to record on phone

(async () => {
  const browser = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } });
  const out = {};
  for (const [vname, v] of Object.entries(VIEWS)) {
    for (const p of PAGES) {
      const rec = vname === "phone" && RECORD.split(",").includes(p);
      const ctx = await browser.newContext({
        viewport: { width: v.width, height: v.height }, isMobile: v.mobile, hasTouch: v.mobile, deviceScaleFactor: 1,
        httpCredentials: { username: user, password: pass },
        ...(rec ? { recordVideo: { dir: "/tmp/claude-0/qa/video/", size: { width: 390, height: 844 } } } : {}),
      });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send("Network.enable");
      // Fast 4G-ish (Lighthouse mobile): 150 ms RTT, 1.6 Mbps down; CPU 4x slower on phone
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
      if (v.mobile) await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      const errors = [], failed = [];
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
      page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).slice(0, 200)));
      page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("favicon")) failed.push(r.status() + " " + r.url().replace(BASE, "")); });
      page.on("requestfailed", (r) => failed.push("FAILED " + r.url().replace(BASE, "") + " " + (r.failure() || {}).errorText));
      await page.addInitScript(() => {
        window.__cls = 0; window.__track = new Map(); window.__t0 = performance.now();
        new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true });
        const tick = () => {
          const vh = innerHeight, now = performance.now();
          document.querySelectorAll("main img, main video, main [data-bg]").forEach((el) => {
            const r = el.getBoundingClientRect();
            const inView = r.bottom > 0 && r.top < vh && r.width > 0 && r.height > 0;
            let rec = window.__track.get(el);
            if (!rec) { rec = { id: el.currentSrc || el.getAttribute("src") || el.getAttribute("data-bg") || el.poster || "", enter: null, ready: null }; window.__track.set(el, rec); }
            if (inView && rec.enter === null) rec.enter = now;
            if (rec.enter !== null && rec.ready === null) {
              let loaded = el.tagName === "IMG" ? el.complete && el.naturalWidth > 0 : el.tagName === "VIDEO" ? el.readyState >= 2 : el.hasAttribute("data-bg-on");
              let op = 1, n = el; while (n && n !== document.body) { const s = getComputedStyle(n); op *= parseFloat(s.opacity); n = n.parentElement; }
              if (loaded && op > 0.98) rec.ready = now;
            }
          });
          requestAnimationFrame(tick);
        };
        addEventListener("DOMContentLoaded", () => requestAnimationFrame(tick));
      });
      const t0 = Date.now();
      let status = 0;
      try { const r = await page.goto(BASE + p, { waitUntil: "load", timeout: 90000 }); status = r.status(); } catch (e) { errors.push("GOTO " + e.message.slice(0, 120)); }
      const loadMs = Date.now() - t0;
      await page.waitForTimeout(1500);
      // scroll like a person: 1 screen every 1.6 s
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += Math.round(v.height * 0.8)) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(1600); }
      await page.waitForTimeout(3000);
      const data = await page.evaluate(() => {
        const photos = [...window.__track.values()].filter((r) => r.enter !== null).map((r) => ({ src: decodeURIComponent((r.id.match(/url=([^&]+)/) || [, r.id])[1]).replace(/^.*\/(img|video)\//, ""), wait: r.ready === null ? -1 : Math.round(r.ready - r.enter) }));
        const anims = {};
        document.getAnimations().forEach((a) => { const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : {}; const k = (a.animationName || a.constructor.name) + " " + t.duration + "ms"; anims[k] = (anims[k] || 0) + 1; });
        const noSize = [...document.querySelectorAll("main img")].filter((i) => !i.getAttribute("width") && !i.hasAttribute("data-nimg") && !/aspect-/.test(i.className)).map((i) => i.getAttribute("src"));
        const fx = document.querySelectorAll(".fx").length, sr = document.querySelectorAll("[data-sr]").length;
        const double = document.querySelectorAll(".fx [data-sr], [data-sr] .fx, [data-sr] [data-sr]").length;
        const stillHidden = [...document.querySelectorAll(".fx:not(.fx-in), [data-sr='0']")].filter((e) => e.getBoundingClientRect().height > 0).length;
        const vids = [...document.querySelectorAll("video")].map((x) => ({ src: (x.currentSrc || "").split("/").pop(), paused: x.paused, autoplay: x.autoplay, muted: x.muted, inline: x.playsInline }));
        const tab = document.querySelector("nav[aria-label*='ab'], nav.fixed, [class*='tabbar'], nav[class*='bottom']");
        return { photos, anims, noSize, fx, sr, double, stillHidden, vids, cls: +window.__cls.toFixed(3), fonts: document.fonts.status, height: document.documentElement.scrollHeight, tab: tab ? getComputedStyle(tab).display + " " + Math.round(tab.getBoundingClientRect().bottom) : "none" };
      });
      out[vname + " " + p] = { status, loadMs, errors: [...new Set(errors)], failed: [...new Set(failed)], ...data };
      console.log(vname, p, status, loadMs + "ms", "photos", data.photos.length, "late>1.5s", data.photos.filter((x) => x.wait > 1500 || x.wait < 0).length);
      await ctx.close();
    }
  }
  fs.writeFileSync("/tmp/claude-0/qa/scroll.json", JSON.stringify(out, null, 1));
  await browser.close();
})();
