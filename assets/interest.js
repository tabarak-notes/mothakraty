(function () {
  var KEY = "mtx_interest";
  function get() { try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function set(o) { try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  var q = document.getElementById("q");
  if (q) {
    q.addEventListener("input", function () {
      var s = get();
      var v = q.value.trim();
      s.q = v;
      if (v) s.src = "search";
      else if (s.src === "search") s.src = "browse";
      set(s);
    });
  }
  document.querySelectorAll(".card a, a.card").forEach(function (a) {
    a.addEventListener("click", function () {
      var s = get();
      if (!s.q) s.src = "browse";
      set(s);
    });
  });

  function fromReferrer() {
    var r = (document.referrer || "").toLowerCase();
    if (!r) return "direct";
    if (/google\.|bing\.|yahoo\.|duckduckgo\./.test(r)) return "google";
    if (/whatsapp|wa\.me/.test(r)) return "whatsapp";
    if (/facebook|fb\.|messenger/.test(r)) return "group";
    if (/instagram/.test(r)) return "instagram";
    if (/t\.me|telegram/.test(r)) return "telegram";
    if (r.indexOf(location.host) > -1) return "browse";
    return "other";
  }
  var SRC_AR = { search: "بحث في الموقع", browse: "تصفح الموقع", google: "بحث جوجل", whatsapp: "واتساب", group: "جروب", instagram: "إنستجرام", telegram: "تليجرام", direct: "رابط مباشر", other: "رابط خارجي" };

  var links = document.querySelectorAll("[data-wa]");
  if (!links.length) return;
  var s = get();
  var urlSrc = (new URLSearchParams(location.search).get("src") || "").toLowerCase();
  var srcKey = urlSrc && SRC_AR[urlSrc] ? urlSrc : (s.src || fromReferrer());
  var srcText = SRC_AR[srcKey] || SRC_AR.other;
  var grade = (links[0].getAttribute("data-grade") || "").trim();
  var note = (links[0].getAttribute("data-note") || "").trim();
  var term = (links[0].getAttribute("data-term") || "الترم الأول").trim();
  var qText = (s.q || "").trim();

  links.forEach(function (a) {
    var kind = a.getAttribute("data-wa");
    var first = kind === "bundle"
      ? "طلب من الموقع — باقة " + grade + " (" + term + ")"
      : "طلب من الموقع — مذكرة " + note + " (" + grade + " · " + term + ")";
    var lines = [first, "الصف: " + grade];
    lines.push("المصدر: " + srcText + (qText ? " — كان بيدور على: «" + qText + "»" : ""));
    lines.push(kind === "bundle" ? "عايز أعرف تفاصيل الباقة والسعر." : "عايز أطلب المذكرة، والسعر النهائي أتأكد منه هنا.");
    a.href = a.href.split("?")[0] + "?text=" + encodeURIComponent(lines.join("\n"));
  });
})();
