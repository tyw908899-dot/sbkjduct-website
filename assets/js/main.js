// First-touch capture. Runs on every page, before any navigation, so the quote
// form can report where the session actually started. Social traffic arrives by
// typing the burned-in CTA URL: no referrer, no campaign param, landing on "/".
// Reading attribution at contact.html alone would log every such lead "direct".
(() => {
  try {
    if (sessionStorage.getItem("tk_first")) return;
    let ref = "";
    if (document.referrer && document.referrer.indexOf(location.host) === -1) ref = document.referrer;
    sessionStorage.setItem("tk_first", JSON.stringify({
      lp: location.pathname + location.search,
      ref: ref,
      q: new URLSearchParams(location.search).get("source") || ""
    }));
  } catch (e) {}
})();

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  // Video fallback: if a <video> fails to load (missing file, bad format),
  // replace it with its poster image so users see the still frame instead
  // of a broken player. Keeps product pages clean when the MP4 assets are
  // not yet uploaded. Handles three patterns:
  //   1. <video src="..." poster="..."> — error event fires on load
  //   2. <video><source src="..."></video> — source child error bubbles
  //   3. <video preload="none"><source></video> — no load until play;
  //      we HEAD-probe the source URL to detect 404 early
  const swapVideoToPoster = (video) => {
    const poster = video.getAttribute("poster");
    if (poster) {
      const img = document.createElement("img");
      img.src = poster;
      img.alt = video.getAttribute("aria-label") || "Product video preview";
      img.loading = "lazy";
      img.decoding = "async";
      img.className = (video.className || "") + " video-poster-fallback";
      img.style.width = "100%";
      img.style.height = "auto";
      img.style.display = "block";
      video.replaceWith(img);
      return;
    }
    // No poster: hide the entire video section (including the "Video"
    // heading) so there's no orphan h2. Prefer the outermost container
    // that groups the heading + the video.
    const wrap = video.closest(".product-video, .video-section");
    if (wrap) {
      wrap.style.display = "none";
      return;
    }
    const innerWrap = video.closest(".video-frame, .product-video-wrap");
    if (innerWrap) innerWrap.style.display = "none";
    else video.style.display = "none";
  };
  document.querySelectorAll("video").forEach((video) => {
    video.addEventListener("error", () => swapVideoToPoster(video), { once: true });
    video.querySelectorAll("source").forEach((s) => {
      s.addEventListener("error", () => swapVideoToPoster(video), { once: true });
    });
    if (video.error) {
      swapVideoToPoster(video);
      return;
    }
    // preload="none" + <source> child: HEAD-probe to catch missing files
    // before the user clicks play. Only probe same-origin URLs.
    if (video.preload === "none") {
      const firstSrc = video.querySelector("source")?.src || video.src;
      if (firstSrc && new URL(firstSrc, location.href).origin === location.origin) {
        fetch(firstSrc, { method: "HEAD" })
          .then((r) => { if (!r.ok) swapVideoToPoster(video); })
          .catch(() => swapVideoToPoster(video));
      }
    }
  });

  // Hero video: some environments (OS reduced-motion, battery/energy saver)
  // suppress autoplay even for muted video. A scripted muted play() is
  // allowed, so nudge it after load and once more on first interaction.
  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    const nudge = () => { if (heroVideo.paused) heroVideo.play().catch(() => {}); };
    nudge();
    setTimeout(nudge, 1500);
    document.addEventListener("pointerdown", nudge, { once: true });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Header shrink on scroll
  const header = document.querySelector(".site-header");
  if (header) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.classList.toggle("header-scrolled", window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // Scroll reveal (supports .reveal and .reveal-stagger)
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger"); // 2026-11-13: .reveal-stagger grids without .reveal (process steps, country chips, insight cards) were never revealed
  if (revealEls.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("revealed"); }),
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => {
      // Already in view on load (e.g. shorter-hero pages) -> show immediately so nothing
      // sits hidden above the fold; only animate what starts fully below the fold.
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("revealed");
      else obs.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // Cursor glow (desktop only)
  const glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    let raf;
    document.addEventListener("mousemove", (e) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      });
    });
  } else if (glow) {
    glow.remove();
  }

  // Animated stat counters
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || "";
          const duration = 1600;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          countObs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => countObs.observe(el));
  }

  // Mobile menu toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    // WhatsApp row inside the phone drawer (the drawer had no direct contact option)
    if (!nav.querySelector(".nav-wa")) {
      const wa = document.createElement("a");
      wa.className = "nav-wa"; wa.href = "https://wa.me/61435074994"; wa.target = "_blank"; wa.rel = "noopener";
      wa.textContent = "WhatsApp +61 435 074 994";
      nav.appendChild(wa);
    }
    const shut = () => {
      nav.classList.remove("nav-open");
      toggle.classList.remove("is-active");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.classList.toggle("is-active");
      document.body.classList.toggle("menu-open", open);
    });
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("nav-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      shut();
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", shut);
    });
  }

  // Machines dropdown (5 product lines). Hover opens it on desktop via CSS; the caret
  // button opens it for touch and keyboard users. In the mobile drawer it is always open.
  document.querySelectorAll(".nav-dd").forEach((dd) => {
    const btn = dd.querySelector(".nav-dd-btn");
    if (!btn) return;
    const setOpen = (open) => {
      dd.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!dd.classList.contains("is-open"));
    });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) setOpen(false); });
    dd.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dd.classList.contains("is-open")) { setOpen(false); btn.focus(); }
    });
    dd.addEventListener("focusout", (e) => { if (!dd.contains(e.relatedTarget)) setOpen(false); });
  });

  // Products mega menu (2026-11-16). Data: /assets/data/menu/<lang>.json (built by
  // _scripts/build_megamenu.py). Desktop: full-width panel under the header, product lines
  // on the left, every machine one click away. Phone: accordion inside the drawer. The
  // static 5-link dropdown in the HTML stays as the no-JS fallback.
  (() => {
    const dd = document.querySelector(".site-nav .nav-dd");
    const header = document.querySelector(".site-header");
    const ddMenu = dd && dd.querySelector(".nav-dd-menu");
    if (!dd || !header || !ddMenu) return;
    const L = ["ar", "es", "fr", "hi", "id", "pt", "ru", "tr", "zh"];
    const seg = location.pathname.split("/")[1];
    const lang = L.includes(seg) ? seg : "en";
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const chev = '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>';
    const WA = "https://wa.me/61435074994";
    fetch("/assets/data/menu/" + lang + ".json?v=1").then((r) => r.ok ? r.json() : null).then((m) => {
      if (!m || !m.lines) return;
      const cols = (l) => l.g.map((g) =>
        '<div class="mega-col">' + (g.h ? '<a class="mega-gh" href="' + esc(g.h) + '">' + esc(g.t) + "</a>" : '<span class="mega-gh">' + esc(g.t) + "</span>") +
        "<ul>" + g.i.map((i) => '<li><a href="' + esc(i.h) + '">' + esc(i.t) + "</a></li>").join("") + "</ul></div>").join("");
      // Desktop panel
      const panel = document.createElement("div");
      panel.className = "mega";
      panel.id = "megaMenu";
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", m.all.t);
      panel.innerHTML =
        '<div class="mega-shell"><ul class="mega-lines">' +
        m.lines.map((l, n) => (n && l.grp !== m.lines[n - 1].grp ? '<li class="mega-sep" aria-hidden="true"></li>' : "") +
          '<li><a href="' + esc(l.h) + '" data-line="' + l.id + '"' + (n ? "" : ' class="is-active"') + ">" + esc(l.t) + chev + "</a></li>").join("") +
        '<li class="mega-all"><a href="' + esc(m.all.h) + '">' + esc(m.all.t) + " &rarr;</a></li></ul>" +
        '<div class="mega-panels">' + m.lines.map((l, n) =>
          '<div class="mega-panel' + (n ? "" : " is-active") + '" data-line="' + l.id + '"><div class="mega-cols">' + cols(l) + "</div>" +
          '<a class="mega-feature" href="' + esc(l.h) + '"><span class="mega-img"><img src="' + esc(l.img) + '" alt="" loading="lazy" decoding="async"></span>' +
          "<strong>" + esc(l.t) + "</strong><span>" + esc(l.d) + '</span><em>' + esc(m.ui.viewall) + " &rarr;</em></a></div>").join("") +
        "</div></div>" +
        '<div class="mega-help"><div class="mega-help-in"><span>' + esc(m.ui.help) + '</span><a class="mega-wa" href="' + WA + '" target="_blank" rel="noopener">' + esc(m.ui.wa) + '</a><a class="mega-q" href="' + esc(m.quote) + '">' + esc(m.ui.quote) + "</a></div></div>";
      header.appendChild(panel);
      // Phone accordion (replaces the 5 static links inside the drawer)
      const acc = document.createElement("div");
      acc.className = "mega-m";
      acc.innerHTML = m.lines.map((l) =>
        "<details><summary>" + esc(l.t) + "</summary><div class=\"mega-m-body\">" +
        l.g.map((g) => '<p class="mega-m-gh">' + (g.h ? '<a href="' + esc(g.h) + '">' + esc(g.t) + "</a>" : esc(g.t)) + "</p><ul>" +
          g.i.map((i) => '<li><a href="' + esc(i.h) + '">' + esc(i.t) + "</a></li>").join("") + "</ul>").join("") +
        '<a class="mega-m-all" href="' + esc(l.h) + '">' + esc(m.ui.viewall) + " &rarr;</a></div></details>").join("") +
        '<a class="mega-m-all mega-m-top" href="' + esc(m.all.h) + '">' + esc(m.all.t) + " &rarr;</a>";
      ddMenu.classList.add("has-mega");
      ddMenu.appendChild(acc);
      ddMenu.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", () => {
        if (d.open) ddMenu.querySelectorAll("details").forEach((o) => { if (o !== d) o.open = false; });
      }));

      // Desktop open/close (hover with small delays, caret button for touch/keyboard)
      const desk = window.matchMedia("(min-width: 961px)");
      const btn = dd.querySelector(".nav-dd-btn");
      let t = null;
      const setOpen = (open) => {
        clearTimeout(t);
        panel.classList.toggle("is-open", open);
        header.classList.toggle("mega-open", open);
        dd.classList.toggle("is-open", open);
        if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      const later = (open, ms) => { clearTimeout(t); t = setTimeout(() => setOpen(open), ms); };
      dd.classList.add("has-mega");
      [dd, panel].forEach((el) => {
        el.addEventListener("mouseenter", (e) => { if (desk.matches && e.pointerType !== "touch") later(true, panel.classList.contains("is-open") ? 0 : 120); });
        el.addEventListener("mouseleave", () => { if (desk.matches) later(false, 200); });
      });
      if (btn) btn.addEventListener("click", (e) => { if (!desk.matches) return; e.stopImmediatePropagation(); setOpen(!panel.classList.contains("is-open")); }, true);
      document.addEventListener("click", (e) => { if (!panel.contains(e.target) && !dd.contains(e.target)) setOpen(false); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("is-open")) { setOpen(false); if (btn) btn.focus(); } });
      panel.addEventListener("focusout", (e) => { if (!panel.contains(e.relatedTarget) && !dd.contains(e.relatedTarget)) setOpen(false); });
      const show = (id) => {
        panel.querySelectorAll("[data-line]").forEach((x) => x.classList.toggle("is-active", x.dataset.line === id));
      };
      let st = null;
      panel.querySelectorAll(".mega-lines a[data-line]").forEach((a) => {
        a.addEventListener("mouseenter", () => { clearTimeout(st); st = setTimeout(() => show(a.dataset.line), 60); });
        a.addEventListener("mouseleave", () => clearTimeout(st));
        a.addEventListener("focus", () => show(a.dataset.line));
        a.addEventListener("click", (e) => {
          // Touch: first tap shows the machines, second tap opens the line page
          if (!a.classList.contains("is-active") && !matchMedia("(hover: hover)").matches) { e.preventDefault(); show(a.dataset.line); }
        });
      });
      if (desk.matches && dd.matches(":hover")) setOpen(true);
      window.addEventListener("scroll", () => { if (panel.classList.contains("is-open") && window.scrollY > 0 && !header.classList.contains("header-scrolled")) setOpen(false); }, { passive: true });
    }).catch(() => {});
  })();

  // Products page (2026-11-16): sticky product-line bar once the hero tabs scroll away,
  // current line highlighted; long buyer-help sections fold into accordions so the
  // machines come first. Content stays in the DOM (SEO), only folded.
  (() => {
    const hero = document.querySelector(".machines-hero");
    const jump = hero && hero.querySelector(".line-jump");
    if (!jump) return;
    const bar = document.createElement("div");
    bar.className = "line-bar";
    const quote = hero.querySelector(".btn-primary");
    bar.innerHTML = '<div class="line-bar-in"></div>';
    const inner = bar.firstChild;
    const ul = jump.cloneNode(true);
    ul.removeAttribute("aria-label");
    ul.className = "line-bar-list";
    inner.appendChild(ul);
    if (quote) { const q = quote.cloneNode(true); q.className = "line-bar-q"; inner.appendChild(q); }
    document.body.appendChild(bar);
    const header = document.querySelector(".site-header");
    const place = () => { bar.style.top = (header ? Math.max(0, header.getBoundingClientRect().bottom) : 0) + "px"; };
    new IntersectionObserver(([e]) => { place(); bar.classList.toggle("is-shown", !e.isIntersecting && e.boundingClientRect.top < 0); }).observe(jump);
    window.addEventListener("scroll", place, { passive: true });
    const links = [...ul.querySelectorAll("a[href^='#']")];
    const secs = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = () => {
      const y = 200; let cur = null;
      secs.forEach((s) => { if (s.getBoundingClientRect().top < y) cur = s.id; });
      links.forEach((a) => {
        const on = a.getAttribute("href") === "#" + cur;
        if (on && !a.classList.contains("is-current")) ul.scrollTo({ left: a.offsetLeft - 12, behavior: "smooth" });
        a.classList.toggle("is-current", on);
      });
    };
    window.addEventListener("scroll", spy, { passive: true });
  })();

  // Fold long secondary sections (products page help blocks, homepage .fold-me)
  (() => {
    // Fold the long help sections
    const sel = document.querySelector(".machines-hero") ? "#buyers-guide, #comparison, #industries, section.fold-me" : "section.fold-me";
    const fold = [...document.querySelectorAll(sel)];
    fold.forEach((sec) => {
      const shell = sec.querySelector(".shell") || sec;
      const h2 = shell.querySelector("h2");
      if (!h2) return;
      const d = document.createElement("details");
      d.className = "fold";
      const sum = document.createElement("summary");
      sum.appendChild(h2.cloneNode(true));
      d.appendChild(sum);
      const body = document.createElement("div");
      body.className = "fold-body";
      [...shell.childNodes].forEach((n) => body.appendChild(n));
      const hh = body.querySelector("h2"); if (hh) hh.remove();
      d.appendChild(body);
      shell.appendChild(d);
      sec.classList.add("is-folded");
    });
  })();

  // Insights hub (2026-11-16): show the first 6 guides per topic, "Show all" opens the
  // rest; typing in the filter shows every match.
  (() => {
    const groups = [...document.querySelectorAll("[data-insight-group]")];
    if (!groups.length) return;
    const N = 6;
    groups.forEach((g) => {
      const arts = g.querySelectorAll(".insights-list article");
      if (arts.length <= N + 2) return;
      g.classList.add("ig-collapsed");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ig-more";
      b.textContent = "Show all " + arts.length + " guides";
      b.addEventListener("click", () => { g.classList.remove("ig-collapsed"); b.remove(); });
      g.appendChild(b);
    });
    const inp = document.getElementById("insightsFilter");
    if (inp) inp.addEventListener("input", () => document.body.classList.toggle("ig-filtering", !!inp.value.trim()));
  })();

  // Site search — button injected into the header; index lazy-loaded from
  // /search-index.json on first open (regen via _scripts/gen_search_index.py)
  (() => {
    const headerInner = document.querySelector(".site-header-inner");
    if (!headerInner || document.getElementById("sbSearchBtn")) return;
    const btn = document.createElement("button");
    btn.id = "sbSearchBtn";
    btn.className = "site-search-btn";
    btn.setAttribute("aria-label", "Search the site");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    headerInner.insertBefore(btn, headerInner.querySelector(".nav-toggle"));

    let overlay = null, input = null, list = null, idx = null, isOpen = false;
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    const build = () => {
      overlay = document.createElement("div");
      overlay.className = "search-overlay";
      overlay.hidden = true;
      overlay.innerHTML =
        '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Site search">' +
        '<div class="search-row"><svg class="search-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input type="search" class="search-input" placeholder="Search machines, e.g. spiral, TDF, 1602&hellip;" autocomplete="off" aria-label="Search query">' +
        '<button type="button" class="search-close" aria-label="Close search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
        '<div class="search-results"></div>' +
        '<div class="search-quick"><p>Popular</p>' +
        '<a href="/product/sbal-v">Auto duct line</a><a href="/product/sbtf-1602">Spiral tubeformer</a><a href="/product/tdf-flange">TDF flange machine</a>' +
        '<a href="/product/lockformer">Lockformer</a><a href="/pricing-and-lead-time">Prices &amp; lead time</a><a href="/contact">Contact</a>' +
        (document.querySelector(".sb-chat-fab, #sbChatFab") ? '<button type="button" class="search-finder">Help me choose a machine &rarr;</button>' : "") +
        '</div></div>';
      document.body.appendChild(overlay);
      input = overlay.querySelector(".search-input");
      list = overlay.querySelector(".search-results");
      overlay.querySelector(".search-close").addEventListener("click", () => close());
      const finder = overlay.querySelector(".search-finder");
      if (finder) finder.addEventListener("click", () => { close(); const f = document.querySelector(".sb-chat-fab, #sbChatFab"); if (f) f.click(); });
      overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
      input.addEventListener("input", () => render(input.value));
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") { const a = list.querySelector("a"); if (a) location.href = a.href; }
      });
      // Focus trap: aria-modal="true" needs real containment so Tab can't reach the page behind.
      overlay.addEventListener("keydown", (e) => {
        if (e.key !== "Tab") return;
        const f = [...overlay.querySelectorAll('a[href],button,input,[tabindex]:not([tabindex="-1"])')]
          .filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    };

    const load = () => idx ? Promise.resolve(idx)
      : fetch("/search-index.json").then((r) => r.json()).then((d) => (idx = d)).catch(() => (idx = []));

    const scoreItem = (it, toks) => {
      let s = 0;
      const t = it.t.toLowerCase(), d = (it.d || "").toLowerCase();
      for (const q of toks) {
        const ti = t.indexOf(q);
        if (ti === 0) s += 5;
        else if (ti > -1) s += 3;
        else if (d.indexOf(q) > -1) s += 1;
        else return 0;
      }
      return s;
    };

    const render = (q) => {
      const toks = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const quick = overlay.querySelector(".search-quick");
      if (quick) quick.hidden = toks.length > 0;
      if (!toks.length) { list.innerHTML = ""; return; }
      if (!idx) { list.innerHTML = '<p class="search-empty">Loading&hellip;</p>'; return; }
      const hits = idx.map((it) => [scoreItem(it, toks), it]).filter((x) => x[0] > 0)
        .sort((a, b) => (b[0] - a[0]) || (a[1].t.length - b[1].t.length)).slice(0, 10);
      list.innerHTML = hits.length
        ? hits.map(([, it]) =>
            '<a class="search-result" href="' + it.u + '"><span class="search-result-title">' + esc(it.t.replace(/\s*[|—-]\s*Taokron\s*$/, "")) +
            '</span><span class="search-result-meta">' + esc(it.k) + "</span></a>").join("")
        : '<p class="search-empty">No results &mdash; try "spiral", "TDF", "SMACNA", "Brisbane"&hellip;</p>';
    };

    const open = () => {
      if (!overlay) build();
      overlay.hidden = false;
      isOpen = true;
      btn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      load().then(() => render(input.value));
      setTimeout(() => input.focus(), 30);
    };
    const close = () => {
      overlay.hidden = true;
      isOpen = false;
      document.body.style.overflow = "";
      btn.setAttribute("aria-expanded", "false");
      btn.focus();
    };

    btn.addEventListener("click", open);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) close();
      else if (e.key === "/" && !isOpen && !/^(input|textarea|select)$/i.test((document.activeElement || {}).tagName || "")) {
        e.preventDefault(); open();
      }
    });

    // honour the WebSite SearchAction URL template (?s=) and plain ?q=
    const params = new URLSearchParams(location.search);
    const preQ = params.get("s") || params.get("q");
    if (preQ) { open(); input.value = preQ; }
  })();

  // WhatsApp click-to-chat: prefill a page-aware message so the first message
  // tells Taokron which page/machine the enquiry is about (lead context, like the
  // form's Lead-source field). Skips if a ?text= is already set.
  (() => {
    const wa = document.querySelector("a.fab-whatsapp[href*='wa.me']");
    if (!wa || /[?&]text=/.test(wa.getAttribute("href"))) return;
    let t = (document.title || "").replace(/\s*[|—-]\s*Taokron.*$/i, "").trim();
    const msg = "Hi Taokron, I'd like to ask about " + (t || "your HVAC duct machinery") + " — " + location.href;
    const base = wa.getAttribute("href").split("?")[0];
    wa.setAttribute("href", base + "?text=" + encodeURIComponent(msg));
  })();
});

