# Skill: github-api-search

**Purpose:** Give research-scout (and re-researcher) GitHub Search API qualifiers, pagination, and raw-fetch recipes for RESEARCH phase, with `gh` CLI preferred + websearch fallback (three-tier). Accelerates RESEARCH->OUTPUT->LOOP toward $3k by replacing shallow web hits with starred/licensed verified repos.

**When to use:** RESEARCH phase when query needs GitHub repo/code evidence; loop review when raw-fetching LICENSE/stars to verify MIT>=1000; re-research when expanding to 15th base candidate.

**Workflow (solo no-code via opencode alone, no custom orders):**
1. Build query with qualifiers (see GitHub docs): `stars:>1000 topic:opencode in:name language:typescript license:mit created:>2024-01-01 pushed:>2025-01-01`
   Examples: `opencode stars:>100`, `topic:etsy stars:>50`, `notion template stars:>500`
2. Search (token-aware):
   ```powershell
   # Preferred — gh CLI with JSON + sort
   gh search repos "$QUERY" --limit 30 --sort stars --json fullName,description,stargazersCount,license,url,updatedAt
   # Or raw API with pagination (100/page, 1000 cap)
   gh api --paginate "search/repositories?q=$ENCODED&per_page=100&sort=stars&order=desc" --jq ".items[] | {fullName:.full_name, stars:.stargazers_count, url:.html_url}"
   # Manual page 2:
   gh api "search/repositories?q=opencode&per_page=100&page=2" --jq ".items[].full_name"
   ```
3. Paginate: Respect `per_page` max 100, total search results hard cap 1000 (10 pages). Use `gh api --paginate` for auto Link-header handling. Stop at 1000.
4. Raw fetch for verification:
   ```powershell
   gh api "repos/{owner}/{repo}/readme" --jq ".content" | ForEach-Object { [Text.Encoding]::Utf8.GetString([Convert]::FromBase64String($_)) }
   gh api "repos/{owner}/{repo}/license" --jq ".license.spdx_id"  # expect MIT
   gh api "repos/{owner}/{repo}" --jq "{stars:.stargazers_count, pushed:.pushed_at, license:.license.spdx_id}"
   ```
5. Evidence citation: Record URL + stars + LICENSE proof + date in RESEARCH.md appendix; block unverified claims per evidence-citation skill (URL+date+numbers mandatory). Mark UNVERIFIED if no LICENSE or stars<1000 when filter requires.
6. Fallback: If `gh --version` fails or token absent (60/hr limit), fall back to `site:github.com` websearch then `webfetch` for README/LICENSE raw.

**Auth:** Token unlocks gh tier (5000/hr, 30 search/min) vs unauthed 60/hr, 10/min. Priority: `$env:GH_TOKEN` || `$env:GITHUB_TOKEN` || `gh auth token` (keyring) || `~/.config/openchamber/github-auth.json`[0].accessToken. Set via `Get-Content $env:TEMP\gh-token.txt | gh auth login --with-token` or `$env:GH_TOKEN=...`. No token required for skill to load; skill logs WARN and uses websearch fallback.

**Integration:** Plugin `github-api-search.draft.ts` provides tools; this skill provides prompt text. No token required to verify wiring. When promoted, add to `~/.config/opencode/opencode.json` plugins array and verify via `opencode debug config`.

**Solo $3k tie-in:** GitHub-starred + MIT-licensed evidence accelerates RESEARCH ranking (evidence strength rubric) and prevents wasted OUTPUT on unverified bases; pagination ensures top 1000 coverage without API burn.

## Install
```powershell
gh --version # 2.92.0
opencode plugin install github-api-search
```

## Usage
```ts
{ query: "opencode stars:>1000 license:mit", paginate: true, per_page: 100 }
```

## Config
```json
{ "sandbox": { "registry": "~/.config/opencode/sandbox-registry.json" } }
```
