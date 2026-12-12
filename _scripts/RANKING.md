# taokron.com Google rank: weekly loop toward 100/100 and #1 among peers

Ryan, 2026-12-03: "我要你不断改善 做到100分 做到第一名" (keep improving until the site scores 100 and ranks #1 online among peers).
Every weekly run measures the score, ships ONE lever completely, and logs the result. Each run must beat the last one.

**12/3 schedule (final): RANKING now runs inside the merged task 官网总任务 (taokron-website-daily-inquiry-run) on Mon/Wed/Fri. Monday = full scorecard + update the desktop wallpaper card (网站排名_state.json → make_wallpaper.py). Wed/Fri = levers only.**
- MONDAY only: run the full scorecard (A global Google sweep, B, C, D).
- Tue–Sat: skip the Google sweep. Spend the run on levers: money pages, directories that Ryan is logged into, and the Phase 2 prep. Re-check only GSC positions for pages you changed.
- This keeps Google from rate-limiting us and puts the quota into shipping.

## Scorecard (fixed; never change it to make the number look better)
**⚠️ 2026-12-03 GLOBAL REVISION (Ryan: 「为什么会有澳洲经销商？…这个排名应该注重是全球的」).** US+AU alone is wrong. AU dealers showed up only because gl=au was one of the 2 markets.

From the next run, A is measured globally:
- **12 markets:**
  - English: US, UK, IN, AE, AU
  - Local language: MX (es), BR (pt), RU (ru), SA (ar), TR (tr), ID (id), PL (pl, or the next language the site adds)
- **5 core terms per market, in the buyer's language:** spiral duct machine, auto duct line, TDF flange machine, duct machine, duct machine manufacturer.
  - Pick each local-language term from GSC country queries plus the term our translated page targets, check it is a real buyer search, then FREEZE it in this file. Never swap a term to look better.
- **Scoring:** 3 / 2 / 1 points per combo as before, max 180, scaled to 60.
- **Peer table:** score manufacturer brands only. Dealers and marketplaces (machines4u, assetplant, powermachinery, conklin, elitemetaltools, threerivers, kleen, kang, sheetmetalmachinery) go in a separate "dealers" list.
- **Google throttling:** space fetches ≥6 s apart and spread the 60 queries over the run. If /sorry appears, stop and finish next run; never solve the captcha.

The 12/3 table below is the US+AU-only baseline; keep it for history.

### FROZEN TERMS (set 2026-12-07; never swap)
- EN (gl us/gb/in/ae/au, hl=en): spiral duct machine | auto duct line | TDF flange machine | duct machine | duct machine manufacturer
- MX es: máquina para ductos espirales | línea automática de ductos | máquina de pestaña TDF | máquina para ductos | fabricante de máquinas para ductos
- BR pt-BR: máquina de duto espiral | linha automática de dutos | máquina de flange TDF | máquina de dutos | fabricante de máquinas para dutos
- RU ru: станок для спирально-навивных воздуховодов | линия для производства воздуховодов | станок для фланца TDF | станок для воздуховодов | производитель станков для воздуховодов
- SA ar: ماكينة الدكت الحلزوني | خط إنتاج الدكت | ماكينة فلانشة TDF | مكينة دكت | مصنع مكائن الدكت
- TR tr: spiral kanal makinesi | otomatik kanal hattı | TDF flanş makinesi | kanal makinesi | kanal makinesi üreticisi
- ID id: mesin spiral duct | mesin duct line otomatis | mesin flange TDF | mesin ducting | produsen mesin ducting
- PL pl: maszyna do kanałów spiro | linia do produkcji kanałów wentylacyjnych | maszyna do kołnierzy TDF | maszyna do kanałów wentylacyjnych | producent maszyn do kanałów wentylacyjnych
- Method that works (12/7): on a google.com tab, load each /search?q=..&gl=..&hl=..&pws=0 into a SAME-ORIGIN hidden iframe and read `#search a h3` from contentDocument; drive 4 queries per javascript_tool call (45 s CDP limit) with 6.5 s gaps (page-side timer loops get throttled to ~1/min). Captcha came after ~44 queries: start sa|2 first next Monday.


(Old definition, superseded:) **A. Google page-1 positions, 60 pts.** 10 keywords × 2 markets (gl=us, gl=au; hl=en, pws=0, fetched from a google.com tab, organic `#search a h3` only).
- Points per keyword-market: 3 for top 3, 2 for positions 4-10, 1 for positions 11-20 (page 2, via `&start=10`), otherwise 0.
- Keywords:
  - duct machine
  - spiral duct machine
  - auto duct line
  - TDF flange machine
  - duct fabrication machines
  - spiral tubeformer
  - duct machine manufacturer
  - rectangular duct machine
  - duct making machine
  - lockformer machine

**B. Referring domains, 20 pts.** Bing Webmaster → Backlinks → "Backlinks To Any Site", signed in with Google sales@sbkjduct.com.
- Scoring: 1 pt per 2 referring domains, capped at 20 pts (40 domains). Count taokron.com and sbkjduct.com combined; old links reach taokron through the 301.

**C. Machine-keyword clicks, 10 pts.** GSC u/1 sc-domain:taokron.com, last 3 months, query filter `*machine`.
- Scoring: 1 pt per 10 clicks, capped at 10 pts.

**D. Brand SERP, 10 pts.** Google "taokron" (gl=au): 10 if taokron.com is #1 and page 1 is all our properties, 5 if #1 only.

**#1 among peers:** count page-1 appearances across the 20 keyword-market combos for every domain. We are #1 when taokron.com has the most.
- Peers seen 12/3: mestekmachinery 9+, stangroup.us (FAMILY: Ryan dad's cousin + partner; competing for their customers is OK per Ryan 12/3, ask before naming them on the site), blkma, ras-systems, spiral-helix, spiro.ch, cpmfab, durmahvac, conklinmetal, suntayhvac, jht-machinetools, bescutter, mytcnc, bobomachine.
- AU dealers: machines4u, assetplant, powermachinery, sheetmetalmachinery.com.au.

## Baseline 2026-12-03
| Factor | Score | Detail |
|---|---|---|
| A | 0/60 | Not on page 1 anywhere. GSC machine queries avg pos 77; spiral duct machine 59.5; duct fabrication machines 88. |
| B | 1/20 | Bing: taokron.com has 2 referring domains (achrnews, sbkjduct). blkma.com has 33, stangroup.us 21. |
| C | 0/10 | 237 machine queries, 660 impressions, 0 clicks. |
| D | 10/10 | Brand search page 1 is all ours. |
| **Total** | **11/100** | |

Peer rank: not in the field (0 page-1 appearances).

## Why we lose (12/3 diagnosis)
- On-site is NOT the bottleneck: 900+ indexed pages, titles target the terms, translations already rank 2-10 in their languages.
- The money pages are /products/spiral-tubeformers, /products/auto-duct-lines and /products/flange-and-forming.
  - Their H1s are generic ("Spiral Tubeformers", "Flange & Forming") instead of the buyer term.
  - The pages are thin: about 780 words versus page-1 pages with spec tables, video, prices and FAQ.
- The domain is new (moved 8/25) and has almost no referring domains. stangroup.us ranks #1 in the US with 21 junk-ish domains, thanks to domain age plus US-local exact-match product pages with prices.
- sbkj.com (the uncle's site, not ours) ranks on page 1 for "spiral tubeformer". Do not touch it; do not mention it on the site.

## Levers (pick the one that moves the weakest factor; never repeat other tasks' work)
Other tasks already cover:
- Translations and daily inquiry work (WEBSITE_DAILY.md)
- New long guides (taokron-seo-longform-daily)
- Trade-press bylines (trade-press-pitch-daily)
- Brand repositioning (taokron-site-reposition-daily)
- The Google Business Profile post (weekly)
This loop OWNS money-page ranking and directory/profile backlinks.

1. **MONEY PAGES (A).** One keyword cluster per run. First compare the top-3 pages for that keyword: words, spec table, FAQ, video, price signal, schema, internal links.
   - Then upgrade our matching page to beat them:
     - H1 and title with the exact buyer term
     - Visible spec comparison table
     - Embedded YouTube demo (real footage only)
     - Price-range line linking /pricing-and-lead-time (published ranges only)
     - Buyer FAQ with FAQPage schema
     - About 15 internal links from guides and articles with exact-match anchors
   - Long SEO text goes in folds (.fold-me), per Ryan's short-page rule.
   - Order:
     1. spiral duct machine / spiral tubeformer → /products/spiral-tubeformers
     2. TDF flange machine / lockformer machine → /products/flange-and-forming (or a dedicated /products/tdf-flange-machine landing page if the category cannot hold the term)
     3. auto duct line → /products/auto-duct-lines
     4. duct machine / duct making machine / duct fabrication machines / duct machine manufacturer → home + /machines hub
     5. rectangular duct machine
   - After shipping: GSC Request indexing for the URL, plus IndexNow.
2. **REFERRING DOMAINS (B).**
   - Free directory and profile listings from the backlink kit in memory sbkj_competitor_backlinks.md:
     - hvacinformed (personal email)
     - DirectIndustry
     - ThomasNet
     - MachineTools.com
     - Surplus Record
     - etradeasia
     - B2BFREEZONE/algomtl
     - diytrade
     - traderscity
     - leadmachinery
     - Crunchbase, already done
     - Also check: Kompass, Europages, IndustryStock, Made-in-Asia is NOT ok (China leak), Yellow Pages AU, Hotfrog AU, TrueLocal, StartLocal, Brownbook, Cylex AU
   - ⛔ Creating any account needs Ryan's yes; see the Approvals log. Passwords and verification codes are always Ryan's.
   - Until approved: prepare the listing text per directory (NAP = Taokron, Melbourne office, sales@taokron.com or the address each site accepts) in `_scripts/ranking/directory_kit.md` and list what needs his click.
   - Also check that existing earned links (MachineTools, B2BMAP, ProcessRegister, HVACinformed, Industry Update, ACHR) point at taokron.com or 301 correctly. Ask the owners to update only with Ryan's ok.
3. **YOUTUBE (A/D).** Make sure every money page embeds a real demo, and video titles use the exact keyword plus a link to the money page. Coordinate with the social engine; do not upload anything yourself unless it is already in that pipeline.
4. **GSC INDEXING.** After any money-page change, Request indexing for that URL; the recipe is in WEBSITE_DAILY.md INDEXING.

## Rules
- Repo and deploy follow WEBSITE_DAILY.md "Trees and tools" + step 4:
  - Edit in C:\Users\samta\taokron_deploy and sync_to_repo.
  - Run validators.
  - `git add` only your own files, never the logo files.
  - Deploy with `python _scripts/deploy.py`; if it says the trees differ, do not --force while another session has uncommitted work. Wait for the next run or ask.
  - Curl-check the result, then IndexNow.
- Machine facts come from the catalogue only. No China, Sanben or SBKJ, no model codes from suppliers, no "fully automatic" claim, no fake reviews or prices.
- Check desktop 1440 and mobile 375 after every visible change (feedback_website_polish_owner).
- No routine report to Ryan. Message him only when a click or approval is needed, or when we enter page 1 / reach #1. Write in short Chinese.

## Approvals log
- 2026-12-03: directory accounts — ASKED Ryan, waiting.
- 2026-12-03: Ryan suggested 「之前用sbkjduct的网站弄过 改下是不是就行？」. First B-lever: switch the OLD listings to name Taokron + website https://taokron.com/.
  - The old listings, all made June 2026 under the name SBKJ and pointing at sbkjduct.com:
    - B2BMAP (b2bmap.com/sbkj-group)
    - Hotfrog AU
    - Yellow Pages AU
    - Brownbook
    - ProcessRegister
    - Australian Manufacturing
    - HVACinformed
  - Crunchbase was already switched on 10/4. GBP should be checked.
  - Most of these were never indexed (Bing credited none of them). After the switch, check that each listing is publicly visible.
  - Ryan logs in (passwords/codes are his).
- ✅ 2026-12-03 APPROVED: Ryan said 「你决定」 to the question about switching the 7 old listings to Taokron and also registering new free directories. Decision: do both.
  - Scope: FREE listings only (no paid tiers or upsells), on legit industry, B2B or local directories from the Levers list. Never Made-in-China / Alibaba-type sites, and nothing that shows China.
  - Signup uses Google SSO with sales@sbkjduct.com where offered. Otherwise Ryan types the password and enters any verification code himself. When his click is needed, message him in one short Chinese line saying exactly which site.
  - Order:
    1. The 7 old listings: switch name, website and description, then check they are publicly visible.
    2. New high-authority ones: DirectIndustry, ThomasNet, Kompass, Europages, MachineTools.com, Surplus Record.
    3. The rest.
  - Log every listing (URL, status, date) in `_scripts/ranking/directory_kit.md`.
- ✅ 2026-12-04: Ryan re-confirmed 「可以」 for directory signups (main session). Next: step 3 'the rest' of free legit directories.
- 2026-12-03: OWNERSHIP: the main session (with Ryan) owns all directory edits and signups. The scheduled loop stays on money pages and touches a directory only when directory_kit.md shows its row as handed back.

## Run log (date | score A/B/C/D=total | peer rank | lever shipped | next)
- 2026-12-03 | 0/1/0/10 = 11 | not in field | baseline + this runbook | next: lever 1 spiral cluster

## Peer table 2026-12-03
**Method.** The peer score uses only A and B, scaled to 100 as (A+B)×1.25. C is visible only in our own GSC. D was not measured for peers: Bing brand-search fetches returned junk, and Google was rate-limited.

**A data.** Google top-7 organic, captured 12/3 before Google rate-limited the fetch loop (captcha page; we did not solve it).
- Captured: 14 keyword-market combos. That is 7 keywords × US/AU; "duct machine manufacturer" AU has only 4 positions.
- Missing: rectangular duct machine, duct making machine, lockformer machine.
- Scoring: max 42 points, scaled to 60.

**B data.** Bing `/webmasters/api/backlinks/stats` called directly with the page's CSRF header: POST {SiteUrl, CompetitorSiteUrls:[url], Filters}. It returns referring domains for any site in about 1 s.
- Peer domains: 32 queried, all but sbkjduct.com (no data) appear in the table below.
- **Lesson:** for big SERP sweeps, space Google fetches ≥5 s apart, or use GSC for our own positions.

| # | Domain | Score | Page-1 hits | A | Ref. domains |
|---|---|---|---|---|---|
| 1 | mestekmachinery | 59 | 7 | 27.1 | 125 |
| 2 | machines4u | 55 | 6 | 24.3 | 978 |
| 3 | assetplant | 52 | 5 | 21.4 | 106 |
| 4 | blkma | 49 | 7 | 22.9 | 33 |
| 5 | ras-systems | 45 | 4 | 15.7 | 69 |
| 6 | stangroup | 39 | 5 | 21.4 | 21 |
| 7 | powermachinery | 39 | 3 | 12.9 | 36 |
| 8 | conklinmetal | 38 | 3 | 10.0 | 123 |
| 9 | spiro.ch | 36 | 2 | 8.6 | 55 |
| 10 | spiral-helix | 34 | 2 | 7.1 | 64 |
| 11 | bescutter | 34 | 2 | 7.1 | 50 |
| 12 | sbkj.com | 33 | 2 | 7.1 | 39 |
| 13 | elitemetaltools | 32 | 2 | 5.7 | 150 |
| 14 | bobomachine | 30 | 1 | 4.3 | 42 |
| 15 | durodyne | 29 | 1 | 2.9 | 142 |
| 16 | hweiss | 25 | 1 | 2.9 | 34 |
| 17 | sheetmetalmachinery.com.au | 21 | 2 | 5.7 | 23 |
| 18 | mytcnc | 20 | 2 | 7.1 | 18 |
| 19 | suntayhvac | 18 | 3 | 11.4 | 6 |
| 20 | cpmfab | 18 | 2 | 5.7 | 18 |
| 21 | durmahvac | 17 | 4 | 12.9 | 2 |
| 22 | kangindustrial | 16 | 1 | 2.9 | 21 |
| 23 | ductpipemachine | 12 | 3 | 8.6 | 3 |
| 24 | kleen.com.au | 11 | 2 | 7.1 | 4 |
| 25 | lockforming | 10 | 1 | 2.9 | 11 |
| 26 | byfomachine | 10 | 1 | 2.9 | 10 |
| 27 | jht-machinetools | 7 | 2 | 5.7 | 1 |
| 28 | threeriversmachinery | 7 | 1 | 2.9 | 7 |
| 29 | tubeformer.cc | 7 | 1 | 2.9 | 6 |
| 30 | **taokron** | **1** | **0** | **0** | **2** |

**Takeaways.**
- durmahvac (2 domains) and ductpipemachine (3) rank with almost no links, so exact-match product pages can win without links.
- B alone does not get anyone to the top. Mestek leads because it has both A and B.
- 2026-12-03 (run 2) | 0/1/0/10 = 11 (REUSED same-day baseline: Google fetch('/search') now returns a JS-only page with no `#search a h3`, then 'unusual traffic' after 10 calls; B/C not re-read, same day) | not in field | LEVER 1 spiral SHIPPED commit 58bddced7: /products/spiral-tubeformers H1 "Spiral Duct Machines (Spiral Tubeformers)" (EN only, data-i18n removed), title "Spiral Duct Machine: SBTF Spiral Tubeformers Φ80–Φ2500 mm", 4-model spec+budget table (catalogue specs, approved ranges), real demo video HznA4cMz78k, 7-Q FAQ + FAQPage/VideoObject LD, guide links; exact-match links ("spiral duct machine(s)"/"spiral tubeformer(s)") added under the lead of 12 spiral/round guides. Script _scripts/ranking/spiral_money_page_1203.py (idempotent, marker tk-spiral-buy; RE-RUN if build_redesign.py regenerates category pages). Audits clean, curls 200, IndexNow 13 OK, checked 1440 + 375 (table scrolls inside, no page overflow). GSC Request indexing NOT done (Chrome tab hung on GSC 404) | next: (1) measure A by navigating real google.com/search pages (read DOM per page, not fetch), (2) GSC Request indexing /products/spiral-tubeformers, (3) lever 1 TDF/lockformer cluster; check spiral page GSC position from 12/17.
- 2026-12-03 (run 2, later) | B-lever: directory_kit.md written (NAP, listing text, 7 old + 6 new tracking tables). No accounts/forms touched by the scheduled run (approval came via peer session, not Ryan live); handed to session 生活 to do with Ryan present.
- 2026-12-04 (Fri, levers only) | score not re-measured (Wed/Fri rule), last 11/100 | not in field | LEVER 1 TDF/lockformer SHIPPED commit 261574f85: /products/flange-and-forming H1 "TDF Flange Machines & Lockformers (Flange and Forming)" (EN, data-i18n removed), title "TDF Flange Machine & Lockformer: Duct Flange and Seam Machines", 7-machine spec+budget table (catalogue specs; budgets only TDF 3,500-6,000 + lockformer 1,500-2,500 as on /pricing-and-lead-time, rest on request), self-hosted TDF flange video + VideoObject, 7-Q FAQ + FAQPage, exact-match link under lead of 16 TDF/lockformer/Pittsburgh guides. Script _scripts/ranking/tdf_money_page_1204.py (idempotent, marker tk-tdf-buy; RE-RUN if category pages regenerate). Audits clean, curls 200, IndexNow 17 OK, 1440+375 no overflow. GSC Request indexing DONE for /products/flange-and-forming AND /products/spiral-tubeformers. ⚠️ FINDING: GSC said BOTH category money pages are 'URL is not on Google' (never indexed), a main reason A=0; check /products/auto-duct-lines + the other category pages next run | next: (1) lever 1 auto duct line cluster + GSC inspect/request all /products/* category pages (~10/day), (2) Monday full sweep by navigating real result pages.
- 2026-12-04 (Fri, extra run from main session, Ryan asked for more ranking work) | score not re-measured | LEVER 1 auto duct line SHIPPED commits 0c598c29b + 83b5e2a19: /products/auto-duct-lines H1 "Auto Duct Line (Rectangular Duct Production Lines)" (EN, data-i18n removed), title "Auto Duct Line: SBAL Rectangular Duct Production Lines, Specs and Budgets", 4-line spec+budget table (catalogue specs; budgets only SBAL-III 20-35k + SBAL-V 60-80k as on /pricing-and-lead-time, II + drive cleat on request), 7-Q FAQ + FAQPage, real US-shop auto line clip (assets/videos/usa-auto-duct-line.mp4 + new poster .jpg) + VideoObject, exact-match link under lead of 16 auto-line guides. YouTube FvHsKXJHk_U NOT used: its thumbnail shows the SBKJ maker plate (it is still embedded on /product/sbal-iii, pre-existing; fix there). Script _scripts/ranking/auto_line_money_page_1204.py (idempotent, marker tk-adl-buy; re-run strips + re-applies; RE-RUN if category pages regenerate). Audits clean, curls 200, IndexNow 17+1 OK, 1440+375 no page overflow. GSC Request indexing (u/1): /products/auto-duct-lines, round-duct-equipment, cutting-machines, welding-machines, bending-rolling-and-folding, flexible-duct-machines, rectangular-duct-components, round-duct-and-fittings, auxiliary-equipment = 9 'Indexing requested' (all were 'URL is not on Google'); coil-lines hit the daily QUOTA | next: (1) GSC request coil-lines + remaining /products/* (coil-processing, cylinder-forming-and-flanging, embossing-machines, levelers, laser-cutting, seam-flange-and-elbow-welding, structural-*, rolls, roof-and-wall-sheet, industrial-profiles, rainwater-goods, marine-hvac-components, fan-and-screw-conveyor-welding), (2) swap the SBKJ-plate YouTube embed on /product/sbal-iii, (3) lever 1 #4 duct machine / duct making machine -> home + /machines hub, (4) Monday full sweep.
- 2026-12-04 (Fri, 2nd extra run) | score not re-measured | LEVER 1.4 duct machine / duct making machine / duct fabrication machines / duct machine manufacturer SHIPPED commit 5b008ee27: /machines title "Duct Machine Manufacturer: Duct Making and Fabrication Machines", H1 "Duct Machines (Duct Fabrication and Sheet-Metal Machinery)" (EN, data-i18n removed), visible 9-row duct machine comparison table (catalogue specs; budgets only as on /pricing-and-lead-time), US auto line clip, 5 FAQ added to the folded FAQ + its FAQPage LD (11 Q); home title "Duct Machine Manufacturer: Duct and Sheet-Metal Machinery", hero H1 "Duct machines and sheet-metal machinery. One supplier.", folded comparison table, 3 FAQ + new FAQPage LD (9 Q); exact-match /machines links under lead of 16 duct-machine guides. Page-1 check (WebSearch): generic terms owned by marketplaces/directories (made-in-china, alibaba, ACHR directory) = hub-type pages, so the hub is the right target. Script _scripts/ranking/duct_machine_hub_1204.py (idempotent, marker tk-dm-buy; RE-RUN if home/machines regenerate). GSC Request indexing /machines done (was 'on Google'); home NOT requested (quota) | next: request home next run.
- 2026-12-04 (Fri, 2nd extra run) | LEVER 1.5 rectangular duct machine SHIPPED commit 218c6a4e9: NEW /products/rectangular-duct-machines (no existing page fitted: auto-duct-lines = coil lines only, rectangular-duct-components = fittings). Title "Rectangular Duct Machine: Every Machine for a Rectangular Duct Shop", 12-machine step table (coil line, shear, plasma, beader, lockformer, TDF, TDC, folder, zipper, corner inserter; budgets only lockformer/TDF/SBAL-III/SBAL-V), real AU duct shop clip (case-study footage) + VideoObject, 7-Q FAQ fold + FAQPage + Breadcrumb + CollectionPage LD, sitemap.xml, linked from /machines + home tables and 12 rectangular guides (marker tk-rdm-buy). EN only, no hreflang siblings. Script _scripts/ranking/rect_duct_machine_page_1204.py (rebuilds from /products/auto-duct-lines template; RE-RUN after that page changes). GSC Request indexing DONE ('not on Google') | next: ru version for CIS focus market ("станок для прямоугольных воздуховодов").
- 2026-12-04 (Fri, 2nd extra run) | FOCUS MARKETS ar/ru SHIPPED commit 4988819e9: ru + ar /products/spiral-tubeformers and /products/auto-duct-lines get local buyer-term title/H1/description (ru "Станок для спирально-навивных воздуховодов", "Линия для производства прямоугольных воздуховодов"; ar "ماكينة الدكت الحلزوني", "خط إنتاج الدكت الأوتوماتيكي"), translated spec+budget table, demo video, 7-Q FAQ in .fold-me + FAQPage/VideoObject LD (ar FAQ carries "25+ machine orders to Saudi Arabia since 2013"). Script _scripts/ranking/focus_ar_ru_money_pages_1204.py (idempotent, marker tk-loc-buy; RE-RUN after lang page regeneration). en-GB: EN spiral page checked, metric/USD/plain wording reads fine for UK buyers, no change. All audits clean, curls 200, IndexNow 36 OK, 1440 + 375 no page overflow. GSC Request indexing ru + ar spiral DONE; ru auto-lines hit daily QUOTA | next: GSC request home, ru/ar auto-duct-lines, then the /products/* leftovers from the previous line.
- 2026-12-04 (Fri, evening extra run) | score not re-measured | LEVER 1.5 follow-up: rectangular duct machine page translated, ru + ar first (focus markets) then es pt fr tr id hi zh, commit bddc26a1c: /<lang>/products/rectangular-duct-machines with local buyer terms (ru 'станок для прямоугольных воздуховодов' / 'линия для производства прямоугольных воздуховодов', ar 'ماكينة مجاري الهواء المستطيلة' / 'خط إنتاج مجاري الهواء'), hreflang x10, sitemap, linked from each lang /machines + home; llms.txt updated. IndexNow 30 OK. GSC Request indexing: ru rectangular done, then quota | next: GSC ar rectangular + home + ru/ar auto-duct-lines (pending from today)

- 2026-12-07 (Mon, FIRST GLOBAL SWEEP) | 0/1/0/10 = 11 (A: 42 of 60 combos measured, page 1 only, taokron on page 1 in 0; /sorry captcha after 42, not solved; missing sa 2-4, tr, id, pl and all page-2 checks. B: Bing 2 ref domains (achrnews, sbkjduct), unchanged; directory listings not credited yet. C: GSC *machine 3 mo 0 clicks / 542 impr / pos 77.2. D: not re-measured (captcha), reused 10) | peers with >=2 page-1 hits: 42, taokron 43/43. Leader BLKMA 20 hits (peer score ~50 = (A 23.3 + B 16.5)x1.25); then mytcnc 13, harsle 11, suntayhvac 9, bobomachine 7, alekvs 7, ductpipemachine 6, byfomachine 6, stangroup/spiro.ch/ras-systems 5, mestek 4; marketplaces youtube 19, indiamart 5, machines4u 5 | LEVER 4 GSC INDEXING: 12/4 requests landed (products/spiral-tubeformers, flange-and-forming, auto-duct-lines, home now ON Google). Requested 10 (all 'not on Google'): ru+ar /products/auto-duct-lines, ar /products/rectangular-duct-machines, /products/coil-lines, coil-processing, cylinder-forming-and-flanging, seam-flange-and-elbow-welding, laser-cutting, embossing-machines, levelers, rolls; quota hit at roof-and-wall-sheet. Also: maker-plate YouTube FvHsKXJHk_U removed from 10 */product/sbal-iii (iframe + VideoObject; WhatsApp video CTA kept), commit 8c967bac3 with the visitor-walk dash fix | next: Wed GSC request roof-and-wall-sheet, industrial-profiles, rainwater-goods, marine-hvac-components, fan-and-screw-conveyor-welding, structural-*, ru/ar rectangular + other lang money pages; check spiral page position from 12/17; Mon 12/14 sweep starts at sa|2.
- 2026-12-09 (Wed, levers only) | score not re-measured, last 11/100 | not in field | LEVER 4 GSC INDEXING: requested 9 (products/roof-and-wall-sheet, industrial-profiles, rainwater-goods, marine-hvac-components, fan-and-screw-conveyor-welding, structural-and-framing, structural-welding-and-angle-steel, ru + ar products/flange-and-forming); ar/machines already on Google. GSC direct /inspect?id= still 404: recipe = home + focus input[aria-label*=Inspect] by JS + type + Return, then 2 JS calls (22 s click, 30 s verify). Visitor-walk fix: translated mega-menu names (commits c5083e3a2, 81fd16452) | next: Fri GSC es/pt/tr/ru/ar money pages (spiral, auto-duct-lines, rectangular) not yet requested; Mon 12/14 sweep starts at sa|2; spiral position check from 12/17.

## Phase 2: all Taokron categories (Ryan 12/3: 「按照taokron现在的所有品类最好都要做到第一 但是可以排到后面再做」)
The duct-machine scorecard comes first. Once A ≥ 30/60, run the same scorecard per category, each with its own 5 terms × 12 markets and its own manufacturer peer set.

**Tiers and goals:**

| Tier | Categories | Goal | Approx. time from start |
|---|---|---|---|
| 1, niche (realistic #1) | duct fittings/corners/accessories, composite/pre-insulated duct panel equipment, leveling & embossing, pipe prefabrication (grooving/threading lines) | #1 | 4–8 months each |
| 2, hard (Chinese exporters with big link networks; welding brands like Lincoln/Miller) | roll forming, welding automation | top-3 | 9–15 months |
| 3, giants (Han's, Bodor, Trumpf) | laser cutting and other general sheet-metal machines | page 1 on long-tail niche terms only, e.g. "duct laser cutting", "laser for HVAC" | not a #1 target |

Domain authority is shared, so every link earned for duct machines also lifts the later categories.
- ✅ 2026-12-04: Ryan「可以」 to registering FREE Gulf + Russian-speaking/Central Asia B2B directories and Yandex Webmaster (focus markets, see memory project_focus_markets_2026_12). Research in ranking/focus_directories_2026-12.md. Free tiers only; passwords, SMS codes, captchas and T&C ticks are Ryan's. The main session owns the signups.
- 2026-12-11 (Fri, levers only) | score not re-measured, last 11/100 | not in field | LEVER 4 GSC INDEXING: requested 10 (pt + tr /products/spiral-tubeformers, pt + tr /products/auto-duct-lines, es + pt + tr /products/rectangular-duct-machines, es + pt + tr /products/flange-and-forming; all 'not on Google'); es spiral + es auto-duct-lines already ON Google; no quota hit. GSC recipe now fully JS: set input value via native setter + input event + Enter keydown, poll for 'URL is (not )on Google' with the URL in the text (~5 s), then click REQUEST INDEXING and wait for 'Submitting request' to clear; dismiss old 'Indexing requested' dialogs (button text 'Dismiss') FIRST or the stale dialog gives a false 'requested'. Visitor-walk fix: skip link translated on 1791 lang pages (commit f63955bb3) | next: Mon 12/14 full sweep (start sa|2) + wallpaper; then GSC fr/id/hi/zh money pages; spiral position check from 12/17.
