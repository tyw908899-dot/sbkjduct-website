"""2026-11-18 Ryan: Airtemp / Kavanagh case studies also anonymous (country only).
Renames slugs + media, rewrites the two case pages, then replaces customer names sitewide
(EN + 9 translations) with a per-language descriptor. Prints residual mentions to review."""
import os, re, subprocess, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8")
os.chdir(pathlib.Path(__file__).resolve().parents[1])

SLUG = {"australia-airtemp-canberra-duct-shop": "australia-complete-duct-shop-8-machines",
        "australia-kavanagh-sydney-spiral-duct": "australia-spiral-tubeformer-sbtf-1602"}
MEDIA = {"airtemp-canberra-": "au-duct-shop-", "kavanagh-sydney-": "au-spiral-install-"}

def git(*a): subprocess.run(["git", *a], check=True)

# 1. rename files
for d in ("assets/images/case-studies", "assets/videos"):
    for f in sorted(pathlib.Path(d).iterdir()):
        for old, new in MEDIA.items():
            if f.name.startswith(old):
                git("mv", str(f), str(f.with_name(f.name.replace(old, new, 1))))
for old, new in SLUG.items():
    f = pathlib.Path(f"case-studies/{old}.html")
    if f.exists(): git("mv", str(f), f"case-studies/{new}.html")

# 2. page-specific rewrites (EN case pages)
PAGE = {
 "case-studies/australia-complete-duct-shop-8-machines.html": [
  ("Airtemp Canberra Duct Shop Case Study: 8 Machines Installed in the ACT", "Australian Duct Shop Case Study: 8 Machines Installed and Running"),
  ("Airtemp Canberra set up its own HVAC duct shop in Fyshwick with", "an Australian air-conditioning contractor set up its own HVAC duct shop with"),
  ("In September 2026 Airtemp Canberra, an air-conditioning company in the ACT, commissioned a complete rectangular duct shop in its Fyshwick warehouse.",
   "In September 2026 an air-conditioning company in Australia commissioned a complete rectangular duct shop in its own warehouse."),
  ("Commissioning week in Fyshwick: the Airtemp and Taokron crew", "Commissioning week: the customer&rsquo;s crew and ours"),
  ("Airtemp Canberra Pty Ltd", "Air-conditioning contractor"),
  ("Fyshwick, Canberra, ACT, Australia", "Australia"), ("Fyshwick, Canberra, ACT", "Australia"),
  ("shipping to Sydney, delivery to Canberra", "shipping and delivery to site"),
  ("Airtemp did not buy one machine.", "They did not buy one machine."),
  ("alongside Airtemp's team", "alongside the customer's team"), ("Airtemp's own operators", "their own operators"),
  ("because Airtemp had done", "because the customer had done"), ("with Airtemp's operator", "with their operator"),
  ("at Airtemp Canberra's Fyshwick shop", "at the customer's shop"),
  ("The Fyshwick workshop floor", "The workshop floor"), ("on the Airtemp workshop floor in Fyshwick", "on the workshop floor"),
  ("Airtemp operators checking", "Their operators checking"), ("The Airtemp team and our engineer", "Their team and our engineer"),
  ("An Airtemp operator running", "One of their operators running"),
  ("Canberra has only a handful of duct shops, so for a contractor there, owning the capacity is a real advantage.",
   "Where there are only a handful of duct shops nearby, owning the capacity is a real advantage."),
  ("Thank you to Khagen and Suresh at Airtemp for trusting us with their new shop, and to the Airtemp crew for the work they put in during commissioning week.",
   "Thank you to the owners for trusting us with their new shop, and to their crew for the work they put in during commissioning week."),
 ],
 "case-studies/australia-spiral-tubeformer-sbtf-1602.html": [
  ("Kavanagh Industries Sydney Case Study: SBTF-1602 Spiral Tubeformer Installed", "Australian Spiral Duct Case Study: SBTF-1602 Spiral Tubeformer Installed"),
  ("Kavanagh Industries, a commercial ductwork maker in Smithfield, Sydney, added", "a commercial ductwork maker in Australia added"),
  ("Kavanagh Industries designs and manufactures commercial ductwork from its shop in Smithfield, western Sydney.", "Our customer designs and manufactures commercial ductwork in Australia."),
  ("and Kavanagh's operators were making", "and their operators were making"),
  ("the Kavanagh and Taokron crew", "their crew and ours"),
  ('<a href="https://www.kavind.com.au/" rel="noopener" target="_blank">Kavanagh Industries</a>, commercial ductwork manufacturer', "Commercial ductwork manufacturer"),
  ("Smithfield, Sydney, NSW, Australia", "Australia"), ("Smithfield, Sydney, NSW", "Australia"), ("Smithfield, NSW", "Australia"),
  ("Machine, shipping to Sydney,", "Machine, shipping,"),
  ("so Kavanagh did not have to deal", "so they did not have to deal"),
  ("because Kavanagh already had an experienced spiral operator. James had been running", "because they already had an experienced spiral operator. He had been running"),
  ("and Kavanagh has good ones.", "and this shop has good ones."),
  ("Kavanagh's operators at the forming head", "Their operators at the forming head"),
  ("The Kavanagh crew at the control panel", "Their crew at the control panel"),
  ("Outside the Kavanagh Industries factory in Smithfield", "Outside the customer's factory"),
  ("Outside the Kavanagh factory in Smithfield.", "Outside the customer's factory."),
  ("Thank you to Michael, Kavanagh's manufacturing manager, for organising the flights, accommodation and transport for our team. Thank you to Phil, their maintenance manager, who helped us from start to finish, to Amy for all her help on the floor, and to James for sharing his spiral know-how.",
   "Thank you to their manufacturing manager for organising the flights, accommodation and transport for our team, to their maintenance manager, who helped us from start to finish, and to everyone on the floor, especially their spiral operator for sharing his know-how."),
 ],
}
for f, reps in PAGE.items():
    s = pathlib.Path(f).read_text(encoding="utf-8")
    for a, b in reps:
        if a not in s: print("MISSING", f, a[:70])
        s = s.replace(a, b)
    s = re.sub(r', "about": \[\{"@type": "Organization", "name": "Kavanagh Industries".*?\}\}, \{"@type": "Thing", "name": "Spiral duct manufacturing"\}\]', ', "about": [{"@type": "Thing", "name": "Spiral duct manufacturing"}]', s)
    s = s.replace('content="AU-NSW"', 'content="AU"').replace('content="AU-ACT"', 'content="AU"')
    s = re.sub(r'<meta name="geo.placename" content="[^"]*" />', '<meta name="geo.placename" content="Australia" />', s)
    pathlib.Path(f).write_text(s, encoding="utf-8")

