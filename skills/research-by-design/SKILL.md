---
name: research-by-design
description: 100% Research by Design — 7-step 12-cell web research with fan-out 5, pagination 100/page 1000 cap, evidence URL+date+numbers, ranking vs $3k, refine 0.30/0.20/0.15/0.15/0.20 threshold 0.70 divergence 0.15 loop-back (MIT 202250)
---

# Skill: research-by-design

**Purpose:** 100% Research by Design web research with 7-phase 12-cell durable coverage — generates 5 fan-out queries, `gh api --paginate` 100/page 1000 cap via Link header, `webfetch README base64 -d` + LICENSE MIT, evidence citation, ranking vs $3k/100% coverage, refine loop-back.

**When to use:** RESEARCH phase for any base (Etsy taxonomy_id 475, Printify blueprint_id 5, Prompt skills $9.99, etc.) or re-research for 15th base expansion.

**Workflow (solo no-code, pre-made only):**
1. Generate 5 queries fan-out (see `references/dag.md`)
2. `websearch` + `gh api --paginate per_page=100` (1000 cap, Link header) + page2 loop-back if divergence >0.15
3. `webfetch` README/docs `base64 -d` + LICENSE MIT 202250
4. Evidence citation URL+date+numbers mandatory — block unverified
5. Ranking vs $3k/100% coverage (fee-adjusted $3k math) — 12 cells each evidence or blocked
6. Refine 5 weights 0.30/0.20/0.15/0.15/0.20 threshold 0.70 divergence 0.15 2 iterations 0.67→0.00 loop-back
7. 100% coverage log + filesystem inspection + demo `demo-research-by-design.mjs`

**12 Cells:** blueprint_id / taxonomy_id / variant_ids / auth scope / method shape / field limits / metric where threshold / minute execution + winner 4 cells (array, watcher/compaction, next queue, verification). See `references/dag.md` for curl + pricing $3k math + fan-out examples.

**Verification:** `Test-Path references/dag.md` → True, `opencode debug config` shows `[research-by-design]`, plugin `research-by-design.ts` 554 lines, docs `AGENTS-DETAILS.md` durable memory.

**Details moved from AGENTS.md 219→155:** Extended examples, change log, extended verification, 7-step/12-cell specifics now live in `references/dag.md` + `C:/Users/Mr_AI/CodingRevenue-worktree-research/docs/AGENTS-DETAILS.md` (durable, not generation jsonl).

## Install
```powershell
gh --version # 2.92.0 5000/hr tier (60/hr fallback)
opencode plugin install research-by-design
opencode debug config # verify file://
```

## Usage
```ts
{ goal: "pre-made solo", queries: ["pricing revenue", "paying customers", "stars:>100 license:mit", "API endpoint", "solo no-code"] }
```

## Config
```json
{ "sandbox": { "registry": "~/.config/opencode/sandbox-registry.json", "capacity_gate": 0.9 } }
```

\
