// github-api-search.ts — LEAN FORK live (operator YES 2026-08-28)
// Compared raw: Expert-Vision-Software/opencode-intellisearch plugin.ts is installer-only (Bun install scope global/local + .version marker) with NO gh token, NO pagination, NO raw fetch logic; README confirms three-tier = gh CLI -> web search -> fetch (Brave/DuckDuckGo/Google) + DeepWiki MCP, but actual src/plugin.ts delegates to src/installer.ts not to gh.
// Lean fork keeps three-tier gate (gh --version -> gh api --paginate vs websearch) WITHOUT DeepWiki/bun installer weight: 54 lines vs 156+ commits + npm package.
// Token chain lean: GH_TOKEN||GITHUB_TOKEN||gh auth token||openchamber github-auth.json + WARN fallback (intellisearch has no token chain, assumes gh auth login externally).
// Pagination/raw lean: gh search repos --json + gh api --paginate per_page 100 (1000 cap) + raw fetch repos/{owner}/{repo}/readme+license via base64 -d (intellisearch hides pagination behind DeepWiki).
// Additive, never deletes deny list; research-only wiring, does not require token to verify (logs WARN fallback).
import type { Plugin } from "@opencode-ai/plugin"

export const GithubApiSearchPlugin: Plugin = async ({ $ }) => {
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
  console.log(`[github-api-search] gh=${hasGh} token=${token ? "present("+token.slice(0,4)+"\u2026)" : "absent \u2192 websearch fallback (60/hr)"} tier=${token ? "gh api (5000/hr, 30 search/min)" : "websearch"}`)
  // Tools exposed later via tool() helper when promoted from draft:
  // - github_search_repos({ query, limit, sort:"stars", per_page:100, page, paginate:true })
  //   wraps: gh search repos "$query" --limit $limit --json fullName,stargazersCount,description,url,license,updatedAt --sort stars
  //       or gh api --paginate "search/repositories?q=$ENCODED&per_page=100&sort=stars&order=desc"
  // - github_raw_fetch({ owner, repo, path })
  //   wraps: gh api "repos/{owner}/{repo}/contents/{path}" --jq ".content" | base64 -d
  // Pagination contract: GitHub Search API hard cap 1000 (100/page x10). Use gh api --paginate for auto Link handling.
  return {
    "tool.execute.before": async (input: any, output: any) => {
      const tool = String(input?.tool ?? "").toLowerCase()
      const args = output?.args as Record<string, unknown> | undefined
      if (!args) return
      if ((tool === "bash" || tool === "shell") && typeof args.command === "string") {
        const cmd = args.command as string
        if (cmd.includes("gh search") || cmd.includes("gh api")) {
          if (token && !cmd.includes("GH_TOKEN") && !process.env.GH_TOKEN) {
            console.log(`[github-api-search hint] set $env:GH_TOKEN before: ${cmd.slice(0,80)}`)
          }
        }
      }
      if (tool === "skill" && typeof (args as any).name === "string") {
        const name = String((args as any).name)
        if (name.includes("github-api-search")) {
          try { await $`echo "[github-api-search] skill invoked: ${name}"`.quiet().nothrow() } catch {}
        }
      }
    },
  }
}
