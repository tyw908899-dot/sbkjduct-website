# Translate Taokron engineering guides (HVAC duct machinery) into ONE target language

Input: jobs/<key>.json (key may look like "regions__africa" or "@isk-sodex-2027"; keep the same filename) = list of {"id", "en"}. Output: out/<lang>/<slug>.json = ONE JSON object {"<id>": "<translation>", ...}
with EVERY id from the input, nothing else. Write valid UTF-8 JSON (use a Python script to write it, json.dump(..., ensure_ascii=False)).
Write each file as soon as it is done (one file per slug), so partial progress is saved.

## Hard rules
1. Keep ALL HTML tags and attributes EXACTLY as in the source (same tags, same order, same attribute values, including
   href, class, data-i18n, rel). Translate only the human-readable text between tags. Never add or remove tags.
2. Keep unchanged: model numbers (SBTF-1602, SBAL-V, SBTDF-12, SB-ZF1500 ...), brand names (Taokron, Spiro, Lockformer,
   Engel, Iowa Precision, Vicon, Tormec, Lindab, Mestek, RAS ...), standards (SMACNA, DW/144, EN 1505, AS/NZS 4254, ISO 9001,
   CE, NFPA ...), numbers, units (mm, kW, m/min, kg, Φ), currencies and figures, email/phone, URLs.
3. Use the established HVAC trade terms of the target language that a duct-shop owner would search for (e.g. Spanish
   "conductos", "máquina formadora de tubo espiral"; Portuguese (Brazil) "dutos"; Russian "воздуховоды", "спирально-навивной
   станок"; French "gaines", "spiraleuse"; Arabic "مجاري الهواء", "ماكينة الدكت الحلزوني"; Turkish "kanal", "spiral kanal makinesi"; Indonesian "saluran udara (ducting)", "mesin spiral duct"; Hindi in Devanagari, keeping widely used English trade words such as HVAC, duct, TDF, coil where Indian buyers use them). Natural, professional, not literal.
4. Meaning must stay exact: do not add claims, promises, prices, timelines, customers or numbers that are not in the source.
   Do not soften or strengthen. If the source says installation is "quoted per engineer-day", say exactly that.
5. Never mention China, Chinese, Shanghai, Jiangyin or SBKJ (they are not in the source; don't introduce them).
6. Short UI strings (button labels, form labels like "Phone / WhatsApp", "Send my question", "Sending…") get short natural
   UI translations. Keep emoji/symbols (✓, →).
7. Titles ("... | Taokron") keep "| Taokron" at the end. Meta descriptions stay under ~160 characters where possible.
8. Avoid the long dash "—" where a comma or colon reads naturally (keep it only if needed).
9. Portuguese = Brazilian Portuguese. Spanish = neutral Latin-American/international Spanish. Arabic = Modern Standard Arabic
   (keep Latin model numbers and units as they are).

When finished, run: python check.py <lang>   (prints missing ids / tag mismatches; fix and rerun until "OK").

## CE wording (Ryan 2026-11-18: 「全写 CE 认证」)
Our machines are "CE certified" (EN). Use the certification term, never the marking term, for claims about Taokron machines:
es certificación CE · fr certification CE / certifiées CE · pt certificação CE · ru сертификация CE · ar شهادة CE · tr CE sertifikalı · id sertifikasi CE · hi CE प्रमाणन · zh CE 认证.
Regulatory explanations (what the EU requires) may still say CE marking.
