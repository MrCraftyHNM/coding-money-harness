# MODULE — crawl-heartbeat

**Model:** opencode-go/muse-spark-1.2-contributor | **Scope:** `C:\Users\Mr_AI\CodingRevenue\modules\crawl-heartbeat\` | **Additive:** never delete 14 active bases, no rm/Remove-Item/del
**Source:** `C:\Users\Mr_AI\CodingRevenue\RESEARCH-CRAWL-HEARTBEAT.md` (192 lines, 34 URLs, 2026-08-29) | **Plugin discipline:** self-contained replaceable, writes only inside module + `~/.config/opencode/cron.db` via plugin

## 1. Purpose

Self-updating cron heartbeat that always crawls on one heartbeat, rewrites its own schedule, and only stops when operator says stop. Four 3B tandem workers execute sequentially via harness intelligence (model = fast JSON action, harness = planning). Pre-made only — crawl outputs are pre-made artifacts; no custom orders.

## 2. Heartbeat State Spec — `heartbeat.json`

**Tiers (score 0-100 → cron):** `TURBO 5m → HIGH 10m → MEDIUM 30m → LOW 60m → IDLE 120m → SLEEP 240m`

| Field | Type | Value / Rule |
|---|---|---|
| `cron` | string | `*/5 * * * *` (TURBO) .. `0 */4 * * *` (SLEEP) |
| `interval_minutes` | int | 5 default, bounded `intervalMin:2` .. `intervalMax:30`; SLEEP extends to 240 via tier, not interval |
| `score` | 0-100 | queue depth + error rate + hash delta |
| `currentTier` | enum | TURBO/HIGH/MEDIUM/LOW/IDLE/SLEEP |
| `changedAt` / `lastHeartbeat` | ISO8601 | written every tick |
| `enabled` | bool | false = explicit stop |
| `maxTierUp` | int | 2 — at most 2 tiers up per tick |
| `cooldownMinutes` | int | 30 — no up-tier within 30m |
| `ttlMs` | int | 259200000 (3d) — auto-disable if not refreshed |
| `gapMultiplier` | int | 2 — gap = now-lastHeartbeat > expected×2 → recovery |

**Self-update rule:** `score → tier → cron` via `opencode-cron update`. Debounce after 3 unchanged ticks; decay to SLEEP. WAL row `started→completed` each tick; 4h backoff cap.

## 3. Workers — 4× Tandem (not swarm)

| Role | Model | VRAM | ctx | Temp | Prompt |
|---|---|---|---|---|---|
| Router (goal/planning) | qwen2.5:3b | ~2GB | 3000 | 0.2 | refs/prompts.md#router |
| Fetcher (extract) | llama3.2:3b | 2GB | 3000 | 0.2 | #fetcher |
| Reasoner (summarize) | phi3:mini | ~2GB | 3000 | 0.2 | #reasoner |
| Critic (verifier) | gemma2:2b | ~1.6GB | 3000 | 0.2 | #critic |

Depth 7 logical, executed 4 rounds hash-gated; each page ≤350 tokens summary. `think:false` on qwen family. Sequential KV-prefix reuse fits 8GB via `OLLAMA_KEEP_ALIVE` + role-switch.

## 4. Triple-Gate Stop (only these stop it)

1. Operator explicit: `heartbeat.json {"enabled":false}` or `/heartbeat stop` or `disable_cron_job`
2. TTL expiry: 3d (`ttlMs`) without refresh → auto-disable
3. Watchdog: `gap > interval×gapMultiplier` (×2) or stall 120s → PAUSE + flag human, not kill. Never stop on 0 usefulness — extend to SLEEP 4h.

## 5. WAL + Always-Read Fix

Every tick: write `started` then `completed` to `~/.config/opencode/cron.db` (WAL). History via `history` tool. Critical state files (`heartbeat.json`, `heartbeat-state.json`) in always-read list every session start — fixes Feb 5-8 compaction-forget bug (moltbook 22% recoverable vs 78% dead when missing).

## 6. File Map

```
modules/crawl-heartbeat/
  MODULE.md              — this hub (<150 lines)
  heartbeat.json         — initial state (D2/D4/D6)
  references/prompts.md  — 4 prompt templates ≤350 tokens
  references/wiring.md   — plugin wiring + backoff
  CHECKPOINT.md          — frozen Ranked Table 1-14
```

## 7. Evidence Citation Mandatory

Every claim URL+date+numbers. Top anchors: turbo-frequency-skill 6-tiers (2026 active), opencode-cron 4★ 2026-02-14 WAL, Tamagotchi 2GB 88% beats 8B 2026, Knowlee hash 95% NOOP 2026-04-30, moltbook WAL+gap 2026.

## 8. Verify

```powershell
Test-Path 'C:\Users\Mr_AI\CodingRevenue\modules\crawl-heartbeat'  # True
Get-Content 'C:\Users\Mr_AI\CodingRevenue\modules\crawl-heartbeat\heartbeat.json' | ConvertFrom-Json | Out-Null
Get-ChildItem 'C:\Users\Mr_AI\CodingRevenue\modules\crawl-heartbeat' -Recurse | Measure-Object
```

*Pre-made only. No outputs/inputs writes beyond module. MVI <200 lines/file.*
