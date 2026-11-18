"""One-off 2026-11-18: link the 4 new customer stories from case-studies/index, sitemap and region pages."""
import re, os
os.chdir(os.path.join(os.path.dirname(__file__), '..'))


def card(img, w, h, alt, href, head, meta, text):
    return f'''          <article class="case-card">
            <picture><source type="image/avif" srcset="../assets/images/case-studies/{img}.avif"><source type="image/webp" srcset="../assets/images/case-studies/{img}.webp"><img src="../assets/images/case-studies/{img}.jpg" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:8px;margin-bottom:.8rem"></picture>
            <h3><a href="{href}">{head}</a></h3>
            <p class="case-meta">{meta}</p>
            <p>{text}</p>
          <p class="case-cta"><a href="../contact?source=case-study">Quote a similar line &rarr;</a> &middot; <a href="https://wa.me/61435074994" target="_blank" rel="noopener">WhatsApp</a></p>
          </article>
'''


STORIES = [
    ("uk-hertford-factory-visit-stitchwelder", "Paul, Hertford UK: an afternoon at our factory, and a deposit five days later",
     card("uk-hertford-factory-visit-group", 1600, 900, "Paul and his colleagues with our team on the factory floor", "uk-hertford-factory-visit-stitchwelder",
          "United Kingdom &middot; Paul visits our factory, and orders five days later",
          "<strong>Country:</strong> United Kingdom (Hertford) &middot; <strong>Machines:</strong> SB-ZF1500 stitchwelder, handheld laser welder &middot; <strong>Visit:</strong> November 2026",
          "A Hertford ductwork manufacturer spent an afternoon on our factory floor and paid the deposit five days later."),
     "uk-hertford-factory-visit-group", "UK ductwork manufacturer with our team on the factory floor, November 2026"),
    ("usa-raleigh-returning-customer-2008-2026", "Pete, Raleigh NC: he first visited our factory in 2008, and came back in 2026",
     card("usa-pete-2008-factory-visit", 960, 720, "Pete holding up a flange ring at our factory in 2008", "usa-raleigh-returning-customer-2008-2026",
          "USA &middot; Pete, Raleigh NC: first visit in 2008, second order in 2026",
          "<strong>Country:</strong> USA (Raleigh, NC) &middot; <strong>Machines:</strong> TDC flange forming machine, auto corner making machine &middot; <strong>Customer since:</strong> 2008",
          "Pete bought his first machines from Ryan&rsquo;s father in 2008. Eighteen years later he came back and bought from Ryan."),
     "usa-pete-2008-factory-visit", "Pete from Raleigh NC at our factory in 2008"),
    ("australia-spiral-duct-shop-15-years", "An Australian spiral duct maker: 11 machines since 2011, and the first service call in 2026",
     card("australia-spiral-service-forming-head", 1000, 1000, "Forming head of a green spiral tubeformer at an Australian duct shop", "australia-spiral-duct-shop-15-years",
          "Australia &middot; 11 machines since 2011, first service call in 2026",
          "<strong>Country:</strong> Australia &middot; <strong>Machines:</strong> 2 spiral tubeformers, gorelocker, oval, corrugated and 6 more &middot; <strong>Running since:</strong> 2011",
          "More than 15 years without a problem. When one machine needed help in May 2026, we went to the factory and fixed it. Plus our installs in Australia since 2009."),
     "australia-spiral-service-forming-head", "Spiral tubeformer at an Australian duct shop, running since 2011"),
    ("usa-miami-auto-duct-line-install", "Miami, Florida: an auto duct line installed and running, October 2026",
     card("usa-miami-install-crew", 1600, 1200, "Miami shop crew and our installation team in front of the new auto duct line", "usa-miami-auto-duct-line-install",
          "USA &middot; An auto duct line installed in Miami, Florida",
          "<strong>Country:</strong> USA (Miami, FL) &middot; <strong>Machine:</strong> auto duct line &middot; <strong>Installed:</strong> October 2026",
          "Our installation team set up and commissioned an auto duct line for a Miami duct shop. Photos and video from site."),
     "usa-miami-install-crew", "Auto duct line installed in Miami, Florida, October 2026"),
]

