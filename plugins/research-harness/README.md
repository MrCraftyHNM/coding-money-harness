# research-harness — Harness wiring 14/14

## Install
```powershell
opencode plugin install research-harness
opencode debug config # verify [research-harness] watcher 12 ignore worktrees/*
```

## Quick Start
```ts
// ensures RESEARCH->OUTPUT->LOOP without rework, never delete deny 36
// delegate-first: research-scout -> output-builder -> loop-validator -> re-researcher -> harness-auditor
```

## Capacity Gate
```powershell
# harness 14/14 active + PROMPT-02 — gate before seeking new context
Get-ChildItem outputs | Measure-Object # 21
Get-ChildItem worktrees/research/outputs | Measure-Object # 21 coordinated
# sandbox registry plugins/research-harness max:12 gate:0.9
```

## Config
`sandbox registry: ~/.config/opencode/sandbox-registry.json` `never delete rm/Remove-Item 36 deny`

LICENSE MIT
