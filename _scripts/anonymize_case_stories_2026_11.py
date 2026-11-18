"""2026-11-18 Ryan: customers care about privacy -> new stories show country only.
No names, companies, cities or ports. Renames slugs + image files, rewrites the build script text,
then the build + link scripts regenerate. Old slugs get 301s in _redirects."""
import os, re, pathlib, subprocess, sys
os.chdir(pathlib.Path(__file__).resolve().parents[1])

SLUG = {"usa-raleigh-returning-customer-2008-2026": "usa-returning-customer-2008-2026",
        "uk-hertford-factory-visit-stitchwelder": "uk-factory-visit-stitchwelder",
        "usa-miami-auto-duct-line-install": "usa-auto-duct-line-install-2026"}
IMG = {"uk-hertford-factory-visit-group": "uk-factory-visit-group",
       "uk-hertford-factory-visit-line": "uk-factory-visit-line",
       "usa-pete-2008-factory-visit": "usa-customer-2008-factory-visit",
       "usa-pete-2008-with-our-team": "usa-customer-2008-with-our-team",
       "usa-miami-install-crew": "usa-auto-duct-line-install-crew",
       "usa-miami-auto-duct-line-poster": "usa-auto-duct-line-poster",
       "usa-miami-auto-duct-line": "usa-auto-duct-line"}

# rename media
d = pathlib.Path("assets/images/case-studies")
for old, new in IMG.items():
    for f in list(d.glob(old + ".*")):
        if f.stem == old:
            subprocess.run(["git", "mv", str(f), str(f.with_name(new + f.suffix))], check=True)
v = pathlib.Path("assets/videos/usa-miami-auto-duct-line.mp4")
if v.exists():
    subprocess.run(["git", "mv", str(v), "assets/videos/usa-auto-duct-line.mp4"], check=True)
for old in SLUG:
    f = pathlib.Path(f"case-studies/{old}.html")
    if f.exists():
        subprocess.run(["git", "rm", "-q", str(f)], check=True)

