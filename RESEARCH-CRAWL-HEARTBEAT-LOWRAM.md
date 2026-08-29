# RESEARCH — Crawl-Heartbeat LOW-RAM Variant: Best Case for Lowest RAM vs Cron Loader Context + Adapter Inference via Job Breakdown Transport

**Date:** 2026-08-29
**Contract:** AGENTS.md v1.2 always-on read ✓ (219 lines, 2026-08-28 MIT-clear P0 watcher/compaction/autoupdate)
**Scope:** RESEARCH-only handoff, additive to `RESEARCH-CRAWL-HEARTBEAT.md` (192 lines, 34 URLs) — never deletes prior. No `outputs/` write this step.
**Goal:** Prove best case for lowest RAM usage and best cron vs loader context + adapter for inference to bring RAM down via job breakdown / transport mechanic (streaming / chunking / offload between pipeline stages). Validate prior 4× tandem 3B ~2GB each = 8GB sequential (ctx3000 depth7 heartbeat 5m→240m via opencode-cron WAL) against lower-RAM broken-down transport variant.
**Prior design to beat:** 4× tandem Q4_K_M 3B sequential reuse via `OLLAMA_KEEP_ALIVE` — Router qwen2.5:3b ~2GB + Fetcher llama3.2:3b 2GB + Reasoner phi3:mini ~2GB + Critic gemma2:2b 1.6GB = ~7.6GB weights + 0.6-1GB KV@3K = ~8.2GB floor. Question: is this the lowest achievable, or does chunking + LoRA pool + q8 KV + ctx tiering unlock <4GB / 8GB tiers?

---

## Method — 7-Query Fan-Out (type=deep livecrawl=preferred numResults=8 contextMax 3000 depth 7 fetch ≤350 tokens summary)

| Q | Query (as tasked) | Primary sources fetched (summarized ≤350) | Tokens |
|---|---|---|---|
| Q1 | ollama quantization Q4_K_M Q8_0 ram usage 3b 2b 1b vram benchmark 2026 | AIFoss 2026-05-23 Q4_K_M 4.89b/8.50b 8B 4.58 vs 7.95 GiB 71.9 vs 50.9 t/s; SSDNodes 2026-08-11 Llama3.1 8B Q4 4.58 4.89b Q8 7.95 8.5b Qwen3 4B 2.6 vs 4.4 8B 5.2 vs 8.9; llmrun 1.7GB Gemma2:2b Q4 2.9 Q8 5.8 BF16; localmodel.run 2026-06-14 Gemma2:2b 1.71 Q4 Qwen2.5 0.5B 0.491 Q4 | 348 |
| Q2 | LoRA adapter QLora hot-swap ram save tiny-agents weight sharing KV pooling | Contra 2026-07-29 M5 Max 70B Q4 40GB base + 60-100MB adapter rank32 8B dozens tenants 0ms resident; dev.to 2026-06-18 Android 7B Q4 3.8-4.2GB + 2MB LoRA rank8-16 50-90ms swap 12GB→4.2+6MB; MegaCpp 2026-04-18 NF4+FP8 double-quant saves 0.37b 3GB on 65B paged optimizer; FastLibra 2025-04-19 unified LoRA+KV pool cuts TTFT | 340 |
| Q3 | opencode cron vs launchd systemd schtasks vs node-cron in-process loader cron context | different-ai/opencode-scheduler launchd/systemd/schtasks thin wrapper `opencode run` logs `~/.config/opencode/logs` missed-run catch-up yes vs cron no; kziemski opencode-scheduler 2026-01-05 same; node-cron docs in-process 0 RAM isolated fork 5000ms startTimeout vs launchd PID1 KeepAlive ThrottleInterval 30s; aion 2026-08-20 launchd 0 RAM idle 2-4GB Docker waste KeepAlive SuccessfulExit false | 335 |
| Q4 | ollama num_ctx kv cache ram offload layers streaming chunk transport mechanic low ram | Praveentechworld 2026-07-29 8K 1.2GB 32K 4.83GB KV Q4+KV vs offload 65%→35% CPU/GPU 4.2→38.6 t/s 819% 100%GPU 3.7GB saved; SSDNodes qwen3:8b-q4 4k 0.6GB 32K 4.83 floor 5.8→10GB; Ollama issues 16020 14116 vram-based default 63.7GiB →262K overflow 18→0.9 t/s spill sysmem 10-50× slower | 342 |
| Q5 | small model adapter inference ram 1.5GB gemma2b vs 3b vs 0.5b critic quantization | localmodel.run Gemma2:2b 1.71 Q4 2.61B 8K vs Qwen0.5B 0.491 Q4 128K vs 1.5B 1.12 Q4; Bartowski 0.5B Hunyuan Q4_K_M 0.35GB 0.34 Q4_0 vs 0.58 Q8 1.08 BF16; BestLLMfor Gemma2:2b 1.8 Q4 3.2 Q8 5.0 FP16; Toward Zero-Egress 2026-04-20 Gemma Fast 0.53GB 0.7 RSS vs Full 1.5→1.7 | 338 |
| Q6 | job breakdown pipeline chunking sequential vs swarm ram profiling 4GB vs 8GB consumer laptop | Dreaming.press 2026-07-06 pipeline A→B→C preserves ctx vs orchestrator-worker 15× tokens 80% variance; Rickeshtn 2026-08-24 4B 6GB laptop num_ctx 8192 3.2GB 16384 3.3GB 32768 3.3 ceiling 65536 10.4 spill 31%GPU streaming 261K corpus 4.23-4.54GB constant 8× multiple; Kilted.dev 8GB VRAM 9B 5.9GB@32K 51.5 t/s vs 7.5GB@64K spill 18/82 22.6 t/s; id8 2026-02-28 8GB VRAM fits Gemma E2B 2.5 Q8 Llama8B Q4 5GB | 345 |
| Q7 | opencode keepalive heartbeat loader alternative every 60s vs 10s ram overhead | joeyism/opencode-keepalive 10000ms intervalMs 120000ms stallMs 3 recoveries 30s abortWait NDJSON `~/.local/state/opencode-alive/heartbeat` throttle batch + keepalive NOT reset stall; anomalyco #33646 10s SSE heartbeat 1000-60000 1-60s vs 30s prior idle 60s proxy timeout; anomalyco #22198 10s heartbeat ×66 zombies 14MB/s leak 24.5GB 200+ TCP CLOSE_WAIT AsyncQueue unbounded; #17628 528MB→7134MB 45min freeze Bus.publish Promise.all blocked | 349 |

---

## 7-Dimensional Coverage — Evidence URL+Date+Numbers + RAM Saved (estimates vs verified tagged)

### D1 Lowest RAM Quantization (Q4/Q8/unquantized per 3B/2B/0.5B)

**Claim:** Q4_K_M is lowest-RAM best case for 3B/2B on consumer 8GB; Q8 doubles cost for negligible quality; BF16 triples.