/* Lazy-load below-fold motion videos.
   They carry poster images, so nothing is visibly missing until they load. We only
   fetch and play once the card nears the viewport, which keeps initial page weight
   down for visitors who never scroll that far. Hero video is not affected. */
document.addEventListener("DOMContentLoaded", () => {
  const lazyVideos = document.querySelectorAll("video:not(.hero-video)");
  if (!lazyVideos.length) return;
  const start = (v) => {
    // play() can reject on iOS Safari when it lands before metadata is ready, so
    // try again once the element says it can play. Failing both just leaves the
    // poster, which is the same thing the user already sees.
    const tryPlay = () => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    v.preload = "auto";
    v.addEventListener("canplay", tryPlay, { once: true });
    v.load();
    tryPlay();
  };
  if (!("IntersectionObserver" in window)) {
    lazyVideos.forEach(start);
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      start(entry.target);
    });
  }, { rootMargin: "300px 0px" });
  lazyVideos.forEach((v) => io.observe(v));
});

/* Mobile sticky CTA bar. Every page already has a WhatsApp FAB; on phones the
   quote path was a scroll back to a button. This keeps "Request a quote" one tap
   away: to the on-page form (#quote) when there is one, else to the contact page
   in the page's language. It hides while the on-page form is in view and never
   renders on the contact page. Labels are inline because the language mirrors
   ship without i18n.js. */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.matchMedia || !window.matchMedia("(max-width: 768px)").matches) return;
  if (document.getElementById("quoteForm") || document.querySelector(".mobile-cta-bar")) return;
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const L = {
    en: "Request a quote", es: "Solicitar cotización", pt: "Solicitar cotação", fr: "Demander un devis",
    ru: "Запросить цену", tr: "Teklif iste", ar: "اطلب عرض سعر", hi: "कोटेशन माँगें", id: "Minta penawaran", zh: "索取报价"
  };
  const target = document.getElementById("quote");
  const href = target ? "#quote" : (lang === "en" ? "/contact" : "/" + lang + "/contact");
  const bar = document.createElement("div");
  bar.className = "mobile-cta-bar";
  bar.innerHTML =
    '<a class="btn btn-primary" href="' + href + '">' + (L[lang] || L.en) + "</a>" +
    '<a class="btn btn-ghost" href="https://wa.me/61435074994" target="_blank" rel="noopener">WhatsApp</a>';
  document.body.appendChild(bar);
  document.body.classList.add("has-cta-bar");
  const wa = bar.querySelector("a[href*='wa.me']");
  const fab = document.querySelector("a.fab-whatsapp[href*='wa.me']");
  if (wa && fab && /[?&]text=/.test(fab.getAttribute("href"))) wa.setAttribute("href", fab.getAttribute("href"));
  if (target) {
    // Hide the bar while the on-page form is on screen, so it never covers the
    // form's own submit button. Plain scroll math: IntersectionObserver was
    // unreliable under viewport emulation and adds nothing here.
    let ticking = false;
    const check = () => {
      ticking = false;
      const r = target.getBoundingClientRect();
      const onScreen = r.top < window.innerHeight - 80 && r.bottom > 80;
      bar.classList.toggle("is-hidden", onScreen);
    };
    // setTimeout, not requestAnimationFrame: rAF is paused in background tabs and
    // under some webviews, and a 60 ms throttle is plenty for a show/hide.
    const onScroll = () => { if (!ticking) { ticking = true; setTimeout(check, 60); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Anchor landings do not always emit a scroll event: arriving on a shared
    // /product/x#quote URL the browser jumps to the anchor around load time, so a
    // check() that ran at DOMContentLoaded has already measured the wrong geometry.
    // Re-check on hashchange and once after load so the bar is never left sitting
    // on top of the form's submit button.
    window.addEventListener("hashchange", check);
    window.addEventListener("load", () => setTimeout(check, 120));
    check();
  }
});

