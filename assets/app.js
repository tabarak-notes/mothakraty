(function () {
  var cfg = window.SITE || {};
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }

  document.querySelectorAll("[data-price-note]").forEach(function (el) {
    el.textContent = ar(cfg.price_note) + " " + (cfg.currency || "ج.م");
  });
  document.querySelectorAll("[data-price-bundle]").forEach(function (el) {
    el.textContent = ar(cfg.price_bundle) + " " + (cfg.currency || "ج.م");
  });

  var grid = document.getElementById("grid");
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var input = document.getElementById("q");
  var empty = document.getElementById("empty");
  var countEl = document.getElementById("shown");
  var activeGrade = "all";

  function apply() {
    var q = (input && input.value || "").trim();
    var shown = 0;
    cards.forEach(function (c) {
      var okGrade = activeGrade === "all" || c.dataset.grade === activeGrade;
      var okText = !q || (c.dataset.search || "").indexOf(q) > -1;
      var show = okGrade && okText;
      c.hidden = !show;
      if (show) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    if (countEl) countEl.textContent = ar(shown);
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      activeGrade = chip.dataset.grade;
      apply();
    });
  });
  if (input) input.addEventListener("input", apply);
  apply();
})();