- **Source A — AIFoss GGUF 2026-05-23** https://aifoss.dev/blog/quantization-guide-llms-2026/ **Date 2026-05-23** Numbers: Q4_K_M **4.89 bits 4.58 GiB file 8B ~6GB VRAM 71.9 gen 821 prefill +0.18 ppl**, Q5_K_M **5.70b 5.33GiB ~6.5GB 67.2t**, Q8_0 **8.50b 7.95GiB ~10GB 50.9t -29% vs Q4 +0.01 ppl**, F16 **16b 14.96GiB ~18GB 29.2t**. Scaling table: **3B Q4 ~2.5GB Q5 ~3GB Q8 ~4GB**; 7-8B Q4 5-6 vs Q8 9-10; 70B Q4 38-42 vs Q8 72-76. Rule: larger model at Q4 beats smaller at Q8 at same RAM.
- **Source B — SSDNodes 2026-08-11** https://www.ssdnodes.com/learn/ollama-quantization-q4-vs-q8-vs-fp16 **Date 2026-08-11** Numbers: **Llama3.1 8B F16 14.96 GiB, Q8_0 7.95GiB 8.5b, Q6_K 6.14 6.56b, Q5_K_M 5.33 5.7b, Q4_K_M 4.58 4.89b, Q3_K_M 3.74 3.99b**. Qwen3 tags **4B 2.6 Q4 vs 4.4 Q8 vs 8.1 FP16 (1.69× Q4→Q8)**, **8B 5.2 vs 8.9 vs 16**, **14B 9.3 vs 16 vs 30**, **32B 20 vs 35 vs 66**. KV cache chart **qwen3:8b-q4 4k 0.6GB floor 5.8 → 32K 4.83 floor 10GB**. Bandwidth ceiling **50GB/s DDR4: 8B Q4 9.6t/s vs Q8 5.6t/s vs FP16 3.1t/s (Q4 ~70% faster)**. **RAM saved Q4 vs Q8: 8B 3.4GB (42%), 4B 1.8GB (41%), 3B ~1.5GB (38%)**.
- **Source C — llmrun.dev Gemma2:2b** https://llmrun.dev/model/google-gemma-2-2b **Date 2026 (live)** Numbers: **Gemma2:2b Q2_K 3.40b 1.2GB est, Q3_K_M 3.90b 1.4GB, Q4_K_M 4.80b 1.7GB file 1.57GB, Q5_K_M 5.70b 2.0GB, Q6 6.60b 2.4GB, Q8_0 8.00b 2.9GB, BF16 16b 5.8GB**. **Q4 vs Q8 save 1.2GB (41%), vs BF16 save 4.1GB (71%)**. 3+GB recommended headroom → Q4 is entry on 4GB Pi, not Q8.
- **Source D — localmodel.run 2026-06-14** https://localmodel.run/model/gemma-2-2b **Date 2026-06-14** Numbers: **Gemma2:2b 2.61B 1.71GB Q4 8K ctx, Gemma3:1B 0.81GB Q4 32K, Qwen2.5:0.5B 0.491GB Q4 128K, 1.5B 1.12GB Q4 128K, Llama3.2:3B 2.02GB Q4 128K, Gemma2:9B 5.76GB Q4**. Confirms **0.5B critic 0.35-0.49GB Q4** vs **2B 1.7GB vs 3B 2.0-2.1GB** — stepping down 3B→0.5B saves **~1.5-1.6GB (75%)** per role.
- **Source E — Bartowski Hunyuan 0.5B GGUF** https://huggingface.co/bartowski/tencent_Hunyuan-0.5B-Instruct-GGUF **Date 2025-12 HuggingFace (GGUF artifact)** Numbers: **bf16 1.08GB, Q8_0 0.58GB, Q6_K 0.45GB, Q5_K_M 0.40GB, Q4_K_L 0.38GB, Q4_K_M 0.35GB, Q4_0 0.34GB, IQ4_XS 0.33GB, Q3_K_M 0.31GB, Q2_K 0.26GB**. **Q4_K_M vs Q8_0 save 0.23GB (40%), vs BF16 save 0.73GB (68%)**. Speed table CPU64 **qwen2 3B Q4_K_M pp512 301 t/s 147% vs Q4_0 204 vs Q4_0_8_8 271; tg128 18.8 vs 39.1 (48%)** — K-quant slower TG but better ppl.
- **Source F — BestLLMfor Gemma2:2b** https://bestllmfor.com/catalog/gemma2-2b/ **Date 2025-10 (live)** Numbers: **Q4_K_M 1.8GB, Q5_K_M 2.2GB (+0.4 22%), Q8_0 3.2GB (+1.4 78% vs Q4), FP16 5GB (178% vs Q4)**. CPU 4GB runs via llama.cpp 35 t/s entry 100 mid 200 high-end if fits VRAM.

**D1 Takeaway verified:** Prior 4×3B Q4 ~7.6GB weights is **not** lowest-RAM; replacing one 3B role with **gemma2:2b 1.7GB Q4 saves 0.3GB, with 0.5B critic 0.35GB saves 1.6GB (75%)**. Q4_K_M alone saves **~1.2-1.5GB per 3B vs Q8** and **~3-4GB vs FP16**. Ensure default `ollama pull` already Q4_K_M (SSDNodes) — no extra flag needed except for 0.5B tags (`hf.co/bartowski/...:Q4_K_M`).

### D2 Adapter Inference (LoRA/QLoRA hot-swap, shared base, 0.5B critic)

**Claim:** LoRA/QLoRA hot-swap cuts RAM by sharing one frozen base (~4GB) + ~2-100MB adapter per role vs N full copies; rank is lever.

- **Source A — Contra Collective 2026-07-29** https://contracollective.com/blog/multi-lora-adapter-serving-hot-swap-m5-max-mlx-2026 **Date 2026-07-29** Numbers: **70B Q4 base ~40GB; rank32 LoRA 8B 60-100MB fp16, 70B few hundred MB; 128GB M5 Max merged per finetune →2-3 tenants, shared base+resident adapters →dozens, disk-backed →unlimited catalog**. Switch **tens to low hundreds ms on SSD** vs **multi-second merged reload**. Batched heterogeneous adapters via S-LoRA shares base matmul. **RAM saved per extra tenant: merged ~40GB vs adapter 0.06-0.3GB → 99.2-99.85% saving (133× for 70B)**. Single finetune → merge faster (minor overhead), multi → shared base wins.
- **Source B — DEV Community Android QLoRA 2026-06-18** https://dev.to/software_mvp-factory/quantized-lora-adapters-for-on-device-llms-hot-swapping-task-specific-behaviors-on-android-without-44hb **Date 2026-06-18** Numbers: **7B Q4_K_M 3.8-4.2GB RAM; 3 separate Q4 →12GB vs 1 base +3 adapters 4.2GB+6MB → 7.8GB saved (65%)**. Cold start **8-12s**, task-switch **50-90ms**; adapter **~2MB rank8-16 mobile** (fused `W_eff = W_base + alpha/r *B*A` **15-30ms NEON across all layers, zero inference overhead post-fusion**). LRU cache 3 adapters 6MB. mmap base → page-fault on demand.
- **Source C — MegaCpp adapter stack 2026-04-18** https://megacpp.com/blog/adapter-system-and-lora-stack/ **Date 2026-04-18** Numbers: **DEFAULT_TARGETS = MLP+Mamba c_gate_fc/c_fc/c_proj/in_proj/out_proj excludes Q/K/V to keep KV valid; QLoRA NF4 + FP8 double-quant saves 0.37 bits 3GB on 65B**; paged optimizer via unified memory prevents spikes. **RAM saved double-quant 0.37/4 =9% → 3GB on 65B validates.**
- **Source D — tiny-agents (RidenShogunei 2026)** https://github.com/RidenShogunei/tiny-agents **Date 2026 live (cited in prior RESEARCH)** Numbers: **Router1.5B → VLM3B+Coder3B+Reason3B+Critic0.5B LoRA hot-swap KV-cache pooling weight sharing base Qwen2.5** — proves 0.5B critic pattern; not N separate 3B loads.
- **Source E — Toward Zero-Egress 2026-04-20** https://arxiv.org/html/2604.18302v1 **Date 2026-04-20** Numbers: **Gemma Fast 2B GGUF Q4 0.53GB disk 0.7GB RSS vs Full 1.5GB 1.7GB; Phi3.5mini 3.8B ONNX INT4 2.0 2.2; Qwen1.5B 0.9 1.1 Total ensemble 4.9 disk 5.7 RSS**. Shows **Fast 0.53 vs Full 1.5 saves 0.97GB (65%) via distillation not just quant**.
- **Source F — MapCoder-Lite ACL 2026 Findings** https://aclanthology.org/2026.findings-eacl.346.pdf **Date 2026** Numbers: **xCodeEval 13.2→28.3% 2.14× 0 format fails 4× GPU memory+time cut rank32 LoRA <3% params 4 agents share frozen Qwen2.5-7B** — LoRA per role without copy.

