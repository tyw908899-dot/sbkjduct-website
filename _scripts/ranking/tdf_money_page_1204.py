# 2026-12-04 RANKING lever 1 (TDF / lockformer cluster): upgrade /products/flange-and-forming (EN) to the
# "TDF flange machine" money page + exact-match links from 16 TDF/lockformer guides. Idempotent (marker tk-tdf-buy).
# RE-RUN after build_redesign.py regenerates category pages. Edits the deploy tree; sync_to_repo copies.
import re, json
ROOT = r"C:\Users\samta\taokron_deploy"
P = ROOT + r"\products\flange-and-forming.html"
MARK = "tk-tdf-buy"

ROWS = [  # catalogue specs only (product/*.html spec tables); budgets only where published on /pricing-and-lead-time
    ("tdf-flange", "TDF flange forming machine", "SBTDF-12", "Rolls the 35 mm TDF flange into the duct wall", "0.5–1.2 mm", "2.2 kW", "760 kg", "USD 3,500–6,000"),
    ("tdf-flange", "TDF flange forming machine", "SBTDF-1.5-16", "Same, heavier gauge", "0.8–1.5 mm", "4 kW", "910 kg", "USD 3,500–6,000"),
    ("lockformer", "Lockformer (Pittsburgh lock)", "SBLC-12 / SBLC-15", "Pittsburgh lock longitudinal seam", "0.4–1.2 / 0.7–1.5 mm", "1.5–3 kW", "150–350 kg", "USD 1,500–2,500"),
    ("transverse-duct-connector-flange", "TDC connector flange machine", "SBTDC-20A to 40A", "Separate TDC flange profile, strip 89–146 mm", "0.8–1.2 mm", "3–4 kW", "2,000–3,000 kg", "On request"),
    ("duct-zipper-tdf", "Duct zipper (seam closer)", "SBHF-1.5×1500TDF", "Closes the Pittsburgh seam, double-sided, up to 1500 mm", "0.8–1.5 mm", "4 kW hydraulic", "718 kg", "On request"),
    ("tdf-cleat-cutting", "TDF cleat cutting machine", "2 models", "Cuts cleats for TDF flange joints", "0.5–1.2 / 0.8–1.5 mm", "3 / 4 kW", "850 / 900 kg", "On request"),
    ("metal-bending-tdf", "TDF folding machine", "SBWS 1.5×1500 / 1.2×2000", "Folds TDF duct panels, 90°–180°", "0.4–1.5 / 0.4–1.2 mm", "Ask us", "318 / 418 kg", "On request"),
]
FAQ = [
    ("How much does a TDF flange machine cost?",
     "Typical budget for a TDF flange forming machine is USD 3,500–6,000 FOB, and USD 1,500–2,500 FOB for a Pittsburgh lockformer. The TDC connector flange machine, duct zipper, cleat cutter and TDF folding machine are quoted on request. See <a href=\"../pricing-and-lead-time\">pricing and lead time</a> for what changes the price."),
    ("What is the lead time?",
     "Single machines such as the TDF flange machine and lockformers usually ship 30–45 days from deposit."),
    ("Which TDF flange machine fits my sheet thickness?",
     "The SBTDF-12 forms 0.5–1.2 mm galvanized sheet and the SBTDF-1.5-16 forms 0.8–1.5 mm. Both roll a 35±0.5 mm flange height."),
    ("TDF or TDC: which flange system should I buy?",
     "TDF rolls the flange out of the duct wall itself on a TDF flange machine. TDC is a separate flange profile, rolled on the SBTDC connector flange machine and fitted to the duct ends. The <a href=\"../insights/tdf-vs-tdc-duct-flange\">TDF vs TDC guide</a> compares the two systems."),
    ("Which lockformer do I need?",
     "The SBLC-12 rolls a Pittsburgh lock on 0.4–1.2 mm sheet and the SBLC-15 on 0.7–1.5 mm. Read <a href=\"../insights/how-to-choose-a-lockformer-machine\">how to choose a lockformer machine</a> before you order."),
    ("What machines make a manual TDF rectangular duct cell?",
     "Typically a shear, a lockformer, a TDF flange forming machine, a TDF folding machine, and a duct zipper to close the seam, plus a corner machine for TDF corners. To do it in one pass from coil, look at our <a href=\"../products/auto-duct-lines\">auto duct lines</a>."),
    ("What power supply do these machines need?",
     "Standard supply is 380V / 50Hz / 3PH. Tell us your local voltage when you ask for a quote and we build to it."),
]

