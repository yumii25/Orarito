/* Orarito awareness quiz (vanilla, works in the static demo too). Markup: src/app/[locale]/awareness/page.tsx */
(function () {
  var root = document.querySelector("[data-quiz]");
  if (!root || window.__oraQuiz) return; // JS flag, not a DOM attribute (the static demo snapshot keeps DOM attributes)
  window.__oraQuiz = true;
  var qs = Array.prototype.slice.call(root.querySelectorAll("[data-q]"));
  var bar = root.querySelector("[data-quiz-bar]");
  var count = root.querySelector("[data-quiz-count]");
  var prog = root.querySelector("[data-quiz-progress]");
  var result = root.querySelector("[data-quiz-result]");
  var score = 0, cur = -1;

  function show(i) {
    qs.forEach(function (q, k) { q.hidden = k !== i; });
    cur = i;
    prog.hidden = false;
    count.textContent = "Question " + (i + 1) + " of " + qs.length;
    bar.style.width = ((i + 1) / qs.length) * 100 + "%";
    qs[i].scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function finish() {
    qs.forEach(function (q) { q.hidden = true; });
    prog.hidden = true;
    result.hidden = false;
    result.querySelector("[data-score]").textContent = score;
    result.querySelectorAll("[data-level]").forEach(function (lv) {
      lv.hidden = !(score >= +lv.dataset.min && score <= +lv.dataset.max);
    });
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  root.querySelector("[data-quiz-start]").addEventListener("click", function () { show(0); });
  qs.forEach(function (q, i) {
    var opts = q.querySelectorAll("[data-opt]");
    opts.forEach(function (b) {
      b.addEventListener("click", function () {
        if (q.dataset.done) return;
        q.dataset.done = "1";
        var right = b.dataset.opt === q.dataset.correct;
        if (right) score++;
        opts.forEach(function (o) {
          o.disabled = true;
          if (o.dataset.opt === q.dataset.correct) o.classList.add("quiz-right");
          else if (o === b) o.classList.add("quiz-wrong");
        });
        var ans = q.querySelector("[data-answer]");
        ans.dataset.state = right ? "right" : "wrong";
        ans.querySelector("[data-verdict]").textContent = right ? "You knew it" : "Most people miss this one";
        ans.hidden = false;
        ans.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
    q.querySelector("[data-next]").addEventListener("click", function () {
      if (i + 1 < qs.length) show(i + 1); else finish();
    });
  });
  root.querySelector("[data-restart]").addEventListener("click", function () {
    score = 0; result.hidden = true;
    qs.forEach(function (q) {
      delete q.dataset.done;
      q.querySelector("[data-answer]").hidden = true; delete q.querySelector("[data-answer]").dataset.state;
      q.querySelectorAll("[data-opt]").forEach(function (o) { o.disabled = false; o.classList.remove("quiz-right", "quiz-wrong"); });
    });
    show(0);
  });
})();
