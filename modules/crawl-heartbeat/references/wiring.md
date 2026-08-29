# Wiring — opencode Plugin Heartbeat (Self-Updating Cron)

**Model:** opencode-go/muse-spark-1.2-contributor | **Additive:** plugins are self-contained replaceable; no rm/Remove-Item/del

## 1. Plugin Install (solo no-code)

```jsonc
// C:\Users\Mr_AI\.config\opencode\opencode.json
{
  "plugin": ["opencode-cron", "opencode-keepalive"],
  "mcp": { "opencode-mcp-cron": { "command": "npx", "args": ["opencode-mcp-cron"] } }
}
```
Ollama: `ollama pull qwen2.5:3b && ollama pull llama3.2:3b && ollama pull phi3:mini && ollama pull gemma2:2b` (1.5-2GB each, 8GB sequential via OLLAMA_KEEP_ALIVE)

## 2. richardanaya/opencode-cron — 8-Tool Core

**Source:** https://github.com/richardanaya/opencode-cron **Date 2026-02-14** Numbers: **4★ 4 forks 9 commits MIT, 8 tools, WAL `~/.config/opencode/cron.db`**

| Tool | Use |
|---|---|
| `create_cron_job {name,schedule,message}` | Create: `name: crawl-heartbeat, schedule: "*/5 * * * *", message: "read heartbeat.json → tandem crawl"` |
| `list_cron_jobs` / `watch_cron_jobs` | List/watch per-60s scheduler |
| `delete/disable/enable_cron_job` | Triple-gate stop: `disable` = explicit stop |
| `stop_cron_jobs` / `history` | Abort + audit WAL executionStateMachine pending→running→success/failed |

**Heartbeat-state.json pattern (mirrors turbo-frequency `memory/heartbeat-state.json`):** every tick read `modules/crawl-heartbeat/heartbeat.json` → write `{currentTier,cron,score,changedAt,lastHeartbeat}` → self-update via `update` with cron rewrite.

## 3. nolan57/opencode-mcp-cron — 14-Tool Production Backoff

**Source:** https://github.com/nolan57/opencode-mcp-cron **Date 2026-02-26** Numbers: **3 kinds at/every/cron, 14 tools, backoff 30s→1m→5m→15m→60m, maxConcurrency 3, zombie detection**

Tools: `cron_add/list/get/update/remove/run/status/approve/reject/logs/stats/history` + WAL + heartbeat zombie detection. Use `cron_update` to rewrite cron on tier change; `cron_stats` monitors gap.

Backoff caps at 4h (moltbook cap) matches D6.

## 4. joeyism/opencode-keepalive — 10s/120s Liveness

**Source:** https://github.com/joeyism/opencode-keepalive **Date 2026** Numbers: **intervalMs 10000 (10s), stallMs 120000 (2m), toolStallMs per-tool, abortWaitMs 30000, maxStallRecoveries 3, NDJSON `~/.local/state/opencode-alive/heartbeat`**

Config: `stallMs 120s` = gap×2 at TURBO 5m not yet, but detects mute stalls (busy + no progress). `childStallAction report|abort-resume-parent` prevents orphan. Keepalives do NOT reset stall clock — true mute detection.

## 5. Heartbeat Loop (create_cron_job + watch + heartbeat.json)

```
Every 60s scheduler:
  read heartbeat.json → if enabled==false → disable_cron_job PAUSE
  if now-lastHeartbeat > interval×gapMultiplier (×2) → recovery checklist not kill
  if now-changedAt > ttlMs (3d) → auto-disable
  else: started WAL → Router→Fetcher→Reasoner→Critic (hash-gate 95% cheap) → completed WAL → write lastHeartbeat ISO → score→tier→cron (max +2/30m cooldown, debounce 3 unchanged) → cron_update if tier changed → audit artifact even NOOP
```

**Self-healing:** WAL `started→completed` + always-read list includes `heartbeat.json` + `heartbeat-state.json` + `cron.db` — survives compaction forget (Feb 5-8 bug) per moltbook gap detection.

## 6. Fallback / Durability

- `jdormit/opencode-tasks` daemon every 60s via launchd/systemd (alt path) with `enabled:true→false` + 1h timeout.
- `opencode-heartbeat` npm min 15m max 3d (259200000ms) mirrors TTL.
- `louisklinogo/opencode-scheduler` launchd no-overlap skip if WAL busy.

*All plugins MIT, install via plugin array, zero code — operator pastes schedule natural language `Schedule a crawl every 5m via heartbeat.json`.*