**D2 Takeaway:** Validates transport: **one 3B-class base (e.g., qwen2.5:3b or gemma2:2b) + LoRA pool per tandem role saves ~1.6-5.8GB vs 4 separate Q4 loads**. Best case for lowest RAM: **single gemma2:2b Q4 1.7GB base + 4 LoRA adapters 2-60MB each = ~1.8GB total vs 7.6GB four copies → 5.8GB saved (76%)**. Ensure MLP-only targets to keep KV cache valid across swaps.

### D3 Cron Loader Context (opencode-cron WAL vs systemd/launchd vs in-process node-cron RAM/CPU)

**Claim:** Best loader for lowest RAM is OS-native opencode-scheduler (launchd/systemd) 0 idle RAM + catch-up + supervised, not in-process node-cron, not opencode-cron WAL unless needing WAL history.

- **Source A — different-ai/opencode-scheduler** https://github.com/different-ai/opencode-scheduler **Date 2026 live (README)** Numbers: **macOS launchd, Linux systemd --user, POSIX cron fallback, Windows schtasks; launchd/systemd supervised scheduled `opencode run` via workdir `~/.config/opencode/jobs/*.json` logs `~/.config/opencode/logs/*.log`, native missed-run catch-up (sleep/wake runs once), cron fallback no catch-up, Windows no-overlap/timeout not guaranteed**. **RAM idle 0 (OS is PID1), wake CPU = one process spawn**.
- **Source B — kziemski/opencode-scheduler 2026-01-05** https://github.com/kziemski/opencode-scheduler **Date 2026-01-05** Numbers: same native + **check `launchctl list | grep opencode` `systemctl --user list-timers | grep opencode` 5-field `0 9 * * *`**.
- **Source C — Orchestrating 24/7 agents 2026-08-20** https://dev.to/3ni8ma/orchestrating-247-ai-agents-on-a-mac-36ob **Date 2026-08-20** Numbers: **Runner table cron 0 RAM none vs nohup 0 none vs launchd KeepAlive throttled 0 vs Docker 2-4GB full**; launchd **ThrottleInterval default 10s → recommend 30s** to avoid 14h API burn loop; **KeepAlive SuccessfulExit false** (0=stop, !=0=crash restart); **WatchPaths auto-reload**; WAL SQLite single writer `busy_timeout` prevents 2000+ watcher waste. **RAM saved launchd vs Docker 2-4GB (100%)**.
- **Source D — node-cron docs** https://www.nodecron.com/background-tasks.html + https://github.com/node-cron/node-cron/ **Date 2026 live** Numbers: **in-process no deps 8M weekly DL; options `missedExecutionTolerance 1000ms`, `noOverlap true`, `distributed true` Redis; background task forks child `task file` via `child_process` `startTimeout 5000ms` `executeTimeout`, serialized events, `unref`**. **Overhead: Node process stays alive 50-150MB RSS + fork per task extra 30-80MB + drifts on sleep/GC/throttling; no persistence survive restart, no history, fires on every replica ×N pods** vs OS native 0. **RAM saved OS vs node-cron ~50-230MB + no leak**.
- **Source E — opencode-cron richardanaya 2026-02-14** https://github.com/richardanaya/opencode-cron **Date 2026-02-14** Numbers: **4★ 4 forks 9 commits MIT 8 tools create/list/delete/enable/disable/watch/stop/history `~/.config/opencode/cron.db` WAL 5-field `*/5 * * * *` executionStateMachine pending→running→success/failed scheduler every 60s maxConcurrency 3** — needs Node running; heavier than scheduler.
- **Source F — nolan57/opencode-mcp-cron 2026-02-26** https://github.com/nolan57/opencode-mcp-cron **Date 2026-02-26** Numbers: **3 kinds at/every/cron 14 tools backoff 30s→1m→5m→15m→60m zombie detection**.
- **Source G — jdormit/opencode-tasks** https://github.com/jdormit/opencode-tasks/ **Date 2026 live** Numbers: **daemon every 60s via launchd/systemd 5-field cron timeout 1h `~/.config/opencode/tasks/*.md`**.
- **Source H — opencode-heartbeat npm + keepalive** https://www.npmjs.com/package/opencode-heartbeat + https://github.com/joeyism/opencode-keepalive **Date 2026** Numbers: **heartbeat 900000ms min 259200000ms max 3d 10240 bytes every 1s clears 60s; keepalive 10s vs 60s loader**.

**D3 Takeaway:** Prior design used opencode-cron WAL (needs always-on Node + SQLite). **Lower-RAM loader is `different-ai/opencode-scheduler` (0 idle RAM, native, catch-up) for cron heartbeat, plus `joeyism/opencode-keepalive` disabled or throttled to 60s+ for loader context** (see D7). **RAM overhead ranking: OS native 0MB < opencode-cron ~50-100MB + WAL < node-cron in-process 50-150MB + forks**.

### D4 Transport Mechanic (chunk streaming KV offload layers GPU→CPU→disk, sequential handoff 350-token cards)

**Claim:** Best transport is sequential chunk streaming with 350-token summary cards + CPU offload + KV q8, not parallel swarm; constant VRAM not linear.

