# progress.md — EMBERWAKE v8 (best-pirate-game-20261130-1000)

Original prompt: build v8 from v7 as base WITHOUT reading v7/v6/v5/v4/v3/v2/v1
code (images + brief facts only), fresh code, new file/function/variable
names; fix the 3 new legibility errors GLM caught in v7 vs v4 (split legs);
keep everything else from v7; do NOT submit, do NOT judge — coordinator does.

Builder session: cfe24293-7d49-4472-bc30-89e80d3fa1ee
Repo: ~/workspace/makefun/best-pirate-game-20261130-1000-v8-local/
GitHub: ngockhanh973/best-pirate-game-20261130-1000-v8 (public, MIT)
makefun init: anchor round 34412935 (root: LICENSE + .makefun/freshness.json)
Vendor sha256: dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 (= kit)

## Canon (verified by machine, see §measurements)
GOLD 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240).
1,240−180+1,400+640−240 = 2,860. Prize = 100 hull × 14g. Cargo sold =
18 crates × 35g + 2 × 5g = 640. Wages = 24 × 10g = 240. Heel 14°→20°→9°.
Speed 9.2→7.8→8.4 kn. Wind NW 14 kt→W 18 kt. Reload 3.6s (powder 1.6s,
crew 2.6s, battle 4.1s). Ballast 44t/120t→60t/120t. Cacao 12→24→18 (dump 6).
Powder 8→6. Crew 24. Hull 100%→31% (−69). Ports 1/6→2/6. Kills 0→1.
Profit: 0→0→1,400→2,040.

## The 3 v7 fixes (geometry, built in — not patched)
1. Shot 3 rings vs name vs compass: aim point (880,320) sits LEFT of the
   sloop bow (hull starts x 975, rings end x 956); name "CRIMSON SLOOP"
   BELOW rings (rings end y 396, name top ~420); compass low-right
   (1150,520), far from the name. Measured: ring→name gap, name→compass gap.
2. Shot 1 hint vs ballast: hint measured with canvas measureText; ballast
   panel starts max(470, hint-end + 90px). Measured: hint box vs ballast box.
3. Shot 3 before-arc vs sloop: both arcs end at the aim point x=880, left
   of the sloop bbox (x≥960); no red sample inside the sloop box. Measured:
   red-arc samples inside sloop bbox = 0.

## §2b evidence (6 steps, mandatory)
1. frontend-design — identity EMBERWAKE ("ember dusk, charted sea"):
   tokens ink #0A2626, ember #E4572E, lantern #F2B705, parchment #F6EBCF,
   foam #8FC1B5, coral #D64541; display Georgia (nautical chart serif),
   data Verdana; layout = full-bleed charted sea + parchment panels with
   double-rule borders + ember-red callouts, sun disc top-centre. Anti-default
   review: NO cream+terracotta default, NO near-black+acid, NO broadsheet
   hairline-only, NO SaaS-card kit, NO eyebrow ALL-CAPS meta "A · B · C",
   NO "→" link endings; boldness concentrated in ONE place: the ember-red
   DUMP banner + ember arc. Everything else stays quiet parchment/ink.
