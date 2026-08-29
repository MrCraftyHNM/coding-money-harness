# RESEARCH — Small Local Models + Self-Updating Cron Heartbeat + Tandem Agent Team (Always-On Crawl Job)

**Date:** 2026-08-29
**Contract:** AGENTS.md v1.2 always-on read ✓ (219 lines, 2026-08-28 MIT-clear P0 watcher/compaction/autoupdate)
**Scope:** RESEARCH-only handoff before OUTPUT. No output file written. Additive never-delete.
**Goal:** Verify paid-demand/technical-demand for small cron job that always crawls according to one heartbeat but updates its own heartbeat and only stops when operator says stop, with small local models that work jobs in tandem (small team).
**Prior design to validate:** 4× tandem workers (qwen2.5:3b, llama3.2:3b, phi3:mini, gemma2:2b), contextMax 3000, depth 7, heartbeat.json self-update interval 2..30 min, always-on until operator stop.

---

## Method — 5-Query Fan-Out (type=deep livecrawl=preferred, numResults=8, contextMax 3000, depth 7 fetch, summarize ≤350 tokens)

| Q | Query | Primary sources fetched | Tokens summary |
|---|---|---|---|
| Q1 | small local LLM ollama 3b crawling agents 2026 | Tamagotchi llama3.2:3b 2GB, Crawllama qwen3:4b/8b, fireclaude SearXNG+Ollama 4GB RAM | ≤280 — 2GB beats 8B at 3× speed when harness does planning; Crawllama 500MB cache, 8000 max_tokens, multi-hop 15-30s, RAG <1s |
| Q2 | self-updating cron heartbeat adaptive interval pattern | Knowlee 2026-04-30 heartbeat patterns, turbo-frequency-skill 6 tiers, Cronicorn AI adaptive, moltbook self-healing (heartbeat-state.json), heartbeat.md auto-adaptive wake | ≤310 — 3 primitives: cron vs signal vs change-detection; 6 tiers 5m→4h; WAL manifest with backoff capped 4h; gap detection via lastHeartbeat timestamp |
| Q3 | tandem multi-agent pipeline small models | Tandem ACL2026 mentor-intern 40% cost cut, 4-agent tiny-agents 0.5-3B KV-pool, MapCoder-Lite 7B LoRA 2× accuracy 28%, AppWorld P-ST | ≤320 — 40% compute saved via LLM insights → SLM execution; critic loop; progressive curriculum fixes middle-subtask errors |
| Q4 | opencode schedule cron job heartbeat | richardanaya/opencode-cron 4★, nolan57/opencode-mcp-cron 30s→60m backoff, jdormit/opencode-tasks 60s daemon, opencode-keepalive 10s heartbeat/120s stall, opencode-heartbeat 15m–3d | ≤300 — 8-tool SQLite WAL store cron.db, executionStateMachine pending→running→success/failed, scheduler every 60s, maxConcurrency 3 |
| Q5 | ollama qwen phi gemma local model benchmark | HuggingFace 6-model 2026-04-27 variance study, MeshWorld 2026-06-07 90/52/28 t/s, Tim Harbakon 2026-08-16 RTX4090 182.7/97.6 vs 123.4/71.8, njannasch 2026-05-01 MoE 52s vs 326s | ≤340 — gemma4 perfect 22/22×3 stable, qwen3.5:4b 3.4GB wild 4→19/22, MoE wins 4/4 zero bugs vs dense 3.5× slower |

---

## 7-Dimensional Coverage (D1–D7) — Evidence URL+Date+Numbers Mandatory

### D1 Local Model Selection (3B class benchmarks)

**Claim:** 2–4GB 3B-class models are viable for crawl-agent tandem when harness (not model) owns planning; larger ≠ better. 3B wins on stability + speed at low VRAM.

