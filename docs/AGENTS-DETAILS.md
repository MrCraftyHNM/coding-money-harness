# AGENTS-DETAILS.md — Project Memory (Durable, not generation jsonl)

**Date:** 2026-08-29 — Pruned from AGENTS.md 219→155 hub anti-drift
**Branch:** `research/plugins` worktree `C:/Users/Mr_AI/CodingRevenue-worktree-research` (7042f2e → e49c51b)
**Purpose:** Durable project memory per deepseek 201k MIT Cordis split: generation context = `AGENTS.md` hub 155 lines (watcher/compaction, deny 36, plugin discipline, delegate-first) vs durable memory = `CodingRevenue/*` + `plugins/*.ts` 675/554/90 + `skills/*/SKILL.md` `references/dag.md` + this file. Prevents compaction pruned project memory but kept generation steering.

---

## Why This File Exists (Anti-Drift)

- AGENTS.md was 155 lines MVI compliant (150-300) but absorbed 7-step 12-cell 497-line plugin specifics from `research-by-design` causing drift in another session via compaction pruned project memory but kept generation steering.
- Correct split: AGENTS.md hub keeps §§1-8 watcher/compaction (10 globs, reserved 10000, autoupdate:true), deny 36, plugin discipline, delegate-first (~150 lines). Extended verification, skill registry, change log details, 7-step/12-cell specifics move here + `skills/research-by-design/references/dag.md` + global `~/.config/opencode/skills/research-by-design/references/dag.md`.
- Never delete deny list — additive only. This file, watcher/compaction, HARNESS-DIFF, and README/skill notes are additive.

**References:**
- `C:\Users\Mr_AI\.config\opencode\AGENTS.md` 155 lines (hub, generation context)
- `C:\Users\Mr_AI\.config\opencode\opencode.json` 785 lines watcher/compaction/autoupdate
- `C:\Users\Mr_AI\.config\opencode\plugins\research-by-design.ts` 554 lines + `github-api-search.ts` 675 lines + `research-harness.ts` 90 lines
- `C:\Users\Mr_AI\CodingRevenue\RESEARCH.md` 232 lines (active 14), `WINNER-MODULE.md` 259 lines (condensed), `SUB-PARTS-GOAL-SEARCH.md` 287 lines (7-phase), `registry.json` 14 active, `HARNESS-AUDIT.md` 14/14, `GITHUB-HARNESS-1000-MIT.md` 95KB

---

## Moved §§14-16 — Extended Examples & Iteration Guidance (from AGENTS.md 219, pruned 2026-08-29)

### Example delegate-first flow:
- User: "Research next Etsy niche for $3k" → Orchestrator spawns `research-scout` via Task with prompt "Use revenue-research skill to websearch EverBee/eRank, cite URL+date+numbers, rank by $3k math, return 3 niches".
- `research-scout` writes `RESEARCH.md` delta + returns ranking → Orchestrator spawns `output-builder` with prompt "ensure OUTPUT-ETSY-02.md has 13 tags + $14/$45 pricing + 5k+ desc + mockup prompts" → writes file → operator pastes to Etsy UI.
- After 7 days, operator pastes `STATS-ETSY.md` (127 views, 2 orders) → Orchestrator spawns `loop-validator` with prompt "score STATS vs RESEARCH $3k math fee-adjusted, write LOOP-ETSY-02.md SCALE/KILL/PIVOT + re-research trigger".

### Ensure X examples (positive phrasing per issue 614):
- Ensure `output-builder` output includes 13 Etsy tags, not just title.
- Ensure `loop-validator` LOOP file includes $3k net calc: `215 sales/mo * $14 avg -12% fees = $2650 net`.
- Ensure `re-researcher` picks next base per iteration policy: inspect array breadth (which base has fewest proof files) + loop evidence (which SCALE trigger most recent).

