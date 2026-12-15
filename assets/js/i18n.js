/* Taokron i18n loader v33 — lean build.
   EN pages are authored in English (no inline EN dict).
   Switching language navigates to the static /<lang>/ page when one exists;
   otherwise the dict is lazy-loaded and applied in place. */
(function () {
  "use strict";
  var SELF = ""; try { SELF = (document.currentScript && document.currentScript.src) || ""; } catch (e) {}
  if (!SELF) { var ss = document.getElementsByTagName("script"); for (var z = 0; z < ss.length; z++) { if (/i18n\.js/.test(ss[z].src)) { SELF = ss[z].src; break; } } }
  var DATA_BASE = SELF.replace(/[^\/]*$/, "") + "i18n-data/";
  var DATA_VER = "111";
  var LANGS = {
    en: { label: "English", flag: "\uD83C\uDDEC\uD83C\uDDE7" }, zh: { label: "\u4E2D\u6587", flag: "\uD83C\uDDF8\uD83C\uDDEC" },
    es: { label: "Espa\u00F1ol", flag: "\uD83C\uDDEA\uD83C\uDDF8" }, ru: { label: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", flag: "\uD83C\uDDF7\uD83C\uDDFA" },
    ar: { label: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", flag: "\uD83C\uDDF8\uD83C\uDDE6" }, tr: { label: "T\u00FCrk\u00E7e", flag: "\uD83C\uDDF9\uD83C\uDDF7" },
    fr: { label: "Fran\u00E7ais", flag: "\uD83C\uDDEB\uD83C\uDDF7" }, pt: { label: "Portugu\u00EAs", flag: "\uD83C\uDDE7\uD83C\uDDF7" },
    hi: { label: "\u0939\u093F\u0928\u094D\u0926\u0940", flag: "\uD83C\uDDEE\uD83C\uDDF3" }, id: { label: "Indonesia", flag: "\uD83C\uDDEE\uD83C\uDDE9" }
  };
  var STATIC_LANGS = { es: 1, pt: 1, fr: 1, ru: 1, ar: 1, hi: 1, tr: 1, id: 1, zh: 1 };
  var GEN_PAGES = {
    "/products/auto-duct-lines.html": 1,
    "/products/flange-and-forming.html": 1,
    "/products/spiral-tubeformers.html": 1,
    "/products/round-duct-equipment.html": 1,
    "/products/cutting-machines.html": 1,
    "/products/bending-rolling-and-folding.html": 1,
    "/products/welding-machines.html": 1,
    "/products/flexible-duct-machines.html": 1,
    "/products/auxiliary-equipment.html": 1,
    "/products/roof-and-wall-sheet.html": 1,
    "/products/rainwater-goods.html": 1,
    "/products/structural-and-framing.html": 1,
    "/products/industrial-profiles.html": 1,
    "/products/coil-processing.html": 1,
    "/products/levelers.html": 1,
    "/products/embossing-machines.html": 1,
    "/products/coil-lines.html": 1,
    "/products/rolls.html": 1,
    "/products/cylinder-forming-and-flanging.html": 1,
    "/products/seam-flange-and-elbow-welding.html": 1,
    "/products/fan-and-screw-conveyor-welding.html": 1,
    "/products/structural-welding-and-angle-steel.html": 1,
    "/products/laser-cutting.html": 1,
    "/products/round-duct-and-fittings.html": 1,
    "/products/rectangular-duct-components.html": 1,
    "/products/marine-hvac-components.html": 1,
    "/index.html": 1, "/machines.html": 1, "/contact.html": 1, "/about.html": 1,
    "/categories/index.html": 1, "/categories/spiral-duct-machinery.html": 1,
    "/categories/auto-duct-lines.html": 1, "/categories/tdf-and-lockformer.html": 1,
    "/categories/duct-welding-machines.html": 1, "/categories/cutting-and-forming.html": 1,
    "/categories/flexible-duct-machinery.html": 1,
    "/product/sbtf-1602.html": 1,
    "/product/sbal-v.html": 1,
    "/product/tdf-flange.html": 1,
    "/product/lockformer.html": 1,
    "/product/stitch-welder.html": 1,
    "/product/sbal-iii.html": 1,
    "/product/metal-bending-tdf.html": 1,
    "/product/sbtf-2020.html": 1,
    "/product/sbwt-1000.html": 1,
    "/product/rectangular-duct-line-ii.html": 1,
    "/product/laser-cutting.html": 1,
    "/product/plasma-cutter.html": 1,
    "/product/sheet-metal-shearing.html": 1,
    "/product/hydraulic-folding.html": 1,
    "/product/pneumatic-folding.html": 1,
    "/product/roll-bending.html": 1,
    "/product/spiral-duct-flanging.html": 1,
    "/product/hydraulic-riveting.html": 1,
    "/product/grooving-beading.html": 1,
    "/product/seam-welder.html": 1,
    "/product/spot-welder.html": 1,
    "/product/elbow-welder.html": 1,
    "/product/slitting-machine.html": 1,
    "/product/medium-frequency-welding.html": 1,
    "/product/handheld-laser-welding.html": 1,
    "/product/auto-corner-making.html": 1,
    "/product/automatic-drive-cleat.html": 1,
    "/product/tdf-cleat-cutting.html": 1,
    "/product/shrink-tube-machine.html": 1,
    "/product/run-out-table.html": 1,
    "/product/motor-rotary-machine.html": 1,
    "/product/auto-hoop-machine.html": 1,
    "/product/fitting-shaper.html": 1,
    "/product/pneumatic-corner-mounting.html": 1,
    "/product/composite-board-cutting.html": 1,
    "/product/stainless-duct-forming.html": 1,
    "/product/sblr-600.html": 1,
    "/product/sblr-600a.html": 1,
    "/product/sbwt-1500.html": 1,
    "/product/sbsf-1525.html": 1,
    "/product/f1275-pro.html": 1,
    "/product/transverse-duct-connector-flange.html": 1,
    "/product/flexible-duct-connector.html": 1,
    "/product/flexible-duct-insulation.html": 1,
    "/product/flexible-duct-shrinking.html": 1,
    "/product/sbtf-1500.html": 1,
    "/product/sbtf-1500c.html": 1,
    "/product/duct-zipper-tdf.html": 1,
    "/product/canvas-flexible-duct.html": 1,
    "/product/f350.html": 1,
    "/product/oval-roller.html": 1,
    "/product/metal-corrugated-spiral-pipe.html": 1,
    "/product/ovalizer-sbht-3100.html": 1,
    "/product/sb-fs1535l.html": 1,
    "/product/sb-zf1500.html": 1,
    "/product/sbck-50a.html": 1,
    "/product/sbem-1250.html": 1,
    "/product/sbhf-i.html": 1,
    "/product/sbjy-1500b.html": 1,
    "/product/sbkt-12.html": 1,
    "/product/sblf-500.html": 1,
    "/product/sblq-15.html": 1,
    "/product/sbwkhfj-45.html": 1,
    "/product/sbyfl-50.html": 1,
    "/product/sbyfl-50-1.html": 1,
    "/product/sbyflhj-50.html": 1
  };

  function normPath() {
    // Cloudflare Pages serves /machines and answers /machines.html with a
    // 308, but GEN_PAGES is keyed on the authored .html form. Normalise
    // whatever the address bar actually holds back to that key.
    var p = location.pathname;
    if (p === "/" || p === "") return "/index.html";
    if (p.charAt(p.length - 1) === "/") return p + "index.html";
    if (!/\.[a-z0-9]+$/i.test(p)) return p + ".html";
    return p;
  }
  function altLangUrl(lang) {
    // Pages that exist only in some languages declare them as hreflang alternates.
    var l = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
    if (!l) return null;
    try { var u = new URL(l.href, location.href); return u.pathname === location.pathname ? null : u.pathname; } catch (e) { return null; }
  }
  function staticLangUrl(lang) {
    var alt = altLangUrl(lang);
    if (alt) return alt;
    if (!STATIC_LANGS[lang]) return null;
    var p = normPath();
    if (!GEN_PAGES[p]) return null;
    if (p === "/index.html") return "/" + lang + "/";
    if (p.slice(-11) === "/index.html") return "/" + lang + p.slice(0, -10);
    return "/" + lang + p.slice(0, -5);
  }

  // 2026-12-02: a page always displays in the language it was authored in
  // (<html lang>). The stored choice is only a preference for the switcher;
  // applying it in place on a page authored in another language gave a
  // half-translated nav (the mega menu follows <html lang>) - Ryan caught it.
  var AUTHORED = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
  if (!LANGS[AUTHORED]) AUTHORED = "en";
  var currentLang = AUTHORED;
  var langData = null;   // {t,spec,prod} for active non-en language
  var cache = {};        // lang -> data

  function t(key) {
    return (currentLang !== "en" && langData && langData.t[key] != null) ? langData.t[key] : null;
  }
  function translateSpecLabel(text) {
    if (currentLang === "en" || !langData) return text;
    return langData.spec && langData.spec[text] != null ? langData.spec[text] : text;
  }
  function getProductSlug() { var m = window.location.pathname.match(/\/product\/([^\/]+?)(?:\.html)?$/); return m ? m[1] : null; }
  function stash(el, prop) { if (el.dataset._i18nOrig == null) el.dataset._i18nOrig = el[prop]; }

  function applyTranslations() {
    var en = currentLang === "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (en) { if (el.dataset._i18nOrig != null) el.textContent = el.dataset._i18nOrig; return; }
      var v = t(el.getAttribute("data-i18n"));
      // text slots never take markup: some dict values carried a pasted <svg> icon
      if (v != null) { v = String(v).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); stash(el, "textContent"); el.textContent = v; }
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (en) { if (el.dataset._i18nOrig != null) el.innerHTML = el.dataset._i18nOrig; return; }
      var v = t(el.getAttribute("data-i18n-html")); if (v != null) { stash(el, "innerHTML"); el.innerHTML = v; }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      if (en) { if (el.dataset._i18nOrig != null) el.placeholder = el.dataset._i18nOrig; return; }
      var v = t(el.getAttribute("data-i18n-placeholder")); if (v != null) { stash(el, "placeholder"); el.placeholder = v; }
    });
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    var sel = document.getElementById("sbLangCurrent");
    if (sel) sel.innerHTML = '<svg class="lang-globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + '<span class="lang-label">' + LANGS[currentLang].label + "</span>";
    var chatInput = document.getElementById("sbChatInput");
    if (chatInput && currentLang !== "en") { var ph = t("chat.placeholder"); if (ph != null) { stash(chatInput, "placeholder"); chatInput.placeholder = ph; } }
    else if (chatInput && chatInput.dataset._i18nOrig != null) { chatInput.placeholder = chatInput.dataset._i18nOrig; }
    document.querySelectorAll(".spec-table tbody tr").forEach(function (row) {
      var firstTd = row.querySelector("td:first-child");
      // Cells carrying data-i18n are owned by the data-i18n pass above;
      // stashing them here after that pass has run would capture the
      // translated text and stick it on switch-back to English.
      if (!firstTd || firstTd.hasAttribute("data-i18n")) return;
      if (!firstTd.dataset._orig) firstTd.dataset._orig = firstTd.textContent;
      firstTd.textContent = translateSpecLabel(firstTd.dataset._orig);
    });
    var slug = getProductSlug();
    var pd = (currentLang !== "en" && langData && langData.prod) ? langData.prod[slug] : null;
    if (slug) {
      var sub = document.querySelector(".product-subtitle");
      if (sub) {
        if (!sub.dataset._orig) sub.dataset._orig = sub.textContent;
        sub.textContent = (pd && pd.s) ? pd.s : sub.dataset._orig;
      }
      var intro = document.querySelector(".product-intro");
      if (intro) {
        if (!intro.dataset._orig) intro.dataset._orig = intro.innerHTML;
        if (pd && pd.d) {
          var h2 = intro.querySelector("h2"); var h2html = h2 ? h2.outerHTML : "";
          intro.innerHTML = h2html + "<p>" + pd.d + "</p>";
        } else if (currentLang === "en" && intro.dataset._orig) {
          intro.innerHTML = intro.dataset._orig;
        }
      }
    }
  }

  function loadLang(lang, cb) {
    if (lang === "en") { langData = null; cb(); return; }
    if (cache[lang]) { langData = cache[lang]; cb(); return; }
    var s = document.createElement("script");
    s.src = DATA_BASE + lang + ".js?v=" + DATA_VER;
    s.async = true;
    s.onload = function () { var d = window.__Taokron_I18N_DATA__; if (d) { cache[lang] = d; langData = d; } cb(); };
    s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  function setLang(lang) {
    if (!LANGS[lang]) return;
    localStorage.setItem("sbkj-lang", lang);
    var u = staticLangUrl(lang);
    if (u) { window.location.href = u; return; }
    if (lang === AUTHORED) return;
    // No version of this page in that language: go to that language's home
    // rather than half-translating an English page.
    window.location.href = lang === "en" ? "/" : "/" + lang + "/";
  }

  function createSwitcher() {
    var nav = document.querySelector(".site-nav");
    if (!nav) return;
    var wrap = document.createElement("div");
    wrap.className = "lang-switcher";
    var optionsHtml = "";
    for (var code in LANGS) optionsHtml += '<button class="lang-option" data-lang="' + code + '">' + LANGS[code].label + "</button>";
    wrap.innerHTML = '<button class="lang-toggle" id="sbLangToggle" aria-expanded="false" aria-label="Change language"><span id="sbLangCurrent"><svg class="lang-globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="lang-label">' + LANGS[currentLang].label + '</span></span><svg viewBox="0 0 12 12" width="10" height="10"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg></button><div class="lang-dropdown" id="sbLangDropdown">' + optionsHtml + '</div>';
    nav.parentElement.insertBefore(wrap, nav.nextSibling);
    var toggle = document.getElementById("sbLangToggle");
    var dropdown = document.getElementById("sbLangDropdown");
    toggle.addEventListener("click", function (e) { e.stopPropagation(); var open = dropdown.classList.toggle("lang-dropdown-open"); toggle.setAttribute("aria-expanded", open); });
    dropdown.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.dataset.lang); dropdown.classList.remove("lang-dropdown-open"); toggle.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("click", function () { dropdown.classList.remove("lang-dropdown-open"); toggle.setAttribute("aria-expanded", "false"); });
  }

  function init() {
    // Every page loads in its authored language; language changes only on an
    // explicit switcher click (owner decision 2026-06-12: the EN URL must never
    // auto-switch; extended 2026-12-02 to EN-only pages).
    createSwitcher();
    if (currentLang !== "en") loadLang(currentLang, applyTranslations);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.Taokron_i18n = { t: t, setLang: setLang, currentLang: function () { return currentLang; } };
})();