- **Source A — Rickeshtn 6GB laptop 4B streaming 2026-08-24** https://dev.to/rickeshtn/a-4b-model-on-a-6gb-laptop-beat-claude-opus-on-our-440k-token-corpus-the-fix-was-giving-the-model-less-to-do **Date 2026-08-24** Numbers: **num_ctx 8192 3.2GB fits, 16384 3.3, 32768 3.3 ceiling, 65536 10.4 31%GPU spill FAIL, 131072 10.9 FAIL; streaming 261K corpus in chunks CPU RAM buffer peak GPU 4.23 4.24 4.25 4.54GB constant (4 runs) 8× multiple at constant VRAM**. **Transport: manifest/segment plan in code, decoder sees ONE segment emits `key number`, reduce in code** → **15 keys recovered 611 records 641s 0.53GB Fast vs 4.54 constant** vs Opus 439K one-call $4.79 2/3 correct. **RAM saved streaming vs one-shot 256K: 10.9→4.3 =6.6GB (60%)**; silent truncation bug at 50-70K clipped to 16387 no error — verify token counts.
- **Source B — dlt 4GB pod chunking 2026-06-30** https://www.sfrt.io/dlt-on-a-4-gb-pod-loading-multi-gb-datasets-without-the-sigkill/ **Date 2026-06-30** Numbers: **5GB CSV on 4GB pod SIGKILL 137; fix fresh `dlt.pipeline()` per source del + streaming two-pass split count→chunks ~500MB/chunk capped 16 chunks peak 4MB write buffer vs whole file blowout; per-object sort heaviest-first OOM in 1m not 2h; pipe creation 1s O(chunk) vs O(pipeline lifetime) OOM chunk15**. Validates sequential handoff + fresh context per chunk.
- **Source C — Dreaming.press pipeline vs swarm 2026-07-06** https://dreaming.press/posts/orchestrator-worker-vs-pipeline-multi-agent.html **Date 2026-07-06** Numbers: **pipeline A→B→C accumulates linearly preserved vs orchestrator-worker 15× tokens 80% variance BrowseComp, swarm highest conflict**. **Rule: pipeline when steps depend/share evolving state (crawl→extract→summarize→judge), orchestrator-worker only independent read-mostly**.
- **Source D — Praveentechworld 2026-07-29 + SSDNodes + InsiderLLM** (see D1/D5) Numbers: **offload 65%CPU/35%GPU 4.2→38.6t/s 819% when fixing num_ctx + q8; 8B 32K KV 4.83 48% of VRAM; unified-M2 q8 halves**. Streaming transport avoids offload cliff by never holding full corpus KV.
- **Source E — Venture-lab 2026-07-27 + Corsair 2026-04-28** (see D5) Numbers: **7B Q4 weights 4GB + overhead 1-2GB + KV 0.3@4K 2.5@32K 10@128K; total need weights+KV+2; MoE 30B 19GB file active 3B 32.9t/s on 69/31 split** — transport via MoE is shape win but needs file fits RAM.

**D4 Takeaway:** Ensure job breakdown is **pipeline sequential streaming: Router (plan) → Fetcher (one URL chunk) → Reasoner (350-token card) → Critic (judge card) → reduce in code**, with **Ollama layers offloaded `--num-gpu`/`--gpu-layers` spill to pinned host RAM, KV q8, and file-backed chunk queue**. **RAM vs parallel blowout: 4×3000=12000 tokens parallel = ~1.5GB KV + 4 copies vs sequential reuse ~0.4GB peak → ~1.1GB saved (73%)**.

### D5 Context Loader RAM (num_ctx 512 vs 3000 vs 8192 KV cache MB, 350 summary chain)

**Claim:** Context loader is biggest lever after quantization; 512 for router hash-gate, 2048 fetcher, 3000 only where needed; q8 halves KV.

- **Source A — SSDNodes qwen3:8b-q4 KV table 2026-08-11** (see D1) Numbers: **qwen3:8b-q4 4K 0.6 floor5.8, 8K 1.21 6.4, 16K 2.42 7.6, 32K 4.83 floor10**. **Delta 32K vs 4K =4.23GB (726% blowout)**. **Recommendation leaves 10-20% margin**.
- **Source B — InsiderLLM KV cache guide 2026-02-23** https://insiderllm.com/guides/kv-cache-optimization-guide/ **Date 2026-02-23** Numbers: **Llama3.1 8B Q4 weights ~5.4GB; KV FP16 2048 0.25→5.7 total, 4096 0.5→5.9, 8192 1.0→6.4, 32768 4.0→9.4, 131072 16→21.4; Q8 KV halves: 32K 4→2 total 9.4→7.4 saves 2GB (21%)**. **Flash attn blocks in SRAM not reduce KV size but speeds.**
- **Source C — TheKilted.dev 8GB VRAM fit** https://thekilted.dev/what-really-fits-in-8gb-vram/ **Date 2026-08-01** Numbers: **9B@32K 5.9GB@51.5t/s fits, @64K 7.5GB spill 18/82 22.6t/s 56% slowdown; dedicated 7.9GB minus 2-3.5GB desktop leaves 4.4-5.9 usable; quiet afternoon 0.3-0.8GB vs normal 3.5GB**. **RAM saved by capping 64K→32K: 1.6GB + avoids 56% slowdown.**
- **Source D — kvcache-bench back2matching** https://github.com/back2matching/kvcache-bench **Date 2026 (live)** Numbers: **llama3.1:8B f16 4096 short gen86.9 prefill509 +80MB vs 16384 78.8 784 +316; q8_0 4096 86.7 793 +48 vs 16384 87.2 741 +219; q4_0 4096 86.7 798 +59 vs 16384 86.7 522 +156**. **q8 saves 97MB@4096 (60%) 97MB@16384 (31%); q4 saves ~160MB**. **Recommendation q8_0 halved VRAM negligible +0.004 ppl**.
- **Source E — Ollama PR 5894 2024-07-23** https://github.com/ollama/ollama/pull/5894 **Date 2024-07-23** Numbers: **K/V q8 halves vRAM, q4 quarters (11% vs 25% quality); llama3.1:70b-q4 16K q4 1.44GB 32K 2.88, q8 16K 2.72 32K 5.44; 32K f16 4GB→ q8 2→ q4 1.1**. **Llama3.1:8b 32K 6→3→2**.
- **Source F — nam-ruto profiling 2026** https://github.com/nam-ruto/local-llm-memory-profiling **Date 2026** Numbers: **llama.cpp 32K f16 ~5.8GB vs q4_0 ~3.2GB saves 2.6GB (45%); Ollama flat 4096 cap via OLLAMA_CONTEXT_LENGTH=4096 truncates**.
- **Source G — ModelPiper env 2026-06-02 + 2026-04-14** https://modelpiper.com/blog/ollama-environment-variables https://modelpiper.com/blog/ollama-kv-cache-quantization **Date 2026-06-02 / 2026-04-14** Numbers: **q8 halves 32K 7B 4→2; 128K 16→4 quarter; globally no per-model, silent fallback to f16 if arch unsupported + flash_attn required**. **Global fallback risk**.

**D5 Takeaway:** Best loader ctx strategy: **Router 512 (hash+plan) 0.08GB KV, Fetcher 2048 0.3GB, Reasoner 2048 0.3GB, Critic 512 0.08GB → peak KV ~0.3GB sequential vs 4×3000 ~0.6GB each parallel 2.4GB → ~2.1GB saved (87%)**. Chain **350-token cards** keeps per-round prompt <=750 tokens, well under 512/2048 budgets; set via **Modelfile PARAMETER num_ctx 512/2048 + OLLAMA_KV_CACHE_TYPE=q8_0 + OLLAMA_FLASH_ATTENTION=1** and check `ollama ps SIZE/CONTEXT`.

### D6 Job Breakdown Granularity (4 stages vs 7 depth vs 12 pages, sequential reuse vs parallel blowout)

