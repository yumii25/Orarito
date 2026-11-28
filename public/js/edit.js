/* "The Edit": shop-by-concern toothpaste shelf. Remembers her concern and her saved cards (this device only). */
(function () {
  if (window.__edit) return; window.__edit = 1;
  function init(root) {
    var chips = root.querySelectorAll(".edit-chip"), shelf = root.querySelector("[data-edit-shelf]"),
        text = root.querySelector("[data-edit-text]"), all = root.querySelector("[data-edit-all]"), showAll = false, cur = null;
    var cards = {}; shelf.querySelectorAll(".edit-card").forEach(function (c) { cards[c.dataset.id] = c; });
    var ids = Object.keys(cards);
    function render() {
      var show = cur.dataset.show.split(","), order = show.concat(ids.filter(function (x) { return show.indexOf(x) < 0; }));
      order.forEach(function (id, k) {
        var c = cards[id], vis = showAll || show.indexOf(id) > -1;
        shelf.appendChild(c); c.hidden = !vis;
        c.classList.remove("c-sage", "c-stone", "edit-muted", "edit-dim");
        c.classList.add(c.dataset.notrec ? "edit-muted" : k === 0 ? "c-sage" : "c-stone");
        if (k >= show.length) c.classList.add("edit-dim");
        var pick = c.querySelector(".edit-pick"); pick.textContent = k === 0 ? "YOUR PICK" : "";
      });
      text.textContent = cur.dataset.line;
      all.textContent = showAll ? "Show only my edit" : "See all " + ids.length + " types";
      all.setAttribute("aria-expanded", showAll ? "true" : "false");
    }
    function choose(chip) {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      cur = chip; try { localStorage.setItem("orarito-concern", chip.dataset.c); } catch (e) {}
      root.classList.remove("edit-anim"); void root.offsetWidth; root.classList.add("edit-anim"); render();
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { choose(c); }); });
    all.addEventListener("click", function () { showAll = !showAll; render(); });
    var saved = []; try { saved = JSON.parse(localStorage.getItem("orarito-routine") || "[]"); } catch (e) {}
    root.querySelectorAll("[data-save]").forEach(function (b) {
      function paint() { var on = saved.indexOf(b.dataset.save) > -1; b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "Saved to my routine ✓" : "Save to my routine"; }
      b.addEventListener("click", function () {
        var i = saved.indexOf(b.dataset.save); if (i > -1) saved.splice(i, 1); else saved.push(b.dataset.save);
        try { localStorage.setItem("orarito-routine", JSON.stringify(saved)); } catch (e) {} paint();
      }); paint();
    });
    var keep = null; try { keep = localStorage.getItem("orarito-concern"); } catch (e) {}
    cur = root.querySelector('.edit-chip[data-c="' + keep + '"]') || chips[0]; choose(cur);
  }
  function run() { document.querySelectorAll("[data-edit]").forEach(function (r) { if (!r.__on) { r.__on = 1; init(r); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