/* Clarity conversion events. All on-page forms post to FormSubmit; tag the
   submit (with the email subject as a custom tag, so conversions split by form
   type / machine) and the thank-you view. window.clarity is a queue stub from
   the snippet, so this is safe even before the tag has loaded. */
document.addEventListener("DOMContentLoaded", () => {
  const track = (name, tags) => {
    try {
      if (typeof window.clarity !== "function") return;
      Object.keys(tags || {}).forEach((k) => window.clarity("set", k, tags[k]));
      window.clarity("event", name);
    } catch (e) {}
  };
  document.querySelectorAll('form[action*="formsubmit.co"]').forEach((form) => {
    form.addEventListener("submit", () => {
      const subj = form.querySelector('input[name="_subject"]');
      track("form_submit", { form_subject: (subj && subj.value) || "unknown", form_page: location.pathname });
    });
  });
  if (/[?&](sent|catalogue)=1(&|$)/.test(location.search)) track("form_sent", { form_page: location.pathname });
});

/* Wide comparison tables scroll sideways inside .table-wrap. On a phone only the first
   few columns are visible and the Taokron column is last, so without a cue the reader
   never sees it. Add a right-edge fade and a one-line hint to any wrapper that actually
   overflows; both fade out on first scroll. Labels are inline because the language
   mirrors ship without i18n.js. */