### Pre-made only edge cases:
- POD tee with Printful auto-fulfill = pre-made (allowed, active).
- Custom portrait commission via Fiverr = custom order (blocked, FIVERR CUT).
- Notion template duplicated via share-link = pre-made (allowed).
- Client-specific workflow automation = custom (blocked).

### Watcher/compaction example:
- Without watcher ignore, `node_modules` (exists via `plugins/` + root node_modules) triggers 2000+ watcher events on `npm install`, delaying `opencode debug config` 90s → with ignore, 2s.
- Without compaction reserved 10000, long RESEARCH with 45 proof files (≈80k tokens) blows context at 128k → with `reserved:10000`, steering tokens preserved, loop completes.

### MVI enforcement example:
- `revenue-research/SKILL.md` 18 lines → OK.
- `monetization-loop/SKILL.md` if grows to 210 lines → split into `monetization-loop/references/dag.md` + `scratchpad.md` per erikchan template, keep hub ≤150.

### Discovery order example:
- `.opencode/skills/revenue-research/SKILL.md` exists → wins over `~/.config/opencode/skills/revenue-research/SKILL.md` (shadow). Therefore keep canonical at `~/.config/opencode/skills/` to avoid drift.

### Blocked-stop example:
- Not blocked: 14/14 proven, P0 hardening applied, watcher/compaction present → next step is `/research` for 15th base candidate (e.g., Etsy personalized POD, Gumroad Writing $15,750 per product hidden niche per LOOP triggers).
- Blocked would be: "Need live PA-API keys to auto-fetch EPC vs $0.38 Amazon / $0.61 Walmart / $0.89 eBay refurb benchmarks beyond operator paste" — report missing capability, not hallucinate.

---

## Moved §15 — Change Log (Additive Only)

- v1.0 2026-08-28: Initial harness 12 bases, opencode.json 776 lines, 17 agents, 5 skills, 9 commands, 3 plugins, 14/14 proven.
- v1.1 2026-08-28: Expanded RESEARCH 12→15 (added PROMPT 310k/500k median $5.99, CANVA $47k vs $14k, INFLUENCER 0.5-4% + boost $126k), outputs/inputs/loop 15 each.
- v1.2 2026-08-28: CUT FIVERR Rank 6 archived (custom orders not allowed), active 14/14 (POD remains active pre-made), 15 total retained.
- v1.3 2026-08-28T12:30Z: MIT-clear P0 hardening — R-01 watcher.ignore + compaction {auto:true,prune:true,reserved:10000} + autoupdate:true (anomalyco 202k MIT, opencode debug config validates), R-02 AGENTS.md 150-300 always-on (deepseek 201k + openclaw 388k), HARNESS-DIFF-1000-MIT.md diff 80 vs 140 slots, R-03/R-04 additive notes, re-validated 14/14 intact, no deny list deletion, no agent descriptions overwritten.
- v1.4 2026-08-29: `prune: AGENTS.md back to 155 hub, move 7-step 12-cell to worktree docs + SKILL references (anti-drift)` — 219→155, moved §§14-16 to this file + `skills/research-by-design/references/dag.md`, watcher 10 globs + compaction 10000 + 36 deny intact, plugins 675/554/90 parity, opencode debug config validates.

---

## Moved §16 — Extended Verification & Solo No-Code Scoring

**Solo no-code scoring rubric reminder (objective toward $3k):**
- Evidence strength (paying customers, pricing, transactions) — URL+date+numbers mandatory
- Solo-no-code feasibility via opencode alone — prompt-to-file, UI paste
- Time to first dollar — weeks, not years
- Ceiling to $3k/mo — math to reach $3k at documented pricing/conversion
- Platform risk / durability — fee math, algorithm risk

