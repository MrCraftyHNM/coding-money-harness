# research-by-design — DAG references/dag.md (MVI split, hub ≤150)

**Purpose:** 7-step 12-cell durable DAG for `research-by-design` plugin 554 lines — split from SKILL hub per openclaw MVI cap (<200 lines). SKILL.md stays 30-40 line hub, this file holds blueprint_id/taxonomy_id/variant_ids/auth/method/field/metric/minute + winner 4 cells + pricing $3k math + fan-out 5.

**Scope:** `C:/Users/Mr_AI/CodingRevenue-worktree-research` worktree branch `research/plugins` + global `C:/Users/Mr_AI/.config/opencode/skills/research-by-design/references/dag.md`. Both additive mirrors of this DAG.

---

## 7-Phase 12-Cell DAG

### Phase1 Sub-Product Discovery

| Cell | Requires | Curl / Evidence |
|------|----------|-----------------|
| `blueprint_id` | Printify `blueprint_id 5` Gildan 64000 / 145 / 261 exact via `GET /v1/catalog/blueprints.json` | `curl -H "Authorization: Bearer $TOKEN" https://api.printify.com/v1/catalog/blueprints.json \| jq .[].id` → 5 |
| `taxonomy_id` | Etsy `taxonomy_id 475` wedding invitations `is_personalizable=true` via `GET /v3/application/listings/taxonomy` | `gh api etsy/taxonomy 475 --jq .is_personalizable` → true |

### Phase2 Loop Decomposition

| Cell | Requires |
|------|----------|
| `variant_ids` | `variant_ids` e.g., 45740 + `print_areas` `front x:0.5 y:0.5` via `GET /v1/catalog/blueprints/{id}/print_providers/{id}/variants.json` |

### Phase3 OAuth & Auth

| Cell | Requires |
|------|----------|
| `auth scope` | `scope listings_w` / Bearer token / `x-api-key` per little POST (Etsy OAuth2, Printify `Authorization: Bearer`) |

### Phase4 Posting Search

| Cell | Requires |
|------|----------|
| `method shape` | `POST https://api.printify.com/v1/shops/{id}/products.json` + curl one-liner with `Content-Type: application/json` + auth header, JSON body `{blueprint_id, print_provider_id, variants:[{id:45740, price, ...}], print_areas:[{variant_ids:[45740], placeholders:[{position:front, images:[{id, x:0.5, y:0.5}]}]}]}` |

### Phase5 Description SEO

| Cell | Requires |
|------|----------|
| `field limits` | Etsy title 140 chars + 13 tags 20 chars + taxonomy_id + materials + price amount/divisor via `POST /v3/application/shops/{shop_id}/listings` |

### Phase6 Measurement Search

| Cell | Requires |
|------|----------|
| `metric where threshold` | conversion 3.3% + `x-remaining-this-second` + SCALE 87→3 sales (STATS paste, loop-validator fee-adjusted) |

### Phase7 Integration

| Cell | Requires |
|------|----------|
| `minute execution` | 0.5m curl execution per little part + verify `GET /v1/shops/{id}/products/{id}.json` after POST |

### Winner 4 Cells (WINNER-MODULE 209 lines 8 headings condensed)

| Cell | Requires |
|------|----------|
| `winner array` | 14 active bases ranked with evidence URL+date+numbers |
| `watcher/compaction` | opencode.json `watcher.ignore 10 globs` + `compaction {auto:true,prune:true,reserved:10000}` proof |
| `next OUTPUT queue` | P1 CANVA $37 / P2 Influencer 50 / P3 POD 100 per iteration policy |
| `verification commands` | `Test-Path + ConvertFrom-Json + opencode debug config + Get-ChildItem counts` |

**Total 12 cells.** Each needs evidence `URL+date+numbers` or `blocked reason` for 100% coverage. See `SUB-PARTS-GOAL-SEARCH.md` 287 lines + `WINNER-MODULE.md` 259 lines + `RESEARCH.md` 232 lines.

---

## Pricing $3k Math (fee-adjusted)

- ETSY: 215 sales/mo × $14 avg −12% fees = $2,650 net → $3,010 gross; bundle $45 → 67 sales → $3,015. Proof: ElevateHerStudio AU$12,460/8 mo 854 orders 3.3% [2025].
- GUMROAD: 77 × $39 = $3,003 (−13.2% effective 10%+0.50). Proof: $206M 146k products [InsightRaider 2026].
- NOTION: 104 × $29 = $3,016 (−10%). Proof: Easlo $239k 2022 $500k <2yr.
- POD: 500 × $6 net = $3,000 (base $11.69 +9.5%+0.45). Proof: J.B. $135k 45% margin.
- PROMPT skills: 376 × $7.99 net ($9.99 80%) = $3,004 — 4,400 skills vs 43.5k prompts 10× less crowded, median $9.99 vs $6.99.
- AFFILIATE: 6k clicks × $0.50 EPC = $3,000 (EPC $0.38-1.12). Proof: EarnifyHub $3,012 105 articles.

Loop-validator must include net calc in `loop/LOOP-*-*.md` SCALE/KILL/PIVOT.

---

## Fan-Out 5 Queries (go-in-depth)

For any goal, fan-out 5 angles → `websearch` + `gh api --paginate 100/page 1000 cap via Link header` → `webfetch README base64 -d + LICENSE MIT 202250` → citation URL+date+stars+LICENSE → ranking vs $3k/100% → refine 5 weights 0.30/0.20/0.15/0.15/0.20 threshold 0.70 divergence 0.15 2 iterations 0.67→0.00 loop-back:

1. `opencode stars:>1000 language:typescript license:mit topic:automation`
2. `etsy digital products EverBee eRank demand pricing site:etsy.com`
3. `printify blueprint_id variant_ids auth api docs site:printify.com`
4. `promptbase agent skills $9.99 4,400 vs 43.5k pricing fee 20%`
5. `beehiiv kdp walmart impact affiliate EPC site:beehiiv.com OR site:amazon.com`

**Demo:** `demo-research-by-design.mjs` 2-iteration loop-back log shows refine page2 when divergence >0.15.

---

## Refine Criteria

- evidenceStrength 0.30, soloNoCode 0.20, timeToFirstDollar 0.15, feeDrag 0.15, k3Ceiling 0.20 → threshold 0.70, divergence 0.15.

Top must score ≥0.70 and divergence <0.15 else loop-back page2. See `plugins/research-by-design.ts` 554 lines `divergenceScore()` + `hasEvidenceCitation()`.

---

## Verification

```powershell
Test-Path 'C:/Users/Mr_AI/CodingRevenue-worktree-research/skills/research-by-design/references/dag.md'  # True
Test-Path 'C:/Users/Mr_AI/.config/opencode/skills/research-by-design/references/dag.md'  # True
Get-Content 'C:/Users/Mr_AI/CodingRevenue-worktree-research/docs/AGENTS-DETAILS.md' | Measure-Object -Line  # durable memory
& "C:\Program Files\Git\usr\bin\wc.exe" -l 'C:/Users/Mr_AI/CodingRevenue-worktree-research/plugins/research-by-design.ts'  # 554
opencode debug config  # shows [research-by-design] + skills auto-load
```

---

*End of dag.md — durable project memory, never delete. Hub SKILL.md stays MVI ≤150, details live here.*