document.addEventListener("DOMContentLoaded", () => {
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const L = {
    en: "Swipe for all columns", es: "Desliza para ver todas las columnas",
    pt: "Deslize para ver todas as colunas", fr: "Faites glisser pour voir toutes les colonnes",
    ru: "Прокрутите, чтобы увидеть все столбцы", tr: "Tüm sütunlar için kaydırın",
    ar: "اسحب لعرض كل الأعمدة", hi: "सभी कॉलम देखने के लिए स्वाइप करें",
    id: "Geser untuk melihat semua kolom", zh: "左右滑动查看全部列"
  };
  document.querySelectorAll(".table-wrap").forEach((wrap) => {
    if (wrap.parentElement && wrap.parentElement.classList.contains("table-scroll-shell")) return;
    if (wrap.scrollWidth <= wrap.clientWidth + 1) return;
    const shell = document.createElement("div");
    shell.className = "table-scroll-shell";
    wrap.parentNode.insertBefore(shell, wrap);
    shell.appendChild(wrap);
    const hint = document.createElement("span");
    hint.className = "table-scroll-hint";
    hint.textContent = (L[lang] || L.en) + " →";
    shell.appendChild(hint);
    wrap.addEventListener("scroll", () => shell.classList.add("has-scrolled"), { passive: true, once: true });
  });
});

