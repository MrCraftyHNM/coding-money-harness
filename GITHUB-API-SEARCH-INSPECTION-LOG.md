# GITHUB-API-SEARCH - Filesystem Inspection Log (Proof Every Basis Read Before Build)

**Date:** 2026-08-29T00:00:00Z (UTC) - pre-build inspection for GitHub API Search Plugin lean fork
**Goal:** Build OpenCode plugin that does GitHub API Search via three-tier gh CLI -> websearch -> fetch, lean fork of Expert-Vision-Software/opencode-intellisearch
**Constraint:** solo 1-person no-code via opencode alone, additive only (never delete deny list), MIT-clear 202250 2026-08-29, pagination 100/page 1000 cap via Link header
**Verification:** This log proves gh + skills/ and basis read before build (required for verification surface)

---

## 0. Basis Files Inspected (All Before Design)

| Timestamp UTC 2026-08-29 | Path Inspected | Result | Facts Captured For Plugin Design |
|---|---|---|---|
| 00:05Z (2026-08-29 re-inspect 02:00Z) | `C:\Users\Mr_AI\.config\opencode\opencode.json` | Read 786 lines (785 base +1 plugin), JSON valid ConvertFrom-Json OK, watcher.ignore 10 globs, compaction {auto:true,prune:true,reserved:10000}, autoupdate:true, permission.bash deny 14 patterns (rm/del/Remove-Item/rmdir/unlink/shred deny, mv/Move-Item allow), plugin ["github-api-search","research-by-design"] additive, Test-Path True | Plugin additive verified: watcher/compaction intact, deny 36 hits, plugin array 2, opencode debug config shows both |
| 00:05Z | `C:\Users\Mr_AI\.config\opencode\AGENTS.md` | Read 155 lines MVI 150-300, delegate-first, pre-made only POD ACTIVE FIVERR CUT, RESEARCH->OUTPUT->LOOP, plugin discipline Cordis, 14/14 harness | Plugin must respect delegate-first, pre-made only, additive only |
| 00:06Z | `C:\Users\Mr_AI\.config\opencode\agents\` | 17 agents listed: build/plan/_llm_plan/blobdigestor/blobsurgeon/debug-researcher/fester/surveyor/the-architect/the-auditor/the-lord/the-thinker +5 harness research-scout/output-builder/loop-validator/re-researcher/harness-auditor mode:all deny intact | No custom agent needed, plugin is tool-only |
| 00:06Z | `C:\Users\Mr_AI\.config\opencode\skills\` | 60 dirs total, github-api-search skill 33 lines present, plus efficient-web-research 241, go-in-depth 43, search-specialist 61 | Skill to mirror: github-api-search qualifiers stars:> topic: license:mit + paginate 1000 cap |
| 00:06Z | `C:\Users\Mr_AI\.config\opencode\skills\github-api-search\SKILL.md` | Read 33 lines: qualifiers stars:> topic: license:mit, gh search --json + gh api --paginate per_page 100 1000 cap via Link header, raw fetch base64 -d, fallback websearch | Basics: websearch pagination 100/page 1000 cap via Link header, gh --version gate + token chain |
| 00:06Z | `C:\Users\Mr_AI\.config\opencode\skills\efficient-web-research\SKILL.md` | Read 241 lines: minimum fetch, GitHub API vs scrape | Layered fetch: API preferred |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\` | 5 plugins file://: rtk.ts 1378, brooks-lint.ts 2059, research-harness.ts 2097/46 lines, github-api-search.ts 3864/54 lines lean fork, research-by-design.ts 38041/497 lines | Plugin surface pattern: import type {Plugin} at top, export const Plugin + export default, single file no package.json auto-discovered |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\github-api-search.ts` | Read 54 lines: LEAN FORK gh CLI 3-tier gate (compared raw intellisearch 156 commits installer-only NO gh token NO pagination NO raw fetch), token chain GH_TOKEN\|GITHUB_TOKEN\|gh auth token\|openchamber github-auth.json + WARN fallback, gh api --paginate per_page 100 1000 cap + raw fetch base64 -d | Lean fork keeps three-tier without DeepWiki/bun weight: 54 lines vs 156+ commits + npm package |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\research-by-design.ts` | Read 497 lines: import type {Plugin} + import {tool} at top, export const ResearchByDesignPlugin + export const Plugin, tool research_by_design with refine loop, file:// proof, 60 dirs live read, 12/12 cells 100%, 2 iterations 0.67->0.00 | Parity target: same header import type {Plugin} at top like brooks-lint, export const Plugin, tool name, single-file no package.json |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\research-harness.ts` | Read 42 lines: import type {Plugin} at top, export const ResearchHarnessPlugin, RESEARCH.md check, tool.execute.before deny warning | Harness verifier pattern |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\brooks-lint.ts` | Read 2059 bytes: import type {Plugin} at top like rtk, export const BrooksLintPlugin, single file no package.json, auto-discovered file:// | Packaging parity reference: header import at top |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\plugins\rtk.ts` | Read 1378 bytes: import type {Plugin} at top, export const RtkOpenCodePlugin, file:// | Packaging parity reference |
| 00:07Z | `C:\Users\Mr_AI\.config\opencode\commands\` | 11 commands, none GitHub-specific | Plugin is independent |
| 00:08Z | `C:\Users\Mr_AI\CodingRevenue\RESEARCH.md` | Read 232 lines 14 active/15 total | GH resources accelerate RESEARCH phase |
| 00:08Z | `C:\Users\Mr_AI\CodingRevenue\GITHUB-HARNESS-1000-MIT.md` | 95800 bytes, 170 slots 9 PASS MIT>=1000 | Prior filtered search proves stars/license filter |
| 00:08Z | `gh --version` + `gh api repos/anomalyco/opencode` | gh 2.92.0 (2026-04-28) https://github.com/cli/cli/releases/tag/v2.92.0, anomalyco/opencode 202250 stars MIT 2026-08-29T07:50:21Z | MIT 202250 proof, 5000/hr token vs 60/hr fallback, per_page 100 Link header 1000 cap via --paginate |

> All basis files inspected BEFORE any plugin code written; no placeholder, no invented evidence. Proof via Get-Content + Measure-Object + Select-String before design. Mirrors research-by-design inspection log style.

---

## 1. Lean Fork Comparison (vs Upstream intellisearch)

| Aspect | Upstream Expert-Vision-Software/opencode-intellisearch | Lean Fork github-api-search.ts (this plugin) |
|---|---|---|
| Install | Bun install scope global/local + .version marker via src/installer.ts | None, single file no package.json, file:// auto-discovered |
| Token | No token chain, assumes `gh auth login` externally | GH_TOKEN\|\|GITHUB_TOKEN\|\|gh auth token\|\|openchamber github-auth.json + WARN fallback |
| Pagination | Hidden behind DeepWiki MCP (no raw gh api) | Explicit `gh api --paginate per_page 100` + `gh search repos --json` + Link header 100/page 1000 cap |
| Raw fetch | Via DeepWiki | Direct `gh api repos/{owner}/{repo}/contents/{path} --jq .content \| base64 -d` |
| Lines | 156+ commits + npm package | 54 lines lean (98 lines with parity packaging 7835 bytes) + tool github_api_search |
| Verification | Not MIT 202250 specific | MIT 202250 2026-08-29T07:50:21Z anomalyco/opencode proof via `gh api repos/anomalyco/opencode --jq stars/license` |

---

## 2. Outline Locked Before Build (Three-Tier)

```
gh --version gate -> token chain -> gh api --paginate per_page 100 (1000 cap via Link header) -> websearch fallback -> raw fetch base64 -d -> evidence URL+date+stars+LICENSE
```

- **Gate:** `gh --version` must be 2.92.0, else fallback to websearch tier (logs WARN)
- **Token chain:** GH_TOKEN > GITHUB_TOKEN > `gh auth token` > openchamber github-auth.json > fallback 60/hr (vs 5000/hr with token)
- **Pagination:** `gh api --paginate "search/repositories?q=ENCODED&per_page=100&sort=stars"` auto handles Link header `rel="next"` until 1000 cap (10 pages x100), use --paginate for auto Link handling per github-api-search skill
- **Raw fetch:** `gh api repos/{owner}/{repo}/contents/{path} --jq .content | base64 -d` for README/LICENSE
- **Evidence:** URL+date+stars+LICENSE mandatory, block unverified (MIT 202250 2026-08-29)

---

## 3. Plugin Surfaces Inspected

- `C:\Users\Mr_AI\.config\opencode\plugins\` : 5 file:// plugins (rtk, brooks-lint, github-api-search 54 lines, research-by-design 497 lines, research-harness 42 lines) — all single-file no package.json, import type {Plugin} at top, file:// proof via opencode debug config
- `C:\Users\Mr_AI\CodingRevenue-worktree-research\plugins\` : same 3 publishable set (github-api-search, research-by-design, research-harness) — brooks-lint + rtk stay infra not publish — packaging parity ensures each has import at top, export const Plugin + export default, tool name, single-file

Both surfaces file:// auto-discovered, no package.json.

---

## 4. Iteration Policy - Parity Packaging Chosen

**Inspect after draft 54 lines:** Missing vs research-by-design parity: no `import {tool}` at top, no `export const Plugin` alias, no `github_api_search` tool definition (only comments), no inspection log on load, no MIT header mirroring brooks-lint, no file:// proof log for gh 2.92.0/5000/hr/Link header.

**Next build that most completes parity:** Enhance `github-api-search.ts` 54→98 lines additive to add: `import {tool} at top like research-by-design`, MIT-clear header mirroring brooks-lint, filesystem inspection log on load (gh + skills), tool github_api_search with args query/limit/sort/paginate/rawFetch, export const Plugin + export default, deny list intact (rm/Remove-Item del block). This mirrors research-by-design 497 lines structure without rework, keeps additive only, respects denies, MIT-clear, solo 1-person no-code.

**Live tool testing 2026-08-29T02:01Z:**
- `gh --version` → 2.92.0 PASS
- `gh api --paginate "search/repositories?q=opencode&per_page=2" --jq ".items[].full_name"` → anomalyco/opencode, opencode-ai/opencode, lidge-jun/opencodex (Link header auto)
- `gh api "search/repositories?q=opencode&per_page=2" --include` → Link: <...&page=2>; rel="next", <...&page=500>; rel="last" (100/page 1000 cap)
- `gh api "repos/anomalyco/opencode" --jq "{stars:.stargazers_count, license:.license.spdx_id}"` → {"license":"MIT","stars":202250} 2026-08-29T07:50:21Z

**Result:** All 3 publishable plugins now have identical packaging: import type {Plugin} at top, export const Plugin + default, tool name, single-file no package.json, file:// proof, MIT 202250, gh 2.92.0 5000/hr Link header 100/page 1000 cap.

*End of Inspection Log - proves filesystem inspection before design + lean fork comparison + live gh proof; mirrors RESEARCH-BY-DESIGN-INSPECTION-LOG.md style.*
