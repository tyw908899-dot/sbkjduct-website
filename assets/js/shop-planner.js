/* Duct shop planner (2026-11-22). Visitor picks what they make, flange, sheet width,
   output and budget style; gets a machine list with roles, published price ranges,
   and a one-click WhatsApp / quote form handoff carrying the whole plan.
   Rules (Ryan 11/21): auto line = Line V or Line III only; corners = corner machine or
   finished corners; fittings = pneumatic folding; spiral = SBTF-1602 / SBTF-1500;
   elbows = cutting + roll bending + stitch welder + Gorelocker, or finished elbows.
   Price ranges: only the ones published on /pricing-and-lead-time. */
(function () {
  var root = document.getElementById("shopPlanner");
  if (!root) return;
  var WA = "61435074994";
  // 2026-11-24: translated pages (/<lang>/plan-your-duct-shop) carry their strings in
  // #spT spans (data-s key, text set by gen_lang_pages). Display uses them; the WhatsApp
  // / email plan stays in English so the sales team reads every plan the same way.
  var LANG = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  var PBASE = LANG === "en" ? "/" : "/" + LANG + "/";
  function T(k, en) {
    var el = root.querySelector('#spT [data-s="' + k + '"]');
    var v = el && el.textContent.trim();
    return v || en;
  }
  function F(k, en, o) { return T(k, en).replace(/\{(\w)\}/g, function (_, x) { return o[x]; }); }

  var M = {
    "sbal-v": { n: "Auto Duct Line V (SBAL-V)", r: "U-shape automatic duct line: coil in, duct panels out, ready for TDF, angle flange or drive cleat joints. 1 operator, 800-2,500 m² a day.", p: [60000, 80000] },
    "sbal-iii": { n: "Auto Duct Line III (SBAL-III)", r: "Automatic duct line with two electrical feeding units, hydraulic notching and shearing. 1-2 operators, about 1,000 m² per 8-hour shift.", p: [20000, 35000] },
    "tdf-flange": { n: "TDF Flange Forming Machine", r: "Forms the TDF flange profile, so duct sections bolt together with corners and clips.", p: [3500, 6000] },
    "transverse-duct-connector-flange": { n: "TDC Flange Forming Machine", r: "Rolls the TDC connector flange profile for shops that join duct with TDC." },
    "lockformer": { n: "Lockformer (Pittsburgh)", r: "Forms the Pittsburgh lock seam on duct panels and fittings.", p: [1500, 2500] },
    "duct-zipper-tdf": { n: "Duct Zipper (seam closing)", r: "Closes the duct seam automatically, PLC controlled, sections up to 1,500 mm long. Nobody hammers seams by hand." },
    "pneumatic-corner-mounting": { n: "Corner Inserting Machine", r: "Presses TDF corners into the flange ends of each duct section (SBCC)." },
    "auto-corner-making": { n: "Auto Corner Making Machine", r: "Makes your own TDF corners, up to 120 pieces a minute." },
    "plasma-cutter": { n: "CNC Plasma Cutter", r: "Cuts flat patterns for elbows, transitions, offsets and tees from nested sheet." },
    "laser-cutting": { n: "Fiber Laser Cutter, 3 kW", r: "1,500 x 4,000 mm bed. Cleaner, faster fitting cuts than plasma, and 1.5 m wide so it fits in a container." },
    "pneumatic-folding": { n: "Pneumatic Folding Machine", r: "Folds the cut fitting panels: elbows, reducers, offsets." },
    "sbtf-1602": { n: "Spiral Tubeformer SBTF-1602", r: "Spiral round duct Ø80-1,600 mm. Patented flying slitter and automatic length control.", p: [28000, 40000] },
    "sbtf-1500": { n: "Spiral Tubeformer SBTF-1500", r: "Spiral round duct Ø80-1,500 mm with saw blade cut-off. The lower-cost spiral machine." },
    "roll-bending": { n: "Roll Bending Machine", r: "Rolls the cut elbow gores into round sections." },
    "stitch-welder": { n: "Stitch Welder", r: "Welds the straight seam of each rolled gore." },
    "sbem-1250": { n: "Gorelocker SBEM-1250", r: "Locks the gores together into a finished round elbow, Ø100-1250 mm.", p: [15000, 26000] }
  };

  var S = { make: { rect: true }, flange: "tdf", width: "1250", out: "m", style: "budget" };

  function plan() {
    var auto = S.style === "auto";
    var groups = [];
    var cutter = auto ? "laser-cutting" : "plasma-cutter";
    if (S.make.rect) {
      var line = (auto || S.out === "l") ? "sbal-v" : "sbal-iii";
      var g = [line];
      g.push(S.flange === "tdc" ? "transverse-duct-connector-flange" : "tdf-flange");
      g.push("lockformer", "duct-zipper-tdf", "pneumatic-corner-mounting");
      if (auto) g.push("auto-corner-making");
      g.push(cutter, "pneumatic-folding");
      groups.push({ t: "Rectangular duct", tk: "g.rect", ids: g,
        note: [auto ? "" : T("note.corners", "Corners: buy finished TDF corners from us instead of making them. Add the Auto Corner Making Machine later when volume grows."),
               S.flange === "unsure" ? T("note.unsure", "Not sure about TDF or TDC? Most shops outside the US use TDF. Tell us your joint and we match it.") : "",
               // 2026-12-16: catalogue rates SBAL-III ~1,000 m2 per 8-h shift, SBAL-V 800-2,500 m2/day,
               // so the budget pick (SBAL-III) at 1,000-2,000 m2/day means two shifts.
               (!auto && S.out === "m") ? T("note.shifts", "At 1,000-2,000 m² a day, plan two shifts on the SBAL-III (about 1,000 m² per 8-hour shift), or pick High automation for the SBAL-V (800-2,500 m² a day).") : ""].join(" ").trim() });
    }
    if (S.make.spiral) {
      groups.push({ t: "Spiral round duct", tk: "g.spiral", ids: ["sbtf-1602"],
        note: auto ? "" : T("note.spiral", "Tighter budget? The SBTF-1500 (Ø80-1,500 mm, saw blade cut-off) is the lower-cost spiral machine.") });
    }
    if (S.make.elbow) {
      var e = [];
      if (!S.make.rect) e.push(cutter);
      e.push("roll-bending", "stitch-welder", "sbem-1250");
      groups.push({ t: "Round elbows", tk: "g.elbow", ids: e, note: T("note.elbow", "Or skip these machines and buy finished elbows from us. Many shops start that way.") });
    }
    return groups;
  }

  function money(n) { return "USD " + n.toLocaleString("en-US"); }

  function render() {
    root.querySelectorAll("[data-k]").forEach(function (b) {
      var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
      var on = k === "make" ? !!S.make[v] : S[k] === v;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    root.querySelectorAll("[data-only=rect]").forEach(function (el) { el.hidden = !S.make.rect; });

    var groups = plan(), out = root.querySelector(".sp-result-list");
    var lo = 0, hi = 0, priced = 0, total = 0, lines = [];
    out.innerHTML = "";
    if (!groups.length) {
      out.innerHTML = '<p class="sp-empty">' + T("empty", "Pick at least one thing you make.") + '</p>';
    }
    groups.forEach(function (g) {
      var sec = document.createElement("div");
      sec.className = "sp-group";
      var h = '<h3>' + T(g.tk, g.t) + '</h3><ol class="sp-machines">';
      lines.push(g.t + ":");
      g.ids.forEach(function (id) {
        var m = M[id]; total++;
        var tag = m.p ? money(m.p[0]) + " - " + money(m.p[1]).replace("USD ", "") : T("price.q", "Price in your quote");
        if (m.p) { lo += m.p[0]; hi += m.p[1]; priced++; }
        h += '<li><a href="' + PBASE + 'product/' + id + '"><span class="sp-img"><img src="/assets/images/' + id + '.webp" alt="" loading="lazy" decoding="async"></span>' +
             '<span class="sp-txt"><strong>' + T("n." + id, m.n) + '</strong><span>' + T("r." + id, m.r) + '</span><em class="' + (m.p ? "" : "sp-q") + '">' + tag + '</em></span></a></li>';
        lines.push("- " + m.n);
      });
      h += "</ol>";
      if (g.note) h += '<p class="sp-note">' + g.note + "</p>";
      sec.innerHTML = h;
      out.appendChild(sec);
    });

    var sum = root.querySelector(".sp-sum");
    var outTxt = { s: "under 1,000", m: "1,000-2,000", l: "over 2,000" }[S.out];
    var spec = [], loc = [];
    if (S.make.rect) {
      spec.push((S.flange === "unsure" ? "TDF or TDC (not sure)" : S.flange.toUpperCase()) + " flange");
      spec.push(S.width === "unsure" ? "sheet width not sure" : S.width + " mm sheet");
      spec.push(outTxt + " m²/day");
      loc.push(S.flange === "unsure" ? T("spec.flange.unsure", "TDF or TDC (not sure)") : F("spec.flange", "{x} flange", { x: S.flange.toUpperCase() }));
      loc.push(S.width === "unsure" ? T("spec.width.unsure", "sheet width not sure") : F("spec.width", "{x} mm sheet", { x: S.width }));
      loc.push(F("spec.out", "{x} m²/day", { x: T("out." + S.out, outTxt) }));
    }
    spec.push(S.style === "auto" ? "high automation" : "lowest cost");
    loc.push(S.style === "auto" ? T("style.auto", "high automation") : T("style.budget", "lowest cost"));
    root.querySelector(".sp-spec").textContent = loc.join(" · ");
    root.querySelector(".sp-count").textContent = total === 1 ? T("count.1", "1 machine") : F("count.n", "{n} machines", { n: total });
    if (priced) {
      sum.hidden = false;
      sum.querySelector("strong").textContent = money(lo) + " - " + money(hi).replace("USD ", "");
      sum.querySelector("span").textContent = priced === total
        ? T("sum.all", "Published 2026 budget range, FOB.")
        : F("sum.part", "{p} of {t} machines have a published range (FOB). The other {o} are priced in your quote.", { p: priced, t: total, o: total - priced });
    } else { sum.hidden = true; }

    var msg = "Hi Taokron, I used the duct shop planner on taokron.com" + (LANG === "en" ? "" : " (" + LANG + ")") + ".\n" + spec.join(", ") + "\n" + lines.join("\n") + "\nPlease send price and lead time.";
    root.querySelector(".sp-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
    root._msg = msg;
  }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-k]");
    if (b) {
      var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
      if (k === "make") {
        if (S.make[v] && Object.keys(S.make).filter(function (x) { return S.make[x]; }).length === 1) return;
        S.make[v] = !S.make[v];
      } else S[k] = v;
      render();
      return;
    }
    var q = e.target.closest(".sp-quote");
    if (q) {
      var ta = document.getElementById("pq-message");
      if (ta) {
        e.preventDefault();
        ta.value = root._msg;
        var src = document.getElementById("productQuoteLeadSource");
        if (src && src.value.indexOf("planner") < 0) src.value = (src.value ? src.value + " · " : "") + "duct shop planner";
        var f = document.getElementById("quote") || ta;
        f.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(function () { var n = document.getElementById("pq-name"); if (n) n.focus({ preventScroll: true }); }, 600);
      }
    }
  });

  render();
})();