/* Catalogue offer (2026-10-02, reworked 2026-11-16 after the UX audit: the 330x137 box covered headings,
   cards and the phone CTA bar). Now a small pill, desktop only, after 65% of the page, duct-machine pages only
   (the PDF is the duct machine catalogue), never on pages that are a form. Click opens the email field.
   Dismissal is remembered for 30 days. */
document.addEventListener("DOMContentLoaded", () => {
  const path = location.pathname;
  if (innerWidth < 900) return;
  if (/\/(contact|scan|stand|404|spec-sheets)(\.html)?$/.test(path) || /[?&](sent|catalogue|saved)=1/.test(location.search)) return;
  if (/\/(roll-forming|leveling-embossing|welding-automation|duct-fittings)\//.test(path)) return;
  if (/\/products\/(roof|rain|struct|industrial|coil|level|emboss|rolls|cylinder|seam-flange|fan-and|structural-weld|laser-cut|round-duct-and|rectangular-duct|marine)/.test(path)) return;
  if (document.querySelector('form input[name="_subject"][value*="atalogue"]')) return; // page already offers the catalogue inline
  try { const t = +localStorage.getItem("catPopDone"); if (t && Date.now() - t < 30 * 864e5) return; } catch (e) {}
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const T = {
    en: ["2026 duct machine catalogue (PDF)", "Your email", "Send"],
    es: ["Catálogo 2026 de máquinas (PDF)", "Su email", "Enviar"],
    pt: ["Catálogo 2026 de máquinas (PDF)", "Seu e-mail", "Enviar"],
    fr: ["Catalogue machines 2026 (PDF)", "Votre e-mail", "Envoyer"],
    ru: ["Каталог машин 2026 (PDF)", "Ваш e-mail", "Отправить"],
    tr: ["2026 makine kataloğu (PDF)", "E-posta adresiniz", "Gönder"],
    ar: ["كتالوج الآلات 2026 (PDF)", "بريدك الإلكتروني", "إرسال"],
    hi: ["2026 मशीन कैटलॉग (PDF)", "आपका ईमेल", "भेजें"],
    id: ["Katalog mesin 2026 (PDF)", "Email Anda", "Kirim"],
    zh: ["2026 风管设备目录（PDF）", "您的邮箱", "发送"]
  };
  const L = T[lang] || T.en;
  const done = () => { try { localStorage.setItem("catPopDone", String(Date.now())); } catch (e) {} };
  let shown = false;
  const show = () => {
    if (shown) return; shown = true;
    const box = document.createElement("div");
    box.className = "cat-pill"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", L[0]);
    if (lang === "ar") box.dir = "rtl";
    box.innerHTML = '<button type="button" class="cat-open"></button><button type="button" class="cat-x" aria-label="Close">&times;</button>';
    box.querySelector(".cat-open").textContent = "↓ " + L[0];
    box.querySelector(".cat-x").addEventListener("click", () => { box.remove(); done(); });
    box.querySelector(".cat-open").addEventListener("click", () => {
      const next = "https://taokron.com/spec-sheets?catalogue=1";
      box.innerHTML =
        '<form action="https://formsubmit.co/e7da3d58c729f341c2da6d4a285e086b" method="POST" style="display:flex;gap:6px;align-items:center">' +
        '<input type="hidden" name="_subject" value="Catalogue request (pill, taokron.com)">' +
        '<input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false">' +
        '<input type="hidden" name="_next" value="' + next + '">' +
        '<input type="hidden" name="Lead source" value="catalogue pill ' + path.replace(/[^\w\/\-.]/g, "") + '">' +
        '<input type="hidden" name="_autoresponse" value="Hi, here is the Taokron Product Catalogue 2026 (PDF, 66 machines, one page each): https://taokron.com/downloads/taokron-product-catalogue-2026.pdf  Real installs with photos: https://taokron.com/case-studies/  Reply with your material, gauge and duct sizes and you get a configuration and price within 12 hours. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)">' +
        '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">' +
        '<input type="email" name="email" required autocomplete="email" style="width:220px;padding:8px 10px;border:1px solid #c9d0d8;border-radius:999px;font-size:14px">' +
        '<button type="submit" style="border:0;border-radius:999px;background:#16202B;color:#fff;font-weight:700;padding:8px 14px;cursor:pointer"></button>' +
        '<button type="button" class="cat-x" aria-label="Close">&times;</button></form>';
      box.querySelector('input[type="email"]').placeholder = L[1];
      box.querySelector('button[type="submit"]').textContent = L[2];
      box.querySelector(".cat-x").addEventListener("click", () => { box.remove(); done(); });
      box.querySelector("form").addEventListener("submit", () => {
        done();
        try { if (typeof window.clarity === "function") { window.clarity("set", "form_subject", "catalogue pill"); window.clarity("event", "form_submit"); } } catch (e) {}
      });
      box.querySelector('input[type="email"]').focus();
    });
    document.body.appendChild(box);
    // keep out of the way of forms and the footer (it sat over form intros and footer links)
    try {
      const seen = new Set();
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
        const hide = seen.size > 0 && !box.contains(document.activeElement);
        box.style.opacity = hide ? "0" : ""; box.style.pointerEvents = hide ? "none" : "";
      });
      document.querySelectorAll("form:not(.cat-pill form), footer, .site-footer, .rd-quote, .product-quote").forEach((el) => io.observe(el));
    } catch (e) {}
    try { if (typeof window.clarity === "function") window.clarity("event", "catalogue_popup_shown"); } catch (e) {}
  };
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (h > 0 && scrollY / h > 0.65) { removeEventListener("scroll", onScroll); show(); }
  };
  addEventListener("scroll", onScroll, { passive: true });
});