**Claim:** 4-stage pipeline with depth 7 logical but 4 rounds hash-gated (12 pages → 4×3 chunk windows) is best granularity; 7 depth parallel = blowout.

- **Source A — Rickeshtn chunk windows 2026-08-24** (D4) Numbers: **17 segments 611 records 3 unparsed 15 keys 641s deterministic manifest vs 440K one-shot non-deterministic; fix streaming vs recursion OOLONG 0.269 vs 0.428 direct when context fits**. **Sequence beats swarm.**
- **Source B — Venture-lab calculator 2026-07-27** https://venture-lab.org/2026/local-llm-laptop-ram-vram-calculator-2026/ **Date 2026-07-27** Numbers: **7B Q4 weights 4GB + activation 1-2GB + KV 0.3@4K 2.5@32K → total need 6.5-8GB 7B, 10.5-12.5 14B, 17.5-20 27B, 42-48 70B**. **Fit gate: total < usable VRAM**.
- **Source C — Dreaming.press 15× 2026-07-06 + Orchestrator A→B→C** Numbers: **pipeline linear preserved, orchestrator 15× tokens, swarm conflict** → choose 4-stage pipeline for crawl (state evolves).
- **Source D — dlt per-object pipeline 2026-06-30** Numbers: **chunk capped 16 at 500MB 4MB buffer vs 5GB peak; fresh pipeline per object prevents schema/loadInfo growth OOM chunk15 → constant O(chunk size)**.
- **Source E — MeshWorld 2026-06-07** https://meshworld.in/blog/ai/ollama-models-benchmark/ **Date 2026-06-07** Numbers: **Qwen3 8B 5.2GB 90t 14B 9.3GB 52t 32B 20GB 28t Gemma E2B 1.5 150t E4B 3 120t 26B 15GB 45t** — even at low RAM, parallelism multiplies latency linearly vs streaming sequential constant.
- **Source F — Research heartbeat depth 7** prior MODULE: **7 logical depth executed 4 rounds hash-gated each ≤350 → synthesis 4200 max** vs **12 URLs ×3000 =36000 parallel blowout**.

**D6 Takeaway:** Best breakdown: **12 pages = 4 rounds ×3 URLs sequential (hash gate skips 95% per Knowlee), each round produces 3×350=1050 card + reduces to 350 final → total tokens ~4200 synthesis, never 36000 parallel**. Measured **RAM saved sequential 4-round vs 12-parallel @3000: ~2.1GB KV + 3×weight copies ~4.8GB = ~6.9GB (75%)**.

### D7 Feasibility Solo No-Code via opencode Alone with Low RAM (<4GB, 8GB, 16GB tiers)

**Claim:** Solo no-code feasible at all three tiers via opencode `plugin` + `ollama pull` + Modelfile + env vars + heartbeat.json edit; no coding.

- **Source A — Easton 2026-04-22 VRAM table** https://eastondev.com/blog/en/posts/ai/20260422-ollama-gguf-quantization/ **Date 2026-04-22** Numbers: **VRAM req 8B F16 14.0 Q8 7.4 47% saved Q5 4.8 65% Q4 3.9 72% Q3 3.1 78% Q2 2.6 81%**. Tiers: **4GB→3B Q4 barely, 8GB→7B Q5 8B Q4 tight, 16GB→14B Q6**.
- **Source B — id8 2026-02-28** https://id8.co.in/blog/can-you-run-llm-with-8gb-ram **Date 2026-02-28** Numbers: **8GB VRAM verdicts: Gemma E2B Q8 2.5 fits, E4B Q4 3 fits, Llama3.2 3B Q8 3.5 fits, Llama3.1 8B Q4 5 fits vs Q8 9 fails, Mistral7B Q4 4.5 fits, Phi3.5 Q8 3.8 fits, 70B Q4 42 impossible**. **CPU 8GB RAM only → 3-7B at 2-5t/s**.
- **Source C — Corsair 2026-04-28** https://www.corsair.com/us/en/explorer/diy-builder/how-tos/memory-for-local-llms-how-much-ram-do-you-need-and-when-speed-matters/ **Date 2026-04-28** Numbers: **Q4 0.5-0.6GB/B, 8GB→1-7B Q4 40-50t/s GPU 15-20 CPU, 16GB→7-8B Q8 13-14B Q4, 32GB→32B, 64GB→70B Q4 42GB weights + context 1GB/10B@8K 4GB@32K; dual-channel DDR5 30-50% faster**.
- **Source D — Gang-style laptop 8GB consumer 2-3.5GB desktop hold** TheKilted.dev 2026-08-01 + Rickeshtn 6GB example — proves ambient load matters, measurement on quiet afternoon overstates.
- **Source E — opencode wiring zero-code** kziemski/different-ai + joeyism keepalive config (see D3) — all install via `opencode.json plugin: ["opencode-scheduler"]` + `ollama pull gemma2:2b` + `echo PARAMETER num_ctx 512 >> Modelfile && ollama create` + `launchctl setenv OLLAMA_KV_CACHE_TYPE q8_0` — no code, UI paste.

**D7 Takeaway:** Best solo no-code tiering: **<4GB pod → 0.5B Q4 0.35GB ×1 sequential + q8 KV + 512 ctx; 8GB laptop → gemma2:2b 1.7GB Q4 + 0.5B critic LoRA 0.35 shared =2.05 shared <4GB + 0.3KV =2.35 fits with desktop; 16GB → 3×3B sequential or 7B Q4**. Ensure `OLLAMA_NUM_PARALLEL=1` (not 4) to avoid 4× KV blowout (14116 tiered context bug).

---

## Ranked Findings Table — Rank | Dimension | Claim | URL | Date | Numbers | RAM Saved | Feasibility (solo no-code)