def section():
    trs = "".join(
        '<tr><th scope="row"><a href="../product/%s">%s</a></th><td>%s</td><td class="tk-wrap">%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>' % r
        for r in ROWS)
    faqs = "".join('<details class="pd-acc"><summary><h3>%s</h3></summary><div class="pd-acc-body"><p>%s</p></div></details>' % q for q in FAQ)
    return f'''
    <section class="{MARK}" id="tdf-flange-machine-compare">
      <div class="shell">
        <h2>TDF flange machine and lockformer comparison</h2>
        <p>Every machine for a TDF rectangular duct shop, one table. Specs are from our catalogue; budgets are typical FOB ranges. <a href="../pricing-and-lead-time">Pricing and lead time</a> explains what changes the price.</p>
        <div class="tk-tbl-wrap"><table class="tk-spec-tbl">
          <thead><tr><th scope="col">Machine</th><th scope="col">Model</th><th scope="col">What it does</th><th scope="col">Sheet thickness</th><th scope="col">Power</th><th scope="col">Weight</th><th scope="col">Typical budget</th></tr></thead>
          <tbody>{trs}</tbody>
        </table></div>
        <div class="tk-tdf-video"><video controls muted playsinline preload="none" poster="../assets/videos/tdf-flange.jpg" style="width:100%;max-width:880px;display:block;margin:1.5rem 0 .5rem;border-radius:8px;background:#000" aria-label="TDF flange machine roll-forming a transverse duct flange"><source src="../assets/videos/tdf-flange.mp4" type="video/mp4"></video>
        <p class="tk-muted">TDF flange machine running: the flange is rolled straight into the duct wall. More footage: <a href="../product/lockformer">lockformer rolling a Pittsburgh lock</a> and <a href="../product/duct-zipper-tdf">duct zipper closing a TDF seam</a>. Want a video of a specific model? <a href="https://wa.me/61435074994" target="_blank" rel="noopener">WhatsApp us</a>.</p></div>
        <h2>TDF flange machine FAQ</h2>
        <div class="tk-faq">{faqs}</div>
        <p>Guides: <a href="../insights/tdf-flange-machine-specs">TDF flange machine specs</a> · <a href="../insights/tdf-vs-tdc-duct-flange">TDF vs TDC</a> · <a href="../insights/tdf-vs-angle-flange">TDF vs angle flange</a> · <a href="../insights/tdf-corner-machines-buyer-guide">TDF corner machines</a> · <a href="../insights/how-to-choose-a-lockformer-machine">how to choose a lockformer machine</a> · <a href="../insights/duct-seam-closing-machine-buyer-guide">duct seam closing machines</a>.</p>
      </div>
    </section>
'''

CSS = f'''<style id="{MARK}-css">
.{MARK}{{padding:2.5rem 0 1rem}} .{MARK} h2{{margin:1.8rem 0 .8rem}}
.{MARK} .tk-tbl-wrap{{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--g2,#e5e5e5);border-radius:8px}}
.{MARK} .tk-spec-tbl{{border-collapse:collapse;width:100%;min-width:860px;font-size:.92rem}}
.{MARK} .tk-spec-tbl th,.{MARK} .tk-spec-tbl td{{padding:.6rem .75rem;border-bottom:1px solid var(--g2,#e5e5e5);text-align:left;white-space:nowrap;vertical-align:top}}
.{MARK} .tk-spec-tbl td.tk-wrap{{white-space:normal;min-width:200px}}
.{MARK} .tk-spec-tbl thead th{{background:var(--g1,#f5f5f5);font-weight:600}}
.{MARK} .tk-spec-tbl a{{color:inherit;text-decoration:underline;text-underline-offset:2px}}
.{MARK} .tk-muted{{color:var(--g5,#666);font-size:.92rem}}
.{MARK} .tk-faq h3{{display:inline;font-size:1rem;margin:0}}
</style>
'''