/* WhatsApp links without a message (2026-11-16): pre-fill page name + URL in the page language, so Ryan
   sees where the chat came from and the buyer does not face an empty box. */
document.addEventListener("DOMContentLoaded", () => {
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const HI = { en: "Hi, I'm looking at", es: "Hola, estoy viendo", pt: "Olá, estou vendo", fr: "Bonjour, je regarde", ru: "Здравствуйте, я смотрю",
    ar: "مرحبًا، أتصفح", hi: "नमस्ते, मैं देख रहा हूँ", tr: "Merhaba, şu sayfaya bakıyorum:", id: "Halo, saya sedang melihat", zh: "您好，我在看" };
  const page = (document.querySelector("h1") || {}).textContent || document.title.split("|")[0];
  const msg = (HI[lang] || HI.en) + " " + page.replace(/\s+/g, " ").trim().slice(0, 90) + " (" + location.origin + location.pathname + ")";
  const fill = (a) => { if (a && a.href.indexOf("text=") === -1) a.href = "https://wa.me/61435074994?text=" + encodeURIComponent(msg); };
  document.querySelectorAll('a[href^="https://wa.me/61435074994"]').forEach(fill);
  // links built later (mega menu help strip, chat) are filled when touched
  ["pointerdown", "click", "focusin"].forEach((ev) => document.addEventListener(ev, (e) => fill(e.target.closest && e.target.closest('a[href^="https://wa.me/61435074994"]')), true));
  if (document.querySelector(".mobile-cta-bar")) document.body.classList.add("has-mcta");
});

/* The homepage event bar sits in normal flow at the top of the page, but the header is
   absolutely positioned at top:0 over the hero, so it covered the bar (found 2026-10-02:
   the show links were hidden behind the logo/nav at every width). Push the header down
   by the bar's height. */
(() => {
  const fit = () => {
    const bar = document.querySelector(".event-bar-wrapper");
    const head = document.querySelector(".site-header");
    if (!bar || !head || getComputedStyle(head).position !== "absolute") return;
    head.style.top = bar.offsetHeight + "px";
  };
  document.addEventListener("DOMContentLoaded", fit);
  addEventListener("load", fit);
  addEventListener("resize", fit, { passive: true });
})();

/* Catalogue requests on the language mirrors (added 2026-10-29). Every catalogue form
   (inline + slide-in) posted with _next = English /spec-sheets and an English
   autoresponse, so a /ru/ or /es/ reader who asked for the PDF landed on an English page
   and got an English email. On non-English pages: return to the same page with
   ?catalogue=1 and show a localized "sent" banner, put a localized autoresponse above
   the English one, and record the real page in Lead source. Capture-phase submit
   listener, so it also covers the slide-in form that is built later. */
(() => {
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const PDF = "https://taokron.com/downloads/taokron-product-catalogue-2026.pdf";
  const T = {
    es: ["✓ Enviado. El enlace de descarga va camino a su bandeja de entrada, o ábralo ahora:", "Abrir el catálogo (PDF)",
      "Hola, aquí tiene el Catálogo de Productos Taokron 2026 (PDF, 66 máquinas, una página por máquina): " + PDF + "  Responda a este email con su material, espesor y medidas de conducto y un ingeniero le contestará en 12 horas. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    pt: ["✓ Enviado. O link de download está a caminho da sua caixa de entrada, ou abra agora:", "Abrir o catálogo (PDF)",
      "Olá, aqui está o Catálogo de Produtos Taokron 2026 (PDF, 66 máquinas, uma página por máquina): " + PDF + "  Responda a este e-mail com o material, a espessura e as medidas dos dutos e um engenheiro retornará em até 12 horas. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    fr: ["✓ Envoyé. Le lien de téléchargement arrive dans votre boîte de réception, ou ouvrez-le maintenant :", "Ouvrir le catalogue (PDF)",
      "Bonjour, voici le catalogue produits Taokron 2026 (PDF, 66 machines, une page par machine) : " + PDF + "  Répondez à cet e-mail avec votre matériau, l'épaisseur de tôle et les dimensions de gaines, un ingénieur vous répondra sous 12 heures. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    ru: ["✓ Отправлено. Ссылка на скачивание уже идёт на вашу почту, или откройте каталог сейчас:", "Открыть каталог (PDF)",
      "Здравствуйте! Каталог продукции Taokron 2026 (PDF, 66 машин, по странице на каждую): " + PDF + "  Ответьте на это письмо, указав материал, толщину металла и размеры воздуховодов, и инженер ответит в течение 12 часов. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    tr: ["✓ Gönderildi. İndirme bağlantısı gelen kutunuza doğru yolda, ya da hemen açın:", "Kataloğu aç (PDF)",
      "Merhaba, Taokron 2026 Ürün Kataloğu (PDF, 66 makine, her biri bir sayfa): " + PDF + "  Malzeme, sac kalınlığı ve kanal ölçülerinizi bu e-postaya yanıt olarak yazın; mühendisimiz 12 saat içinde size dönecektir. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    ar: ["✓ تم الإرسال. رابط التنزيل في طريقه إلى بريدك، أو افتحه الآن:", "افتح الكتالوج (PDF)",
      "مرحباً، إليك كتالوج منتجات Taokron لعام 2026 (PDF، 66 آلة، صفحة لكل آلة): " + PDF + "  رد على هذه الرسالة بنوع المعدن والسماكة ومقاسات مجاري الهواء، وسيرد عليك مهندس خلال 12 ساعة. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    id: ["✓ Terkirim. Tautan unduhan sedang menuju kotak masuk Anda, atau buka sekarang:", "Buka katalog (PDF)",
      "Halo, berikut Katalog Produk Taokron 2026 (PDF, 66 mesin, satu halaman per mesin): " + PDF + "  Balas email ini dengan material, ketebalan pelat, dan ukuran ducting Anda, dan engineer kami akan membalas dalam 12 jam. Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    hi: ["✓ भेज दिया गया। डाउनलोड लिंक आपके इनबॉक्स में आ रहा है, या अभी खोलें:", "कैटलॉग खोलें (PDF)",
      "नमस्ते, यह रहा Taokron प्रोडक्ट कैटलॉग 2026 (PDF, 66 मशीनें, हर मशीन एक पेज पर): " + PDF + "  इस ईमेल का जवाब अपने मटीरियल, शीट की मोटाई और डक्ट साइज़ के साथ दें, हमारे इंजीनियर 12 घंटे में जवाब देंगे। Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"],
    zh: ["✓ 已发送。下载链接正在发往您的邮箱，也可以现在直接打开：", "打开目录 (PDF)",
      "您好，这是 Taokron 2026 产品目录（PDF，66 款设备，每款一页）：" + PDF + "  回复本邮件告诉我们板材材质、厚度和风管尺寸，工程师会在 12 小时内回复您。Ryan Tao, Taokron, +61 435 074 994 (WhatsApp)"]
  }[lang];
  if (!T) return;
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!form || !/formsubmit\.co/.test(form.action || "")) return;
    const nx = form.querySelector('input[name="_next"]');
    if (!nx || nx.value.indexOf("catalogue=1") === -1) return;
    if (/^https?:$/.test(location.protocol)) nx.value = location.origin + location.pathname + "?catalogue=1";
    const ar = form.querySelector('input[name="_autoresponse"]');
    if (ar && !ar.dataset.loc) { ar.value = T[2] + "\n\n---\n\n" + ar.value; ar.dataset.loc = "1"; }
    const ls = form.querySelector('input[name="Lead source"]');
    if (ls && ls.value.indexOf(location.pathname) === -1) ls.value += " · page:" + location.pathname;
  }, true);
  if (!/[?&]catalogue=1(&|$)/.test(location.search)) return;
  const showSent = () => {
    const own = document.getElementById("catalogueSent");
    if (own) { own.hidden = false; return; }
    const bar = document.createElement("div");
    bar.className = "quote-sent-banner catalogue-sent";
    bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;left:12px;right:12px;top:12px;z-index:9995;max-width:640px;margin:0 auto;padding:12px 40px 12px 14px;" +
      "background:#E8F5EC;color:#16202B;border:1px solid #9CCFAE;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.15);" +
      "font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;direction:" + (lang === "ar" ? "rtl" : "ltr");
    const s = document.createElement("span"); s.textContent = T[0] + " ";
    const a = document.createElement("a"); a.href = PDF; a.textContent = T[1]; a.style.cssText = "font-weight:700;color:#0B5CAD";
    const x = document.createElement("button"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.innerHTML = "&times;";
    x.style.cssText = "position:absolute;top:6px;" + (lang === "ar" ? "left" : "right") + ":8px;border:0;background:none;font-size:20px;cursor:pointer;color:#555";
    x.addEventListener("click", () => bar.remove());
    bar.append(s, a, x);
    document.body.appendChild(bar);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showSent); else showSent();
})();