**Verification after P0 (must all PASS for v1.3):**
- `Test-Path AGENTS.md` → True, `Measure-Object -Line` → 150-300
- `Get-Content opencode.json | ConvertFrom-Json` → no error, `opencode debug config` shows watcher/compaction/autoupdate
- `HARNESS-DIFF-1000-MIT.md` exists with diff table + MIT-clear decision (R-01/R-02 safe)
- `HARNESS-AUDIT.md v1.3` shows 14/14 PASS with watcher/compaction + AGENTS.md listed
- `Get-ChildItem outputs|inputs|loop` → 15 total each (14 active +1 archived), unchanged

**Never delete deny list — additive only:** This file, watcher/compaction, HARNESS-DIFF, and README/skill notes are additive. Original 17 agents deny intact, 5 skills intact, 3 plugins intact.

---

## 7-Step 12-Cell Research-by-Design DAG (Durable Project Memory, not generation jsonl)

> Stored here + `skills/research-by-design/references/dag.md` (worktree) + global `~/.config/opencode/skills/research-by-design/references/dag.md`. Plugin `research-by-design.ts` 554 lines implements this DAG. SKILL stays <150 lines hub, references hold details per MVI cap.

### 7 Phases (per SUB-PARTS-GOAL-SEARCH.md 287 lines)

| Phase | Cell ID | Requires (evidence URL+date+numbers or blocked reason) | Example Evidence |
|-------|---------|--------------------------------------------------------|------------------|
| Phase1 Sub-Product Discovery | `blueprint_id` | Printify `blueprint_id 5` Gildan 64000 / 145 Softstyle / 261 Tote exact ID via `GET /v1/catalog/blueprints.json` | blueprint_id 5 [Printify docs 2026] |
| Phase1 Sub-Product Discovery | `taxonomy_id` | Etsy `taxonomy_id 475` wedding invitations `is_personalizable=true` via `GET /v3/application/listings/taxonomy` | taxonomy_id 475 [Etsy API 2025] |
| Phase2 Loop Decomposition | `variant_ids` | `variant_ids` e.g., 45740 + `print_areas` placeholders `front x:0.5 y:0.5` via `GET /v1/catalog/blueprints/{id}/print_providers/{id}/variants.json` | variant 45740 [Printify 2026] |
| Phase3 OAuth & Auth | `auth scope` | `scope listings_w` / Bearer token / `x-api-key` per little POST via Etsy OAuth2 / Printify token | listings_w [Etsy OAuth 2025] |
| Phase4 Posting Search | `method shape` | `POST https://api.printify.com/v1/shops/{id}/products.json` + curl one-liner with auth header | POST products.json [Printify API 2026] |
| Phase5 Description SEO | `field limits` | title 140 chars + 13 tags 20 chars + taxonomy_id + materials + price amount/divisor via Etsy listing create | 13 tags 20 chars [Etsy docs 2025] |
| Phase6 Measurement Search | `metric where threshold` | conversion 3.3% + `x-remaining-this-second` + SCALE 87→3 sales via STATS paste + loop-validator scoring | 3.3% conv [ElevateHerStudio 2025] |
| Phase7 Integration | `minute execution` | 0.5m curl execution per little part + verify GET after POST via `GET /v1/shops/{id}/products/{id}.json` | 0.5m verify [demo-research-by-design.mjs] |

### Winner 4 Cells (per WINNER-MODULE.md 259 lines, 8 headings)

| Winner Cell | ID | Requires | Example |
|-------------|----|----------|---------|
| Winner §1 Executive | `winner array` | 14 active bases ranked with evidence URL+date+numbers | 14 active + FIVERR CUT [RESEARCH.md 2026-08-28] |
| Winner §3 Harness Config | `watcher/compaction` | opencode.json `watcher.ignore 10 globs` + `compaction {auto:true,prune:true,reserved:10000}` proof via `opencode debug config` | watcher 10 + reserved 10000 [opencode.json] |
| Winner §6 Action Plan | `next OUTPUT queue` | P1 CANVA $37 / P2 Influencer 50 / P3 POD 100 per iteration policy (array breadth + loop evidence) | nextMostExpandable [registry.json] |
| Winner §7 Verification | `verification commands` | `Test-Path` + `ConvertFrom-Json` + `opencode debug config` + `Get-ChildItem` counts 15 each | 14/14 PASS [HARNESS-AUDIT.md] |

