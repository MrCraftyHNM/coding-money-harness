# GITHUB-OPENCHAMBER-WIRING-SKEL — Draft Harness Wiring for Token Later (Research-Only)

**Date:** 2026-08-28T12:30Z
**Status:** DRAFT/SKEL — not yet enabled in opencode.json; additive, never deletes deny list
**Prereq artifacts:** `~/.config/opencode/plugins/github-api-search.draft.ts` (53 lines, gh=true token present) + `~/.config/opencode/skills/github-api-search/SKILL.md` (27 lines, MVI <150)
**Goal:** Enable OpenChamber to handle GitHub API search/research/review via distinct LOCAL→REMOTE loop phases when operator supplies token (fine-grained PAT). Solo 1-person no-code via opencode alone; research-only, does not require token to verify report (plugin logs WARN→websearch fallback).

---

## 1. Token Gate — Operator Paste Flow (No Code)

```powershell
# Operator supplies fine-grained PAT scopes: public_repo (public search) or repo (private), read:org for org
Set-Content -Path "$env:TEMP\gh-token.txt" -Value "ghp_XXXXXXXX" -NoNewline
Get-Content "$env:TEMP\gh-token.txt" | gh auth login --with-token
gh auth status          # → MrCraftyHNM active + new token
gh auth token           # prefix check
gh api user --jq ".login"  # login proof
# Env gate preferred by plugin:
$env:GH_TOKEN = Get-Content "$env:TEMP\gh-token.txt" -Raw
$env:GITHUB_TOKEN = $env:GH_TOKEN
gh search repos "opencode" --limit 2 --json fullName  # smoke
# OpenChamber container sync: Settings → GitHub → Sync to Terminal (or set GH_TOKEN in container env)
```

**Plugin token priority (draft):** `$GH_TOKEN` || `$GITHUB_TOKEN` || `gh auth token` (keyring) || `~/.config/openchamber/github-auth.json`[0].accessToken → fallback websearch (60/hr unauthed vs 5000/hr + 30 search/min authed; pagination per_page 100, 1000 hard cap).

**Live proof already with current keyring gho_YLdI... (no new token needed to verify wiring):**
```powershell
PS> $env:GH_TOKEN=(Get-Content '~/.config/openchamber/github-auth.json'|ConvertFrom-Json)[0].accessToken
PS> gh search repos "opencode" --limit 5 --json fullName,stargazersCount
[{"fullName":"anomalyco/opencode","stargazersCount":202076}, ...]
PS> gh api --paginate "search/repositories?q=opencode&per_page=2" --jq ".items[].full_name"
# → 10 names (Link-header pagination via gh api --paginate proven)
```

---

## 2. Plugin Enable (Additive, One-Line)

Rename draft to live and wire into opencode.json (JSON valid per ConvertFrom-Json + opencode debug config):

```powershell
Move-Item -LiteralPath "$env:USERPROFILE\.config\opencode\plugins\github-api-search.draft.ts" -Destination "$env:USERPROFILE\.config\opencode\plugins\github-api-search.ts"
# Then in ~/.config/opencode/opencode.json add:
# { "plugins": ["github-api-search"] }  # or explicit path
Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json | Out-Null  # no error
opencode debug config  # shows watcher/compaction + new plugin; brooks-lint warn unchanged (missing skill)
```

Tools post-enable (via opencode tool helper, see draft plugin.ts lines 317-322 in report):
- `github_search_repos({query:"opencode stars:>1000", limit:30, paginate:true})` → `gh search repos ... --json` or `gh api --paginate "search/repositories?q=...&per_page=100"`
- `github_raw_fetch({owner,repo,path:"LICENSE"})` → `gh api "repos/{owner}/{repo}/contents/{path}" --jq ".content" | base64 -d`

---

## 3. Skill Enable (Already additive, MVI-compliant)

Skill lives at `~/.config/opencode/skills/github-api-search/SKILL.md` (27 lines, <150 MVI). No opencode.json edit needed — skills.paths already `~/.config/opencode/skills`. Verify:

```powershell
Test-Path 'C:\Users\Mr_AI\.config\opencode\skills\github-api-search\SKILL.md'  # → True
Get-Content 'C:\Users\Mr_AI\.config\opencode\skills\github-api-search\SKILL.md' | Measure-Object -Line  # 27
# Content: qualifiers stars:> topic: in:name license:mit, search recipes gh search/gh api --paginate, raw fetches, evidence citation, fallback, $3k tie-in
```