/* Quote/contact autoresponses on the language mirrors (added 2026-10-30). The
   catalogue block above covers catalogue forms; every other FormSubmit form on a
   /<lang>/ page still mailed the visitor an English "thank you" (contact, price
   request with spec sheet link, configuration request). Put a native version above
   the English one, keeping the product name and spec sheet link from the English text. */
(() => {
  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const C = "sales@taokron.com, WhatsApp +61 435 074 994. Ryan Tao, Taokron";
  const L = {
    es: { msg: "Hola, gracias por su mensaje a Taokron. Un ingeniero de Taokron le responderá en 12 horas", cfg: " con una configuración de máquina, presupuesto y plazo de entrega", price: (p) => "Hola, gracias por su solicitud de precio para " + p + ". Un ingeniero de Taokron le responderá en 12 horas con precio, plazo de entrega y un plano de distribución", sheet: "Mientras tanto, aquí tiene la ficha técnica: ", q: "Consultas antes: " },
    pt: { msg: "Olá, obrigado pela sua mensagem à Taokron. Um engenheiro da Taokron responderá em até 12 horas", cfg: " com uma configuração de máquina, orçamento e prazo de entrega", price: (p) => "Olá, obrigado pelo seu pedido de preço para " + p + ". Um engenheiro da Taokron responderá em até 12 horas com preço, prazo de entrega e um desenho de layout", sheet: "Enquanto isso, a ficha técnica está aqui: ", q: "Dúvidas antes disso: " },
    fr: { msg: "Bonjour, merci pour votre message à Taokron. Un ingénieur Taokron vous répondra sous 12 heures", cfg: " avec une configuration de machine, un budget et un délai de livraison", price: (p) => "Bonjour, merci pour votre demande de prix pour " + p + ". Un ingénieur Taokron vous répondra sous 12 heures avec le prix, le délai de livraison et un plan d'implantation", sheet: "En attendant, voici la fiche technique : ", q: "Questions d'ici là : " },
    ru: { msg: "Здравствуйте! Спасибо за ваше сообщение в Taokron. Инженер Taokron ответит в течение 12 часов", cfg: " с конфигурацией оборудования, бюджетом и сроком поставки", price: (p) => "Здравствуйте! Спасибо за запрос цены на " + p + ". Инженер Taokron ответит в течение 12 часов: цена, срок поставки и планировка", sheet: "Пока можно посмотреть технический лист: ", q: "Вопросы до этого: " },
    tr: { msg: "Merhaba, Taokron'a mesajınız için teşekkürler. Bir Taokron mühendisi 12 saat içinde size dönecektir", cfg: "; makine konfigürasyonu, bütçe ve teslim süresiyle birlikte", price: (p) => "Merhaba, " + p + " için fiyat talebiniz için teşekkürler. Bir Taokron mühendisi 12 saat içinde fiyat, teslim süresi ve yerleşim çizimiyle size dönecektir", sheet: "Bu arada teknik föy burada: ", q: "Öncesinde sorularınız için: " },
    ar: { msg: "مرحباً، شكراً لرسالتك إلى Taokron. سيرد عليك مهندس من Taokron خلال 12 ساعة", cfg: " مع تكوين الآلة والميزانية ومدة التسليم", price: (p) => "مرحباً، شكراً لطلب السعر الخاص بـ " + p + ". سيرد عليك مهندس من Taokron خلال 12 ساعة بالسعر ومدة التسليم ومخطط التوزيع", sheet: "وإلى ذلك الحين، هذه ورقة المواصفات: ", q: "للاستفسار قبل ذلك: " },
    id: { msg: "Halo, terima kasih atas pesan Anda kepada Taokron. Engineer Taokron akan membalas dalam 12 jam", cfg: " dengan konfigurasi mesin, anggaran, dan waktu pengiriman", price: (p) => "Halo, terima kasih atas permintaan harga untuk " + p + ". Engineer Taokron akan membalas dalam 12 jam dengan harga, waktu pengiriman, dan gambar layout", sheet: "Sementara itu, spec sheet ada di sini: ", q: "Pertanyaan sebelum itu: " },
    hi: { msg: "नमस्ते, Taokron को संदेश भेजने के लिए धन्यवाद। Taokron के इंजीनियर 12 घंटे में जवाब देंगे", cfg: ", मशीन कॉन्फ़िगरेशन, बजट और डिलीवरी समय के साथ", price: (p) => "नमस्ते, " + p + " की कीमत पूछने के लिए धन्यवाद। Taokron के इंजीनियर 12 घंटे में कीमत, डिलीवरी समय और लेआउट ड्रॉइंग के साथ जवाब देंगे", sheet: "तब तक स्पेक शीट यहाँ है: ", q: "उससे पहले सवाल हों तो: " },
    zh: { msg: "您好，感谢您联系 Taokron。Taokron 工程师会在 12 小时内回复您", cfg: "，并提供设备配置、预算和交期", price: (p) => "您好，感谢您对 " + p + " 的询价。Taokron 工程师会在 12 小时内回复报价、交期和布局图", sheet: "在此之前可先查看技术参数表：", q: "如有疑问请联系：" }
  }[lang];
  if (!L) return;
  const end = lang === "zh" ? "。" : (lang === "hi" ? "। " : ". ");
  const localize = (en) => {
    let m = en.match(/^Hi, thank you for your price request for the (.+?)\. A Taokron engineer/);
    if (m) {
      const u = (en.match(/https:\/\/taokron\.com\/downloads\/\S+\.pdf/) || [])[0];
      return L.price(m[1]) + end + (u ? L.sheet + u + " " : "") + L.q + C;
    }
    if (/^Hi, thank you for your message to Taokron/.test(en)) {
      return L.msg + (/machine configuration/.test(en) ? L.cfg : "") + end + L.q + C;
    }
    return "";
  };
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!form || !/formsubmit\.co/.test(form.action || "")) return;
    const nx = form.querySelector('input[name="_next"]');
    if (nx && nx.value.indexOf("catalogue=1") !== -1) return;
    const ar = form.querySelector('input[name="_autoresponse"]');
    if (!ar || ar.dataset.loc) return;
    const t = localize(ar.value);
    if (t) { ar.value = t + "\n\n---\n\n" + ar.value; ar.dataset.loc = "1"; }
  }, true);
})();