**Total 12 cells = 8 SUB-PARTS + 4 WINNER.** Each cell must have evidence `URL+date+numbers` or `blocked reason` for 100% coverage. Missing → blocked report, not invented.

### Pricing $3k Math (fee-adjusted, per RESEARCH.md + registry.json)

| Base | Price | Fee | Net per sale | Sales needed for $3k | Evidence |
|------|-------|-----|--------------|----------------------|----------|
| ETSY | $14 avg / $45 bundle | 10-12% (Etsy+ROR) | $12.32 @ $14 | 215 @ $14 = $3,010 | ElevateHerStudio AU$12,460 854 orders 3.3% [2025] |
| GUMROAD | $39 sweet spot ($30-49) | 10%+0.50 (13.2% effective) | $33.36 | 77 @ $39 = $3,003 | $206M 146k products [InsightRaider 2026] |
| NOTION | $29 bundle $47 | 10% | $26.10 | 104 @ $29 = $3,016 | Easlo $239k 2022 [Business Insider] |
| POD | $19.99-24.99 net $5-9 | base $11.69 +9.5%+0.45 | $6 net | 500 @ $6 = $3,000 | J.B. $135k 45% margin [Solopreneurship 2024] |
| PROMPT agent skills | $9.99 vs $3.99 trending | PromptBase 20% (80% net $7.99) vs Gumroad 10%+0.50 | $7.99 net | 376 @ $7.99 = $3,004 | 310k prompts median $5.99 91% ≤$10 [CartMango 2026-07-30], 4,400 skills vs 43.5k prompts 10x less crowded |
| AFFILIATE | EPC $0.38-1.12 | 1.75-8% Amazon 4% Walmart | $0.50 EPC blended | 6k clicks @ $0.50 = $3,000 | EarnifyHub $3,012 105 articles [2026] |

> Fee-drag adjusted: `(price - fee) * sales - platform cut`. Loop-validator writes fee-adjusted net in `loop/LOOP-*.md` with SCALE/KILL/PIVOT.

### Fan-Out 5 Queries (per go-in-depth 5 angles, research-by-design.ts 554 lines)

For any base goal, generate 5 queries fan-out (stars:>1000, license:mit, topic, language, etc.):

1. `opencode stars:>1000 language:typescript license:mit topic:automation` — GH qualified,sort stars, paginate 100/page 1000 cap
2. `etsy digital products EverBee eRank demand pricing site:etsy.com` — market proof, URL+date+numbers
3. `printify blueprint_id variant_ids auth api docs site:printify.com` — sub-product discovery phase1-3
4. `promptbase agent skills $9.99 4,400 vs 43.5k pricing fee 20%` — winner next-expandable niche
5. `beehiiv kdp walmart impact affiliate EPC site:beehiiv.com OR site:amazon.com` — fee/RPM alternate paths

**Search flow:** 5 queries → `gh api --paginate 100/page 1000 cap via Link header` → `webfetch README base64 -d + LICENSE MIT 202250` → `evidence citation URL+date+stars+LICENSE` → `ranking vs $3k/100% coverage` → refine 5 weights 0.30/0.20/0.15/0.15/0.20 threshold 0.70 divergence 0.15 2 iterations 0.67→0.00 loop-back → 100% coverage 12 cells. See `research-by-design.ts` demo `demo-research-by-design.mjs` 2-iteration log.

### Refine Criteria (5 weighted, threshold 0.70, divergence 0.15)

