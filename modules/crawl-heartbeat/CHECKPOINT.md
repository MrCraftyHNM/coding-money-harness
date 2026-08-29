# CHECKPOINT — Frozen Containment of RESEARCH-CRAWL-HEARTBEAT.md

**Source:** `C:\Users\Mr_AI\CodingRevenue\RESEARCH-CRAWL-HEARTBEAT.md` (192 lines, 34 URLs, 7 dimensions D1-D7, 2026-08-29)
**Contained:** `modules/crawl-heartbeat/` — additive, never deletes 14 active bases. Proves harness without rework.
**Model:** opencode-go/muse-spark-1.2-contributor | **Evidence rule:** every claim URL+date+numbers

---

## Ranked Table 1-14 Frozen (URL+Date+Numbers) — Full Evidence

| Rank | Dim | Claim | URL | Date | Numbers |
|---|---|---|---|---|---|
| 1 | D1 | gemma4 stable 22/22×3 beats qwen3.5 wild at 3.4GB | https://discuss.huggingface.co/t/benchmark-6-local-ollama-models-for-code-gen-delegation-with-variance-analysis/175579 | 2026-04-27 | gemma 9.6GB 22.0 stable, qwen3.5:4b 3.4GB 4→19/22, 6.6GB bimodal 13.0, fix think:false 1174s→8s |
| 2 | D2 | 6-tier adaptive heartbeat 5m→4h score 0-100 +2/30m cooldown | https://github.com/fractalmind-ai/turbo-frequency-skill (deep fetch) | 2026 active | tiers 5m `*/5`,10m,30m,60m,120m,240m, debounce 3 unchanged |
| 3 | D4 | opencode-cron 8-tool WAL SQLite immediate path | https://github.com/richardanaya/opencode-cron | 2026-02-14 | 4★ 4 forks 9 commits MIT, 8 tools, WAL `~/.config/opencode/cron.db`, `*/5 * * * *` |
| 4 | D2 | change-detection hash saves 95% wasted cron | https://www.knowlee.ai/blog/heartbeat-patterns-proactive-ai-agents | 2026-04-30 | cron `0 8 * * 1` vs `*/15` sha256(stripHTML), 3 disciplines NOOP 95% + artifact |
| 5 | D3 | tandem mentor-intern 40% compute cut | https://aclanthology.org/2026.findings-acl.2098.pdf | 2026-04-14 | 40% cut, GPRA 3 efforts low/med/high, 41 tasks |
| 6 | D1 | 3000 ctx avoids 46% filled cliff, gemma 196K vs qwen 65K | https://timharbakon.com/qwen3-8-27b-vs-gemma4-26b-rtx-4090-benchmark/ | 2026-08-16 | gemma 182.7/1888 prefill 0.744 TTFT, qwen 91.1/379, MTP 267.44 61.44% 1.85× |
| 7 | D4 | MCP cron 14 tools + backoff 30s→60m | https://github.com/nolan57/opencode-mcp-cron | 2026-02-26 | 3 kinds at/every/cron, 14 tools, backoff 30s/1m/5m/15m/60m, maxConcurrency 3 |
| 8 | D1 | 3B fits 8GB laptop at 90/150 t/s | https://meshworld.in/blog/ai/ollama-models-benchmark/ | 2026-06-07 | Qwen 8B 5.2GB 90t, 14B 9.3GB 52t, 32B 20GB 28t, Gemma E2B 1.5GB 150t |
| 9 | D3 | small+tools beats 32B no-tools; full thinking hurts 4B | https://arxiv.org/html/2601.11327 | 2026-01 | 4B 13.33→9.09 L2 16.28→3.49, 8B 10.30→16.36, tool peak L2 |
| 10 | D4 | keepalive 10s/120s prevents mute stalls | https://github.com/joeyism/opencode-keepalive | 2026 active | 10s intervalMs 120s stallMs 30s abortWait 3 recoveries NDJSON |
| 11 | D6 | triple-gate 3d TTL + gap×2 + explicit | https://www.npmjs.com/package/opencode-heartbeat + https://github.com/jdormit/opencode-tasks/ | 2026 | 900000ms min 259200000ms max 3d, daemon 60s, timeout 1h |
| 12 | D5 | 12 URLs fits 3000 via 350-token chain | https://github.com/gitakhileshyadav/LLM-Based-Web-Research-System | 2026-03 | gemma3 1.5GB vs 4b 3.3GB, 12 URLs, robots.txt+delay |
| 13 | D3 | MapCoder-Lite 13→28% 2.14× 4× saving | https://aclanthology.org/2026.findings-eacl.346.pdf | 2026 | 28.3% 0 fails, rank32 LoRA <3% params |
| 14 | D6 | WAL started→completed fixes Feb5-8 forget | https://moltbook.com/post/46cc7bc4-f5f1-4412-843f-5cdfa9ab5d4c | 2026 | 22% recoverable 78% dead, 12-24× latency cap 4h TTL 7d |

*Extra D1/D4 not top-14 but cited: Crawllama https://github.com/Manak-hash/Crawllama 2026-03-15 (500MB cache 15-30s multi-hop), fireclaude 2026-04-21 (4GB RAM 2GB model), njannasch 2026-05-01 (MoE 52s 0 bugs vs 326s 8+ bugs).*

## Dimension Summaries Frozen

- **D1 (model pick):** qwen2.5:3b+llama3.2:3b+phi3:mini+gemma2:2b validated fits 8GB; stability > size.
- **D2 (heartbeat):** 6 tiers 5m→240m + score + cooldown 30m + debounce 3 + gap×2 proven.
- **D3 (tandem):** Router→Fetcher→Reasoner→Critic 40% saving > swarm; critic required.
- **D4 (opencode):** 8-tool WAL + 14-tool backoff + 10s/120s keepalive = production path.
- **D5 (ctx 3000):** strips + ≤350/page + hash-gate covers 12 URLs in 3000; avoids filled cliff 46% slowdown.
- **D6 (stop):** explicit false + 3d TTL + gap×2 watchdog; always-read prevents compaction loss.
- **D7 (solo no-code):** 5/5 feasibility via plugin + ollama pull + JSON edit; 4.4/5 overall → READY for OUTPUT.

## Containment Proof

- Source lines 192 → this summary frozen; full source remains at `RESEARCH-CRAWL-HEARTBEAT.md` (not moved, not deleted).
- Link back: `Test-Path 'C:\Users\Mr_AI\CodingRevenue\RESEARCH-CRAWL-HEARTBEAT.md'` → True
- No outputs/inputs written beyond module; self-contained replaceable per plugin discipline.

*Pre-made only, evidence mandatory, additive only.*
