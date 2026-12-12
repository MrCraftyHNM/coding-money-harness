# Research Plugins — Publish Pack (helps every install)


<p align="right"><a href="https://www.buymeacoffee.com/mrcrafty"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%F0%9F%8D%BA&slug=mrcrafty&button_colour=4fd64c&font_colour=000000&font_family=Lato&outline_colour=000000&coffee_colour=FFDD00" alt="Buy me a coffee" /></a></p>

**Date:** 2026-08-29  Branch: research/plugins  Version: v1.0.0  Scope: worktrees/research + ~/.config/opencode  Constraint: additive never delete

## Install (scaffold-first)
```powershell
# gh 2.92.0 required 5000/hr tier (60/hr fallback)
gh --version # 2.92.0
opencode plugin install research-by-design
opencode plugin install github-api-search
opencode plugin install research-harness
# or from worktree straight release tags
# gh release download research-by-design-v1.0.0 --dir ~/.config/opencode/plugins
opencode debug config # verify file:// 5 plugins watcher 12 ignore worktrees/*
```

## Usage
```ts
// research_by_design — 7-step 12-cell
{
  goal: "pre-made digital product solo no-code",
  queries: ["pricing revenue","paying customers","stars:>100 license:mit","API endpoint","solo no-code"], // 5 fan-out auto if empty
  depth: 3, // 100/page 1000 cap via Link header page 2 loop-back
  requireEvidence: true
}
// github_api_search — 7-step lean
{
  query: "opencode stars:>1000 license:mit",
  limit: 30, sort: "stars", paginate: true, per_page: 100
}
```

## Config
```json
// ~/.config/opencode/opencode.json sandbox points to registry
{
  "sandbox": {
    "registry": "C:/Users/Mr_AI/.config/opencode/sandbox-registry.json",
    "enforce_module_capacity": true,
    "allow_unnest_only_at_capacity": true,
    "capacity_gate": 0.9
  }
}
// parts: docs 187, skills/research-by-design 114 12 cells, plugins 12, outputs 150, test-module 12
// worktrees/research/sandbox-registry.json is durable source, .opencode/test-modules/test-module 3/12 DENY until 11/12
```

## Skills publish path (consumer)
`~/.config/opencode/skills/research-by-design/SKILL.md` + `github-api-search/SKILL.md` + `research-harness/SKILL.md` each with Install/Usage/Config — not `worktrees/research/skills` dev path.

## Verify
```powershell
Get-Content ~/.config/opencode/opencode.json | ConvertFrom-Json | Select sandbox
Get-ChildItem ~/.config/opencode/test-modules -Recurse
opencode debug config | Select-String research-by-design
```


## Support

<a href="https://www.buymeacoffee.com/mrcrafty"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%F0%9F%8D%BA&slug=mrcrafty&button_colour=4fd64c&font_colour=000000&font_family=Lato&outline_colour=000000&coffee_colour=FFDD00" alt="Buy me a coffee" /></a>