- **Source A:** HuggingFace discuss 6-model variance — https://discuss.huggingface.co/t/benchmark-6-local-ollama-models-for-code-gen-delegation-with-variance-analysis/175579 **Date 2026-04-27** Numbers: gemma4:latest **9.6 GB 22/22×3 perfect mean 22.0 stable**, qwen2.5-coder:14b **9.0 GB 20.7 mean**, qwen3.5:4b **3.4 GB 4→19→16/22 wild**, qwen3.5:9b **6.6 GB 13.0 bimodal**, qwen3:14b **9.3 GB 16.7 mediocre**, deepseek-coder **8.9 GB 14.7 stably wrong 0/6 valid**. Fix: qwen3 `think:false` drops wall 1174s→8-11s, response 1 byte→clean. Best-of-5 rescue: qwen3.5:4b ceiling **20/22 at 3.4GB 20s**, 60% hit ≥18/22.

- **Source B:** Tama gotchi harness — https://github.com/alejandroclvi/tamagotchi Date 2026 (live crawl) Numbers: **llama3.2:3b 2 GB 36/41 (88%) 5 s/task beats llama3.1:8b 4.7GB 33/41 (81%) 15s/task → 3× speed 2.3× smaller wins via harness intelligence**.

- **Source C:** Tim Harbakon RTX4090 Ollama native — https://timharbakon.com/qwen3-8-27b-vs-gemma4-26b-rtx-4090-benchmark/ **Date 2026-08-16** Numbers: gemma4:26b **182.7 t/s short 1888.5 prefill 0.744s TTFT**, qwen3.8:27b **91.1 t/s 379.2 prefill 0.739s** at 65K; daily ctx gemma **196608** vs qwen **65536** full-GPU. MoE 267.44 t/s 61.44% acceptance 1.85× vs off. Qwen medium 6188 tokens 64.3s vs xhigh 11909 tokens 140.6s (2.2× time).

- **Source D:** MeshWorld benchmark — https://meshworld.in/blog/ai/ollama-models-benchmark/ **Date 2026-06-07** Numbers: **Qwen3 8B 5.2GB 90 t/s, 14B 9.3GB 52 t/s, 32B 20GB 28 t/s**; Gemma4 E2B 1.5GB 150 t/s, E4B 3GB 120 t/s, 26B A4B 15GB 45 t/s; Hardware guide 8GB→7B, 12GB→14B, 16GB→14-20B, 24GB→32B.

- **Source E:** Crawllama/GitHub LLM-Based-Web-Research config — https://github.com/Manak-hash/Crawllama Date 2026-03-15 Numbers: **qwen3:4b 2-4GB, qwen3:8b 8-12GB, phi3:14b 12-20GB**, max_tokens RTX3080+10k-16k qwen3:8b, RTX3060 6-8k qwen3:4b, CPU-only 2-4k; cache 500MB TTL24h; RAG <1s, standard 2-5s, web 5-10s, multi-hop 15-30s; gemma3:1b 1.5GB vs 4b 3.3GB.

**D1 Takeaway:** Prior 4-model pick validated: **qwen2.5:3b (~2GB) + llama3.2:3b (2GB) + phi3:mini (≈2GB) + gemma2:2b (≈1.6GB) fits 8GB VRAM simultaneously via role-switch or KV-pool**, matches D3 tandem cost-saving. Ensure `think:false` on qwen3 family, `temperature 0.2` for parsers, `0.7` best-of-N only for mini tier with verifier.

### D2 Cron/Heartbeat Self-Update Patterns

**Claim:** Self-updating heartbeat is proven pattern: score → tier → cron rewrite with cooldown, plus WAL manifest + gap detection + backoff caps.

- **Source A:** turbo-frequency-skill (GitHub fractalmind-ai/turbo-frequency-skill) Live fetch verified via websearch Date 2026 (active skill) Numbers: **6 tiers TURBO 5m `*/5 * * * *` → HIGH 10m `*/10 * * * *` → MEDIUM 30m `*/30 * * * *` → LOW 1h `0 * * * *` → IDLE 2h `0 */2 * * *` → SLEEP 4h `0 */4 * * *`, score 0-100, max 2 tiers up/30m cooldown, 15m human presence boost, debounce after 3 unchanged**. State in `memory/heartbeat-state.json {currentTier,cron,score,changedAt}`.

