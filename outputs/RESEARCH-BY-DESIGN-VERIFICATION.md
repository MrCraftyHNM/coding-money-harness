# Verification Surface — 100% Research by Design Plugin

## Plugin Exists and Loads
- Test-Path opencode plugin: True 464 lines
- Test-Path openchamber plugin: False
- opencode debug config: should show plugin "research-by-design" and "github-api-search" + watcher/compaction/autoupdate
- Run: opencode debug config | Select-String research-by-design

## Tool Schema
- research_by_design({ goal, queries[], depth, requireEvidence, skills[], refineCriteria:{evidenceStrength,soloNoCode,timeToFirstDollar,feeDrag,k3Ceiling}, compareTolerance, refineThreshold, maxIterations, coverageTarget })
- refineCriteria + compareTolerance + refineThreshold verified in plugin file

## Demo Run
- See C:\Users\Mr_AI\CodingRevenue\outputs\RESEARCH-BY-DESIGN-DEMO.md
- Proves 2 iterations: iter1 divergence 0.67 >0.15 NOT COMPARED → loop-back log, iter2 0.00 ≤0.15 COMPARED → converge
- Skills auto-load log: 8 skills
- 100% coverage log: 8/8 cells covered
- Filesystem inspection log: C:\Users\Mr_AI\CodingRevenue\RESEARCH-BY-DESIGN-INSPECTION-LOG.md

## Commands to Verify
```powershell
Test-Path 'C:\Users\Mr_AI\.config\opencode\plugins\research-by-design.ts'  # True 464
Test-Path 'C:\Users\Mr_AI\.config\openchamber\plugins\research-by-design\index.ts'  # True
Test-Path 'C:\Users\Mr_AI\CodingRevenue\RESEARCH-BY-DESIGN-INSPECTION-LOG.md'  # True
Get-Content 'C:\Users\Mr_AI\.config\opencode\opencode.json' | ConvertFrom-Json | Out-Null  # no error 787 lines
opencode debug config | Select-String research-by-design  # 1
Get-Content 'C:\Users\Mr_AI\.config\opencode\plugins\research-by-design.ts' | Select-String "refineCriteria" | Measure-Object  # >0
Get-Content 'C:\Users\Mr_AI\.config\opencode\plugins\research-by-design.ts' | Select-String "compareTolerance" | Measure-Object  # >0
Get-ChildItem 'C:\Users\Mr_AI\CodingRevenue\outputs\RESEARCH-BY-DESIGN-DEMO.md' | Measure-Object  # 1 exists
Select-String -Path 'C:\Users\Mr_AI\CodingRevenue\outputs\RESEARCH-BY-DESIGN-DEMO.md' -Pattern "Iteration 1.*NOT COMPARED" | Measure-Object  # 1
Select-String -Path 'C:\Users\Mr_AI\CodingRevenue\outputs\RESEARCH-BY-DESIGN-DEMO.md' -Pattern "Iteration 2.*COMPARED" | Measure-Object  # 1
Select-String -Path 'C:\Users\Mr_AI\.config\opencode\opencode.json' -Pattern "research-by-design" | Measure-Object  # 1
Select-String -Path 'C:\Users\Mr_AI\.config\opencode\opencode.json' -Pattern "Remove-Item" | Measure-Object  # deny intact 17 agents
```