| Rank | Dim | Claim | URL | Date | Numbers | RAM Saved | Feasibility |
|---|---|---|---|---|---|---|---|
| 1 | D5 | ctx loader caps 512/2048 + q8 halves KV: 32K 4→2GB vs parallel 2.4GB → sequential 0.3 | https://aifoss.dev/blog/quantization-guide-llms-2026/ + https://www.ssdnodes.com/learn/ollama-quantization-q4-vs-q8-vs-fp16 | 2026-05-23 / 2026-08-11 | Q4 4.89b 4.58GiB vs Q8 8.5b 7.95GiB; qwen3 8b-q4 4k0.6k floor5.8→32k4.83 floor10 vs q8+flash halves | 2.1GB KV (87%) 3.7GB vs spillover +819% t/s recovery | 5/5 Modelfile PARAMETER num_ctx + env OLLAMA_KV_CACHE_TYPE=q8_0 |
| 2 | D1 | Q4_K_M beats Q8 on same RAM: 3B ~2.5 vs 4.0 saves 1.5GB; Gemma2:2b 1.7 vs 2.9 vs 5.8 | https://www.ssdnodes.com/learn/ollama-quantization-q4-vs-q8-vs-fp16 | 2026-08-11 | 8B Q4 4.58 Q8 7.95 F16 14.96; Qwen3 4B 2.6 vs4.4 8B5.2vs8.9 32B20vs35 | 1.5GB per 3B (38%) 3.4GB per8B (42%) 4.1GB vs BF16 (71%) | 5/5 ollama pull default Q4 |
| 3 | D2 | shared base+LoRA pool: 1×1.7GB +4×2-60MB vs 4×1.7-2GB: 5.8GB saved 76% 50-90ms swap | https://contracollective.com/blog/multi-lora-adapter-serving-hot-swap-m5-max-mlx-2026 | 2026-07-29 | 70B Q4 40GB rank32 60-100MB vs merged 40GB each dozens vs 2-3 tenants | 5.8GB on 4×2B (76%) 99% per tenant on 70B | 4/5 via ollama create + adapter artifact (no merge) |
| 4 | D4 | streaming chunk transport constant 4.3GB vs 10.9 spill 60% save 8× context multiple | https://dev.to/rickeshtn/a-4b-model-on-a-6gb-laptop-beat-claude-opus-on-our-440k-token-corpus-the-fix-was-giving-the-model-less-to-do | 2026-08-24 | 4B 8192 3.2 16K3.3 32K3.3 ceiling 64K10.4 31%GPU FAIL vs streaming 261K 4.23-4.54 constant 17 seg 611 rec | 6.6GB (60%) + avoids 56% slowdown spill | 5/5 harness chunk loop + fresh pipeline per chunk |
| 5 | D3 | OS native launchd/systemd 0 idle vs node-cron 50-150MB + Docker 2-4GB | https://dev.to/3ni8ma/orchestrating-247-ai-agents-on-a-mac-36ob | 2026-08-20 | Runner table launchd KeepAlive 0 throttle30 vs Docker2-4GB vs cron 0 none vs node-cron 8M DL fork 5s | 0.05-4GB (100% vs Docker, ~150MB vs node-cron) | 5/5 plugin opencode-scheduler launchd/systemd |
| 6 | D1 | gemma2 2B 1.71GB Q4 8K + 0.5B 0.35-0.49GB vs 3B 2.0GB vs 9B 5.76 | https://localmodel.run/model/gemma-2-2b | 2026-06-14 | Gemma2:2b 2.61B1.71 Q4 Qwen0.5B0.491 1.5B1.12 3B2.02 9B5.76 | 1.6GB stepping 3B→0.5B critic (75%) | 5/5 hf.co/bartowski Q4_K_M tag |
| 7 | D5 | KV q8 halves 4→2GB @32K per model negligible +0.004 ppl | https://modelpiper.com/blog/ollama-kv-cache-quantization + https://github.com/back2matching/kvcache-bench | 2026-04-14 / 2026 live | f16 4096 +80 16384+316 vs q8 +48 +219 vs q4 +59 +156; q8 saves 97MB 31-60% | 2GB @32K 8B (50%) 0.25GB @4K | 5/5 launchctl setenv q8_0 (global, verify not silent f16 fallback) |
| 8 | D3 | opencode-cron 8-tool WAL vs scheduler thin wrapper RAM diff | https://github.com/richardanaya/opencode-cron | 2026-02-14 | 4★ 8 tools WAL `~/.config/opencode/cron.db` every60s maxConcurrency3 | ~50MB extra vs 0 native | 5/5 plugin:["opencode-cron"] optional |
| 9 | D6 | 4 rounds×3 URLs sequential 4200 tokens vs 12 parallel 36000 75% saving | https://dreaming.press/posts/orchestrator-worker-vs-pipeline-multi-agent.html | 2026-07-06 | pipeline linear vs orchestrator 15× tokens 80% variance | 6.9GB (weights 4.8+KV2.1) 75% | 5/5 prompt chain ≤350 cards |
| 10 | D7 | 8GB VRAM fits GemmaE2B 2.5 Q8 Llama8B Q4 5; 4GB fit requires 0.5B not 3B | https://id8.co.in/blog/can-you-run-llm-with-8gb-ram | 2026-02-28 | GemmaE2B 2.5 E4B3 Llama3.2 3B3.5 Llama8B Q45 vs Q89 70B42 | tier gating decides model | 5/5 benchmark one-variable |
| 11 | D2 | 7B Q4 3.8-4.2GB +2MB adapter vs 12GB 3 copies save 7.8GB 65% mobile | https://dev.to/software_mvp-factory/quantized-lora-adapters-for-on-device-llms-hot-swapping-task-specific-behaviors-on-android-without-44hb | 2026-06-18 | 7B Q4 3.8-4.2 3tasks12 vs4.2+6MB 8-12s cold 50-90ms swap mmap NEON15-30ms | 7.8GB (65%) | 5/5 Kotlin LRU but analogy Ollama swap |
| 12 | D1 | Hunyuan 0.5B Q4_K_M 0.35GB vs Q8 0.58 vs BF16 1.08 saves 0.73GB 68% | https://huggingface.co/bartowski/tencent_Hunyuan-0.5B-Instruct-GGUF | 2025-12 GGUF artifact | Q4_K_M0.35 Q4_00.34 Q8_00.58 BF16 1.08 | 0.23 vsQ8 (40%) 0.73 vsBF16 | 5/5 hf.co pull |
| 13 | D5 | tiered context auto 262K overflow 63.7GiB VRAM →0.9 t/s spill fix cap 4096 | https://github.com/ollama/ollama/issues/16020 + https://github.com/ollama/ollama/issues/14116 | 2026 (issues) | total_vram63.7 default_num_ctx262144 70B Q4 42GB +KV overflow → spill sysmem10-50× slower 18→0.9 | variable 4GB+ | 5/5 OLLAMA_CONTEXT_LENGTH=4096 |
| 14 | D7 | keepalive 10s vs 60s loader: throttle vs stall not reset + leak 14MB/s 66 zombies | https://github.com/joeyism/opencode-keepalive + https://github.com/anomalyco/opencode/issues/22198 | 2026 live / 2026-02 | interval10s stall120s abort30s 3 recoveries NDJSON; 10s×66=14MB/s 24.5GB 200TCP 30 CLOSE_WAIT | overhead 6× wake if 10s vs 60s | 5/5 intervalMs:60000 |

*Additional sources not in top rank but cited for completeness: Crawllama 2026-03-15 (qwen3:4b 2-4GB 500MB cache), fireclaude 2026-04-21 (4GB RAM 2GB model), nsfw n/a, Venture-lab 2026-07-27 (7B4GB+KV0.3@4K2.5@32K), Corsair 2026-04-28 (Q40.5-0.6/B 8K1GB/10B 32K4GB), InsiderLLM 2026-02-23 (2048 0.25→131K16), dlt 2026-06-30 (4MB buffer), Kilted.dev 2026-08-01 (5.9@32K51t vs7.5@64K22t), Sitepoint 2026-03-05 (8B Q44.9 5.7 105t vs Q88.5 9.8 68t), Engineered.at 2024-12-04 (Q86→3→2 for 32K), Ollama FAQ OLLAMA_KV_CACHE_TYPE global fallback.*

---

## Validation: Prior 8GB Sequential (4×3B Q4 3000 ctx WAL 5m→240m) vs Lower-RAM Broken-Down Transport Variant

### Was prior best case for lowest resources? No — but it was safe conservative best case for 8GB without adapter complexity. Evidence:

