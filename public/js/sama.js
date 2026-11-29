/* SAMA interactions in plain JS (one source for the site and the static demo).
   - [data-exp]: "The SAMA Experience" carousel (SAMA-motion-instructions §4, measured): ONE slide at a time,
     a new slide every 2.5 s (2 s hold + 0.5 s slide), loops forever, pauses on hover/touch, side arrows + dots.
   - [data-acc]: accordion (§7, measured): height slide ~0.45 s with a soft ease, the arrow turns. */
(function () {
  function initExp(root) {
    if (root.dataset.init) return; root.dataset.init = "1";
    var track = root.querySelector("[data-exp-track]"), slides = track.children, n = slides.length, i = 0, paused = false;
    var dots = root.querySelectorAll("[data-exp-dot]");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function go(k) {
      i = (k + n) % n;
      track.style.transform = "translateX(" + (-100 * i) + "%)";
      for (var d = 0; d < dots.length; d++) dots[d].setAttribute("aria-current", d === i ? "true" : "false");
      for (var s = 0; s < n; s++) slides[s].setAttribute("aria-hidden", s === i ? "false" : "true");
    }
    root.querySelector("[data-exp-prev]").addEventListener("click", function () { go(i - 1); });
    root.querySelector("[data-exp-next]").addEventListener("click", function () { go(i + 1); });
    for (var d = 0; d < dots.length; d++) (function (k) { dots[k].addEventListener("click", function () { go(k); }); })(d);
    function hold(v) { paused = v; root.classList.toggle("exp-paused", v); } // the dot fill pauses with the slider (motion plan §B8)
    root.addEventListener("mouseenter", function () { hold(true); });
    root.addEventListener("mouseleave", function () { hold(false); });
    root.addEventListener("touchstart", function () { hold(true); }, { passive: true });
    root.addEventListener("touchend", function () { setTimeout(function () { hold(false); }, 1500); });
    root.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); });
    go(0);
    if (!reduce) setInterval(function () { if (!paused && !document.hidden) go(i + 1); }, 2500);
  }
  function initAcc(btn) {
    if (btn.dataset.init) return; btn.dataset.init = "1";
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }
  // Motion plan 29 Nov (visual director): [data-io] elements get .io-in once on screen (threshold .15); CSS does the rest.
  // QA 29 Nov: an element that starts fully clipped (clip-path / scaleX(0)) never "intersects" in Chrome, so it is watched
  // through its parent (same place on the page) and the class goes on the element itself.
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { (e.target.__ioT || [e.target]).forEach(function (t) { t.classList.add("io-in"); }); io.unobserve(e.target); } }); }, { threshold: 0.15 }) : null;
  var HIDDEN = ".num-curtain, .num-line, .sig-write";
  function initIo(el) {
    if (el.__io) return; el.__io = 1;
    if (!io || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("io-in"); return; }
    var w = el.matches(HIDDEN) && el.parentElement ? el.parentElement : el;
    if (w !== el) { w.__ioT = (w.__ioT || []).concat(el); }
    io.observe(w);
  }
  function run() {
    document.querySelectorAll("[data-io]").forEach(initIo);
    document.querySelectorAll("[data-exp]").forEach(initExp);
    document.querySelectorAll("[data-acc]").forEach(initAcc);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
})();
