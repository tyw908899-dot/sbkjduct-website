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

  // Products overview: search shows a grid of matching products instead of the categories
  const input = document.getElementById("rdSearch");
  const res = document.getElementById("rdResults");
  const linesEl = document.getElementById("rdLines");
  if (!input || !res || !linesEl) return;
  const cards = [...res.querySelectorAll(".rd-card")];
  const none = document.getElementById("rdNone");
  const count = document.getElementById("rdCount");
  cards.forEach((c) => { c.dataset.t = c.textContent.toLowerCase().replace(/‑/g, "-"); });
  input.addEventListener("input", () => {
    const words = input.value.trim().toLowerCase().replace(/‑/g, "-").split(/\s+/).filter(Boolean);
    const on = words.length > 0;
    res.hidden = !on;
    linesEl.hidden = on;
    if (!on) return;
    let n = 0;
    cards.forEach((c) => { const ok = words.every((w) => c.dataset.t.includes(w)); c.hidden = !ok; if (ok) n++; });
    none.hidden = n > 0;
    count.textContent = n ? n + (n === 1 ? " product" : " products") : "";
  });
})();
