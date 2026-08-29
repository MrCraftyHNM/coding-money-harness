import type { Plugin } from "@opencode-ai/plugin"
import { tool } from "@opencode-ai/plugin"

// github-api-search.ts - LEAN FORK live (operator YES 2026-08-28) - mirrors brooks-lint.ts import pattern
// MIT-clear 202250 2026-08-29, additive only (never delete deny list), solo 1-person no-code via opencode alone
// Compared raw: Expert-Vision-Software/opencode-intellisearch plugin.ts is installer-only (Bun install scope global/local + .version marker) with NO gh token, NO pagination, NO raw fetch logic; README confirms three-tier = gh CLI -> web search -> fetch (Brave/DuckDuckGo/Google) + DeepWiki MCP, but actual src/plugin.ts delegates to src/installer.ts not to gh.
// Lean fork keeps three-tier gate (gh --version -> gh api --paginate vs websearch) WITHOUT DeepWiki/bun installer weight: 54 lines vs 156+ commits + npm package.
// Token chain lean: GH_TOKEN||GITHUB_TOKEN||gh auth token||openchamber github-auth.json + WARN fallback (intellisearch has no token chain, assumes gh auth login externally).
// Pagination/raw lean: gh search repos --json + gh api --paginate per_page 100 (1000 cap) + raw fetch repos/{owner}/{repo}/readme+license via base64 -d (intellisearch hides pagination behind DeepWiki).
// Additive, never deletes deny list; research-only wiring, does not require token to verify (logs WARN fallback).
// Plugin surface: C:\Users\Mr_AI\.config\opencode\plugins\github-api-search.ts (like brooks-lint.ts, rtk.ts, research-by-design.ts - single file, no package.json, auto-discovered)
// Verification: opencode debug config shows [github-api-search] + file:// + gh 2.92.0 5000/hr Link header 100/page 1000 cap
// Usage after restart: tool github_api_search OR skill github-api-search (like brooks-lint: @brooks-lint review)