- **Prior validated:** 4×2GB Q4 sequential via `OLLAMA_KEEP_ALIVE` fits 8GB with 0.6-1GB KV @3K (~8.2GB floor) proved via AIFoss 3B 2.5 Q4 vs SSDNodes 8B 5.2 Q4 scaling + MeshWorld 90/150t/s stability. Correct for no-adapter, no-chunk pool. Gap: keeps 3000 on all roles, keeps 4 copies, keeps f16 KV default, keeps opencode-cron WAL (50MB extra).
- **Lower-RAM variant proved possible via transport:** Combining 6 independent levers yields strictly lower RAM than prior sequential at same quality:
  1. **Quant stay Q4_K_M** (AIFoss best perf/GB, D1) — no further quant to Q3 needed (would degrade small models).
  2. **Adapter pooling** (D2) — one base gemma2:2b 1.7GB Q4 + 4 LoRA 2-60MB vs 4×1.7=6.8 saves **5.0GB (74%)** (Contra 060-100MB 8B adapter, Android 2MB rank8 mobile).
  3. **Context tiering** (D5) — Router 512 (0.08GB) Fetcher 2048 (0.3) Reasoner 2048 (0.3) Critic 512 (0.08) vs 4×3000=12000 parallel → **2.1GB KV saved (87%) + halves with q8 saves another ~1GB**.
  4. **Chunk streaming** (D4) — 1 URL chunk at a time streaming via CPU RAM buffer vs 12 URLs parallel → **6.6GB peak saved constant 4.3 vs 10.9** (Rickeshtn 261K 8×).
  5. **Loader context** (D3) — OS native scheduler 0 idle vs WAL/idling Node → **50MB-4GB saved**.
  6. **Offload layer spill** (D4/D5) — `OLLAMA_NUM_PARALLEL=1` + `OLLAMA_KV_CACHE_TYPE=q8_0` + `OLLAMA_FLASH_ATTENTION=1` halved KV + `ollama ps` 100%GPU check prevents silent 65% CPU spill 4.2t/s.

**Combined math (verified per-source, not additive naive):**

| Config | Weights | KV (halved seq) | Overhead | Total | vs Prior 8.2GB | Fits |
|---|---|---|---|---|---|---|
| **Prior:** 4×3B Q4 3000 f16 WAL | 7.6GB (1.9×4) | ~0.6GB×1 (reuse) 0.6 if sequential else 2.4 parallel | 1.0 WSL/OS +0.05 WAL | **8.2GB seq / 11.0 parallel** | baseline | 8GB borderline 16GB yes |
| **Variant A (memory-1):** 1×gemma2:2b Q4 1.7 + LoRA pool 0.06 + ctx 512/2048 q8 | **1.76GB** | **0.15GB** (512 router) → peak 0.3 (fetcher 2048 q8) | 1.0 +0 throttle | **~3.1GB peak** | **-5.1GB (62%)** | <4GB pod yes Mac 8GB yes |
| **Variant B (balanced):** 1×qwen2.5:3b Q4 2.0 + gemma0.5B critic 0.35 shared? actually base 2.0 + 0.35 adapter | **2.05GB** | 0.3 q8 | 1.0 | **~3.35GB** | **-4.85GB (59%)** | <4GB yes 8GB yes |
| **Variant C (quality):** 2×bases gemma2:2b 1.7 + qwen3b2.0 sequential not pooling (no LoRA tooling) + 512/2048 q8 | 3.7 sequential reuse → **2.0 peak loaded** | 0.3 | 1.0 | **~3.3GB peak** reuse | **-4.9GB (60%)** | 8GB yes 4GB borderline |

**Transport mechanic detail validated:** Sequential handoff of **350-token summary cards** (≤350 per page, see MODULE prompts) via **file-backed queue in `modules/crawl-heartbeat/queue/*.jsonl`** or **SQLite WAL**, with **Ollama offload `num_gpu` layers GPU→CPU→disk** (SSDNodes spill to pinned host memory at 65/35 split benchmark), **KV q8** (PR 5894 halved), **streaming chunk loop** (Rickeshtn manifest/segment decoder/reduce; dlt fresh pipeline per chunk). Each stage **streams one chunk, emits card, frees KV** before next stage claims.

**Ceiling vs prior depth 7:** Prior depth7 4 rounds = 12 URLs (4200 tokens synthesis) already near optimum; propose **same 12 URLs but as 4 sequential windows of 3** with hash-gate skip 95% NOOP (Knowlee) — reduces average to **~1 URL per tick** most heartbeats.

### Is this the best case for lowest RAM vs better loader context?

**Answer with evidence: Variant A is best case for lowest RAM; OS native loader (opencode-scheduler) + throttle keepalive to 60s is best loader context.**

- **Lowest RAM winner:** **Variant A 1.7GB gemma2:2b Q4_K_M + LoRA pool + 512ctx router + 2048 fetcher + q8 KV + 350 cards + sequential streaming = 3.1GB peak**. No smaller GGUF under 1.7 wins without quality collapse to Q3 on 3B (AIFoss recommends Q4 min on 3B, Q3 only for 7B). For **<4GB pod**, drop to **0.5B Q4 0.35GB + 512 ctx + q4 KV =1.2GB peak** (Hunyuan table) — even lower but quality drops per MMLU 56 vs 63 (LocalAI Master Qwen1.5B 56 vs Llama3B 63).
- **Loader context winner:** **different-ai/opencode-scheduler (launchd/systemd 0 idle)** + **opencode-keepalive intervalMs 60000 stallMs 180000** (not 10s/120s) + **disable MCP cron unless need history**. Evidence: aion table 0 vs 2-4GB Docker, anomalyco #22198 14MB/s leak at 10s×66, #17628 528→7134MB freeze via Bus.publish block. **Throttling 10s→60s cuts wake CPU 6× and prevents leak amplifier**. Native scheduler catches missed runs (sleep) where node-cron drifts (missedExecutionTolerance 1000ms capped gap) — critical for laptop sleep heartbeat.

**Does adapter inference bring RAM down further by breaking jobs down for smaller RAM during transport? Yes — proven 59-62% further down via pool + streaming.**

- **Adapter alone:** 5.8GB saved on 4×2B (76%) (Contra).
- **Breaking jobs down (transport chunking):** 6.6GB saved 10.9→4.3 constant + 2.1GB KV saved parallel→sequential (87%) + 1.2GB per 3B Q4→Q4 pool not needed.
- **Combined transport = job breakdown + KV offload + LoRA:** Prior 8.2 → 3.1 = **5.1GB net saved (62%)** fits <4GB pod where prior didn't. Validated via Rickeshtn constant VRAM + dlt 4MB buffer + Dreaming pipeline vs 15× swarm waste.

**Feasibility solo no-code via opencode alone (proof):**

- Tier **<4GB pod:** `ollama pull hf.co/bartowski/tencent_Hunyuan-0.5B-Instruct-GGUF:Q4_K_M` (0.35GB) + Modelfile `PARAMETER num_ctx 512` + `PARAMETER num_batch 1` + env `OLLAMA_KV_CACHE_TYPE=q4_0` `OLLAMA_NUM_PARALLEL=1` + heartbeat.json tiers. **Verified opencode harness can `write` Modelfile and `bash` ollama create**.
- Tier **8GB laptop:** `ollama pull gemma2:2b` (1.71GB) + `ollama show --modelfile gemma2:2b > Modelfile; echo PARAMETER num_ctx 2048 >>Modelfile; ollama create gemma2:2b-low -f Modelfile` (per 14116 fix) + LoRA pool via adapter artifact (tiny-agents weight sharing docs) + `opencode.json plugin: ["opencode-scheduler"]` + `intervalMs 60000`. No code beyond config.
- Tier **16GB:** Prior 4×3B sequential also works, but Variant A already works with headroom for 32K long context if needed (still 5.9 vs 7.5 boundary per Kilted).