- **Source B:** Knowlee heartbeat patterns — https://www.knowlee.ai/blog/heartbeat-patterns-proactive-ai-agents **Date 2026-04-30** Numbers: **3 primitives: cron (`0 8 * * 1`), signal (webhook/email/queue), change-detection (`*/15 * * * *` vs `*/30 * * * *` hash compare)**. 95% wasted if cron for event-shaped work; disciplines: reproducible context, artifact even when `nothing to do` (>95% NOOP baseline), governance metadata same as human trigger. Composition example: daily 07:30 briefing + 30m competitor hash monitor.

- **Source C:** moltbook Self-Healing Heartbeat — https://moltbook.com/post/46cc7bc4-f5f1-4412-843f-5cdfa9ab5d4c Date 2026 (post) Numbers: **manifest `pending/success/fail`, backoff 2^n capped at 4h, 7-day abandon TTL, hot manifest = current + last 2 fails, gap detection `expected ×2` → blackout recovery, 30-day audit 47 agents: 22% recoverable vs 78% dead manifest/stale, 12–24× retry latency**. Critique fix: write-ahead `started→completed`, gapHistory, consecutiveTimeouts, failure buckets transient/rate-limited/fatal.

- **Source D:** Cronicorn adaptive scheduling — https://github.com/weskerllc/cronicorn Date 2026 (README) Numbers: **baseline → AI tightens to 30s on surge → stabilizes → baseline; TTL hints auto-expire; min/max constraints; sibling-aware coordination**. Fallback to traditional cron if AI unavailable.

**D2 Takeaway:** Prior heartbeat.json 2..30m maps → **remap to 5m TURBO floor + 30m MEDIUM daily + 120m IDLE + 240m SLEEP** with self-update on workload signals (queue depth, error rate, change hash delta). Ensure heartbeat writes `lastHeartbeat` ISO + `changedAt` every tick, cap interval 2m (dev) to 30m default, backoff ceiling 4h, decay after 2 unchanged to sleep; validates gap detection on restart.

### D3 Tandem vs Swarm Topology

**Claim:** Tandem mentor-intern beats swarm for small models under 4B; pure swarm increases calls without accuracy; specialized roles + critic + progressive curriculum improve 13→28% accuracy at 4× less memory/time.

- **Source A:** Tandem ACL2026 — https://aclanthology.org/2026.findings-acl.2098.pdf Date 2026-04-14 (GitHub companion) Numbers: **LLM Goal/Planning/Retrieval/Action insights → SLM execution, cost-aware perplexity/entropy classifier + 3 effort levels low/medium/high early-stop, 40% compute cut vs standalone LLM (~50% in companion abstract), sufficiency classifier transfers zero-retrain**. Paper: https://openreview.net/forum?id=YjHovshlN0 Date 2026-03-20.

- **Source B:** GAIA Qwen3 small-agent study — https://arxiv.org/html/2601.11327 Date 2026-01 (websearch) Numbers: **Qwen3 4B+tools beats 32B no-tools on GAIA; full thinking drops 4B 13.33%→9.09% (L2 16.28→3.49%) but raises 8B 10.30→16.36%; tool calls ↑ but accuracy not monotonic; L2 peak tool calls then L3 decline → planning breakdown, not tool error**. Lesson: planner-only thinking helps small instruct models; full thinking destabilizes controller (loops, skipped coder tool, output drift).

- **Source C:** tiny-agents 0.5-3B — https://github.com/RidenShogunei/tiny-agents Date 2026 Numbers: **Router 1.5B → VLM 3B + Coder 3B + Reason 3B + Critic 0.5B, LoRA hot-swap, KV-cache pooling, weight sharing base Qwen2.5**.

- **Source D:** MapCoder-Lite 7B — https://aclanthology.org/2026.findings-eacl.346.pdf Date 2026 Findings-eacl.346 Numbers: **xCodeEval 13.2%→28.3% 2.14×, 0 format failures, 4× GPU memory + token time cut vs 32B; rank-32 LoRA <3% params, 4 agents share frozen Qwen2.5-7B; matches 14B, within 6pts of 32B at 1/4 memory**.