TEXT = [
    # Pete page
    ('title="Raleigh, NC Case Study: First Visit in 2008, Second Order in 2026 | Taokron"', 'title="US Duct Shop Case Study: First Visit in 2008, Second Order in 2026 | Taokron"'),
    ('crumb="Pete, Raleigh NC"', 'crumb="USA, customer since 2008"'),
    ('h1="Pete, Raleigh NC: he first visited our factory in 2008, and came back in 2026"', 'h1="A US duct shop owner: first visit to our factory in 2008, back for his next machines in 2026"'),
    ('desc="Pete visited our factory in 2008 and bought his machines from Ryan\'s father. In 2026 his Raleigh, North Carolina shop ordered a TDC flange forming machine and an auto corner making machine, this time from Ryan."',
     'desc="A US shop owner visited our factory in 2008 and bought his machines from Ryan\'s father. In 2026 he came back and ordered a TDC flange forming machine and an auto corner making machine, this time from Ryan."'),
    ('lead="In 2008 Pete came over from the United States, walked our factory floor and bought his machines from Ryan\'s father. Eighteen years later he came back, and this time he dealt with Ryan. In 2026 his shop in Raleigh, North Carolina ordered a TDC flange forming machine and an auto corner making machine from us."',
     'lead="In 2008 a shop owner came over from the United States, walked our factory floor and bought his machines from Ryan\'s father. Eighteen years later he came back, and this time he dealt with Ryan. In 2026 his shop ordered a TDC flange forming machine and an auto corner making machine from us."'),
    ('place="Raleigh, North Carolina, USA", geo="US-NC", geoname="Raleigh, NC"', 'place="United States", geo="US", geoname="United States"'),
    ('ogalt="Pete holding up a flange ring on our factory floor in 2008"', 'ogalt="Our US customer holding up a flange ring on our factory floor in 2008"'),
    ('"Pete holding up a flange ring on our factory floor during his 2008 visit", "2008: Pete on our factory floor, holding up a flange ring."',
     '"Our US customer holding up a flange ring on our factory floor during his 2008 visit", "2008: on our factory floor, holding up a flange ring."'),
    ('("Customer", "Pete, owner of a mechanical and sheet metal shop"), ("Site", "Raleigh, North Carolina, USA"),', '("Customer", "Owner of a mechanical and sheet metal shop"), ("Country", "United States"),'),
    ("<p>In 2008 Pete came to the factory himself,", "<p>In 2008 he came to the factory himself,"),
    ('"Pete with members of our team on the factory floor in 2008", "The same 2008 visit: Pete with some of our team."', '"Our US customer with members of our team on the factory floor in 2008", "The same 2008 visit, with some of our team."'),
    ("<p>In 2026 Pete came back to us", "<p>In 2026 he came back to us"),
    ("'<a href=\"usa-miami-auto-duct-line-install\">Miami, Florida</a>: an auto duct line installed in October 2026'", "'<a href=\"usa-auto-duct-line-install-2026\">USA</a>: an auto duct line installed in October 2026'"),
    ('src="usa-raleigh"', 'src="usa-2008"'),
    # Paul page
    ('title="UK Duct Manufacturer Visits Our Factory, Orders a Stitchwelder | Taokron"', 'title="UK Duct Manufacturer Visits Our Factory, Orders a Stitchwelder | Taokron"'),
    ('crumb="Paul, Hertford UK"', 'crumb="UK factory visit"'),
    ('h1="Paul, Hertford UK: an afternoon at our factory, and a deposit five days later"', 'h1="A UK ductwork manufacturer: an afternoon at our factory, and a deposit five days later"'),
    ('desc="Paul, who runs a ductwork manufacturer in Hertford, England, visited our factory on 12 November 2026. Five days later his deposit was in for an SB-ZF1500 automatic stitchwelder and a 2000 W handheld laser welder."',
     'desc="The owner of a ductwork manufacturer in England visited our factory on 12 November 2026. Five days later his deposit was in for an SB-ZF1500 automatic stitchwelder and a 2000 W handheld laser welder."'),
    ('lead="Paul runs a ductwork manufacturer in Hertford, England. In November 2026 he was already travelling for trade shows,', 'lead="Our customer runs a ductwork manufacturer in England. In November 2026 he was already travelling for trade shows,'),
    ('place="Hertford, Hertfordshire, United Kingdom", geo="GB-HRT", geoname="Hertford"', 'place="United Kingdom", geo="GB", geoname="United Kingdom"'),
    ('ogalt="Paul and his colleagues with our team on the factory floor, November 2026"', 'ogalt="A UK customer and his colleagues with our team on the factory floor, November 2026"'),
    ('"Paul and his colleagues with our team on the factory floor, November 2026", "12 November 2026: Paul and his colleagues with our team on the factory floor."',
     '"A UK customer and his colleagues with our team on the factory floor, November 2026", "12 November 2026: our UK customer and his colleagues with our team."'),
    ('("Customer", "Paul, ductwork manufacturer"), ("Site", "Hertford, Hertfordshire, England"),', '("Customer", "Ductwork manufacturer"), ("Country", "United Kingdom"),'),
    ('("Shipping", "To London Gateway")', '("Shipping", "Sea freight to the UK")'),
    ("<p>We picked Paul up after his morning meeting", "<p>We picked him up after a morning meeting"),
    ('"Paul and his colleagues filming a duct machine demonstration on our factory floor"', '"UK visitors filming a duct machine demonstration on our factory floor"'),
    ('src="uk-hertford"', 'src="uk-visit"'),
    # Miami page
    ('slug="usa-miami-auto-duct-line-install"', 'slug="usa-auto-duct-line-install-2026"'),
    ('title="Miami Duct Shop Case Study: Auto Duct Line Installed, October 2026 | Taokron"', 'title="US Duct Shop Case Study: Auto Duct Line Installed, October 2026 | Taokron"'),
    ('crumb="Miami, Florida"', 'crumb="USA, auto duct line install"'),
    ('h1="Miami, Florida: an auto duct line installed and running, October 2026"', 'h1="A US duct shop: an auto duct line installed and running, October 2026"'),
    ('desc="In October 2026 our installation team set up an auto duct line for a duct shop in Miami, Florida.', 'desc="In October 2026 our installation team set up an auto duct line for a duct shop in the United States.'),
    ('lead="In October 2026 our installation team flew to Miami, Florida to set up an auto duct line for a local duct shop.', 'lead="In October 2026 our installation team flew to the United States to set up an auto duct line for a duct shop there.'),
    ('place="Miami, Florida, USA", geo="US-FL", geoname="Miami, FL"', 'place="United States", geo="US", geoname="United States"'),
    ('ogalt="Shop crew and our installation team in front of the new auto duct line in Miami"', 'ogalt="Shop crew and our installation team in front of the new auto duct line, USA"'),
    ('"name": "Auto duct line running in a Miami duct shop", "description": "Our auto duct line running during commissioning at a duct shop in Miami, Florida, October 2026."',
     '"name": "Auto duct line running in a US duct shop", "description": "Our auto duct line running during commissioning at a duct shop in the United States, October 2026."'),
    ('"The Miami shop crew and our installation team in front of the new auto duct line"', '"The shop crew and our installation team in front of the new auto duct line"'),
    ('("Site", "Duct shop in Miami, Florida, USA")', '("Site", "Duct shop in the United States")'),
    ("Commissioning in Miami: from the coil end", "Commissioning: from the coil end"),
    ("'<a href=\"usa-raleigh-returning-customer-2008-2026\">Pete, Raleigh NC</a>: a customer since 2008'", "'<a href=\"usa-returning-customer-2008-2026\">A US customer since 2008</a>, back for his next machines'"),
    ('src="usa-miami"', 'src="usa-install"'),
    # Australia: aggregate, no city + machine pairs
    ("<p>This shop is not the only one. From our own sales records:</p>", "<p>This shop is not the only one. From our own sales records, in Queensland, Victoria, New South Wales, Western Australia and the Northern Territory:</p>"),
]
AU_LIST_RE = re.compile(r'"<ul><li><strong>2009, Brisbane:</strong>.*?</ul>",', re.S)
AU_LIST = ('"<ul><li><strong>2009:</strong> an auto duct line, a spiral tubeformer, a hydraulic elbow machine, a flexible aluminium duct machine and a six-function lockformer</li>'
           '<li><strong>2011:</strong> two more spiral tubeformers, two flexible duct machines, a corner notcher, and the 11 machines in this story</li>'
           '<li><strong>2012:</strong> an electric shear, a TDF flange machine and a snap lock machine</li>'
           '<li><strong>2026, Canberra:</strong> <a href=\\"australia-airtemp-canberra-duct-shop\\">a complete 8-machine duct shop for Airtemp</a></li>'
           '<li><strong>2026, Sydney:</strong> <a href=\\"australia-kavanagh-sydney-spiral-duct\\">an SBTF-1602 for Kavanagh Industries</a></li></ul>",')

