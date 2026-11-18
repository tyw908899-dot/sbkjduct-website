"""Build 4 customer-story case studies (2026-11-18): Pete (USA, 2008 -> 2026),
Paul (UK factory visit), Australian spiral shop (15 years, anonymous), Miami install.
Header/footer are copied from the Kavanagh case study so they stay in sync."""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
TPL = (ROOT / "case-studies/australia-kavanagh-sydney-spiral-duct.html").read_text(encoding="utf-8")
HEADER = TPL[TPL.index('<body class="site-body">'):TPL.index('<main id="main">')]
FOOTER = TPL[TPL.index('</main>'):]
CLARITY = TPL[TPL.index('  <script type="text/javascript">'):TPL.index('</head>')]
IMG = "https://taokron.com/assets/images/case-studies/"
DATE = "2026-11-18"
DT = DATE + "T00:00:00+11:00"


def fig(name, alt, cap, w, h, eager=False, maxw=None):
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    style = f"margin:1.5rem auto;max-width:{maxw}px" if maxw else "margin:1.5rem 0"
    return (f'<figure class="case-figure" style="{style}"><picture>'
            f'<source type="image/avif" srcset="../assets/images/case-studies/{name}.avif">'
            f'<source type="image/webp" srcset="../assets/images/case-studies/{name}.webp">'
            f'<img {load} decoding="async" src="../assets/images/case-studies/{name}.jpg" alt="{alt}" '
            f'width="{w}" height="{h}" style="width:100%;height:auto;border-radius:8px"></picture>'
            f'<figcaption style="font-size:.9rem;opacity:.75;margin-top:.4rem">{cap}</figcaption></figure>')


def table(rows):
    body = "".join(f'<tr><th scope="row">{k}</th><td>{v}</td></tr>' for k, v in rows)
    return f'<table class="spec-table"><tbody>{body}</tbody></table>'