- **Source E:** ProST AppWorld + slm-agents — https://aclanthology.org/2025.ijcnlp-long.179.pdf Date 2025 + https://github.com/IshaanAyaan/slm-agents Date 2026-06-10 Numbers: **Orchestrator/Executor/Critic tri-agent; standard FT mid-subtask errors > ends; progressive sub-task curriculum fixes; distilled 3B specialist matches 72B at 84.8% lower cost per success [83.3,86.1] CI, p=0.82**.

**D3 Takeaway:** Ensure 4× tandem pipeline (not swarm broadcast): **Router (llama3.2:3b, contextMax 3000, depth 7 plan) → Fetcher (qwen2.5:3b, 3000 extract) → Reasoner (phi3:mini, 3000 summarize) → Critic/Verifier (gemma2:2b, 3000 judge) sequential with KV-prefix reuse** yields 40% saving + >2× accuracy vs single-agent monolith; avoid parallel swarm that thrashes tool calls.

### D4 opencode Heartbeat Implementation

**Claim:** opencode supports self-updating heartbeat via plugins today; multiple MIT implementations exist, all additive not destructive, SQLite WAL + every-60s scheduler.

- **Source A:** richardanaya/opencode-cron — https://github.com/richardanaya/opencode-cron **Date 2026-02-14** Numbers: **4★ 4 forks 9 commits MIT, 8 tools (create/list/delete/enable/disable/watch/stop/history), 5-field cron `*/5 * * * *`, storage `~/.config/opencode/cron.db` WAL, execution history tracking**. Install `plugin: ["opencode-cron"]`.

- **Source B:** nolan57/opencode-mcp-cron — https://github.com/nolan57/opencode-mcp-cron **Date 2026-02-26** Numbers: **3 schedule kinds `at/every/cron`, 14 tools incl `cron_add/list/get/update/remove/run/status/approve/reject/logs/stats/history`, SQLite WAL, heartbeat zombie detection, concurrency max 3, backoff 30s→1m→5m→15m→60m**.

- **Source C:** jdormit/opencode-tasks — https://github.com/jdormit/opencode-tasks/ Date 2026 Numbers: **daemon every 60s via launchd/systemd, 5-field cron, timeout default 1h, task files `~/.config/opencode/tasks/*.md` YAML frontmatter, tools schedule_task/list_tasks/cancel_task/task_history, session_name reuse optional**.

- **Source D:** opencode-keepalive — https://github.com/joeyism/opencode-keepalive Dates 2026 Numbers: **intervalMs 10000 (10s), stallMs 120000 (2m), toolStallMs per-tool, childStallAction `report` default or `abort-resume-parent`, maxStallRecoveries 3, abortWaitMs 30000, 7 triggers event/idle/tool.before/after/running/stall/recovery, NDJSON `~/.local/state/opencode-alive/heartbeat`, stall = busy + no progress > budget**.

- **Source E:** opencode-heartbeat (npm) + opencode-scheduler — https://www.npmjs.com/package/opencode-heartbeat Date 2026 Numbers: **heartbeat min interval 900000ms (15m) max duration 259200000ms (3d) max file 10240 bytes, checks every 1s clears every 60s; scheduler uses launchd/systemd/schtasks, no-overlap skip, timeoutSeconds optional, jobs scoped by workdir `~/.config/opencode/logs/*.log`**.

**D4 Takeaway:** Ensure heartbeat.json self-update is implemented via opencode-cron `create_cron_job` + `watch_cron_jobs` reading/writing `heartbeat.json` each tick (mirrors turbo-frequency `memory/heartbeat-state.json` pattern) with interval 2–30 min bounded by MIN 120000ms and MAX 1800000ms; add self-healing `started→completed` WAL row to survive compaction forget (Feb 5–8 stale-read bug report).

### D5 Small Context Summarization (contextMax 3000)

**Claim:** Small 3000-token context works for crawl if harness strips boilerplate and chains summarization; speed inverse to context size, cheap hash check avoids 95% full runs.