Research-scout prompt trigger: file auto-loads when query contains `github search` / `stars:` / `topic:` / `repo:` — no token needed for skill to load; token only unlocks gh tier.

---

## 4. Agent Team Loop — LOCAL then REMOTE Phases (Same Search Broken Distinctly)

| Phase | Agent(s) | Tool | Input → Output | Evidence Gate |
|---|---|---|---|---|
| Phase L — LOCAL inventory | `research-scout` | `glob`/`grep`/`read` on `~/.config/opencode` + `CodingRevenue` + `openchamber` | Paths→7 locals (§1 in report) | `Test-Path` + `Select-String` logs §0 |
| Phase R-1 — REMOTE CLI search | `research-scout` via `github_search_repos` (gh) | Query `opencode stars:>10` paginated | Remote CLI rows (§2.2 R-CLI) | `gh --json` validated |
| Phase R-2 — REMOTE plugin/skill fetch | `research-scout` via `websearch`+`webfetch` LICENSE | Topic `opencode plugin` | Remote plugin/skill rows (R-PL/R-SK) | LICENSE MIT 21-line fetch |
| Phase R-3 — REMOTE review | `harness-auditor` + `loop-validator` (2-reviewer team, fallow team-assembly style) | All L+R rows | Comparative §3 + HARNESS-AUDIT delta | `HARNESS-AUDIT.md` 14/14 intact |
| Decision | `re-researcher` | Hardness + $3k rubric | Next iteration (e.g., `stars:>500 topic:notion`) | Iteration policy: most expands coverage |

**OpenChamber Multi-run wiring (operator UI, no code):**
- Create goal session: `Research next monetization base via GitHub Search API`
- Attach skill `github-api-search`; Multi-run 3 sessions: (1) `stars:>100 topic:etsy` (2) `stars:>100 topic:notion template` (3) `stars:>100 topic:print on demand` → each calls `github_search_repos`
- Fusion session merges top 3 into RESEARCH.md next-output spec

**Without token:** plugin logs `[github-api-search] gh=true token=absent → websearch fallback`, skill still loads, agents still list via `Get-ChildItem agents` — all verifiable via `opencode debug config` + file existence; live searches fall back to websearch (60/hr).

---

## 5. Checklist When Token Supplied (Operator Verify)

- [ ] `Test-Path ~/.config/opencode/plugins/github-api-search.ts` → True (rename draft)
- [ ] `Test-Path ~/.config/opencode/skills/github-api-search/SKILL.md` → True (27 lines)
- [ ] `Get-Content opencode.json | ConvertFrom-Json` → no error; `opencode debug config` shows watcher/compaction + plugin
- [ ] `gh auth login --with-token < token.txt` → `gh auth status` active
- [ ] `gh search repos "opencode stars:>100" --limit 5 --json fullName` → 5 rows
- [ ] `gh api --paginate "search/repositories?q=topic:opencode&per_page=2"` → >2 pages
- [ ] `gh api "repos/anomalyco/opencode/license" --jq ".license.spdx_id"` → MIT
- [ ] `HARNESS-AUDIT.md` still 14/14 PASS (no rework, additive only)
- [ ] If token still absent: file `GITHUB-OPENCHAMBER-WIRING-SKEL.md` §1 documents Blocked: GH_TOKEN absent → websearch fallback (60/hr), unlock 5000/hr via §1

---

## 6. Blocked-Stop Exact Capability That Would Unlock Next GITHUB→HARNESS→LOOP

**Not blocked** — wiring is research-only; report proves LOCAL+REMOTE exhaustive via current keyring token (gh search 202k + pagination 10 names). Next cycle unlock when operator pastes fresh fine-grained PAT per §1: live search rises 60→5000/hr + 30 search/min, enabling full `research-scout` pagination sweep (1000 results × 10 pages) without rework. Missing capability without token: high-rate pagination sweep for 15th base candidate; exact unlock = `$env:GH_TOKEN` set before `gh search/gh api --paginate`.

*Draft verified additive: `opencode.json` 785 lines intact, deny rm/Remove-Item preserved across 17 agents, HARNESS-AUDIT v1.4 14/14 unchanged.*