/* Send visitors on the raw pages.dev host to the real domain */
(function () {
  if (location.hostname === "taokron.pages.dev") {
    location.replace("https://taokron.com" + location.pathname + location.search + location.hash);
  }
})();

/* Telegram contact on Russian pages only (growth G-014, 2026-11-25). CIS buyers use
   Telegram more than WhatsApp. Desktop: a Telegram FAB to the left of the WhatsApp
   FAB. Phones: a third button in the mobile CTA bar (the FABs are hidden there).
   Contact page: an extra channel card after WhatsApp. Built here so page
   regenerations (gen_lang_pages, build_product_compact) never wipe it. */
(function () {
  const lang = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
  if (lang !== "ru") return;
  const TG = "https://t.me/+61435074994";
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>';
  const run = () => {
    if (!document.querySelector("a.fab-telegram")) {
      const a = document.createElement("a");
      a.className = "fab-telegram";
      a.href = TG; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", "Написать в Telegram");
      a.innerHTML = ICON;
      document.body.appendChild(a);
    }
    const bar = document.querySelector(".mobile-cta-bar");
    if (bar && !bar.querySelector("a.btn-tg")) {
      const b = document.createElement("a");
      b.className = "btn btn-ghost btn-tg";
      b.href = TG; b.target = "_blank"; b.rel = "noopener";
      b.textContent = "Telegram";
      bar.appendChild(b);
      bar.classList.add("has-tg");
    }
    const wa = document.querySelector(".ct-channels a.ct-wa");
    if (wa && !document.querySelector(".ct-channels a.ct-tg")) {
      const c = document.createElement("a");
      c.className = "ct-ch ct-tg";
      c.href = TG; c.target = "_blank"; c.rel = "noopener";
      c.innerHTML = ICON + "<strong>Telegram +61 435 074 994</strong><span>Если вам удобнее Telegram, пишите туда. Отвечаем так же быстро.</span>";
      wa.insertAdjacentElement("afterend", c);
    }
  };
  // after the mobile CTA bar (built on DOMContentLoaded) exists
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(run, 0));
  else setTimeout(run, 0);
})();

/* Google Ads conversion tracking (account 816-844-7811, tag AW-18603967500), 2026-11-30.
   Loaded from here so every page (EN + language mirrors) gets it without touching HTML.
   Two conversions:
     LEAD    = a FormSubmit form came back to its thank-you view (?sent=1 / ?catalogue=1)
     CONTACT = click on a WhatsApp / Telegram / email / phone link (secondary, observe only)
   Consent: EEA, UK and Switzerland default to denied (Google then sends cookieless
   pings and models conversions); everywhere else granted. The site has no cookie
   banner. Only runs on taokron.com, so local previews never log fake conversions. */
(function () {
  if (!/(^|\.)taokron\.com$/.test(location.hostname)) return;
  const AW = "AW-18603967500";
  const LEAD = AW + "/85IvCICVnsIdEIyIiKdF";
  const CONTACT = AW + "/i2wHCIOVnsIdEIyIiKdF";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const gtag = window.gtag;
  const DENY = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
  gtag("consent", "default", Object.assign({}, DENY, { region: [
    "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU",
    "MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"] }));
  gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", AW);
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + AW;
  document.head.appendChild(s);

  // Thank-you view: count once per URL per tab (a refresh must not add a lead).
  if (/[?&](sent|catalogue)=1(&|$)/.test(location.search)) {
    let seen = false;
    try { seen = sessionStorage.getItem("tk_aw_" + location.pathname + location.search) === "1"; } catch (e) {}
    if (!seen) {
      gtag("event", "conversion", { send_to: LEAD });
      try { sessionStorage.setItem("tk_aw_" + location.pathname + location.search, "1"); } catch (e) {}
    }
  }

  // Contact links, including ones built later by script (FABs, mobile bar).
  const CONTACT_RE = /^(mailto:|tel:|whatsapp:)|\/\/(wa\.me|api\.whatsapp\.com|t\.me)\//i;
  document.addEventListener("click", (ev) => {
    const a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (a && CONTACT_RE.test(a.getAttribute("href") || "")) {
      gtag("event", "conversion", { send_to: CONTACT, transport_type: "beacon" });
    }
  }, true);
})();