# 3. sitewide: slugs, media, names
K = r"Kavanagh Industries"
D = {  # lang: (spiral maker, aircon contractor)
 "en": ("an Australian spiral duct maker", "an Australian air-conditioning contractor"),
 "es": ("un fabricante australiano de ducto espiral", "un contratista australiano de climatización"),
 "fr": ("un fabricant australien de conduits spiralés", "un installateur australien de climatisation"),
 "ru": ("австралийский производитель спиральных воздуховодов", "австралийская климатическая компания"),
 "ar": ("مصنع أسترالي للدكت الحلزوني", "شركة تكييف أسترالية"),
 "pt": ("um fabricante australiano de dutos espirais", "uma empresa australiana de climatização"),
 "tr": ("Avustralyalı bir spiral kanal üreticisi", "Avustralyalı bir klima firması"),
 "id": ("produsen duct spiral di Australia", "kontraktor AC di Australia"),
 "hi": ("ऑस्ट्रेलिया का एक स्पाइरल डक्ट निर्माता", "ऑस्ट्रेलिया की एक एसी कंपनी"),
 "zh": ("一家澳大利亚螺旋风管厂", "一家澳大利亚空调公司"),
}
CITY_SUFFIX = r"(?:,? (?:in|en|à|em|di|в|في) (?:Sydney|Sídney|Sidney|Сиднее|سيدني|Canberra|Канберре|كانبرا|كانبيرا)|,? (?:Sydney|Sídney|Sidney|Сидней|سيدني|Canberra)|، (?:سيدني|كانبرا))"
CITY_PREFIX = r"(?:Sidney[’']de(?:ki)? |Canberra[’']da(?:ki)? |悉尼的 ?|堪培拉的 ?|सिडनी में |कैनबरा में )"
EN_SPECIAL = [
 (r"Airtemp Canberra(?:&apos;|'|&rsquo;)s new duct shop", "an Australian contractor's new duct shop"),
 (r"Airtemp Canberra builds its own duct shop", "An Australian air-conditioning contractor builds its own duct shop"),
 (r"Airtemp Canberra case study", "Australian duct shop case study"), (r"Airtemp Canberra duct shop case study", "Australian duct shop case study"),
 (r"Kavanagh Industries case study", "Australian spiral duct case study"),
 (r"(?:Kavanagh Industries|Airtemp) and Taokron crew", "Customer and Taokron crew"),
 (r"Airtemp crew", "Customer crew"), (r"Kavanagh Industries crew", "Customer crew"), (r"Kavanagh crew", "Customer crew"),
 (r"Kavanagh Industries operators", "Customer operators"),
 (r"Kavanagh(?: Industries)?(?:&apos;|'|&rsquo;)s", "the customer's"), (r"Airtemp(?:&apos;|'|&rsquo;)s", "the customer's"),
 (r" in Fyshwick(?:, ACT)?", ""), (r" in Smithfield, Sydney", ""),
]
PT_ART = [(r"\bda (?:" + CITY_PREFIX + r")?(?:Kavanagh Industries|Airtemp(?: Canberra)?)", None), ]

