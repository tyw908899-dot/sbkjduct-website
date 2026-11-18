"""2026-11-18 Ryan: 「全写 CE 认证」 - sitewide claim wording CE marked -> CE certified (EN + 9 langs).
EN: only our own claim sentences (regulatory explainers like 'must carry CE marking' stay).
Translations: the marking term is swapped for the certification term."""
import os, re, subprocess, pathlib, sys
sys.stdout.reconfigure(encoding="utf-8")
os.chdir(pathlib.Path(__file__).resolve().parents[1])

EN = [
 (r"ships CE marked with a manufacturer(?:'|&rsquo;|’)s Declaration of Conformity under", "is CE certified under"),
 (r"ships CE marked with a Declaration of Conformity under", "is CE certified under"),
 (r"ships CE marked with a Declaration of Conformity", "is CE certified"),
 (r"CE marking with a Declaration of Conformity", "CE certification"),
 (r"CE marked with a Declaration of Conformity", "CE certified"),
 (r"supplying every machine CE marked", "supplying every machine CE certified"),
 (r"quality certified, CE marked,", "quality certified, CE certified,"),
 (r"ISO(&nbsp;| )9001:2015 certified, machines CE marked", r"ISO\g<1>9001:2015 and CE certified"),
 (r"ISO(&nbsp;| )9001:2015 certified, CE marked", r"ISO\g<1>9001:2015 and CE certified"),
 (r"ISO(&nbsp;| )9001:2015 certification and CE marking", r"ISO\g<1>9001:2015 and CE certification"),
 (r"Taokron machines are CE marked", "Taokron machines are CE certified"),
 (r"all CE marked", "all CE certified"), (r"every duct machine ships CE marked", "every duct machine is CE certified"),
 (r"\b(Is|is) (the [^?<>\"]{1,90}?|it|the machine) CE marked\?", r"\1 \2 CE certified?"),
 (r"CE marking is confirmed per machine on the quotation, and the CE documents are sent with it on request", "Every machine is CE certified, and the CE documents are sent with the quotation on request"),
 (r"CE marking is confirmed per machine on the quotation", "Every machine is CE certified"),
 (r"CE marking is confirmed at quotation for each machine", "Every machine is CE certified"),
 (r"CE marking is confirmed at quotation", "Every machine is CE certified"),
 (r"Where a machine is CE marked, we send its conformity document with the quotation on request", "Every machine is CE certified, and we send the CE documents with the quotation on request"),
 (r"CE marked auto duct lines", "CE certified auto duct lines"),
 (r"want a CE marked machine", "want a CE certified machine"),
 (r"30\+ years of HVAC ductwork machinery, ISO 9001:2015 certified, CE marked", "30+ years of HVAC ductwork machinery, ISO 9001:2015 and CE certified"),
]
L10N = {
 "es": [("con marcado CE y una Declaración de Conformidad del fabricante", "con certificación CE"), ("con marcado CE y una Declaración de Conformidad", "con certificación CE"),
        ("Con marcado CE y Declaración de Conformidad", "Con certificación CE"), ("Marcado CE", "Certificación CE"), ("marcado CE", "certificación CE")],
 "fr": [("le marquage CE et une déclaration de conformité du fabricant", "la certification CE"), ("le marquage CE et une déclaration de conformité", "la certification CE"),
        ("Machines marquées CE avec déclaration de conformité", "Machines certifiées CE"), ("portent le marquage CE", "sont certifiées CE"),
        ("Marquage CE", "Certification CE"), ("le marquage CE", "la certification CE"), ("du marquage CE", "de la certification CE"), ("au marquage CE", "à la certification CE"),
        ("marquage CE", "certification CE"), ("marquées CE", "certifiées CE"), ("marquée CE", "certifiée CE"), ("marqués CE", "certifiés CE"), ("marqué CE", "certifié CE")],
 "pt": [("com marcação CE e com a Declaração de Conformidade do fabricante", "com certificação CE"), ("com marcação CE e Declaração de Conformidade", "com certificação CE"),
        ("Marcação CE", "Certificação CE"), ("marcação CE", "certificação CE"), ("Marcado CE", "Certificado CE")],
 "tr": [("üreticinin Uygunluk Beyanı ile CE işaretli", "CE sertifikalı"), ("Uygunluk Beyanı ile CE işaretli", "CE sertifikalı"),
        ("CE işaretli", "CE sertifikalı"), ("CE İşareti", "CE Sertifikası"), ("CE işareti", "CE sertifikası")],
 "id": [("dengan penandaan CE dan Deklarasi Kesesuaian dari produsen", "dengan sertifikasi CE"), ("dengan penandaan CE serta Deklarasi Kesesuaian", "dengan sertifikasi CE"),
        ("penandaan CE beserta Deklarasi Kesesuaian (Declaration of Conformity)", "sertifikasi CE"), ("berpenandaan CE", "bersertifikat CE"), ("bertanda CE", "bersertifikat CE"),
        ("Penandaan CE", "Sertifikasi CE"), ("penandaan CE", "sertifikasi CE")],
 "ru": [("маркировкой CE", "сертификацией CE"), ("маркировка CE", "сертификация CE"), ("маркировку CE", "сертификацию CE"), ("маркировки CE", "сертификации CE"),
        ("маркировке CE", "сертификации CE"), ("Маркировка CE", "Сертификация CE")],
 "ar": [("بعلامة CE", "بشهادة CE"), ("وعلامة CE", "وشهادة CE"), ("لعلامة CE", "لشهادة CE"), ("تحمل علامة CE", "حاصلة على شهادة CE"), ("علامة CE", "شهادة CE")],
 "hi": [("CE मार्किंग", "CE प्रमाणन")],
 "zh": [("均带有 CE 标志", "均通过 CE 认证"), ("带有 CE 标志", "通过 CE 认证"), ("CE 标志", "CE 认证"), ("CE标志", "CE认证")],
}
LANGS = set(L10N)
files = [f for f in subprocess.run(["git", "ls-files"], capture_output=True, text=True, encoding="utf-8").stdout.split("\n")
         if f and not f.startswith(("_", ".")) and f.endswith((".html", ".json", ".txt", ".xml", ".js", ".md")) and "/videos/" not in f]
changed = 0
for f in files:
    p = pathlib.Path(f)
    try: s0 = s = p.read_text(encoding="utf-8")
    except Exception: continue
    if "CE" not in s: continue
    for a, b in EN: s = re.sub(a, b, s)
    top = f.split("/")[0]
    langs = [top] if top in LANGS else (list(LANGS) if f.endswith(".js") else [])
    for L in langs:
        for a, b in L10N[L]: s = s.replace(a, b)
    if s != s0:
        p.write_text(s, encoding="utf-8"); changed += 1
print("files changed:", changed)