- `evidenceStrength 0.30` — URL+date+numbers mandatory, MIT license stars≥1000 proof
- `soloNoCode 0.20` — via opencode alone, prompt-to-file, UI paste, no custom orders
- `timeToFirstDollar 0.15` — weeks not years
- `feeDrag 0.15` — net after fees, e.g., ETSY -12%, GUMROAD -13.2%
- `k3Ceiling 0.20` — math to $3k at documented pricing/conversion

Top must score ≥0.70 and divergence vs ranking <0.15 else loop-back page2. Blocked divergence >0.15 → re-search.

---

## Verification (Proving 14/14 Intact + Anti-Drift After Prune 2026-08-29)

```powershell
# Hub lean
Test-Path 'C:\Users\Mr_AI\.config\opencode\AGENTS.md'  # True
(Get-Content -LiteralPath 'C:\Users\Mr_AI\.config\opencode\AGENTS.md').Count  # 155 — hub lean 150-300
& "C:\Program Files\Git\usr\bin\wc.exe" -l 'C:\Users\Mr_AI\.config\opencode\AGENTS.md'  # 155

# Config additive
Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json | Out-Null  # no error
( Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json ).watcher.ignore.Count  # 10 globs
( Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json ).compaction.reserved  # 10000
Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json | Select-Object -ExpandProperty autoupdate  # true
Select-String -Path 'C:\Users\Mr_AI\.config\opencode\opencode.json' -Pattern '"watcher"'  # 1
Select-String -Path 'C:\Users\Mr_AI\.config\opencode\opencode.json' -Pattern '"compaction"'  # 1
Select-String -Path 'C:\Users\Mr_AI\.config\opencode\opencode.json' -Pattern 'Remove-Item' | Measure-Object  # 36 deny intact

# Worktree durable memory
Test-Path 'C:/Users/Mr_AI/CodingRevenue-worktree-research/docs/AGENTS-DETAILS.md'  # True — this file
Test-Path 'C:/Users/Mr_AI/CodingRevenue-worktree-research/skills/research-by-design/references/dag.md'  # True
Test-Path 'C:/Users/Mr_AI/.config/opencode/skills/research-by-design/references/dag.md'  # True — global skill ref
& "C:\Program Files\Git\usr\bin\wc.exe" -l 'C:/Users/Mr_AI/CodingRevenue-worktree-research/plugins/github-api-search.ts' 'C:/Users/Mr_AI/CodingRevenue-worktree-research/plugins/research-by-design.ts' 'C:/Users/Mr_AI/CodingRevenue-worktree-research/plugins/research-harness.ts'  # 675/554/90 parity
Get-Content 'C:/Users/Mr_AI/CodingRevenue-worktree-research/registry.json' | ConvertFrom-Json | Select-Object -ExpandProperty activeBases  # 14
Get-ChildItem 'C:/Users/Mr_AI/CodingRevenue-worktree-research/outputs' | Measure-Object  # 15 total (14 active +1 archived)
Get-ChildItem 'C:/Users/Mr_AI/CodingRevenue-worktree-research/inputs' | Measure-Object  # 15
Get-ChildItem 'C:/Users/Mr_AI/CodingRevenue-worktree-research/loop' | Measure-Object  # 15
opencode debug config  # shows watcher/compaction/autoupdate + research-by-design + github-api-search gh=true token=present
opencode --version  # 1.18.24
```

All three are additive top-level fields; never delete deny list. HARNESS-AUDIT.md v1.3 must show 14/14 PASS with watcher/compaction and AGENTS.md listed. No publish drift: worktree plugins + registry unchanged, docs additive.

---

*End of AGENTS-DETAILS.md — durable project memory additive, never delete. Hub stays 155 lean generation context. 7-step 12-cell specifics live here + SKILL references/dag.md, not generation jsonl.*


---

## Support

<a href="https://www.buymeacoffee.com/mrcrafty"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%F0%9F%8D%BA&slug=mrcrafty&button_colour=4fd64c&font_colour=000000&font_family=Lato&outline_colour=000000&coffee_colour=FFDD00" alt="Buy me a coffee" /></a>
