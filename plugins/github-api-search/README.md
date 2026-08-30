# github-api-search — 7-step GitHub Search (lean)

## Install
```powershell
gh --version # 2.92.0
opencode plugin install github-api-search
gh auth status # GH_TOKEN 5000/hr vs 60/hr unauthed
```

## Quick Start
```ts
await github_api_search({
  query: "opencode stars:>1000 license:mit topic:opencode",
  limit: 30,
  sort: "stars",
  paginate: true,
  per_page: 100
})
// or raw
// gh search repos "opencode stars:>1000" --limit 30 --sort stars --json fullName
```

## Capacity Gate
```powershell
# 100/page 1000 cap — 5 queries fan-out -> 15 fetch -> 3-vote -> ranking
gh api --paginate "search/repositories?q=opencode+stars:>1000&per_page=100&sort=stars" --jq ".items[] | {name:.full_name, stars:.stargazers_count}"
# per_page max 100, hard cap 1000 (10 pages), Link header auto
# sandbox registry plugins/github-api-search max:12 gate:0.9 -> 11/12 to allow un-nest
gh api "repos/{owner}/{repo}/readme" --jq ".content" | base64 -d
gh api "repos/{owner}/{repo}/license" --jq ".license.spdx_id" # MIT
```

## Config
`sandbox registry: ~/.config/opencode/sandbox-registry.json` `plugins/github-api-search max:12`

LICENSE MIT