p = pathlib.Path("_scripts/build_case_stories_2026_11.py"); s = p.read_text(encoding="utf-8")
s = s.replace('slug="usa-raleigh-returning-customer-2008-2026"', 'slug="usa-returning-customer-2008-2026"').replace('slug="uk-hertford-factory-visit-stitchwelder"', 'slug="uk-factory-visit-stitchwelder"')
for a, b in TEXT:
    if a == b: continue
    assert a in s, a[:80]; s = s.replace(a, b)
assert AU_LIST_RE.search(s); s = AU_LIST_RE.sub(lambda m: AU_LIST, s)
for old, new in sorted(IMG.items(), key=lambda kv: -len(kv[0])):
    s = s.replace(old, new)
p.write_text(s, encoding="utf-8")

# linked pages: index, sitemap, regions
L = {
 'United Kingdom &middot; Paul visits our factory, and orders five days later': 'United Kingdom &middot; A ductwork manufacturer visits our factory, and orders five days later',
 '<strong>Country:</strong> United Kingdom (Hertford) &middot;': '<strong>Country:</strong> United Kingdom &middot;',
 'A Hertford ductwork manufacturer spent': 'A UK ductwork manufacturer spent',
 'Paul and his colleagues with our team on the factory floor': 'A UK customer and his colleagues with our team on the factory floor',
 'Pete holding up a flange ring at our factory in 2008': 'Our US customer holding up a flange ring at our factory in 2008',
 'USA &middot; Pete, Raleigh NC: first visit in 2008, second order in 2026': 'USA &middot; First visit in 2008, second order in 2026',
 '<strong>Country:</strong> USA (Raleigh, NC) &middot;': '<strong>Country:</strong> USA &middot;',
 'Pete bought his first machines': 'A US shop owner bought his first machines',
 'Miami shop crew and our installation team': 'Shop crew and our installation team',
 'USA &middot; An auto duct line installed in Miami, Florida': 'USA &middot; An auto duct line installed and running',
 '<strong>Country:</strong> USA (Miami, FL) &middot;': '<strong>Country:</strong> USA &middot;',
 'auto duct line for a Miami duct shop': 'auto duct line for a US duct shop',
 '"Paul, Hertford UK: an afternoon at our factory, and a deposit five days later"': '"A UK ductwork manufacturer: an afternoon at our factory, and a deposit five days later"',
 '"Pete, Raleigh NC: he first visited our factory in 2008, and came back in 2026"': '"A US duct shop owner: first visit to our factory in 2008, back for his next machines in 2026"',
 '"Miami, Florida: an auto duct line installed and running, October 2026"': '"A US duct shop: an auto duct line installed and running, October 2026"',
 'a US customer back after 18 years, 15 years of spiral machines in Australia, and installs in Miami, Sydney and Canberra.': 'a US customer back after 18 years, 15 years of spiral machines in Australia, and installs in the USA and Australia.',
 'Pete from Raleigh NC at our factory in 2008': 'A US customer at our factory in 2008',
 'Auto duct line installed in Miami, Florida, October 2026': 'Auto duct line installed in a US duct shop, October 2026',
 ', in Brisbane, Darwin, Melbourne, Perth, the NSW Central Coast and Queensland.': ', in Queensland, Victoria, New South Wales, Western Australia and the Northern Territory.',
 'a ductwork manufacturer from Hertford visited our factory': 'a UK ductwork manufacturer visited our factory',
 '<a href="../case-studies/usa-miami-auto-duct-line-install">an auto duct line installed in Miami, Florida</a> in October 2026, and <a href="../case-studies/usa-raleigh-returning-customer-2008-2026">Pete from Raleigh, NC</a>, who first visited':
   '<a href="../case-studies/usa-auto-duct-line-install-2026">an auto duct line installed in a US duct shop</a> in October 2026, and <a href="../case-studies/usa-returning-customer-2008-2026">a US shop owner</a> who first visited',
}
for f in ["case-studies/index.html", "sitemap.xml", "regions/australia.html", "regions/north-america.html", "regions/united-kingdom.html"]:
    t = pathlib.Path(f).read_text(encoding="utf-8")
    for a, b in L.items():
        t = t.replace(a, b)
    for old, new in SLUG.items():
        t = t.replace(old, new)
    for old, new in sorted(IMG.items(), key=lambda kv: -len(kv[0])):
        t = t.replace(old, new)
    pathlib.Path(f).write_text(t, encoding="utf-8")

r = pathlib.Path("_redirects"); t = r.read_text(encoding="utf-8")
if "usa-raleigh" not in t:
    t = t.rstrip("\n") + "\n# 2026-11-18 customer stories anonymised (country only)\n" + "".join(
        f"/case-studies/{o}  /case-studies/{n}  301\n" for o, n in SLUG.items())
    r.write_text(t, encoding="utf-8")

subprocess.run([sys.executable, "_scripts/build_case_stories_2026_11.py"], check=True)
files = list(pathlib.Path("case-studies").glob("*.html")) + [pathlib.Path(x) for x in
         ("regions/australia.html", "regions/north-america.html", "regions/united-kingdom.html", "sitemap.xml")]
n = 0
for f in files:
    t = f.read_text(encoding="utf-8")
    for w in ("raleigh", "hertford", "miami", "pete", "paul", "laurie", "london gateway", "duct & vent", "darwin", "brisbane"):
        for m in re.finditer(r"\b" + re.escape(w) + r"\b", t, re.I):
            n += 1; print("LEAK?", f, w, t[max(0, m.start() - 60):m.end() + 40].replace("\n", " "))
print("leak hits:", n)