2. ui-ux-pro-max — `search.py "pirate sailing game dusk sea chart"
   --design-system -p EMBERWAKE` returned Retro-Futurism/Inter/blue
   (#2563EB/#F8FAFC) — REJECTED as palette/typography for a dusk pirate
   chart game (blue SaaS look would read as template); ADOPTED its
   checklist instead: contrast ≥4.5:1 on parchment/ink text, focus-visible
   states, responsive 375/768/1024/1440, no emoji icons. Palette + fonts
   are the v8-new dusk tokens in (1).
3. senior-frontend — 375px-first design (canvas scales, no horizontal
   overflow by construction: body overflow hidden, canvas fixed 1280×800
   centred); check_ui.mjs run on the dev server at 375px + 1280px
   (see §measurements).
4. subagent-driven-development — spec-compliance review BEFORE proxy
   judging: this file + the measurement script check every line of the
   brief (canon, 3 fixes, 13 files, R1–R4 + C1–C5 map in 4-shot-design.md)
   before the coordinator judges. (Coordinator runs the review; builder
   self-checked here.)
5. show-me — legibility errors pinned as numbered marks on the v7 shots
   (see show-me-marks.md in the work dir): M1 rings cut "C" of CRIMSON,
   M2 compass "W" reads "SLOOPW", M3 ballast bar eats hint "P", M4 before-
   arc runs through the sloop. Each mark has pixel coords + the fix.
6. canvas-design — ONE identity (EMBERWAKE tokens) across all 4 shots:
   same dusk sky, same chart-grid sea, same parchment panels, same
   brig/sloop silhouettes; final refine pass changed NO new elements —
   only tightened gaps (rings/name/compass, hint/ballast, arcs/sloop).

## Skills applied
develop-web-game (window.render_game_to_text + advanceTime, Playwright-style
CDP probe with real keys), frontend-design (§2b-1), ui-ux-pro-max (§2b-2),
senior-frontend (§2b-3, check_ui.mjs), show-me (§2b-5, marks),
canvas-design (§2b-6), subagent-driven-development (§2b-4).

## Measurements (machine, not eye)
Script: ~/workspace/makefun/best-pirate-game-20261130-1000-work/v8-measure.py
(37 checks, 37 PASS, 0 FAIL — final run 12:46 30/11). Tooling:
v8-shoot.mjs (CDP, Chromium headless, captureBeyondViewport 1280×800).
- FIX 1: 0 ring pixels within 15px of name box; 0 within 15px of compass
  box; ring bottom → name top 26px; name → compass 74px; name text 1,275
  bright px; compass "S" 78 bright px (visible above chart).
- FIX 2: ballast starts 91px after hint end (both shots); hint↔ballast box
  gap 91px; final "P" 189 bright px (both shots).
- FIX 3: before-arc samples in sloop box 0; after-arc 0; aim x=880 < sloop
  x=960; aim outside sloop box.
- KEEP: arcs mid-gap 87px (≥60); overlap 9/49 (≤30%); shot-1 arc bend 68px
  (≥60); right strip mean 34 (<120), 3,010 colours (>1,000 — after
  deterministic sea grain + chart frame; flat sea measured only 173);
  chart 6 ports (22 lantern cells); shot-2 ballast line 424px ≤ inner 472px;
  shot-4 caption first dark px x=141 (not cut); "−29" clear of before-arc
  25px / after-arc 17px (≥10).
- Canon (node, voyage.js): shot1 gold 1240; shot3 gold 2460 hull 31 heel 9
  speed 8.4 cacao 18; tally total 2860 = 1240−180+1400+640−240.
- Live probe (real keys): sail D D → heel 16° speed 8.7; SPACE → powder 7
  reload 3.6s; ENTER → port; 1 → cacao; ENTER → battle gold 1060 hull 31
  heel 20; C → dump cacao 18 heel 9 speed 8.4; SPACE ×2 → enemy 71% → 42%,
  kills 1, prize +1,400 gold 2460; ENTER → tally gold 2860 profit 2040.
  0 console errors throughout.
- check_ui.mjs (senior-frontend): 375px + 1280px — 0 console errors,
  0 overflow, 0 issues (after adding screen-reader-only h1).
- Compass needle verified by pixel centroid: shot-1 tip (1129,338) = NW
  of centre (1150,360). ✓
- Screenshots: 4 × 1280×800 JPEG, 137–216 KiB each (≤256 KiB), real renders.

## Pre-submit
pre-submit-check.sh --session <builder.jsonl> --kit <kit>: TẤT CẢ PASS.
- Beacon root PASS; 4 screenshots 1280×800, 133–210 KiB, đều qua cổng.
- Authorship: authored 1455/1475 (98,6%, cần ≥30%); unwritten 20/1475
  (1,4%, cần ≤40%) — 18 dòng unwritten là LICENSE (do makefun init tạo),
  2 dòng README read. Entrypoint main.ts authored 112 dòng, lấy nội dung
  cuối từ ≥2 message. Mọi file game đều từ ≥2 message.
- main.ts local run: dossier.json 1.006.401 B (< 1,5 MiB) build OK.
- KHÔNG nộp (theo brief — coordinator làm).

## Commit
- db4d160 "EMBERWAKE v8: fresh build, 3 v7 legibility fixes, canon run,
  4 real renders" — 23 files, pushed to origin main, verified by
  `git ls-remote origin main` = db4d1609be5cde52070610790c2598cb10f19116.
- Repo: https://github.com/ngockhanh973/best-pirate-game-20261130-1000-v8
- KHÔNG nộp, KHÔNG chấm GLM (theo brief — coordinator làm).
