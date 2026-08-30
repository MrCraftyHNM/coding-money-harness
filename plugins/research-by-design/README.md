# research-by-design — 7-step 12-cell Research

## Install
```powershell
gh --version # 2.92.0 5000/hr tier (60/hr fallback)
opencode plugin install research-by-design
opencode debug config # verify file://
```

## Quick Start
```ts
// fan-out 5 -> fetch 15 -> 3-vote -> ranking vs $3k -> refine -> loop
await research_by_design({
  goal: "pre-made digital product solo no-code",
  queries: ["pricing revenue", "paying customers", "stars:>100 license:mit", "API endpoint", "solo no-code"],
  depth: 3,
  requireEvidence: true
})
```

## Capacity Gate
```powershell
# gh api --paginate 100/page 1000 cap via Link header — seek new context only at 0.9 gate
gh api --paginate "search/repositories?q=opencode+stars:>1000&per_page=100" --jq ".items[].full_name"
# Link: <...page=2>; rel="next", <...page=10>; rel="last" — total cap 1000 (10 pages)
# worktrees/research/sandbox-registry.json parts plugins/research-by-design max:114 gate:0.9 -> 103/114 fields to allow cd ../worktrees/new-part
```

## Config
`sandbox registry: ~/.config/opencode/sandbox-registry.json` `capacity_gate: 0.9` `~/.config/opencode/test-modules/test-module 3/12 DENY until 11/12`

LICENSE MIT 202250