def page(p):
    url = f"https://taokron.com/case-studies/{p['slug']}"
    images = [IMG + i + ".jpg" for i in p["images"]]
    graph = [
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://taokron.com/"},
            {"@type": "ListItem", "position": 2, "name": "Case Studies", "item": "https://taokron.com/case-studies/"},
            {"@type": "ListItem", "position": 3, "name": p["crumb"], "item": url}]},
        {"@type": "Article", "@id": url, "url": url, "headline": p["h1"], "description": p["desc"],
         "datePublished": DT, "dateModified": DT, "author": {"@id": "https://taokron.com/#org"},
         "publisher": {"@id": "https://taokron.com/#org"}, "image": images, "inLanguage": "en",
         "contentLocation": {"@type": "Place", "name": p["place"]},
         "mentions": [{"@type": "Product", "name": n, "url": "https://taokron.com/" + u} for n, u in p["mentions"]]},
    ]
    if p.get("video"):
        graph.append(p["video"])
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    og = IMG + p["images"][0] + ".jpg"
    head = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="theme-color" content="#000000" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{p["title"]}</title>
  <meta name="description" content="{p["desc"]}" />
  <link rel="canonical" href="{url}" />
  <link rel="alternate" hreflang="en" href="{url}" />
  <link rel="alternate" hreflang="x-default" href="{url}" />
  <meta name="author" content="Taokron" />
  <meta name="geo.region" content="{p["geo"]}" />
  <meta name="geo.placename" content="{p["geoname"]}" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <meta property="og:site_name" content="Taokron" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="{p["h1"]}" />
  <meta property="og:description" content="{p["desc"]}" />
  <meta property="og:url" content="{url}" />
  <meta property="og:image" content="{og}" />
  <meta property="og:image:alt" content="{p["ogalt"]}" />
  <meta name="twitter:image" content="{og}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@taokron" />
  <link rel="icon" href="../favicon.svg" type="image/svg+xml" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="stylesheet" href="../assets/css/styles.css?v=65" />
  <script type="application/ld+json">{ld}</script>
{CLARITY}</head>
'''
    related = "".join(f"<li>{r}</li>" for r in p["related"])
    main = f'''<main id="main">
    <nav class="breadcrumbs-wrap"><div class="shell"><nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../" data-i18n="nav.home">Home</a></li><li><a href="./">Case Studies</a></li><li aria-current="page"><span>{p["crumb"]}</span></li></ol></nav></div></nav>
    <section class="section page-hero">
      <div class="shell">
        <p class="eyebrow">{p["eyebrow"]}</p>
        <h1 class="page-title">{p["h1"]}</h1>
        <p class="page-lead article-lead">{p["lead"]}</p>
        <p class="article-byline"><span class="article-byline-author">Written by <a href="../about" rel="author">Taokron</a></span><span class="article-byline-sep">&middot;</span><span>Published <time datetime="{DATE}">November 18, 2026</time></span></p>
      </div>
    </section>

    <section class="section">
      <div class="shell"><div class="content-narrow">
{p["body"]}

        <h2>Related</h2>
        <ul>{related}</ul>
      </div></div>
    </section>

    <section class="section bg-subtle">
      <div class="shell"><div class="content-narrow">
        <div class="promise-callout">
          <span class="promise-label">12-hour reply</span>
          <p class="promise-text">{p["cta"]}</p>
          <a href="../contact?source=case-{p["src"]}" class="btn btn-primary">Request a quote</a>
        </div>
      </div></div>
    </section>
  '''
    html = head + HEADER + main + FOOTER
    assert "—" not in p["body"] + p["lead"], "no em dashes"
    for bad in ("China", "Chinese", "SBKJ", "partner factory", "fully automatic"):
        assert bad.lower() not in (p["body"] + p["lead"] + p["desc"]).lower(), bad
    (ROOT / "case-studies" / (p["slug"] + ".html")).write_text(html, encoding="utf-8")
    print("wrote", p["slug"])


REL_ALL = '<a href="./">All case studies</a>'

PAGES = [
dict(
 slug="usa-returning-customer-2008-2026",
 title="US Duct Shop Case Study: First Visit in 2008, Second Order in 2026 | Taokron",
 crumb="USA, customer since 2008",
 eyebrow="Case study &middot; USA &middot; 2008 and 2026",
 h1="A US duct shop owner: first visit to our factory in 2008, back for his next machines in 2026",
 desc="A US shop owner visited our factory in 2008 and bought his machines from Ryan's father. In 2026 he came back and ordered a TDC flange forming machine and an auto corner making machine, this time from Ryan.",
 lead="In 2008 a shop owner came over from the United States, walked our factory floor and bought his machines from Ryan's father. Eighteen years later he came back, and this time he dealt with Ryan. In 2026 his shop ordered a TDC flange forming machine and an auto corner making machine from us.",
 place="United States", geo="US", geoname="United States",
 images=["usa-customer-2008-factory-visit", "usa-customer-2008-with-our-team", "usa-customer-2026-visit-catalogue"],
 ogalt="Our US customer holding up a flange ring on our factory floor in 2008",
 mentions=[("TDC flange forming machine", "product/transverse-duct-connector-flange"), ("Auto Corner Making Machine", "product/auto-corner-making")],
 body="\n".join([
  fig("usa-customer-2008-factory-visit", "Our US customer holding up a flange ring on our factory floor during his 2008 visit", "2008: on our factory floor, holding up a flange ring.", 960, 720, eager=True),
  "<h2>At a glance</h2>",
  table([("Customer", "Owner of a mechanical and sheet metal shop"), ("Country", "United States"),
         ("First visit", "2008, at our factory, buying from Ryan's father"),
         ("2026 order", '<a href="../product/transverse-duct-connector-flange">TDC flange forming machine</a> (T-35DC profile), <a href="../product/auto-corner-making">auto corner making machine</a> and the matching corner die'),
         ("Power", "208 V, 3-phase, 60 Hz, built for the US supply")]),
  "<h2>2008: the first visit</h2>",
  "<p>In 2008 he came to the factory himself, spent time with our team on the floor and bought his machines from Ryan's father.</p>",
  fig("usa-customer-2008-with-our-team", "Our US customer with members of our team on the factory floor in 2008", "The same 2008 visit, with some of our team.", 960, 720),
  "<h2>2026: the next order</h2>",
  fig("usa-customer-2026-visit-catalogue", "Our US customer's business partner going through the catalogue with our team, with TDC flange and corner samples on the table", "2026: his business partner came to see us too, with TDC flange and corner samples on the table.", 1080, 1350, maxw=560),
  "<p>In 2026 he came back to us for his next machines. The order was a TDC flange forming machine for the T-35DC profile, an auto corner making machine to punch the matching corners, and the corner die, all wired for 208 V, 3-phase, 60 Hz. Before the machines arrived we sent his team setup videos for each step, so they could get the line ready in their own time.</p>",
  "<h2>Why we like telling this one</h2>",
  "<p>Duct machines are a long purchase. Nobody comes back to the same supplier after 18 years unless the first experience was a good one. On our side the account went from father to son, and that is how we like to work: the people who sold you your first machine are still here when you want the next one.</p>",
 ]),
 related=['<a href="../product/transverse-duct-connector-flange">TDC flange forming machine</a>', '<a href="../product/auto-corner-making">Auto corner making machine</a>',
          '<a href="usa-auto-duct-line-install-2026">USA</a>: an auto duct line installed in October 2026', '<a href="../regions/north-america">Taokron in North America</a>', REL_ALL],
 cta="Thinking about TDC or TDF flange and corners in house? Tell us your duct sizes and power supply, and we will send a machine list and a quotation within 12 hours.",
 src="usa-2008",
),
dict(
 slug="uk-factory-visit-stitchwelder",
 title="UK Duct Manufacturer Visits Our Factory, Orders a Stitchwelder | Taokron",
 crumb="UK factory visit",
 eyebrow="Case study &middot; United Kingdom &middot; November 2026",
 h1="A UK ductwork manufacturer: an afternoon at our factory, and a deposit five days later",
 desc="The owner of a ductwork manufacturer in England visited our factory on 12 November 2026. Five days later his deposit was in for an SB-ZF1500 automatic stitchwelder and a 2000 W handheld laser welder.",
 lead="Our customer runs a ductwork manufacturer in England. In November 2026 he was already travelling for trade shows, so he added an afternoon at our factory. He walked the floor with his colleagues and watched the machines run. Five days later his deposit was in for an SB-ZF1500 automatic stitchwelder and a 2000 W handheld laser welder.",
 place="United Kingdom", geo="GB", geoname="United Kingdom",
 images=["uk-factory-visit-group", "uk-factory-visit-line"],
 ogalt="A UK customer and his colleagues with our team on the factory floor, November 2026",
 mentions=[("Automatic Stitchwelder SB-ZF1500", "product/sb-zf1500"), ("Handheld Laser Welding Machine", "product/handheld-laser-welding")],
 body="\n".join([
  fig("uk-factory-visit-group", "A UK customer and his colleagues with our team on the factory floor, November 2026", "12 November 2026: our UK customer and his colleagues with our team.", 1600, 900, eager=True),
  "<h2>At a glance</h2>",
  table([("Customer", "Ductwork manufacturer"), ("Country", "United Kingdom"), ("Factory visit", "12 November 2026"),
         ("Order", '<a href="../product/sb-zf1500">SB-ZF1500 automatic stitchwelder</a> and a <a href="../product/handheld-laser-welding">2000 W handheld laser welding machine</a>'),
         ("Deposit", "Received 17 November 2026"), ("Shipping", "Sea freight to the UK")]),
  "<h2>The visit</h2>",
  "<p>We picked him up after a morning meeting and had him on our floor by early afternoon. He did what experienced buyers do: stood at the machines, filmed them running and talked to the people who build them. He looked at more than he came for, including the round flange machines and the hoop machine, and asked for prices on the lot.</p>",
  fig("uk-factory-visit-line", "UK visitors filming a duct machine demonstration on our factory floor", "Filming a run on the factory floor.", 1422, 800),
  "<h2>The order</h2>",
  "<p>He started with two machines. The <a href=\"../product/sb-zf1500\">SB-ZF1500</a> closes longitudinal seams on duct and fittings, and the <a href=\"../product/handheld-laser-welding\">handheld laser welder</a> takes care of the welding jobs that do not fit a fixed machine. The proforma went out on 16 November and the deposit landed on 17 November.</p>",
  "<h2>Come and see for yourself</h2>",
  "<p>A video shows you a machine running. Standing next to it shows you how it is built, how loud it is and how the people who make it answer a hard question. If you can visit before you buy, we would like you to. Tell us when you are travelling and we will work around it.</p>",
 ]),
 related=['<a href="../product/sb-zf1500">Automatic stitchwelder SB-ZF1500</a>', '<a href="../product/handheld-laser-welding">Handheld laser welding machine</a>',
          '<a href="../factory">Our factory</a>', '<a href="../regions/united-kingdom">Taokron in the UK</a>', REL_ALL],
 cta="Planning a factory visit, or want the machines quoted first? Tell us what you make and when you are travelling, and we will reply within 12 hours.",
 src="uk-visit",
),
dict(
 slug="australia-spiral-duct-shop-15-years",
 title="11 Machines, 15+ Years, First Service Call: Australian Spiral Duct Shop | Taokron",
 crumb="Australian spiral duct shop, since 2011",
 eyebrow="Case study &middot; Australia &middot; 2011 to 2026",
 h1="An Australian spiral duct maker: 11 machines since 2011, and the first service call in 2026",
 desc="By December 2011 an Australian spiral duct manufacturer had bought 11 machines from us, painted in their own green. They ran for more than 15 years without a problem. In May 2026 one needed attention for the first time, and we went to their factory and fixed it.",
 lead="By December 2011 one of Australia's spiral duct manufacturers had bought 11 machines from us, painted in their own company green. For more than 15 years they ran without a problem. In May 2026 one of them needed attention for the first time, so we went to their factory and fixed it.",
 place="Australia", geo="AU", geoname="Australia",
 images=["australia-spiral-service-forming-head", "australia-spiral-service-decoiler"],
 ogalt="Forming head of a green spiral tubeformer at an Australian duct shop, May 2026",
 mentions=[("Spiral Tubeformer SBTF-1602", "product/sbtf-1602"), ("Spiral Tubeformer SBTF-2020", "product/sbtf-2020"), ("Gorelocker SBWT-1000", "product/sbwt-1000")],
 body="\n".join([
  fig("australia-spiral-service-forming-head", "Forming head of a green spiral tubeformer with finished spiral duct behind it, Australia, May 2026", "May 2026: the forming head of one of their spiral machines, with their duct stacked behind it.", 1000, 1000, eager=True, maxw=640),
  "<h2>At a glance</h2>",
  table([("Customer", "Spiral duct manufacturer in Australia (name left out)"), ("Machines", "11, bought by December 2011, in the customer's green"),
         ("Running", "More than 15 years before the first service call"), ("Service", "May 2026, at their factory")]),
  "<h2>What they bought</h2>",
  "<p>Round duct, fittings and the jobs around them, in one shop:</p>",
  "<ul><li><a href=\"../product/sbtf-1602\">Spiral tubeformer SBTF-1602</a></li><li><a href=\"../product/sbtf-2020\">Spiral tubeformer SBTF-2020</a></li><li>Corrugated pipe machine</li><li>Oval duct machine</li><li><a href=\"../product/sbwt-1000\">Gorelocker SBWT-1000</a> for gored elbows</li><li>Angle ring roller BJY-50</li><li>Seam welder SBFN-55</li><li>Spot welder SBDN-40</li><li>Electric beading machine SBLX-15</li><li>Two electric plate rolls (1.5 x 1270 and 2 x 1027)</li></ul>",
  "<h2>The first service call, 15 years on</h2>",
  "<p>A spiral machine works hard. Coil goes in, duct comes out, shift after shift. These machines did that for more than 15 years before one of them needed us. When it did, in May 2026, we went to their factory and fixed it on site.</p>",
  fig("australia-spiral-service-decoiler", "Green coil decoiler feeding strip into a spiral tubeformer at an Australian duct shop", "The decoiler, still in the same green.", 1000, 1298, maxw=560),
  "<h2>Our machines in Australia since 2009</h2>",
  "<p>This shop is not the only one. From our own sales records, in Queensland, Victoria, New South Wales, Western Australia and the Northern Territory:</p>",
  "<ul><li><strong>2009:</strong> an auto duct line, a spiral tubeformer, a hydraulic elbow machine, a flexible aluminium duct machine and a six-function lockformer</li><li><strong>2011:</strong> two more spiral tubeformers, two flexible duct machines, a corner notcher, and the 11 machines in this story</li><li><strong>2012:</strong> an electric shear, a TDF flange machine and a snap lock machine</li><li><strong>2026, Canberra:</strong> <a href=\"australia-airtemp-canberra-duct-shop\">a complete 8-machine duct shop for Airtemp</a></li><li><strong>2026, Sydney:</strong> <a href=\"australia-kavanagh-sydney-spiral-duct\">an SBTF-1602 for Kavanagh Industries</a></li></ul>",
  "<p>Our Australian liaison is in Box Hill North, Victoria, so when a machine here needs help, we are not a time zone away.</p>",
 ]),
 related=['<a href="../product/sbtf-1602">Spiral tubeformer SBTF-1602</a>', '<a href="australia-kavanagh-sydney-spiral-duct">Kavanagh Industries, Sydney</a>',
          '<a href="australia-airtemp-canberra-duct-shop">Airtemp Canberra</a>', '<a href="../support">Support and spare parts</a>', '<a href="../regions/australia">Taokron in Australia</a>', REL_ALL],
 cta="Adding round duct capacity, or replacing an old spiral machine? Tell us your diameters and material, and we will send a recommendation and a quotation within 12 hours.",
 src="australia-15-years",
),
dict(
 slug="usa-auto-duct-line-install-2026",
 title="US Duct Shop Case Study: Auto Duct Line Installed, October 2026 | Taokron",
 crumb="USA, auto duct line install",
 eyebrow="Case study &middot; USA &middot; Installed October 2026",
 h1="A US duct shop: an auto duct line installed and running, October 2026",
 desc="In October 2026 our installation team set up an auto duct line for a duct shop in the United States. Photos and video from commissioning: coil in, cut sheet, lockformer, and finished duct off the folder.",
 lead="In October 2026 our installation team flew to the United States to set up an auto duct line for a duct shop there. The video below was filmed on site during commissioning: coil in at one end, cut sheet along the line, then the lockformer and the folder, and a finished duct wrap lifted off at the end.",
 place="United States", geo="US", geoname="United States",
 images=["usa-auto-duct-line-install-crew"],
 ogalt="Shop crew and our installation team in front of the new auto duct line, USA",
 mentions=[("Auto duct production lines", "categories/auto-duct-lines")],
 video={"@type": "VideoObject", "name": "Auto duct line running in a US duct shop", "description": "Our auto duct line running during commissioning at a duct shop in the United States, October 2026.",
        "thumbnailUrl": IMG + "usa-auto-duct-line-poster.jpg", "contentUrl": "https://taokron.com/assets/videos/usa-auto-duct-line.mp4",
        "uploadDate": DT, "duration": "PT47S", "publisher": {"@id": "https://taokron.com/#org"}},
 body="\n".join([
  fig("usa-auto-duct-line-install-crew", "The shop crew and our installation team in front of the new auto duct line", "Done: the shop crew and our installation team in front of the new line.", 1600, 1200, eager=True),
  "<h2>At a glance</h2>",
  table([("Site", "Duct shop in the United States"), ("Installed", "October 2026"), ("Equipment", '<a href="../categories/auto-duct-lines">Auto duct line</a> for rectangular duct'),
         ("Our part", "On-site installation and commissioning")]),
  "<h2>The line running</h2>",
  '<figure class="case-figure" style="margin:1.5rem auto;max-width:320px"><video controls muted playsinline preload="none" poster="../assets/images/case-studies/usa-auto-duct-line-poster.jpg" width="540" height="960" style="width:100%;height:auto;aspect-ratio:9/16;border-radius:8px;background:#000"><source src="../assets/videos/usa-auto-duct-line.mp4" type="video/mp4"></video><figcaption style="font-size:.9rem;opacity:.75;margin-top:.4rem">Commissioning: from the coil end to a finished duct wrap.</figcaption></figure>',
  "<p>An auto duct line takes coil in at one end and gives you cut, notched, seamed and folded duct wraps at the other, so the shop stops cutting and folding every piece by hand.</p>",
  "<h2>Installing in the US</h2>",
  "<p>Our team goes to site for line installs. They set the line up, run it with your material and train your operators on it.</p>",
 ]),
 related=['<a href="../categories/auto-duct-lines">Auto duct production lines</a>', '<a href="usa-returning-customer-2008-2026">A US customer since 2008</a>, back for his next machines',
          '<a href="../insights/choosing-auto-duct-line">How to choose an auto duct line</a>', '<a href="../regions/north-america">Taokron in North America</a>', REL_ALL],
 cta="Planning an auto duct line? Tell us the duct sizes, gauges and power supply in your shop, and we will send a line layout and a quotation within 12 hours.",
 src="usa-install",
),
]

if __name__ == "__main__":
    for p in PAGES:
        page(p)