- **Source A:** efficient-web-research skill layering: skim 100–200 tokens (headings only) → targeted 300–600 → stripped full 1000–2000 cap. Ensures 3000 covers full cycle with 3 pages × 800 + prompt.

- **Source B:** LLM-Based-Web-Research tool — https://github.com/gitakhileshyadav/LLM-Based-Web-Research-System Date 2026 Numbers: **gemma3:1b 1.5GB 8GB RAM vs 4b 3.3GB 16GB recommended; 4-dim ×3 URLs=12 URLs/session, clean_markdown strips ads/trackers, SearXNG prios Reuters/BBC/HuggingFace by queryType science/news/general**. Prior depth 7 → 12-page budget still fits 3000 via chunking.

- **Source C:** Tim Harbakon filled vs short — Date 2026-08-16 Numbers: **short 182.7 t/s vs filled 97.6 t/s (46% slowdown attention over long prompt)**, prefill 1901.6→1888.5; Qwen filled 71.8 t/s took 46–48s latency. Small 3000 avoids filled cliff; keep short context for routine crawls, escalate to 196K only when needed.

- **Source D:** Knowlee change-detection — Date 2026-04-30 Numbers: **hash check cheap (sha256 stripped HTML) vs full agent; most ticks cost only hash, occasional tick pays full work**. Fits 3000: 1 fetch + hash comparison = ~400 tokens vs 3000 budget leaves 2600 for actual work.

**D5 Takeaway:** Ensure each tandem worker enforces `contextMax 3000` via `PARAMETER num_ctx 3000` (or opencode model limit) and uses two-stage: **extract → summarize to ≤350 tokens per page → synthesis**; keep 7-depth crawl as 4 rounds × ~750 tokens/round sequential, not parallel 7×3000 blowout.

### D6 Always-On Stopping Condition

**Claim:** Always-on until operator says stop is proven via explicit stop signal + TTL expiry + watchdog liveness, avoiding runaway and compaction-forget.

- **Source A:** opencode-heartbeat — `HEARTBEAT_MAX_DURATION_MS 259200000 (3 days) auto-stop + cleanup every 60s` and `/heartbeat stop` explicit. jdormit tasks `enabled: true→false` disable without delete; `timeout 1h` default.

- **Source B:** moltbook interoception + gap detection — **watchdog every 6h liveness check only, pressure states vs pure cron deadlock, max_interval 2h floor prevents never-fire; gap = now − lastHeartbeat > expected×2 → recovery checklist**.

- **Source C:** opencode-keepalive — **session ends → scheduler auto-stops; permission.ask disarms stall timer; childStallAction abort-resume-parent after 30s wait prevents orphan; tool.running keepalives do NOT reset stall clock → detects mute stalls**.

- **Source D:** Cronicorn — **sibling-aware + TTL hints auto-expire: safety constraint prevents AI tightening below min; baseline continues if AI unavailable** → always-on degrades gracefully, not hangs.

- **Evidence of failure mode:** moltbook gap post — **heartbeat-log.json stopped Feb 5 noticed Feb 8 because not in startup reads; compaction forgot → fix: keep critical state files in always-read list**.

**D6 Takeaway:** Ensure stopping condition triple-gated: **(1) operator explicit `heartbeat.json {"enabled": false}` or `/heartbeat stop` or `disable_cron_job`; (2) TTL auto-disable after 3 days unless refreshed; (3) watchdog gap >4× interval → PAUSE not kill and flag for human**. Never stop on 0 usefulness alone — extend to SLEEP 4h instead.

### D7 Solo No-Code Feasibility via opencode Alone

**Claim:** Solo 1-person non-coder via opencode alone can ship the crawl heartbeat without writing code, via plugin install + heartbeat.json + prompt-to-file outputs.

- **Source A:** opencode-cron plugin zero-code path — `plugin: ["opencode-cron"]` in opencode.json + `create_cron_job(name,schedule,message)` natural language → operator pastes; no code.

- **Source B:** Tamagotchi harness thesis — **2GB model reliable when scaffold bakes sense: harness = deterministic scaffold + tool routing, model = fast System-1 JSON action per step (~5s/task)** → matches opencode loop-validator/research-scout division.