# case-studies index
p = 'case-studies/index.html'; s = open(p, encoding='utf-8').read()
if 'uk-hertford' not in s:
    s = s.replace('        <div class="case-list">\n', '        <div class="case-list">\n' + ''.join(x[2] for x in STORIES), 1)
    old = 'Real Taokron installations shown with photos and video from site. Newest: Kavanagh Industries Sydney, an SBTF-1602 spiral tubeformer commissioned in October 2026, and Airtemp Canberra, a complete 8-machine duct shop.'
    new = 'Real Taokron customers with photos and video: a UK factory visit, a US customer back after 18 years, 15 years of spiral machines in Australia, and installs in Miami, Sydney and Canberra.'
    assert s.count(old) == 3; s = s.replace(old, new)
    hp = '{"@type": "Article", "@id": "https://taokron.com/case-studies/australia-kavanagh'
    add = ''.join(f'{{"@type": "Article", "@id": "https://taokron.com/case-studies/{u}", "url": "https://taokron.com/case-studies/{u}", "headline": "{h}"}}, ' for u, h, *_ in STORIES)
    assert hp in s; s = s.replace(hp, add + hp, 1)
    s = s.replace('"dateModified": "2026-10-02T00:00:00+10:00", "isPartOf"', '"dateModified": "2026-11-18T00:00:00+11:00", "isPartOf"')
    open(p, 'w', encoding='utf-8').write(s)

# sitemap
p = 'sitemap.xml'; s = open(p, encoding='utf-8').read()
if 'uk-hertford' not in s:
    ent = ''.join(f'  <url><loc>https://taokron.com/case-studies/{u}</loc><lastmod>2026-11-18</lastmod><changefreq>yearly</changefreq><priority>0.8</priority><image:image><image:loc>https://taokron.com/assets/images/case-studies/{img}.jpg</image:loc><image:caption>{cap}</image:caption></image:image></url>\n'
                  for u, _, _, img, cap in STORIES)
    a = '  <url><loc>https://taokron.com/case-studies/</loc><lastmod>2026-10-02</lastmod>'
    assert a in s; s = s.replace(a, ent + a.replace('2026-10-02', '2026-11-18'), 1)
    open(p, 'w', encoding='utf-8').write(s)

# regions
p = 'regions/australia.html'; s = open(p, encoding='utf-8').read()
a = '<p>Our two newest Australian installs'
if 'australia-spiral-duct-shop-15-years' not in s:
    assert a in s
    s = s.replace(a, '<p><strong>Our machines have been running in Australian duct shops since 2009</strong>, in Brisbane, Darwin, Melbourne, Perth, the NSW Central Coast and Queensland. One Australian spiral duct maker bought 11 machines from us by 2011 and ran them for more than 15 years before the first service call, which we answered at their factory: <a href="../case-studies/australia-spiral-duct-shop-15-years">read that story</a>.</p>\n        ' + a, 1)
    open(p, 'w', encoding='utf-8').write(s)

for p, key, html in [
    ('regions/united-kingdom.html', 'uk-hertford', '<p><strong>Customer story:</strong> in November 2026 a ductwork manufacturer from Hertford visited our factory and ordered an SB-ZF1500 stitchwelder and a handheld laser welder five days later. <a href="../case-studies/uk-hertford-factory-visit-stitchwelder">Read the story</a>.</p>\n'),
    ('regions/north-america.html', 'usa-miami', '<p><strong>Customer stories:</strong> <a href="../case-studies/usa-miami-auto-duct-line-install">an auto duct line installed in Miami, Florida</a> in October 2026, and <a href="../case-studies/usa-raleigh-returning-customer-2008-2026">Pete from Raleigh, NC</a>, who first visited our factory in 2008 and came back for a TDC flange and corner line in 2026.</p>\n'),
]:
    s = open(p, encoding='utf-8').read()
    if key in s:
        continue
    m = re.search(r'<h2>Taokron in (the UK|North America) &mdash; market overview</h2>\s*<p[^>]*>.*?</p>\n', s, re.S)
    assert m, p
    s = s[:m.end()] + '        ' + html + s[m.end():]
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