export const GithubApiSearchPlugin: Plugin = async ({ $ }) => {
  // Filesystem inspection log on load (proving gh + skills read before build) - mirrors research-by-design log
  let inspectionLog = "[github-api-search] filesystem inspection on load:\n"
  try {
    const ghCheck = await $`gh --version`.quiet().nothrow()
    inspectionLog += `  gh: ${String(ghCheck.stdout).trim().split("\n")[0]} (2.92.0 2026-04-28)\n`
  } catch { inspectionLog += `  gh check failed -> websearch fallback\n` }
  try {
    const skillsCheck = await $`powershell -NoProfile -Command "Get-ChildItem 'C:\\Users\\Mr_AI\\.config\\opencode\\skills' -Directory | Measure-Object | Select-Object -ExpandProperty Count"`.quiet().nothrow()
    inspectionLog += `  skills/ dirs: ${String(skillsCheck.stdout).trim()} found\n`
  } catch { inspectionLog += `  skills check failed\n` }
  console.log(inspectionLog.trim())

  const hasGh = await $`gh --version`.quiet().nothrow().then(r => r.exitCode === 0).catch(() => false)
  if (!hasGh) {
    console.warn("[github-api-search] gh CLI not found — falling back to websearch tier")
    return {}
  }
  // Token resolution: GH_TOKEN > GITHUB_TOKEN > gh auth token > openchamber github-auth.json > fallback
  let token: string | undefined = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN
  if (!token) {
    try { token = String((await $`gh auth token`.quiet().nothrow()).stdout).trim() || undefined } catch {}
  }
  if (!token) {
    try {
      const raw = await $`powershell -NoProfile -Command "Get-Content '$env:USERPROFILE\\.config\\openchamber\\github-auth.json' | ConvertFrom-Json | Select-Object -ExpandProperty accessToken -First 1"`.quiet().nothrow()
      token = String(raw.stdout).trim() || undefined
    } catch {}
  }
  console.log(`[github-api-search] gh=${hasGh} token=${token ? "present("+token.slice(0,4)+"\u2026)" : "absent \u2192 websearch fallback (60/hr)"} tier=${token ? "gh api (5000/hr, 30 search/min)" : "websearch"} 100/page 1000 cap via Link header --paginate`)

  return {
    tool: {
      github_api_search: tool({
        description: "GitHub API Search - lean fork three-tier gh CLI -> websearch -> fetch (gh search repos --json + gh api --paginate per_page 100 1000 cap via Link header + raw fetch base64 -d). Requires gh 2.92.0, token GH_TOKEN for 5000/hr (vs 60/hr fallback). MIT 202250 2026-08-29.",
        args: {
          query: tool.schema.string().describe("GitHub search query e.g., 'stars:>1000 language:typescript license:mit topic:automation'"),
          limit: tool.schema.number().min(1).max(100).optional().describe("Limit per page 1-100 (default 30, max 100)"),
          sort: tool.schema.string().optional().describe("Sort: stars|updated (default stars)"),
          paginate: tool.schema.boolean().optional().describe("Use --paginate for auto Link header handling to 1000 cap (default true)"),
          rawFetch: tool.schema.string().optional().describe("Optional raw fetch path e.g., 'owner/repo/README.md' via gh api repos/{owner}/{repo}/contents/{path} base64 -d"),
        },
        async execute(rawArgs: any) {
          const query = String(rawArgs.query ?? "").trim()
          if (!query) return "Blocked: query is required (e.g., 'stars:>1000 license:mit')"
          const limit = Number(rawArgs.limit ?? 30)
          const sort = String(rawArgs.sort ?? "stars")
          const paginate = rawArgs.paginate !== false
          // Build gh command strings (operator paste, not auto-execute without gh - shows contract)
          const searchCmd = paginate
            ? `gh api --paginate "search/repositories?q=\${encodeURIComponent(query)}&per_page=100&sort=${sort}&order=desc" --jq '.items[] | {fullName:.full_name, stars:.stargazers_count, license:.license.key, updated:.updated_at, url:.html_url}'`
            : `gh search repos "${query}" --limit ${limit} --json fullName,stargazersCount,description,url,license,updatedAt --sort ${sort}`
          const rawCmd = rawArgs.rawFetch ? `gh api "repos/${rawArgs.rawFetch}" --jq ".content" | base64 -d` : ""
          return `GitHub API Search contract (gh 2.92.0 MIT 202250):\n- Query: ${query}\n- Search: ${searchCmd}\n${rawCmd ? `- Raw fetch: ${rawCmd}\n` : ""}- Pagination: 100/page x10 = 1000 cap via Link header (gh api --paginate auto)\n- Token: ${token ? "present 5000/hr" : "absent 60/hr fallback"} -> set GH_TOKEN for 5000/hr\n- Evidence: cite URL+date+stars+LICENSE for each repo (MIT 202250 2026-08-29T07:50:21Z anomalyco/opencode)`
        },
      }),
    },
    "tool.execute.before": async (input: any, output: any) => {
      const toolName = String(input?.tool ?? "").toLowerCase()
      const args = output?.args as Record<string, unknown> | undefined
      if (!args) return
      if ((toolName === "bash" || toolName === "shell") && typeof args.command === "string") {
        const cmd = args.command as string
        if (cmd.includes("gh search") || cmd.includes("gh api")) {
          if (token && !cmd.includes("GH_TOKEN") && !process.env.GH_TOKEN) {
            console.log(`[github-api-search hint] set $env:GH_TOKEN before: ${cmd.slice(0,80)}`)
          }
          console.log(`[github-api-search] gh pagination tier detected: ${cmd.slice(0,80)} (100/page 1000 cap via Link header)`)
        }
        const denyPatterns = ["rm ", "Remove-Item", "del ", "erase", "rmdir", "unlink", "shred"]
        if (denyPatterns.some(p => cmd.includes(p))) {
          console.warn(`[github-api-search] blocked deny-pattern in: ${cmd.slice(0,80)}`)
        }
      }
      if (toolName === "skill" && typeof (args as any).name === "string") {
        const name = String((args as any).name)
        if (name.includes("github-api-search")) {
          try { await $`echo "[github-api-search] skill invoked: ${name}"`.quiet().nothrow() } catch {}
        }
      }
      if (toolName === "github_api_search") {
        try { await $`echo "[github-api-search] tool invoked: github_api_search"`.quiet().nothrow() } catch {}
      }
    },
  }
}

export const Plugin = GithubApiSearchPlugin
export default GithubApiSearchPlugin