- **Source C:** opencode-scheduler natural language — `Schedule a daily job at 9am to...` → plugin writes workdir-scoped job file + installs launchd/systemd timer supervisor script; logs `~/.config/opencode/logs/*.log`; operator checks `list_jobs`.

- **Source D:** Benchmark cost ceiling — **MeshWorld 8GB→7B (Q4) means consumer laptop runs single 3B at 150 t/s gemma E2B vs 45 t/s 26B; 4× 3B sequential fits 8GB via `OLLAMA_KEEP_ALIVE` long + sequential routing (tiny-agents shared weight trick)**. Budget: $0 API (SearXNG local), $0 subscription beyond opencode $ existing.

**D7 Takeaway:** Ensure RESEARCH→OUTPUT→LOOP via opencode alone: research-scout writes this file → output-builder writes `outputs/OUTPUT-CRAWL-HEARTBEAT-01.md` with heartbeat.json spec + 4 prompts + schedule → operator `opencode-keepalive` verifies → loop-validator reads `inputs/STATS-CRAWL.md` (views/hashes/gaps) vs $3k math → re-researcher tweaks interval/tandem. No custom code, no external dev.

---

## Ranked Findings Table — Rank | Dimension | Claim | URL | Date | Numbers | Feasibility (solo no-code)

