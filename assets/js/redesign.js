/* Redesign prototype (2026-11-16): shelf arrows, product search, line tabs. */
(() => {
  // Shelf arrows: scroll one screen of cards
  document.querySelectorAll(".rd-shelf").forEach((sh) => {
    const row = sh.querySelector(".rd-row");
    const prev = sh.querySelector(".rd-prev");
    const next = sh.querySelector(".rd-next");
    if (!row || !prev || !next) return;
    const rtl = document.documentElement.dir === "rtl";
    const step = () => Math.max(240, row.clientWidth * 0.85);
    const upd = () => {
      const max = row.scrollWidth - row.clientWidth - 2;
      const x = Math.abs(row.scrollLeft);
      prev.disabled = x <= 2;
      next.disabled = x >= max;
      sh.classList.toggle("rd-noscroll", max <= 2);
    };
    prev.addEventListener("click", () => row.scrollBy({ left: (rtl ? 1 : -1) * step(), behavior: "smooth" }));
    next.addEventListener("click", () => row.scrollBy({ left: (rtl ? -1 : 1) * step(), behavior: "smooth" }));
    row.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  });

  // Finder: tabs + search
  const finder = document.querySelector(".rd-finder");
  if (!finder) return;
  const input = document.getElementById("rdSearch");
  const none = document.getElementById("rdNone");
  const tabs = [...finder.querySelectorAll(".rd-tabs button")];
  const lines = [...finder.querySelectorAll(".rd-line")];
  const cards = [...finder.querySelectorAll(".rd-card")];
  cards.forEach((c) => { c.dataset.t = c.textContent.toLowerCase().replace(/‑/g, "-"); });
  let line = "all";
  const apply = () => {
    const q = (input.value || "").trim().toLowerCase().replace(/‑/g, "-");
    const words = q.split(/\s+/).filter(Boolean);
    finder.classList.toggle("is-searching", !!q);
    let shown = 0;
    lines.forEach((l) => {
      const onLine = line === "all" || l.dataset.line === line;
      let lineHits = 0;
      l.querySelectorAll(".rd-shelf").forEach((sh) => {
        let hits = 0;
        sh.querySelectorAll(".rd-card").forEach((c) => {
          const ok = onLine && words.every((w) => c.dataset.t.includes(w));
          c.hidden = !ok;
          if (ok) hits++;
        });
        sh.hidden = !hits;
        lineHits += hits;
      });
      l.hidden = !lineHits;
      shown += lineHits;
    });
    none.hidden = shown > 0;
    finder.querySelectorAll(".rd-shelf").forEach((sh) => sh.querySelector(".rd-row").dispatchEvent(new Event("scroll")));
  };
  const setLine = (id, push) => {
    line = id;
    tabs.forEach((t) => t.classList.toggle("is-on", t.dataset.line === id));
    apply();
    if (push) history.replaceState(null, "", id === "all" ? location.pathname : "#" + id);
    const tb = finder.querySelector(".rd-toolbar");
    if (push && tb.getBoundingClientRect().top < 0) window.scrollTo({ top: finder.offsetTop + finder.querySelector(".rd-finder-top").offsetHeight, behavior: "smooth" });
  };
  tabs.forEach((t) => t.addEventListener("click", () => setLine(t.dataset.line, true)));
  input.addEventListener("input", apply);
  const h = location.hash.slice(1);
  if (h && tabs.some((t) => t.dataset.line === h)) setLine(h, false);
})();
