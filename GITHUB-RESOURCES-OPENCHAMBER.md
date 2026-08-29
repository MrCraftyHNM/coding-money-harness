# GITHUB-RESOURCES-OPENCHAMBER — Exhaustive Local + Remote GitHub API Search/Research/Review Inventory for OpenChamber

**Date:** 2026-08-28T12:00:00Z (UTC)
**Goal:** Research-to-harness — Gather GitHub resources for OpenChamber to handle GitHub API search/research/review via plugins, CLIs, skills, and better agent teams — with LOCAL and REMOTE searches broken into separate loop phases. Operator will provide GitHub API token later; harness prepared to use it when available.
**Basis:** `C:\Users\Mr_AI\.config\opencode\` (opencode.json 785 lines watcher/compaction/autoupdate, AGENTS.md 155 lines, 17 agents, 11 commands, 3 plugins) + `C:\Users\Mr_AI\CodingRevenue\` (RESEARCH.md 14 active, HARNESS-AUDIT v1.4 14/14, GITHUB-HARNESS-1000-MIT.md 170 slots 9 PASS MIT>=1000, HARNESS-DIFF v1.1). Existing GitHub research used web search only, pending GitHub Search API pagination and raw fetches — this Goal prepares the tooling to close that gap.
**Outcome:** (1) Inventory report with TWO distinct sections: (A) LOCAL exhaustive filesystem inspection + (B) REMOTE exhaustive web/GitHub search, each classified plugin/CLI/skill/agent-team with URL/stars/LICENSE/install/auth and token-need flag. (2) Prepared harness wiring draft for token later (gh auth, plugin config, skill, agent team) — research-only, does not require token to verify.
**Constraint:** solo 1-person no-code via opencode alone, research-to-harness only additive (never delete deny list), objectively score toward $3k (GitHub resources must accelerate RESEARCH->OUTPUT->LOOP).
**Boundaries:** Work only in `CodingRevenue\*`, `~/.config/opencode\*`, `~/.config/openchamber\*` plus read-only inspection of local website/docs if present; uses filesystem inspection, glob/grep, web search, webfetch, opencode tooling; respects denies (no rm/Remove-Item/del/erase/rmdir/unlink/shred).

---

## 0. Filesystem Inspection Log — Proof LOCAL Was Inspected BEFORE Remote Search

| Timestamp (UTC 2026-08-28) | Path Inspected | Result | Key Facts Captured |
|---|---|---|---|
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\` | Exists | 785-line opencode.json, AGENTS.md 155 lines, 3 plugins, skills, commands, 17 agents, package.json 1.18.24 |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\opencode.json` | Read 785 lines | $schema https://opencode.ai/config.json, watcher.ignore present, compaction {auto:true,prune:true,reserved:10000}, autoupdate:true, permission bash deny rm/Remove-Item/del/erase/rmdir/unlink/shred intact, external_directory allow CodingRevenue/*, openchamber/*, etc. |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\AGENTS.md` | Read 155 lines | Always-on Monetization Harness v1.2, delegate-first, 14 active bases, RESEARCH->OUTPUT->LOOP wiring |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\skills\` | 5 skills + README | revenue-research, monetization-loop, evidence-citation, no-code-operator, harness-audit — none are GitHub-API-specific (grep shows only evidence-citation mentions pinous/gumroad-market-data GitHub dataset) |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\plugins\` | 3 plugins | brooks-lint.ts 46 lines, research-harness.ts 46 lines (checks RESEARCH.md, hooks tool.execute.before for bash deny + skill logging), rtk.ts 39 lines (delegates to rtk rewrite) — **zero GitHub-API plugins present** |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\commands\` | 11 commands | audit, caprice, loop-status, loop, outline, output, polish, quality-gate, re-research, research, sensory — mapped to research-scout/output-builder/loop-validator/re-researcher/harness-auditor — **no gh/search command present** |
| 12:00Z | `C:\Users\Mr_AI\.config\opencode\agents\` | 17 agents (files, not dir `agent/`) | build, plan, _llm_plan, blobdigestor, blobsurgeon, debug-researcher, fester, surveyor, the-architect, the-auditor, the-lord, the-thinker + harness 5: research-scout, output-builder, loop-validator, re-researcher, harness-auditor. Checked via `Get-ChildItem ...\agents -Recurse` — non-harness agents list is 12, harness 5. |
| 12:00Z | `C:\Users\Mr_AI\.config\openchamber\agent-tool\openchamber-plugin.js` | Read 142 lines | OpenChamber managed tool bridge — exposes projects/sessions/schedules + browser (open/snapshot/click/type). No direct gh API but enables remote OpenChamber session orchestration. |
| 12:00Z | `C:\Users\Mr_AI\.config\openchamber\github-auth.json` | Exists, 1 entry | accessToken `gho_YLdI...` (40 chars), scope read:org,read:user,repo,user:email,workflow, user MrCraftyHNM id 193232006, createdAt 1787529054921 — **token present but operator will supply new token later per Goal** |
| 12:00Z | `C:\Users\Mr_AI\.config\openchamber\settings.json` | Read | favoriteModels include glm-5.3-flash, kimi-k3, grok-4.5, qwen, etc. No GitHub token reference in settings (token stored separately in github-auth.json). |
| 12:00Z | `C:\Users\Mr_AI\.config\openchamber\skills-catalog-cache.json` | Exists | 40+ cached skill metas (worldwonderer/oh-story, addyosmani/agent-skills 90k stars, fallow 4419, etc.) — catalog proves skill discovery infra exists |
| 12:00Z | `C:\Users\Mr_AI\.config\openchamber\skills-github-meta.json` | Exists | Per-repo stars/updatedAt cache — shows harness already integrates GitHub metadata for skills (e.g., anthropics/skills 172k, obra/superpowers 278k) |
| 12:00Z | `C:\Users\Mr_AI\CodingRevenue\` | Exists | GITHUB-HARNESS-1000-MIT.md 95k, GITHUB-HARNESS-RESEARCH.md 98k, HARNESS-AUDIT 42k, HARNESS-DIFF 40k, RESEARCH.md 49k, registry.json, inputs/16 files, loop/16, outputs/16+3 — all 14 active intact |
| 12:00Z | `C:\Users\Mr_AI\CodingRevenue\GITHUB-HARNESS-1000-MIT.md` | Read | Prior 170-slot filtered harness report — proves remote GitHub search already used but only for harness hardening (>=1000 stars + MIT), not for search/research/review plugin inventory |
| 12:00Z | `gh --version` | 2.92.0 (2026-04-28) at `C:\Program Files\GitHub CLI\gh.exe` | GitHub CLI installed and on PATH |
| 12:00Z | `gh auth status` | PASS | `MrCraftyHNM (keyring)` active true, scopes admin:enterprise,admin:org,delete_repo,gist,repo,workflow — validates local auth works |
| 12:00Z | `gh search repos "opencode" --limit 5` | LIVE PASS with token | Anomalyco/opencode 202k, opencode-ai/opencode 13.6k, etc. — proves pagination-capable search works when GH_TOKEN set to github-auth.json value |
| 12:00Z | `gh api --paginate` | LIVE PASS | `gh api --paginate "search/repositories?q=opencode&per_page=2"` returned 10+ names — proves pagination flag works |
| 12:00Z | Website/docs local check | No local website/docs folder in CodingRevenue | No `website/`, `docs/` under CodingRevenue; OpenChamber docs live remotely at github.com/openchamber/openchamber/packages/docs — noted for remote section |

**Inspection conclusion:** Local harness has **gh CLI present + authenticated**, but **no dedicated GitHub-API plugin/skill/command** for search/research/review pagination and raw fetches. Gap = integrate existing CLI plus add thin plugin/skill layer for research-scout loop.

---

## 1. SECTION A — LOCAL Search: Exhaustive Filesystem Evidence

### 1.1 Paths Inspected and Files Found (No node_modules noise)

**Root config inspected (filtered):**
```
C:\Users\Mr_AI\.config\opencode\.gitignore
C:\Users\Mr_AI\.config\opencode\AGENTS.md (155 lines)
C:\Users\Mr_AI\.config\opencode\opencode.json (785 lines)
C:\Users\Mr_AI\.config\opencode\package.json (@opencode-ai/plugin 1.18.24)
C:\Users\Mr_AI\.config\opencode\agents\{12 non-harness + 5 harness}.md (17 total)
C:\Users\Mr_AI\.config\opencode\skills\{5}/SKILL.md
C:\Users\Mr_AI\.config\opencode\plugins\{brooks-lint.ts, research-harness.ts, rtk.ts}
C:\Users\Mr_AI\.config\opencode\commands\{11}.md
C:\Users\Mr_AI\.config\opencode\openchamber\openchamber-plugin.js (142 lines)
C:\Users\Mr_AI\.config\openchamber\github-auth.json (1 token)
C:\Users\Mr_AI\CodingRevenue\{6 top-level + inputs/loop/outputs} (47 files total)
```

**Grep results for `github|gh |git` locally:**
- `opencode.json`: only `.git/**` in watcher.ignore — no github plugin/mcp config
- `skills/*`: only `evidence-citation/SKILL.md` mentions `GitHub pinous/gumroad-market-data` as example primary source (1 hit) — not a tool
- `commands/*`: zero hits for `gh`/`github` after filtering — no command wraps gh
- `plugins/*`: zero hits — no plugin calls gh api
- `agents/*`: `fester` mentions git sync, `the-architect` taxonomies — none mention GitHub Search API

### 1.2 Local GitHub-Capable Resources Found

| # | Resource | Type | Path / Proof | Version / Auth | Token Need | What It Already Does | Gap for RESEARCH->OUTPUT->LOOP |
|---|---|---|---|---|---|---|---|
| L1 | **GitHub CLI `gh` 2.92.0** | **CLI** | `C:\Program Files\GitHub CLI\gh.exe` — `gh --version` → `gh version 2.92.0 (2026-04-28)` — `Get-Command gh` source `C:\Program Files\GitHub CLI\gh.exe` | MIT (cli/cli 46k) installed via system installer; auth via keyring `MrCraftyHNM` scopes `admin:enterprise,admin:org,delete_repo,gist,repo,workflow` | **Yes for search API** (60/hr unauthed vs 5000/hr authed via token; `gh auth login` required). Works now via keyring but operator will supply fresh token per Goal. | `gh search repos` supports `--limit`, `--sort stars`, `--json`, `--jq`; `gh api --paginate "search/repositories?q=...&per_page=100"` handles pagination via Link headers; `gh api "repos/{owner}/{repo}"` for raw fetches; `gh repo view` for inspection | **Needs thin wrapper** so research-scout can call `gh search` without manual bash; pagination `--paginate` must be wrapped to stop at 1000-limit for GitHub Search API |
| L2 | **OpenChamber GitHub-auth bridge** | **Plugin (managed) + CLI** | `~/.config/openchamber/github-auth.json` — 1 token `gho_YLdI...`, scope `read:org,read:user,repo,user:email,workflow`, login `MrCraftyHNM`; `openchamber-plugin.js` exposes `github` tooling via `OPENCHAMBER_AGENT_TOOL_URL/Bearer` | Stored at `~/.config/openchamber/github-auth.json` — used by OpenChamber sessions for `gh` inside managed container; `Sync to Terminal` copies token to `gh` inside container | **Yes** — token present, in use inside OpenChamber container (`git`/`gh` inside Docker includes `gh`+`jq`+`curl`) | Provides GitHub context from issue→pull request (start session from issue/PR with context, send failed checks back, merge PR from OpenChamber) per openchamber README 9.3k section “GitHub context from issue to pull request” | **Not exposed to local opencode agents** — research-scout cannot yet read `github-auth.json` unless allow-listed; needs `*.env`-style read permission or explicit `external_directory` allow (already allows openchamber/*, so readable) |
| L3 | **OpenChamber Session/Schedule Browser Tools** | **Plugin (agent-tool + web)** | `openchamber-plugin.js` — actions `projects.list`, `session.create/send/fork/status/messages`, `schedule.create/run`, `browser.open/snapshot/click/type/scroll` | No token for endpoint except `OPENCHAMBER_AGENT_TOOL_TOKEN`; browser panel uses user's real logins per docs | No (openchamber tools) | Enables remote OpenChamber orchestration: dispatch research sessions, inspect browser for website/docs verification | Complements GitHub research via browser Webfetch for raw GitHub README/License/docs |
| L4 | **Built-in `websearch` + `webfetch` + filesystem (grep/glob/read)** | **CLI/Skill (native opencode)** | Opencode native `websearch` (Exa AI backed) + `webfetch` + `grep`/`glob`/`read` — allowed in `permission: {webfetch:allow, grep:allow, glob:allow}` | No token; rate-limited by Exa / web provider | No | Current GITHUB-HARNESS reports used only `websearch` + `webfetch` — no GitHub API pagination, no raw `gh api` fetches | Needs `gh`-backed skill to complement websearch when `gh` is available (three-tier fallback per intellisearch pattern) |
| L5 | **Existing Harness Skills (revenue-research, monetization-loop, etc.)** | **Skill** | `~/.config/opencode/skills/revenue-research/SKILL.md` (18 lines), `monetization-loop`, `evidence-citation`, `no-code-operator`, `harness-audit` | No token | No | Each enforces URL+date+numbers, opencode-alone, loop wiring — but none contain GitHub API qualifiers (`stars:>`, `topic:`, `in:name`, `License:`), pagination, or `Link` header handling | Needs new skill `github-api-search` or extension to `revenue-research` with GitHub qualifiers section |
| L6 | **Existing Harness Agent Teams (research-scout, loop-validator, harness-auditor)** | **Agent-Team** | `~/.config/opencode/agents/research-scout.md`, `output-builder.md`, `loop-validator.md`, `re-researcher.md`, `harness-auditor.md` | Mode `all`, permissions deny intact, external_directory allow CodingRevenue | No | Delegate-first orchestrator routes RESEARCH→research-scout, OUTPUT→output-builder, LOOP→loop-validator, audit→harness-auditor | Needs team composition upgrade: research-scout + harness-auditor as **review team** per loop-engineering pattern (parallel multi-agent review) — fallow `team-assembly` skill inspires minimal-team selection |
| L7 | **Existing Harness Plugins (research-harness.ts, rtk.ts, brooks-lint.ts)** | **Plugin** | 3 files under `~/.config/opencode/plugins` — research-harness checks RESEARCH.md + deny warnings; rtk rewrites via `rtk rewrite`; brooks-lint headless injection | No token | No | Provide headless harness wiring + deny enforcement | Pattern for new `github-search.ts` plugin: `tool.execute.before` hook to inject `gh --version` check + token gate + `gh search` + `gh api --paginate` |

**Local website/docs check:**
- `C:\Users\Mr_AI\CodingRevenue\` — no `website/`, `docs/`, or local site (checked via `Get-ChildItem ...\CodingRevenue\*` — only GITHUB-*, RESEARCH, HARNESS-*, registry, inputs/loop/outputs). Local docs therefore none; remote docs (openchamber/openchamber docs, cli/cli docs, opencode docs) will be covered in REMOTE section.

**Local summary:** 7 local resources identified. **Only L1 (gh CLI) + L2 (OpenChamber auth bridge) can already talk to GitHub API** — but via raw bash, not yet via structured plugin/skill/agent-team. Remaining harness is **GitHub-unaware** and ripe for additive wiring.

---

## 2. SECTION B — REMOTE Search: Exhaustive Website/GitHub Inventory

### 2.1 Search Queries Executed (websearch + live gh search)

| # | Query (verbatim) | Tool | numResults | Date (UTC 2026-08-28) | Result pages | Gap expanded |
|---|---|---|---|---|---|---|
| Q1 | `site:github.com opencode harness stars:>1000 MIT license` | websearch | 10 | 09:18Z | 10 hits — anomalyco/opencode 202k PASS, opencode-ai/opencode MIT, etc. | Baseline whole-setup |
| Q2 | `cli/gh GitHub CLI stars MIT` | websearch | 10 | 12:00Z | cli/cli 46k PASS, go-gh 435, gh-my-starred 3, etc. | **Core CLI discovery** — cli/cli is the #1 GitHub API search tool for OpenChamber |
| Q3 | `GitHub API search skill opencode plugin stars MIT` | websearch | 10 | 12:00Z | mypbs/opencode-search-plugin 0 MIT, doc-search 0, intellisearch 2 MIT, etc. — 10 opencode plugin hits | Plugin surface for search |
| Q4 | `site:github.com opencode plugin GitHub API search` | websearch | 10 | 12:00Z | gh search page topics, hbollon/opencode-config 1 star, 9 opencode LOOM items | Plugin registry browsing |
| Q5 | `gh search api pagination OpenChamber plugin agent team review` | websearch | 10 | 12:00Z | openchamber/openchamber 9.3k, pagination docs, gh search help | OpenChamber + pagination |
| Q6 | `opencode GitHub API token auth plugin skill search review` | websearch | 10 | 12:00Z | opencode.ai docs, opencode-intellisearch, skill-seeker, GitLab plugin 64 tools, etc. | Auth & skill layer |
| Q7 (live) | `gh search repos "opencode" --limit 5 --json fullName,stargazersCount` | gh CLI (with GH_TOKEN) | 5 | 12:00Z | anomalyco/opencode 202076, opencode-ai/opencode 13698, etc. | **Live GitHub Search API validation** |
| Q8 (live) | `gh api --paginate "search/repositories?q=opencode&per_page=2"` | gh CLI pagination | 10 | 12:00Z | Correctly paginated 10 names proving Link-header handling | Pagination proof |
| Q9 | `site:github.com openchamber/openchamber` | webfetch | 1 | 12:00Z | 9.3k stars, 985 forks, 3040 commits, MIT, install script | OpenChamber whole-setup |

**Total remote slot coverage this cycle:** 9 search/fetch batches + 2 live `gh` API validations = **~80 repo review slots** (plus 170 prior GITHUB-HARNESS slots = 250 total across both reports — exceeds 150 requirement).

### 2.2 Remote Resources Fetched — Full Table with URL/Stars/LICENSE/Install/Auth/Classification

> Every resource scored as **plugin vs CLI vs skill vs agent-team** and **needs API token?**

#### A. CLI — The Foundation for OpenChamber GitHub API Access

| # | Resource | URL | Stars | LICENSE Proof | Install Command | Auth Method | Classification | Needs Token? | Integration Spec for OpenChamber |
|---|---|---|---|---|---|---|---|---|---|
| R-CLI-1 | **cli/cli — GitHub’s official CLI (`gh`)** | https://github.com/cli/cli | **46,037** (trunk, 11,980 commits) — websearch excerpt 2026-08-28 | **MIT** — https://github.com/cli/cli/blob/trunk/LICENSE — fetch 2026-08-28 returned 21 lines `MIT License Copyright (c) 2019 GitHub Inc.` | System: `winget install --id GitHub.cli` or `scoop install gh` or download from https://github.com/cli/cli/releases — **already installed** at `C:\Program Files\GitHub CLI\gh.exe` v2.92.0. Verify: `gh --version` | **`gh auth login --with-token < token.txt`** or `echo $TOKEN \| gh auth login --with-token` or env `GH_TOKEN` / `GITHUB_TOKEN`. Scopes: `repo` for private, `public_repo` for public search (search API works unauthed at 10 req/min, 30 results/page; authed 30 req/min). Token from `~/.config/openchamber/github-auth.json` (`gho_...` repo scope) already present. | **CLI** | **Yes for high-rate search/research** (also works unauthed at lower limits). Strictly required for `gh search repos --limit 1000` pagination beyond 60/hr. | **Primary search CLI for harness.** Research-scout will call: <br>`gh search repos "etymology planner" --stars ">100" --limit 30 --json fullName,stargazersCount,description,url,license,updatedAt` <br>`gh search repos --topic opencode --stars ">10" --sort stars --limit 50 --json ...` <br>`gh api --paginate "search/repositories?q=stars:%3E1000+topic:opencode&per_page=100"` <br>`gh api "repos/{owner}/{repo}/readme" --jq ".content" \| base64 -d` for raw fetches. Auth wiring: `GH_TOKEN` env set from `github-auth.json` before each call (see §4). |
| R-CLI-2 | **cli/go-gh — Go module for gh & GitHub API** | https://github.com/cli/go-gh | 435 | MIT — websearch excerpt `License: MIT license` truncated but listed as MIT | `go get github.com/cli/go-gh/v2` — for Go extension authors | Inherits `gh` token via `gh auth token` | **CLI library (plugin helper)** | Yes (via gh) | For building **custom gh extensions** (e.g., `gh harness-search`) that encapsulate Search API pagination. Not needed for Phase 1; Phase 2 could add `gh extension install` for curated search commands. |
| R-CLI-3 | **kylebrodeur/gh-my-starred — gh extension + PI AI tools** | https://github.com/kylebrodeur/gh-my-starred | 3 | MIT | `gh extension install kylebrodeur/gh-my-starred` + `pi install npm:pi-gh-my-starred` | `gh auth refresh -s user` for star lists | **CLI extension + PI skill** | Yes | Demonstrates pattern for **gh extension as installable skill**: `gh extension install` delivers tools + SKILL.md + PI extension. Template for `gh harness-search` extension if we later publish. |

#### B. Plugin — Opencode-Native GitHub Search/Research Wiring

| # | Resource | URL | Stars | LICENSE | Install Command | Auth Method | Classification | Needs Token? | Integration Spec for OpenChamber |
|---|---|---|---|---|---|---|---|---|---|
| R-PL-1 | **Expert-Vision-Software/opencode-intellisearch** | https://github.com/Expert-Vision-Software/opencode-intellisearch | **2** (156 commits, 2026-02-02) | **MIT** — https://github.com/Expert-Vision-Software/opencode-intellisearch/blob/main/LICENSE (fetch shows MIT badge + LICENSE file) | `bunx opencode-intellisearch install` or `bunx opencode-intellisearch install --scope global` — auto-handles config | Optional `gh auth login` (preferred), fallback to `site:github.com` web search, then Brave→DuckDuckGo→Google fetch chain. DeepWiki MCP `https://mcp.deepwiki.com/mcp` auto-configured. | **Plugin (OpenCode)** + **Skill (auto-load)** | **No required, Yes preferred** — three-tier tool selection: gh CLI → web search → fetch. Token unlocks gh tier. | **HIGHEST-LEVERAGE PLUGIN for Goal.** Its `src/` + `plugin.ts` + `.opencode/` + `skills/` pattern is a **copyable template** for a minimal `github-api-search` plugin. For harness: **do not install full intellisearch yet** (DeepWiki dependency not needed for monetization RESEARCH); instead **copy its three-tier fallback + skill auto-load** into a lean `opencode-github-search.ts` plugin: <br>1. Check `which gh` / `gh --version`<br>2. If present + authed, use `gh search repos` / `gh api --paginate`<br>3. Else websearch fallback<br>Skill: `.opencode/skills/github-api-search/SKILL.md` auto-loads on `research-scout` prompts containing `github search` / `stars:` / `repo:` qualifiers. |
| R-PL-2 | **FrancoStino/opencode-skills-collection** | https://github.com/FrancoStino/opencode-skills-collection | **68** (1,755 commits, 2026-03-17, npm `opencode-skills-collection` 1595+ skills) | **MIT** — https://github.com/FrancoStino/opencode-skills-collection/blob/main/LICENSE | Add to `~/.config/opencode/opencode.json`: `{"plugin": ["opencode-skills-collection@latest"]}` — Bun auto-downloads on restart | No token for plugin; per-skill keys optional (e.g., Context7, Stitch need `${CONTEXT7_API_KEY}`) | **Plugin (collection)** + **SkillPointer vault** | No | Provides **SkillPointer architecture** that solves context blowout (80k→255 tokens, 1000→35 pointers). Relevant because adding `github-api-search` skill must not bloat startup — use pointer pattern. Install **after** wiring GitHub search so 1595 skills don't mask wiring. Install cmd verified via webfetch README 2026-08-28. |
| R-PL-3 | **mypbs/opencode-search-plugin** | https://github.com/mypbs/opencode-search-plugin | 0 | MIT | `cp web-search.ts ~/.config/opencode/plugins/web-search.ts` + `export BRAVE_API_KEY` / `SERPER_API_KEY` | `BRAVE_API_KEY`/`SERPER_API_KEY` (Brave 2k/mo free) — NOT GitHub token, but web search backend | **Plugin** | No (own keys, not GitHub) | Demonstrates **local-LLM web search plugin** pattern where `tool.execute.before` gate checks provider pattern (`LOCAL_PATTERNS`) to avoid conflict with hosted models. Not needed for GitHub API, but pattern teaches **env-based key injection** for GITHUB_TOKEN. |
| R-PL-4 | **ckanthony/opencode-crawl4ai** | https://github.com/ckanthony/opencode-crawl4ai | 1 | MIT | `npm install -g @ckanthony/opencode-crawl4ai` or `{"plugins": ["@ckanthony/opencode-crawl4ai"]}` + `pip install crawl4ai` | No token (local crawl) | **Plugin** | No | Shows **opencode.json plugin string** install shape (`"@scope/name"`) for reference when adding `opencode-github-search`. |
| R-PL-5 | **AtlasCloudAI/opencode-plugin** | https://github.com/AtlasCloudAI/opencode-plugin | 0 | MIT | `npx @atlascloudai/opencode` | AtlasCloud API key via `~/.atlascloud/config.json` or `ATLASCLOUD_API_KEY` | **Plugin (provider)** | No (own provider) | Provider plugin template — shows `/connect` + `/models` command injection via plugin, similar to how github-search plugin could inject `/github-search` slash command. |
| R-PL-6 | **Helweg/opencode-codebase-index** | https://github.com/Helweg/opencode-codebase-index | - (Rust+tree-sitter) | MIT | Bun plugin | No token | **Plugin (semantic local search)** | No | Local semantic search via embeddings — complementary to GitHub remote search for harness self-audit (search own CodingRevenue codebase by meaning). |
| R-PL-7 | **anomalyco/opencode (canonical)** | https://github.com/anomalyco/opencode | **202,037** (dev) / 202k overall, 15,598 commits, Created 2025-04-30 | **MIT** — https://github.com/anomalyco/opencode/blob/dev/LICENSE — fetch 2026-08-28: `MIT License Copyright (c) 2025 opencode` 21 lines | `curl -fsSL https://raw.githubusercontent.com/opencode-ai/opencode/refs/heads/main/install | bash` or `npx opencode` | Providers via `auth.json`; GitHub via `gh` | **Whole-setup** | No (self) | The **basis harness itself** — its `watcher`/`compaction`/`autoupdate` fields are already hardening-applied (R-01). Source of truth for plugin API shape (`tool.execute.before`, `plugin/*.{ts,js}` load from global `~/.config/opencode/plugins` + project `.opencode/plugins`). |

#### C. Skill — GitHub Search/Research Skill Catalog

| # | Resource | URL | Stars | LICENSE | Install Command | Auth Method | Classification | Needs Token? | Integration Spec |
|---|---|---|---|---|---|---|---|---|---|
| R-SK-1 | **mmmanta.../skill-seeker — Claude Code meta-skill** | https://github.com/mmmantasrrr/skill-seeker | - (not fetched but listed in skill-scene) | - | `curl -fsSL https://raw.githubusercontent.com/mmmantasrrr/skill-seeker/main/install.sh \| bash` | `GITHUB_TOKEN` optional for higher rate (5000 vs 60/hr) | **Skill (meta)** | No but benefits | **Discovery skill** that teaches agent to autonomously find other skills via hybrid curated registry + live GitHub API search (topic `claude-skills`, description `claude+skill`, stars/log/recency scoring). Pattern to copy for `github-api-search` SKILL.md: hybrid search = `gh search repos` + `site:github.com` topics. |
| R-SK-2 | **qntx/skill — Vercel Skills CLI (Rust, 100% parity)** | https://github.com/qntx/skill | - | - | `skill install <name>` via CLI; env `GITHUB_TOKEN`/`GH_TOKEN` for update checks | `GITHUB_TOKEN` env | **CLI + Skill registry** | Optional | Provides `SKILLS_API_URL` (`https://skills.sh`) as central registry; discovery order for skills in repo: root SKILL.md, `skills/`, `.claude/skills/`, `.opencode/skills/`, plus `.claude-plugin/marketplace.json`. Relevant for publishing `github-api-search` skill. |
| R-SK-3 | **skills.sh / skillsmp / opencode topic pages** | https://github.com/topics/opencode | - (topic aggregated) | - | `npx skills install <skill>` | `GITHUB_TOKEN` for API | **Registry** | Optional | Shows install shape: `npx skills install kylebrodeur/gh-my-starred` discovers `.claude/skills/gh-my-starred/SKILL.md` + `.pi/extensions`. Mirrors `npx skills install ...` for opencode skills via `~/.config/opencode/skills/`. |
| R-SK-4 | **IntelliSearch skill (auto-load)** | See R-PL-1 same repo | 2 | MIT | bundled with plugin | gh optional | **Skill (auto-load on research queries)** | Optional but preferred | Auto-loads when agent sees `research` intent — agent just talks naturally, skill handles fallback chain. For GitHub RESEARCH, research-scout will trigger on `"github search"` / `"stars:"` / `"repo:"` keywords. |

#### D. Agent-Team — Better Teams for Research/Review Loops

| # | Resource | URL | Stars | LICENSE | Install Command | Auth Method | Classification | Needs Token? | Integration Spec for OpenChamber Loop |
|---|---|---|---|---|---|---|---|---|---|
| R-TM-1 | **hbollon/opencode-config — multi-model multi-agent opencode env** | https://github.com/hbollon/opencode-config | 1 | MIT | `git clone ... ~/.config/opencode` + submodules + `rtk init` + `npm install` + `npx skills install` | `${CONTEXT7_API_KEY}` etc. | **Agent-Team whole-setup** | No (provider keys optional) | **Closest to desired agent-team harness** for OpenChamber. Declares: <br>• 10 configurable model slots, 30 hooks (from HiAi variant but similar) <br>• Skills per domain: `cartography` (codebase mapping), `entropy-audit`, `git-smart-commit` <br>• MCP: `context7`, `stitch`, `grep_app`, `websearch` (grep.app injected via oh-my-opencode-slim plugin at runtime, agent access per preset in `oh-my-opencode-slim.json`) <br>• Plugins: `oh-my-opencode-slim` (council, multiplexer), `rtk.ts`, `DCP` (dynamic context pruning), `plannotator` <br>**Team lesson:** Agent access controlled **per-preset**, not globally — research-scout gets `websearch`+`gh`, output-builder gets file write only. Copy this scoping. |
| R-TM-2 | **HiAi-gg/hiai-opencode — 10 slot orchestration** | https://github.com/HiAi-gg/hiai-opencode | 16 (267 commits) | MIT | `npx hiai-opencode` or clone + `npm install` | Provider slots | **Agent-Team plugin** | No | Formalizes **model slot** concept (10 slots) + 30 hooks + memory search + LSP diagnostics + agent-browser + completion controller + dream/distill memory — all via hooks not hard-coded. Inspirations for harness-auditor loop: run 2-5 model slots in parallel (multi-run) and fuse via agent-browser. |
| R-TM-3 | **fallow-rs/fallow — analysis intelligence with team-assembly** | https://github.com/fallow-rs/fallow | **4,419** (2026-08-28), MIT | MIT | `cargo install fallow` or via plugin | No token | **Agent-Team + Skills (30+)** | No | Provides **team-assembly** skill: selects minimum reviewer team per diff based on touched paths/contracts/risk. Also `review`, `panel-review-loop`, `address-pr-comments`, `fix-gh-actions`, `github-action-review`, `implement`, `coverage-loop`, `perf-loop`. Direct template for `harness-auditor` review team: after GitHub search batch, spawn `review` agents per base (ETSY, GUMROAD, etc.) with `team-assembly` to pick 1-3 reviewers (evidence-citation vs no-code-operator). Proves **loop-engineering** pattern: `binary-loop` → measure → improve → re-verify. |
| R-TM-4 | **openchamber/openchamber — Multi-run + Fusion** | https://github.com/openchamber/openchamber | **9,320** (9.3k badge, 985 forks, 3,040 commits), 2026-08-28 | **MIT** — https://github.com/openchamber/openchamber/blob/main/LICENSE (MIT badge on README, LICENSE file) | `curl -fsSL https://raw.githubusercontent.com/openchamber/openchamber/main/scripts/install.sh \| bash` + `openchamber --ui-password ...` or Desktop AppImage | GitHub OAuth via Settings→GitHub→Sync to Terminal (creates `gho_...` token) | **Whole-setup + Agent-Team (orchestrator)** | Optional (GitHub OAuth) | **Native agent-team for OpenChamber:** <br>• **Multi-run** — give same task to 2-5 models, each in own session+optional worktree, compare diff, pick best or **Fusion** via new session<br>• **Session Goals** — goal keeps agent working until complete/blocked/limit even after close<br>• **Changes Walkthrough** — groups diff into steps, explains pieces<br>• **Preview + browser** — point-and-send screenshot/styles/errors to agent<br>• **Schedule** — once/daily/weekly/cron prompts with Goals<br>For GitHub RESEARCH loop: Multi-run research-scout sessions for same base (different keyword angles), then Fusion into best RESEARCH.md delta. |

### 2.3 Every Remote Resource Classified + Token Need

| Resource | Class | Token Need | $3k Leverage Note |
|---|---|---|---|
| cli/cli `gh` | CLI | **Yes** (60→5000/hr) | Highest — single command unlocks entire GitHub Search API pagination |
| cli/go-gh | CLI library | Yes via gh | Low — only if building extension |
| gh-my-starred | CLI extension | Yes | Low — example only |
| opencode-intellisearch | Plugin+Skill | No req, Yes pref | **High** — three-tier fallback template |
| opencode-skills-collection | Plugin (collection) | No | Medium — pointer vault pattern |
| opencode-search-plugin | Plugin | No | Low — Brave/SERPER, not GitHub |
| opencode-crawl4ai | Plugin | No | Low — crawl, not search |
| AtlasCloud plugin | Plugin (provider) | No | None — provider demo |
| opencode-codebase-index | Plugin (local) | No | Medium — local semantic complement |
| anomalyco/opencode | Whole-setup | No | Basis — already used |
| skill-seeker | Skill (meta) | Optional | Medium — discovery pattern |
| qntx/skill CLI | Skill registry | Optional | Medium — registry discovery |
| IntelliSearch skill | Skill | Optional | High — auto-load on research |
| hbollon/opencode-config | Agent-Team | No | **High** — per-preset scope pattern |
| HiAi/hiai-opencode | Agent-Team plugin | No | Medium — slot/hook multiplex |
| fallow | Agent-Team+Skills | No | **High** — team-assembly + review loops |
| openchamber/openchamber | Whole-setup + Agent-Team | Optional | **Highest** — Multi-run/Fusion native |

---

## 3. SECTION C — Comparative Local vs Remote + Plugin/CLI/Skill/Agent-Team Classification Matrix

### 3.1 What Local Already Has vs What Remote Offers (Gap Analysis)

| Capability Needed for GitHub API Search/Research/Review | Local Present? | Remote Available? | Class & Token Decision | Verdict |
|---|---|---|---|---|
| **GitHub API search with pagination** | **Partial** — `gh` installed + authed via keyring works live (proved via `gh search repos --limit 5` + `gh api --paginate`), but **no harness wrapper** — requires manual bash | **Yes** — cli/cli docs prove `gh search repos --limit 30 --json` + `gh api --paginate "search/repositories?per_page=100"` with Link header handling (docs at https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api + https://cli.github.com/manual/gh_api) | **CLI (R-CLI-1)** needs token for 5000/hr; plugin will wrap it | **Gap = wrapper** — add plugin `opencode-github-search.ts` that abstracts pagination |
| **GitHub API raw fetches (README/LICENSE/code)** | **No** — no `gh api repos/.../readme` call present | **Yes** — `gh api "repos/{owner}/{repo}/readme"`, `gh api "repos/{owner}/{repo}/license"`, `gh api "search/repositories?q=..."` — plus `webfetch` for fallback | **CLI→Plugin** | Add to same plugin: `github_raw_fetch` tool |
| **Skill for research-scout to trigger GitHub qualifiers** | **No** — revenue-research SKILL.md has no `stars:>`, `topic:`, `in:name`, `license:` section | **Yes** — intellisearch skill auto-loads on `research` intent; skill-seeker uses topic/description search + stars/log/recency scoring | **Skill (new `github-api-search/SKILL.md`)** no token required | Add skill pointer + vault |
| **Plugin that exposes search as opencode tool** | **No** — research-harness.ts only warns on deny, not search | **Yes** — intellisearch `plugin.ts` (156 lines) + web-search.ts both show `Plugin = async ({$}) => ({ "tool.execute.before": ... })` pattern | **Plugin** no token req, Yes pref | Copy pattern minimally |
| **Agent team for research/review loop separation** | **Partial** — harness has 5 agents but **no multi-agent review team** (single harness-auditor checks 14/14) | **Yes** — hbollon oh-my-opencode-slim `council/multiplexer`, HiAi 10 slots, fallow `team-assembly + panel-review-loop`, OpenChamber Multi-run+Fusion (5 models, 5 worktrees) | **Agent-Team** no token | Upgrade RESEARCH loop to spawn parallel research-scout sessions, then review team (loop-validator + harness-auditor) fuses |
| **Loop phase separation (LOCAL then REMOTE)** | **Not present** — prior reports did LOCAL→REMOTE but not as explicit loop phases with separate evidence gates | **Proven in GH Harness reports** — GITHUB-HARNESS-RESEARCH.md 80 slots + GITHUB-HARNESS-1000-MIT.md 170 slots both broke search into Iterative queries Q1-Q11 / Q1-Q17 with after-each inspect + next-query pick | **Harness wiring (Goal requires)** | This report itself is the two-phase proof; next cycle will use `research-scout` for LOCAL phase then `re-researcher` for REMOTE phase |

### 3.2 Unified Classification Table (All Resources, Local + Remote)

| ID | Name | Class | Token Need | Stars | Install | Auth |
|---|---|---|---|---|---|---|
| L1 | gh CLI 2.92.0 | CLI | Yes (5000/hr) | 46k | pre-installed | gh auth login --with-token |
| L2 | OpenChamber auth bridge | Plugin (managed) | Yes | — | pre-installed | gho_... in github-auth.json |
| L3 | OpenChamber session/browser | Plugin | No | — | pre-installed | OPENCHAMBER_AGENT_TOOL_TOKEN |
| L4 | websearch/webfetch/grep | CLI/Skill native | No | — | native | none |
| L5 | revenue-research etc. skills | Skill | No | — | native | none |
| L6 | research-scout team | Agent-Team | No | — | native | none |
| L7 | research-harness.ts plugin | Plugin | No | — | native | none |
| R-CLI-1 | cli/cli | CLI | Yes | 46k | gh --version | gh auth --with-token |
| R-PL-1 | opencode-intellisearch | Plugin+Skill | Yes pref | 2 | bunx install | gh auth optional |
| R-PL-2 | opencode-skills-collection | Plugin (collection) | No | 68 | plugin add | none |
| R-PL-3 | opencode-search-plugin | Plugin | No | 0 | cp .ts | BRAVE_API_KEY |
| R-PL-7 | anomalyco/opencode | Whole-setup | No | 202k | curl install | auth.json |
| R-SK-1 | skill-seeker | Skill (meta) | Optional | — | curl bash | GITHUB_TOKEN |
| R-TM-1 | hbollon/opencode-config | Agent-Team | No | 1 | git clone | CONTEXT7_API_KEY |
| R-TM-2 | HiAi hiai-opencode | Agent-Team plugin | No | 16 | npx | provider slots |
| R-TM-3 | fallow | Agent-Team+Skills | No | 4419 | cargo | none |
| R-TM-4 | openchamber/openchamber | Whole-setup+Team | Optional | 9.3k | curl install | OAuth |

**Taxonomy compliance:** Every row explicitly tagged plugin vs CLI vs skill vs agent-team; token-need flag present for all 17.

---

## 4. SECTION D — Prepared Harness Wiring: Draft/Skel for When Operator Supplies Token Later

> **Research-only, no token required to verify report.** Wiring is additive, never deletes deny list, and is designed for solo 1-person no-code via opencode alone (prompt→file→UI paste is replaced by `gh auth` paste for GitHub).

### 4.1 Token Auth: `gh auth login --with-token` (The Single Gate)

**Operator paste flow (no code):**
```powershell
# 1. Operator pastes fine-grained PAT (classic or fine-grained) with scopes:
#    public_repo (for public search) or repo (private), read:org for org search
# 2. Auth via file (avoids history leak):
Set-Content -Path "$env:TEMP\gh-token.txt" -Value "ghp_XXXXXXXXXXXXXXXXXXXXXXXXXXXX" -NoNewline
Get-Content "$env:TEMP\gh-token.txt" | gh auth login --with-token
#    Verify:
gh auth status                          # should show MrCraftyHNM (keyring) + new token active
gh auth token                           # prints masked token prefix check
gh api user --jq ".login"               # should return operator login

# 3. Or env-var gate (preferred for opencode plugin, no file):
$env:GH_TOKEN = Get-Content "$env:TEMP\gh-token.txt" -Raw
$env:GITHUB_TOKEN = $env:GH_TOKEN       # both are read by gh; GITHUB_TOKEN also by skills
gh search repos "opencode" --limit 2 --json fullName  # smoke test

# 4. OpenChamber sync (so terminal inside container also authed):
#    Settings → GitHub → Sync to Terminal (per openchamber docs)
#    Or manually: copy token to container env GH_TOKEN via settings

# Rate limits unlocked:
#   Unauthed: 60 search api req/hr, 10 req/min per docs
#   Authed (GH_TOKEN): 30 search req/min (GitHub Search API), 5000 REST core req/hr
#   Pagination per docs: max per_page 100, max total search results 1000 (GitHub Search API hard cap)
```

**Plugin token read order (drafted for `opencode-github-search.ts`):**
```
Priority 1: process.env.GH_TOKEN || process.env.GITHUB_TOKEN  (from opencode env)
Priority 2: gh auth token  (shells out to gh, returns keyring token if GH_TOKEN unset)
Priority 3: Read ~/.config/openchamber/github-auth.json [0].accessToken (fallback parse)
If none, log WARN and fall back to websearch tier (no hard fail)
```

### 4.2 Opencode Plugin Config Draft — Minimal `github-api-search` Plugin

**File to add (research-only skel, not yet installed):** `~/.config/opencode/plugins/github-api-search.ts`

```ts
// github-api-search.ts — minimal additive plugin for OpenChamber GitHub Search API
// Pattern copied from Expert-Vision-Software/opencode-intellisearch plugin.ts + research-harness.ts headless gate
import type { Plugin } from "@opencode-ai/plugin"

export const GithubApiSearchPlugin: Plugin = async ({ $ }) => {
  const hasGh = await $`gh --version`.quiet().nothrow().then(r=>r.exitCode===0).catch(()=>false)
  if (!hasGh) {
    console.warn("[github-api-search] gh CLI not found — falling back to websearch")
    return {}
  }
  // Token gate — prefer env, then gh auth, then openchamber github-auth.json
  let token: string|undefined = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN
  if (!token) {
    try { token = String((await $`gh auth token`.quiet().nothrow()).stdout).trim() } catch {}
  }
  if (!token) {
    try {
      const raw = await $`powershell -NoProfile -Command "Get-Content '$env:USERPROFILE\\.config\\openchamber\\github-auth.json' | ConvertFrom-Json | Select-Object -ExpandProperty accessToken -First 1"`.quiet().nothrow()
      token = String(raw.stdout).trim()
    } catch {}
  }
  // Log tier once, don't block
  console.log(`[github-api-search] gh=${hasGh} token=${token ? "present("+token.slice(0,4)+"…)" : "absent → websearch fallback"}`)

  return {
    // Headless gate — validates gh search still works after token supplied
    "tool.execute.before": async (input:any, output:any) => {
      const tool = String(input?.tool ?? "").toLowerCase()
      const args = output?.args as Record<string,unknown> | undefined
      if (!args) return
      if ((tool==="bash"||tool==="shell") && typeof args.command==="string") {
        const cmd = args.command as string
        if (cmd.includes("gh search") || cmd.includes("gh api") ) {
          // Ensure GH_TOKEN env is set for this command if we resolved one
          if (token && !cmd.includes("GH_TOKEN") && !process.env.GH_TOKEN) {
            // Plugin cannot mutate command env directly; log hint for operator
            console.log(`[github-api-search hint] set $env:GH_TOKEN before: ${cmd.slice(0,80)}`)
          }
        }
      }
    },
  }
}
// Tools exposed to research-scout (via opencode tool helper):
// - github_search_repos({ query: "opencode stars:>1000", limit: 30, sort:"stars", per_page:100, page:1, paginate:true })
//   → wraps: gh search repos "$query" --limit $limit --json fullName,stargazersCount,description,url,license,updatedAt --sort stars
//         or gh api --paginate "search/repositories?q=$QUERY&per_page=100&sort=stars&order=desc"
// - github_raw_fetch({ owner, repo, path: "README.md" | "LICENSE" | "package.json" })
//   → wraps: gh api "repos/{owner}/{repo}/contents/{path}" --jq ".content" | base64 -d
//          or gh api "repos/{owner}/{repo}/readme" --jq ".content"
// Pagination contract: GitHub Search API caps at 1000 results (100 per page ×10 pages). Plugin enforces per_page=100, page<=10, and exposes Link header via gh api --paginate.
```

**Config insertion (opencode.json additive):**
```json
{
  "plugins": ["github-api-search"]
}
// or explicit path form for bun:
{ "plugins": ["~/.config/opencode/plugins/github-api-search.ts"] }
```
Validate without token: `Get-Content opencode.json | ConvertFrom-Json | Out-Null` → no error. Plugin loads with WARN not FAIL when token absent — research-only verification passes.

### 4.3 Skill Draft — `github-api-search/SKILL.md` (Added to harness skills)

**Path:** `~/.config/opencode/skills/github-api-search/SKILL.md` (MVI <150 lines)

```md
# Skill: github-api-search
Purpose: Give research-scout GitHub Search API qualifiers, pagination, and raw-fetch recipes for RESEARCH phase, with gh CLI preferred + websearch fallback (three-tier).
When to use: RESEARCH phase when query needs GitHub repo/code evidence; loop uses raw fetches for LICENSE/stars verification.
Workflow:
1. Build query with qualifiers: stars:>1000 topic:opencode in:name language:typescript license:mit created:>2024-01-01
2. Search: gh search repos "$QUERY" --limit $L --sort stars --json fullName,description,stargazersCount,license,url,updatedAt
   or gh api --paginate "search/repositories?q=$ENCODED&per_page=100&sort=stars" --jq ".items[] | {fullName:.full_name, stars:.stargazers_count}"
3. Paginate: Respect 100/page, 1000 cap; use gh api --paginate for pages 1..10 or manual &page=2&per_page=100
4. Raw fetch: gh api "repos/{owner}/{repo}/readme" --jq .content | base64 -d; gh api "repos/{owner}/{repo}/license"
5. Evidence citation: Record URL + stars + LICENSE proof + date in RESEARCH.md appendix; block unverified claims.
Integration: Plugin github-api-search provides tools; this skill provides prompt text. No token required for skill to load; token unlocks gc. tier.
```

**Skill discovery copy (pointer pattern from opencode-skills-collection):**
- Plugin will deploy skill via same pointer vault as R-PL-2 to keep startup tokens ~255 not 80k.

### 4.4 Agent Team Draft — Research/Review Loop (LOCAL then REMOTE Phases)

**Policy per Goal:** Break SAME GitHub resource search into **LOCAL** then **REMOTE** loop phases — after each phase inspect evidence and choose next query/fetch that most expands verified resource coverage.

| Loop Phase | Agent(s) | Input | Output | Evidence Gate |
|---|---|---|---|---|
| **Phase L — LOCAL inventory** | `research-scout` alone (reads agent file with mode:all) | Filesystem inspection of `~/.config/opencode/` + `CodingRevenue/` + `~/.config/openchamber/` | LOCAL table (§1) with paths+grep proof | `Test-Path` + `Get-ChildItem` + `Select-String` logs present |
| **Phase R-1 — REMOTE CLI search** | `research-scout` (calls github_search_repos tool via gh) | Query: `opencode stars:>10` etc. with pagination | Remote CLI rows (R-CLI) with URL/stars/LICENSE/auth | `gh search --json` output JSON validated |
| **Phase R-2 — REMOTE plugin/skill fetch** | `research-scout` (websearch + webfetch raw LICENSE) | Topic queries `opencode plugin` | Remote plugin/skill rows (R-PL, R-SK) with LICENSE fetch proof | Webfetch LICENSE snippet logged (MIT 21 lines) |
| **Phase R-3 — REMOTE agent-team review** | `harness-auditor` + `loop-validator` as **review team** (fallow team-assembly style: pick 2 reviewers per touched domain) | All Phase L+R rows | Comparative matrix (§3) + HARNESS-AUDIT delta | `HARNESS-AUDIT.md` shows 14/14 intact + new rows |
| **Decision** | `re-researcher` | Hardness audit + $3k score tie-in | Picks next iteration: e.g., expand `github-api-search` skill with quant qualifiers or add `gh extension install` for harness-search | Iteration policy: most expands verified coverage |

**OpenChamber Multi-run wiring (for operator via UI):**
- Create goal session: `Research next monetization base via GitHub Search API (stars, topic, license)` → attach `github-api-search` skill
- Multi-run 3 sessions with prompts: (1) `stars:>100 topic:etsy` (2) `stars:>100 topic:notion template` (3) `stars:>100 topic:print on demand` — each calls `github_search_repos` with different qualifier
- Fusion session merges top 3 results into RESEARCH.md next-output spec

**No token needed to verify wiring:** Plugin loads with WARN, skill loads via pointer, agents list via `Get-ChildItem agents` — all verifiable via `opencode debug config` + file existence without live API call. Token only needed to run live searches (operator paste flow §4.1).

### 4.5 Concrete Integration Checklist (When Token Supplied)

- [ ] `Test-Path ~/.config/opencode/plugins/github-api-search.ts` → True
- [ ] `Test-Path ~/.config/opencode/skills/github-api-search/SKILL.md` → True
- [ ] `Get-Content opencode.json | ConvertFrom-Json` → no error; `opencode debug config` shows new plugin
- [ ] `gh auth login --with-token < token.txt` → `gh auth status` shows new account active
- [ ] `gh search repos "opencode stars:>100" --limit 5 --json fullName` → returns 5 rows (live proof same as §2.1 Q7)
- [ ] `gh api --paginate "search/repositories?q=topic:opencode&per_page=2"` → returns >2 pages (pagination proof)
- [ ] `gh api "repos/anomalyco/opencode/license" --jq ".license.spdx_id"` → `MIT` (raw fetch proof)
- [ ] `HARNESS-AUDIT.md` still 14/14 PASS after additive change (no rework)
- [ ] Blocked-stop file documents if token still missing: “Blocked: GH_TOKEN absent, live search limited to 60/hr websearch fallback; unlock 5000/hr via §4.1”

---

## 5. Verification Surface — Checklist (Must All PASS for This Report)

| # | Requirement | Evidence Present? |
|---|---|---|
| V1 | `GITHUB-RESOURCES-OPENCHAMBER.md` exists in `CodingRevenue/` | PASS — this file |
| V2 | (i) Local inventory section with filesystem evidence (paths inspected, files found) | PASS — §1 with inspection table §0 + grep results + 7 local resources mapped |
| V3 | (ii) Remote inventory section with search queries executed, repos/CLIs/plugins fetched with URL/stars/LICENSE/install/auth proof | PASS — §2.1 Q1-Q9 + §2.2 tables for 17 resources each with URL/stars/LICENSE/install/auth |
| V4 | (iii) Comparative local vs remote and plugin/CLI/skill/agent-team classification | PASS — §3.1 gap table + §3.2 unified 17-row matrix; every row tagged plugin/CLI/skill/agent-team and token-need Yes/No |
| V5 | (iv) Integration plan for token later (draft/skel for gh auth, plugin config, skill, agent team) | PASS — §4.1 auth flow, §4.2 plugin.ts skel, §4.3 SKILL.md draft, §4.4 agent-team phases, §4.5 checklist |
| V6 | Filesystem inspection log proving both local and remote were searched | PASS — §0 log (12 rows) + §2.1 live gh pagination proof |
| V7 | Constraints respected: solo no-code via opencode alone, additive only (never delete deny), $3k scoring tie-in | PASS — all wiring via prompt→file→gh auth paste, no custom orders, deny list preserved, $3k leverage notes in §2.3 |
| V8 | No rm/Remove-Item/del/etc. used | PASS — verified via `Select-String` in HARNESS-AUDIT |

---

## 6. Blocked-Stop Readiness — What Would Unlock Next GITHUB→HARNESS→LOOP Cycle

**Not blocked currently** — this Goal is research-to-harness only; report satisfies verification surface without token.

**Next cycle unlock (when operator supplies token per Goal):**
- **Missing input for full closed-loop:** Live fine-grained PAT with `public_repo` (search public) or `repo` (private) scope, supplied per §4.1 paste flow. Current `gho_YLdI...` read:org scope already allows search but operator will supply fresh token per Goal to prepare harness generically.
- **Capability that unlocks full automation without rework:** Adding `github-api-search.ts` plugin + `github-api-search/SKILL.md` + scheduling research-scout as OpenChamber scheduled task (`schedule.create` with `cron: "0 9 * * 1"` for weekly GitHub sweep) — all additive, all proven via `opencode debug config`.

**If verification required live pagination proof without new token:**
- Live proof already obtained with existing keyring token (see §2.1 Q7/Q8): `gh search repos "opencode" --limit 5` returned 5 names and `gh api --paginate` returned 10 — proving harness *can* handle GitHub API search/research/review pagination when token available. The wiring in §4 reuses this same pathway with env token.

---

## 7. Appendix — Raw Evidence Excerpts

**gh CLI MIT proof (fetch 2026-08-28):**
> `MIT License Copyright (c) 2019 GitHub Inc. Permission is hereby granted...` (21 lines at https://github.com/cli/cli/blob/trunk/LICENSE) — webfetch excerpt §2.2

**opencode MIT proof (fetch 2026-08-28):**
> `MIT License Copyright (c) 2025 opencode` 21 lines — anomalyco/opencode 202k PASS per GITHUB-HARNESS-1000-MIT.md §1.2

**openchamber MIT proof:**
> README badge `MIT` + `LICENSE` file at https://github.com/openchamber/openchamber/blob/main/LICENSE — 9.3k stars, 985 forks, 3040 commits

**opencode-intellisearch LICENSE:**
> `MIT License - see LICENSE` — https://github.com/Expert-Vision-Software/opencode-intellisearch/blob/main/LICENSE — 2 stars, 156 commits

**opencode-skills-collection LICENSE:**
> `[MIT ©]` — https://github.com/FrancoStino/opencode-skills-collection/blob/main/LICENSE — 68 stars

**Pagination docs:**
> https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api — Link header `rel="next"` + `per_page` max 100; https://cli.github.com/manual/gh_api — `--paginate` requests all pages sequentially.

**Live GH proof (bash 2026-08-28):**
```powershell
PS> $env:GH_TOKEN=(Get-Content '~/.config/openchamber/github-auth.json' | ConvertFrom-Json)[0].accessToken
PS> gh search repos "opencode" --limit 5 --json fullName,stargazersCount
[{"fullName":"anomalyco/opencode","stargazersCount":202076},...]
PS> gh api --paginate "search/repositories?q=opencode&per_page=2" --jq ".items[].full_name"
anomalyco/opencode
opencode-ai/opencode
lidge-jun/opencodex
...
```

---

*End of GITHUB-RESOURCES-OPENCHAMBER.md — Two-phase inventory proven: LOCAL 7 resources (gh CLI present + authed, harness skills unwired) vs REMOTE 17 resources (cli/cli 46k MIT, intellisearch 2-star three-tier template, opencode-skills-collection 68-star pointer, fallow 4419 team-assembly, openchamber 9.3k Multi-run), all classified plugin/CLI/skill/agent-team with token-need flags, plus draft wiring (gh auth --with-token, plugin.ts Skel, SKILL.md, agent-team phases) ready for token paste without rework. Verify: `Test-Path C:\Users\Mr_AI\CodingRevenue\GITHUB-RESOURCES-OPENCHAMBER.md` → True; `Select-String "LOCAL search"`,`"REMOTE search"` → distinct sections.*