def lang_of(path):
    p = path.split("/")[0]
    return p if p in D else "en"

def cap_fix(s):
    # capitalise a descriptor that now starts a sentence / text node / title / attribute
    def up(m): return m.group(1) + m.group(2)[0].upper() + m.group(2)[1:]
    pat = "|".join(re.escape(x) for v in D.values() for x in v if x[0].islower())
    return re.sub(r'((?:^|[>"]|[.!?:]\s|&middot;\s|\|\s)\s*)(' + pat + ')', up, s, flags=re.M)

files = [f for f in subprocess.run(["git", "grep", "-l", "-I", "-i", "-E", "airtemp|kavanagh|kavind|" + "|".join(SLUG) + "|" + "|".join(MEDIA)],
         capture_output=True, text=True, encoding="utf-8").stdout.split("\n") if f and not f.startswith("_")]
changed = 0
for f in files:
    s0 = s = pathlib.Path(f).read_text(encoding="utf-8")
    for o, n in SLUG.items(): s = s.replace(o, n)
    for o, n in MEDIA.items(): s = s.replace(o, n)
    L = lang_of(f); KD, AD = D[L]
    if L == "en":
        for a, b in EN_SPECIAL: s = re.sub(a, b, s)
    if L == "pt":
        s = re.sub(r"\b(d)a (" + CITY_PREFIX + r")?Kavanagh Industries" + CITY_SUFFIX + "?", "de " + KD, s)
        s = re.sub(r"\b(d)a (" + CITY_PREFIX + r")?Airtemp(?: Canberra)?" + CITY_SUFFIX + "?", "de " + AD, s)
        s = re.sub(r"\ba Kavanagh Industries" + CITY_SUFFIX + "?,?", KD + (",") , s) if False else s
        s = re.sub(r"\ba (Kavanagh Industries)", r"\1", s); s = re.sub(r"\ba (Airtemp)", r"\1", s)
    s = re.sub(CITY_PREFIX + "?" + K + CITY_SUFFIX + "?", KD, s)
    s = re.sub(CITY_PREFIX + "?" + r"Airtemp(?: Canberra| Pty Ltd)*" + CITY_SUFFIX + "?", AD, s)
    s = re.sub(r"Kavanagh" + CITY_SUFFIX + "?", KD, s)
    s = re.sub(r"(Airtemp|Kavanagh)\s+(कैनबरा|堪培拉|Канберра)", lambda m: AD if m.group(1) == "Airtemp" else KD, s)
    if L in ("en", "es", "fr", "pt", "id", "tr"):
        s = cap_fix(s)
    if s != s0:
        pathlib.Path(f).write_text(s, encoding="utf-8"); changed += 1
print("files changed:", changed)

# 4. redirects
r = pathlib.Path("_redirects"); t = r.read_text(encoding="utf-8")
if "australia-airtemp" not in t:
    t = t.rstrip("\n") + "\n# 2026-11-18 Australian case studies anonymised\n" + "".join(f"/case-studies/{o}  /case-studies/{n}  301\n" for o, n in SLUG.items())
    r.write_text(t, encoding="utf-8")

# 5. residuals
res = subprocess.run(["git", "grep", "-n", "-I", "-i", "-o", "-E", ".{0,50}(airtemp|kavanagh|kavind|khagen|suresh).{0,30}"], capture_output=True, text=True, encoding="utf-8").stdout
res = [x for x in res.split("\n") if x and not x.startswith("_") and not x.startswith("_redirects")]
print("residual:", len(res)); print("\n".join(res[:40]))