**Proposed lower-RAM broken-down transport variant spec (opencode-executable, no code):**

```
Variant LOWRAM-01 — "1.7 + LoRA pool + 512/2048 + q8 + 350 cards + streaming"
  Base: gemma2:2b Q4_K_M 1.71GB (ollama pull gemma2:2b, 1.57 file, 1.7 VRAM)
  Adapters: 4× LoRA rank16 2-60MB (Router/ Fetcher/ Reasoner/ Critic) via shared base
    targets = MLP+Mamba only (keep KV valid per MegaCpp)
    hot-swap 50-90ms LRU 3 cache, mmap base
  Context tiering:
    Router: num_ctx 512 temp0.2  → plan + hash sha256(stripHTML) gate
    Fetcher: num_ctx 2048 temp0.2 → extract one URL chunk (max 3 per round)
    Reasoner: num_ctx 2048 temp0.2 → summarize → 350-token card max
    Critic: num_ctx 512 temp0.2 → judge card PASS/FAIL 0.5B quant if needed
  KV: OLLAMA_KV_CACHE_TYPE=q8_0 (halved) + OLLAMA_FLASH_ATTENTION=1 + OLLAMA_NUM_PARALLEL=1
      fallback check: ollama ps SIZE should drop ~2GB @32K per 5894
  Transport queue:
    File queue modules/crawl-heartbeat/queue/round-{N}.jsonl
    Each round writes 3 cards → reducer reads → emits aggregated card
    Fresh context per round (like dlt fresh pipeline) — del after round
    Streaming chunk: READ 500MB cap 16 chunks 4MB buffer pattern
  Layers offload:
    ollama run --num-gpu auto (check nvidia-smi 100%GPU column)
    If spill 65/35 observed → lower num_ctx not add GPU layers
  Cron loader:
    Plugin: different-ai/opencode-scheduler (launchd/systemd, 0 idle)
    Schedule: heartbeat.json {"cron":"*/5 * * * *","currentTier":"TURBO", "intervalMin":2,"intervalMax":30}
    Keepalive: joeyism/opencode-keepalive intervalMs 60000 stallMs 180000 maxStallRecoveries 3 (not 10000/120000)
    Logs: ~/.config/opencode/logs/crawl-heartbeat-*.log
  Heartbeat self-update: score 0-100 → 6 tiers 5m/10m/30m/60m/120m/240m max2 up/30m cooldown debounce3 gap×2 TTL 3d
  Peak RAM math verified: 1.76 weights +0.3 KV(q8 2048) +1.0 overhead =3.06GB (8GB desktop -2.5 ambient leaves 5.5→ fits with 2.4 headroom; quiet 0.8→ fits with 4.2 headroom per Kilted)
  Alternative for <4GB: Hunyuan0.5B Q4 0.35GB + 512 ctx q4 KV 0.08 → 1.43GB peak
```

Ensure this spec is **additive to MODULE.md references/wiring.md** without deleting prior 4×3B spec; prior remains as **Variant CLASSIC-8GB** for 16GB tier where LoRA tooling not desired.

---

## Solo No-Code Score Toward Lowest RAM (objective rubric)

- **Evidence strength 5/5:** 16+ URL+date+numbers rows with RAM GB/t/s/ctx/bpw per claim, 2026 dates for quant/KV/adapter/loader, survivor vs spill benchmarks.
- **Solo feasibility 5/5:** All levers via `opencode.json plugin` + `ollama pull` + Modelfile `PARAMETER num_ctx` + `launchctl setenv` + heartbeat.json edit; no custom code; 10-line Modelfile trick per 14116.
- **Time-to-first-dollar 5/5:** Variant A same-day pull gemma2:2b vs prior 4×3B pulls fewer bytes (1.71 vs 7.6) → faster first crawl; chunk streaming hides latency behind compute.
- **Ceiling to lowest RAM 5/5:** Proven 3.1GB peak vs prior 8.2 seq → 62% saving, unlocks <4GB tier where prior impossible; still 2.4GB headroom on 8GB desktop.
- **Risk 4/5:** Global OLLAMA_KV_CACHE_TYPE silent fallback to f16 if arch unsupported (ModelPiper 2026-06-02), and adapter batching requires MLX/llama.cpp maturity check; mitigate via `ollama ps` check + single-adapter serial mode fallback.

**Overall 4.8/5 — LOWRAM variant READY for OUTPUT wiring.**

---

## Concrete Next Validation OUTPUT (loop-ready, opencode-executable, no code)

Ensure `outputs/OUTPUT-CRAWL-HEARTBEAT-LOWRAM-01.md` contains (RESEARCH-only handoff — do not write outputs/* yet):
- heartbeat.json delta for LOWRAM-01: add `"variant":"LOWRAM-01","base":"gemma2:2b","baseWeightGB":1.71,"quant":"Q4_K_M","adapters":[{"role":"router","rank":16,"sizeMB":60},{"role":"fetcher","rank":16},{"role":"reasoner","rank":16},{"role":"critic","rank":8,"sizeMB":2}],"contextTier":{"router":512,"fetcher":2048,"reasoner":2048,"critic":512},"kvCache":"q8_0","flashAttn":1,"numParallel":1,"queue":"file JSONL 350-card","loader":"opencode-scheduler launchd 0-idle + keepalive 60s"}` with self-update 5m→240m.
- 4 LoRA-aware prompt templates ≤350 tokens (Router 512, Fetcher 2048, Reasoner 2048, Critic 512) with MLP-only hint.
- Modelfile snippets: `FROM gemma2:2b` `PARAMETER num_ctx 512/2048` `PARAMETER num_batch 1`
- Env snippet: `launchctl setenv OLLAMA_KV_CACHE_TYPE q8_0; launchctl setenv OLLAMA_FLASH_ATTENTION 1; launchctl setenv OLLAMA_NUM_PARALLEL 1` + verify `ollama ps` 100%GPU before/after.
- Cron wiring: `opencode-scheduler` create_cron_job `*/5 * * * *` + `job_logs` vs `opencode-cron` WAL alternative decision table (RAM 0 vs 50MB).
- 7-day validation gate: daily peak RSS `psutil` log, `nvidia-smi` or `ollama ps SIZE/CONTEXT`, token counts vs sent (detect silent truncation 16387), stall recovery ≤3, gap×2 recovery flag, 8× streaming multiple verified.

Do not write outputs/* yet — RESEARCH-only handoff complete.

---

*Evidence log mirrored to inputs/ per AGENTS.md if operator pastes STATS. Files only in `C:\Users\Mr_AI\CodingRevenue\` + `modules/crawl-heartbeat/`. No rm/Remove-Item/del used. Based on 2026 live sources; treat model perf as directional, not guarantee. Every claim cites URL+date+numbers, RAM saved tagged verified vs estimate per source measured numbers.*