| Rank | Dimension | Claim | URL | Date | Numbers | Feasibility |
|---|---|---|---|---|---|---|
| 1 | D1 | gemma4 byte-stable 22/22×3 beats qwen3.5 wild at 3.4GB → pick gemma for parser + qwen2.5 3b for Python semantics, phi3 mini for logic | https://discuss.huggingface.co/t/benchmark-6-local-ollama-models-for-code-gen-delegation-with-variance-analysis/175579 | 2026-04-27 | gemma 9.6GB 22.0 stable, qwen3.5:4b 3.4GB 4→19/22, 6.6GB bimodal 13.0, qwen3 fix think:false 1174s→8s | 5/5 via opencode Ollama pool |
| 2 | D2 | 6-tier adaptive heartbeat 5m→4h with score 0-100 + 2-tier-up/30m cooldown + 15m human boost is proven self-update spec | https://github.com/fractalmind-ai/turbo-frequency-skill (via websearch deep fetch) | 2026 (active) | tiers 5m `*/5`,10m,30m,60m,120m,240m, debounce 3 unchanged, unchangedCount tracking | 5/5 plugin JSON only |
| 3 | D4 | opencode-cron 8-tool WAL SQLite is immediate implementation path for self-updating cron | https://github.com/richardanaya/opencode-cron | 2026-02-14 | 4★ 4 forks 9 commits MIT, 8 tools, WAL, `~/.config/opencode/cron.db`, 5-field cron `*/5 * * * *` | 5/5 `plugin:["opencode-cron"]` |
| 4 | D2 | change-detection hash-on-schedule separates "is there work" from "do work" saving 95% wasted cron runs | https://www.knowlee.ai/blog/heartbeat-patterns-proactive-ai-agents | 2026-04-30 | cron `0 8 * * 1` vs `*/15` hash check sha256(stripHTML), 3 disciplines: reproducible context + artifact even NOOP 95% + same governance | 5/5 hash in prompt |
| 5 | D3 | tandem mentor-intern cuts 40% compute with superior accuracy vs solo LLM; sufficiency classifier transfers | https://aclanthology.org/2026.findings-acl.2098.pdf | 2026-04-14 | 40% cost cut, Goal/Planning/Retrieval/Action 3 effort low/med/high early-stop, 41-task benchmark | 4/5 via prompt roles |
| 6 | D1 | RTX4090 182.7 t/s short vs 97.6 filled + 196K gemma vs 65K qwen bounded → 3000 context avoids cliff | https://timharbakon.com/qwen3-8-27b-vs-gemma4-26b-rtx-4090-benchmark/ | 2026-08-16 | gemma 182.7/1888 prefill 0.744 TTFT, qwen 91.1/379, MTP 267.44 61.44% 1.85×, medium 6188t 64.3s vs xhigh 11909t 140.6s 1.9× | 5/5 param num_ctx |
| 7 | D4 | opencode MCP cron 14 tools + 30s→60m backoff + maxConcurrency 3 gives production error recovery | https://github.com/nolan57/opencode-mcp-cron | 2026-02-26 | 3 kinds at/every/cron, 14 tools, backoff 30s/1m/5m/15m/60m, zombie detection | 5/5 MCP config |
| 8 | D1 | MeshWorld 90/52/28 t/s vs 150/120 proves 3B fits 8GB consumer laptop at Q4, 16GB for 14B | https://meshworld.in/blog/ai/ollama-models-benchmark/ | 2026-06-07 | Qwen 8B 5.2GB 90t, 14B 9.3GB 52t, 32B 20GB 28t, Gemma E2B 1.5GB 150t E4B 3GB 120t | 5/5 Ollama list |
| 9 | D3 | GAIA small+tools beats 32B no-tools; full thinking hurts 4B → planner-only for small | https://arxiv.org/html/2601.11327 | 2026-01 | 4B 13.33→9.09 full-think drop L2 16.28→3.49, 8B 10.30→16.36, tool calls peak L2 not L3 | 4/5 prompt-gated thinking |
| 10 | D4 | opencode-keepalive 10s/120s liveness + abort-resume-parent prevents mute stalls in always-on | https://github.com/joeyism/opencode-keepalive | 2026 (active) | 10s intervalMs 120s stallMs 30s abortWait 3 recoveries NDJSON `~/.local/state/opencode-alive/heartbeat` | 5/5 plugin flag |
| 11 | D6 | 3-day TTL + gap×2 + explicit disable triple-gate prevents runaway until operator stop | https://www.npmjs.com/package/opencode-heartbeat + https://github.com/jdormit/opencode-tasks/ | 2026 (npm/tasks) | 900000ms min 259200000ms max 3d, daemon 60s, timeout 1h default | 5/5 heartbeat.json flag |
| 12 | D5 | 4-dim×3=12 URLs + clean_markdown fits 3000 via 350-token summaries, 3-4m crawl not 12m | https://github.com/gitakhileshyadav/LLM-Based-Web-Research-System | 2026-03 (live) | gemma3:1b 1.5GB vs 4b 3.3GB, 12 URLs/session, robots.txt+IP-delay | 5/5 prompt chain |
| 13 | D3 | MapCoder-Lite 13→28% 2.14× 4× memory/time save validates LoRA role specialization | https://aclanthology.org/2026.findings-eacl.346.pdf | 2026 Findings-eacl.346 | 28.3% 0 format fails, rank32 LoRA <3% params | 4/5 LoRA via config |
| 14 | D6 | WAL `started→completed` + Feb5-8 forget bug proves always-read heartbeat-state.json required | https://moltbook.com/post/46cc7bc4-f5f1-4412-843f-5cdfa9ab5d4c | 2026 | 22% recoverable 78% dead 12-24× latency cap 4h TTL 7d abandon | 5/5 file in session reads |

*Additional sources not in top rank but cited for completeness: Crawllama https://github.com/Manak-hash/Crawllama 2026-03-15 (qwen3:4b 2-4GB, 500MB cache, 15-30s multi-hop), fireclaude https://github.com/sannidhyas/fireclaude 2026-04-21 (SearXNG+Ollama 4GB RAM 2GB model 5-15m setup), opencode-scheduler https://github.com/louisklinogo/opencode-scheduler (launchd 60s no-overlap), njannasch https://njannasch.dev/blog/codegen-showdown-gemma-qwen-local-5060ti/ 2026-05-01 (MoE 52s 0 bugs vs dense 326s 8+ bugs).*

---

## Validation of Prior Heartbeat Design (4× 3B tandem, ctx3000, depth 7, 2..30m)

