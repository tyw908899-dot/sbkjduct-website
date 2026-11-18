"""Fix-ups after anonymize_au_case_studies_2026_11.py: English chunks inside translated pages,
grammar spots, leftover city tags, mid-sentence capitals."""
import os, re, subprocess, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8")
os.chdir(pathlib.Path(__file__).resolve().parents[1])
D = {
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
ENK, ENA = D["en"]
def caps(x): return [x, x[0].upper() + x[1:]]

FIX = [
 # English text that already sat inside translated pages
 ("{A}'s new duct shop", "an Australian contractor's new duct shop"),
 ("{K}</a> added an SBTF-1602", ENK[0].upper() + ENK[1:] + "</a> added an SBTF-1602"),
 ("{A}</a> set up a complete duct shop", ENA[0].upper() + ENA[1:] + "</a> set up a complete duct shop"),
 ("Spiral duct line at {K}", "Spiral duct line at " + ENK),
 ("{A} crew with their new duct line, Canberra", "Customer crew with their new duct line"),
]
GLOBAL = [
 ("Customer crew with their new duct line, Canberra", "Customer crew with their new duct line"),
 ("in front of the new SBTF-1602 spiral tubeformer in Sydney", "in front of the new SBTF-1602 spiral tubeformer"),
 ("in front of their new SBTF-1602 spiral tubeformer in Sydney", "in front of their new SBTF-1602 spiral tubeformer"),
 ("at their Taokron SBTF-1602 spiral duct line, Sydney", "at their Taokron SBTF-1602 spiral duct line"),
 ("spiral tubeformer installed in Sydney in October 2026", "spiral tubeformer installed in Australia in October 2026"),
 ("and commissioned in Canberra in September 2026", "and commissioned in Australia in September 2026"),
 ("An Australian air-conditioning contractor 堪培拉案例", "澳大利亚风管车间案例"),
 ("are the an Australian air-conditioning contractor and an Australian spiral duct maker case studies", "are our case studies of an Australian air-conditioning contractor and an Australian spiral duct maker"),
 ("les études de cas un installateur australien de climatisation et un fabricant australien de conduits spiralés", "les études de cas d’un installateur australien de climatisation et d’un fabricant australien de conduits spiralés"),
 ("кейсы австралийская климатическая компания и австралийский производитель спиральных воздуховодов", "кейсы австралийской климатической компании и австралийского производителя спиральных воздуховодов"),
 ("австралийский производитель спиральных воздуховодов</a> добавила", "австралийский производитель спиральных воздуховодов</a> добавил"),
 ("مصنع أسترالي للدكت الحلزوني</a>، التي أضافت", "مصنع أسترالي للدكت الحلزوني</a>، الذي أضاف"),
 ("مصنع أسترالي للدكت الحلزوني</a> التي أضافت", "مصنع أسترالي للدكت الحلزوني</a> الذي أضاف"),
]
LOWER_LANG = ("en", "es", "fr", "pt")

files = [f for f in subprocess.run(["git", "diff", "--name-only"], capture_output=True, text=True, encoding="utf-8").stdout.split()
         if not f.startswith("_") and f.endswith((".html", ".json", ".txt", ".xml"))]
n = 0
for f in files:
    p = pathlib.Path(f)
    if not p.exists(): continue
    s0 = s = p.read_text(encoding="utf-8")
    L = f.split("/")[0] if f.split("/")[0] in D else "en"
    K, A = D[L]
    for pat, rep in FIX:
        for k in caps(K):
            for a in caps(A):
                s = s.replace(pat.format(K=k, A=a), rep)
    for a, b in GLOBAL:
        s = s.replace(a, b)
    if L in LOWER_LANG:
        for desc in (K, A, "an Australian contractor's new duct shop"):
            C = desc[0].upper() + desc[1:]
            # capitalised descriptor at the start of a link that sits mid-sentence -> lowercase
            s = re.sub(r'([A-Za-zÀ-ÿ,;:\)])(\s*<a [^>]*>)' + re.escape(C), lambda m: m.group(1) + m.group(2) + desc, s)
            s = re.sub(r'([A-Za-zÀ-ÿ,;:\)])(\s+)' + re.escape(C), lambda m: m.group(1) + m.group(2) + desc, s)
    if s != s0:
        p.write_text(s, encoding="utf-8"); n += 1
print("fixed files:", n)