def ld():
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub(r"<[^>]+>", "", a)}} for q, a in FAQ]}
    vid = {"@context": "https://schema.org", "@type": "VideoObject", "name": "Taokron TDF Flange Roll Former in Action",
           "description": "Taokron TDF flange machine roll-forming an integrated transverse duct flange.",
           "thumbnailUrl": "https://taokron.com/assets/videos/tdf-flange.jpg", "uploadDate": "2026-07-08",
           "contentUrl": "https://taokron.com/assets/videos/tdf-flange.mp4", "duration": "PT11S",
           "publisher": {"@id": "https://taokron.com/#org"}}
    return "".join('<script type="application/ld+json">%s</script>\n' % json.dumps(x, ensure_ascii=False) for x in (faq, vid))

def page():
    s = open(P, encoding="utf8").read()
    if MARK in s:
        return "page: already"
    s = re.sub(r"<title>[^<]*</title>", "<title>TDF Flange Machine &amp; Lockformer: Duct Flange and Seam Machines | Taokron</title>", s, 1)
    s = s.replace('<h1 data-i18n="mach.cat.flange">Flange &amp; Forming</h1>', '<h1>TDF Flange Machines &amp; Lockformers <span class="tk-h1-sub">(Flange and Forming)</span></h1>', 1)
    assert "TDF Flange Machines &amp; Lockformers <span" in s
    s = s.replace("</head>", CSS + ld() + "</head>", 1)
    i = s.find('<section class="rd-quote" id="quote">')
    assert i > 0
    s = s[:i] + section().lstrip() + "\n    " + s[i:]
    open(P, "w", encoding="utf8", newline="").write(s)
    return "page: patched"

T = "Compare every TDF flange and seam machine side by side, with thicknesses and typical budgets: <a href=\"../products/flange-and-forming\">%s</a>."
LINKS = {  # guide -> exact-match anchor
    "tdf-flange-machine-specs": "TDF flange machines",
    "best-tdf-flange-machine-manufacturers": "TDF flange machine range",
    "tdf-flange-machine-comparison-engel-lockformer-vicon-taokron": "TDF flange machines",
    "tdf-vs-tdc-duct-flange": "TDF flange machine",
    "tdf-vs-angle-flange": "TDF flange machine",
    "tdf-corner-machines-buyer-guide": "TDF flange machines",
    "tdf-tdc-flange-corners-clips-supply": "TDF flange machine",
    "how-to-choose-a-lockformer-machine": "lockformer machines",
    "alternatives-to-lockformer": "lockformer machine range",
    "alternatives-to-lockformer-vulcan-plasma": "lockformer machines",
    "best-pittsburgh-lock-machine-manufacturers": "lockformer machines",
    "pittsburgh-lock-machine-comparison-lockformer-engel-vicon-taokron": "lockformer machines",
    "pittsburgh-lock-vs-snaplock": "lockformer machine",
    "duct-seam-closing-machine-buyer-guide": "TDF flange machine",
    "angle-iron-flange-machine-specs": "TDF flange machine",
    "duct-seam-joint-types-compared": "lockformer machine",
}

def links():
    n = 0
    for slug, anchor in LINKS.items():
        f = ROOT + r"\insights\%s.html" % slug
        s = open(f, encoding="utf8").read()
        if MARK in s:
            continue
        m = re.search(r'<p class="article-lead"[^>]*>.*?</p>', s, re.S)
        assert m, f
        add = '\n<p class="%s-link">%s</p>' % (MARK, T % anchor)
        s = s[:m.end()] + add + s[m.end():]
        open(f, "w", encoding="utf8", newline="").write(s)
        n += 1
    return "links added %d" % n

if __name__ == "__main__":
    print(page()); print(links())