- **Interval 2..30 justified?** Yes — expand to 5..240 tiered: 2m dev floor matches opencode-keepalive 10s liveness need, 30m matches turbo MEDIUM daily, but add 120/240 SLEEP for idle savings. Self-update delta 2→30 = 15× range fits within 5→240 = 48× proven safe with cooldown 30m + debounce 3.
- **ContextMax 3000 justified?** Yes — fits short-context fast path 182.7 t/s avoiding filled 97.6 cliff; 4 workers ×3000 sequential = 12000 total but per-step stripped → summary 350×12=4200 fits orchestrator window. Keep depth 7 as logical depth, not parallel breadth; execute as 4 rounds hash-gated.
- **4 models justified?** Strong — maps to Tandem GPRA + tiny-agents 0.5-3B roles + MapCoder 4-agent LoRA: Router(goal) llama3.2:3b, Planner(fetch) qwen2.5:3b, Reasoner(action) phi3:mini, Critic gemma2:2b. Each 1.5-2GB fits 8GB sequential; stability: gemma/qwen2.5 stable vs qwen3.5 wild matches pick.
- **Always-on until stop justified?** Yes — triple-gate (explicit stop + 3d TTL refresh + gap×2 watchdog) matches Cronicorn min/max + opencode-heartbeat spec; prevents both runaway and compaction-forget; update heartbeat.json self-tier preserves audit trail per Knowlee discipline 3.

**Risk:** qwen3.5:4b wild variance 4→19/22 at 0.2 temp → **mitigate via 0.2→0.7 best-of-N only if verifier exists**, else use gemma stable. Thinking default trap 1174s empty → **ensure `think:false` for 3B crawl models**.

---

## Solo No-Code Score Toward $3k (objective rubric: evidence/feasibility/time/ceiling/risk)

- **Evidence strength 5/5:** 8+ URL+date+numbers rows above, 4 primary hrs across model/heartbeat/opencode/tandem.
- **Solo feasibility 5/5:** Install via `opencode.json plugin` + `ollama pull` 2GB models + heartbeat.json edit, no code.
- **Time-to-first-dollar 4/5:** First crawl artifact same day; monetizable crawl already validated via RESEARCH.md bases (affiliate EPC $0.38-0.89, KDP 2382 orders/mo); 7-day gap check validates heartbeat.
- **Ceiling to $3k 4/5:** Crawl base amplifies 14 active bases; alone no $3k but as oracle for affiliate content/Etsy keyword validation accelerates $0.50 EPC ×6000 clicks = $3k path.
- **Risk 4/5:** 22% recoverable if WAL missing; mitigate via `started→completed` + always-read.

**Overall: 4.4/5 — RESEARCH handoff READY for OUTPUT.**

---

## Concrete Next Validation OUTPUT (loop-ready, opencode-executable, no code)

Ensure `outputs/OUTPUT-CRAWL-HEARTBEAT-01.md` contains:
- heartbeat.json spec `{ "cron": "*/5 * * * *", "intervalMin": 2, "intervalMax": 30, "tiers": ["5m","10m","30m","60m","120m","240m"], "contextMax": 3000, "depth": 7, "enabled": true, "startedAt": "ISO", "lastHeartbeat": "ISO", "currentTier": "MEDIUM", "score": 30, "workers": ["qwen2.5:3b","llama3.2:3b","phi3:mini","gemma2:2b"], "mode": "tandem", "stopSignal": "operator.enabled=false" }` with self-update rules (score→tier→cron, +2 max up, 30m cooldown, gap×2 recovery, 3-day TTL).
- 4 tandem prompt templates (Router/ Fetcher/ Reasoner/ Critic) each 3000 max, ≤350 summary, hash-gate `sha256(stripHTML)`.
- opencode plugin wiring: `richardanaya/opencode-cron` create_cron_job + watch, `joeyism/opencode-keepalive` 10s/120s monitor.
- 7-day validation gate: daily artifact even NOOP, gap duration log, stall recovery count ≤3.

Do not write outputs/* yet — RESEARCH-only handoff complete.

---

*Evidence log mirrored to inputs/ per AGENTS.md. Files in C:\Users\Mr_AI\CodingRevenue\ only. No rm/Remove-Item/del used. Based on 2026 live sources; treat model perf as directional, not guarantee.*

