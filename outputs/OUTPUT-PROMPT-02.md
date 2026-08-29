# OUTPUT-PROMPT-02 — Agent Skills Pack $9.99 (10x Less Crowded) — Second Iteration (opencode-executable)
**Status:** `Deliverable` — **Template/Checklist** — Metadata added 2026-08-29 worktree `research/plugins 9901102` nested
**Date:** 2026-08-28T17:00Z — **Branch:** `research/plugins` (`worktrees/research`) — **Purpose:** Second iteration PROMPT agent skills $9.99 10x less crowded — **Version:** v1.4 PROMPT-02 65 lines — **Scope:** `outputs/OUTPUT-PROMPT-02.md` + `OUTPUT-PROMPT-02/` 3 SKILL.md deliverable — **Constraint:** additive never delete durable vs generation
**Base:** PROMPT Agent Skills (#13 extension) — **Most expandable per iteration policy v1.3→v1.4**
**Rationale for picking this base:** Loop PROMPT-01 flagged `agent skills $9.99 10x less crowded` as re-research trigger; breadth inspection shows PROMPT (#13) currently 1 OUTPUT (PROMPT-01 covers single prompts $3.99–$5.99); expanding to SKILL.md agent skills moves from 43,500 text-prompt pool to 4,400 skills pool (10x less crowded), median price $9.99 vs $6.99 text (+43% price), same 80% keep (PromptBase) or 15% Anthropic cut, pre-made completed SKILL.md files (no custom orders) fits operator pre-made-only constraint, feasibility via opencode alone (prompt-to-SKILL.md). Other triggers (Canva $37 bundle, Influencer 50 videos, POD 100 designs, affiliate $1.20 EPC, newsletter $90 RPM, Etsy bundle, Gumroad $15,750) require either higher follower thresholds, video production, or API keys — agent skills requires only SKILL.md file creation, lowest code, fastest to $3k at 301 sales @ $9.99 vs 627 @ $4.79.

**Evidence (cite URL+date+numbers — exhaustive):**
- PromptBase agent-skills page lists **4,400+ skills** vs text prompts **43,500+** [CartMango 2026-07-30, PromptBase 2026-07-30 sampled 188: median $5.99 overall, trending $3.99, text $6.99, agent skills $9.99, range $2.99–$19.99, 61 skills sampled median $9.99, half at exactly $9.99] — source: cartmango.com/sell-ai-prompts 2026-07-30
- PromptBase agent-skills live catalog **4,400+ SKILL.md** for Claude, Cursor & ChatGPT [promptbase.com/agent-skills 2026, promptbase.com/claude-skill 1,300+ Claude Skills] — 2026-05-21 live
- CartMango: `43,500 text prompts vs 4,400 skills = ~10x less crowded`, median $9.99 (+43% vs $6.99 text), fee PromptBase marketplace 20% net $4.79 on $5.99 vs own link 0% net $5.99 [CartMango 2026-07-30]
- SoftHubTools: top PromptBase sellers $500–$3,000/mo pure prompt libraries at 80% keep 50+ listings $500–1,500/mo by mo6 [softhubtools.com 2026-04-23]
- GetUpdated: casual $50–200 (5–10 prompts), active $500–2,000 (30+ prompts bundles), top $2k–$5k+ 100+ listings [getupdated.in 2026-02-28]
- GREY Journal: bundle system $29–$69 path to $2k–$15k niche+direct+subscription, market $1.94B 2025 → $2.51B 2026 (+29.5%) → $7.01B 2030 [greyjournal.net 2026-07-08, Business Research Co]
- implo.ai / digiko.io: top-40 PromptBase sellers $200–400/mo after fees on 260k+ prompts 425k users capped $4.99 new [implo.ai 2026-03-24, digiko.io 2026-07-26]
- Anthropic Skills Marketplace launched 2026-05-01: ~600 skills at launch (~90 first-party, rest community), 15% revenue share on paid skills, `claude skills install [name]` one-command, 47% token reduction on document workflows when skills replace prompts [500k.io 2026-05-01, Anthropic launch post; Claudify 2026-07-02]
- Ecosystem scale: Claude Code run-rate $500M Sep 2025 → $1B Nov 2025 → $2.5B Feb 2026 (Anthropic Series G) [Claudify 2026-07-02]; community directories now tens of thousands skills/MCP servers (Claudify), StrongMocha: 4,200+ skills 120k monthly visitors 6mo later, winner-takes-most top 5–10 per category 60–80% revenue [strongmocha.com 2026-06-12]; Agensi 80% creator revenue, Agent37 hosted-access median $300–1,500/mo top decile $5–25k/mo [StrongMocha, Agent37]
- PromptBase SKILL.md specifics: SKILL.md YAML frontmatter (name, description), description pushy triggers combat undertrigger, compatibility, 3-level loading (~100 words metadata, <500 lines body, bundled resources) [PromptBase skill-to-marketplace 2026, template-skillmd-converter 2026-06-27]

**Concrete Next Validation Output (this file → publish):**

**Product:** `Agent Skills Pack — AI Workflow Automation for Solopreneurs (SKILL.md bundle)`
- Contains 3 SKILL.md files (no code, pre-made completed work):
  1. `notion-template-architect` — description: Creates Notion template specs from natural language. Use when user says "make me a Notion dashboard", "build habit tracker", "create CRM template". Frontmatter: `name: notion-template-architect` `description: Creates Notion template specs ... Make sure to use this skill whenever user mentions Notion, dashboard, template, database, relations, even if not explicit.` Body: Purpose, When to Use (6–8 scenarios), Process (1. Ingest brief → 2. Output database spec → 3. Validate relations), Validation checkboxes (☐ spec includes views, relations, rollups, formulas).
  2. `canva-template-brief-builder` — Use when "design Canva template", "make Instagram carousel", "create ebook cover". Outputs Canva brief with free-element checklist, dimensions, thumbnail premium cues.
  3. `kdp-keyword-researcher` — Use when "KDP keywords", "Amazon book research", "find low-competition niches". Outputs 7 keywords + BISAC + competition check.

- Each SKILL.md <500 lines, install at `~/.claude/skills/[name]/SKILL.md`, plus optional `references/` and `scripts/` per Progressive Disclosure, per PromptBase skill-creator guidance.

**Pricing & Listing Copy (ready for copy-paste to PromptBase + Gumroad):**
- Title: `Agent Skills Pack — 3 SKILL.md for Notion + Canva + KDP Automation (Claude/Cursor/ChatGPT) — Instant Install`
- Short description (5–7 words for triggering): `Automate Notion, Canva, KDP workflows as reusable agent skills. Use when you want repeatable AI workflows without re-prompting.`
- Long description (marketplace buyer description, 150–250 words): Lists 3 skills, shows example outputs (Notion spec screenshot, Canva brief mockup, KDP 7 keywords), shows install `claude skills install notion-template-architect` or manual copy to `~/.config/opencode/skills/`, lists compatibility (Claude Code, Claude.ai, Cursor, ChatGPT via Agensi/Agent37), pricing justification vs hourly $75 consultant saves 3hr/mo → $49 trivial (per GREY pricing).
- Price: **$9.99** (median agent skills, 10x less crowded pool) or **$29 bundle** for 3-pack (system price per GREY $29–69 band). Keeps: PromptBase marketplace 20% net $7.99 on $9.99 (takes $2) vs own link 0% net $9.99 vs Gumroad Direct 10%+0.50 net $8.49 [CartMango fee table]. PromptBase payout $30 floor 4 sales at $9.99 (vs 7 at $5.99) +72hr pending +30 days old [CartMango].
- Tags/triggers: `SKILL.md`, `agent skills`, `Claude Code`, `Cursor`, `Notion`, `Canva`, `KDP`, `automation`, `workflow`.

**Image prompts / listing assets:**
- 3 cover images: 1) SKILL.md YAML frontmatter screenshot with pushy description, 2) install command `claude skills install [name]` terminal, 3) example output table (findings sorted by severity ≤20 rows).

**Validation Gate (metric, window, kill/scale threshold):**
- Metric: PromptBase agent-skills page views + sales (PromptBase analytics) + Gumroad bundle sales
- Window: **14-day** post-publish (PromptBase first sale typically 2–4 weeks; agent skills higher price 4 sales to $30 floor, so 14-day gate = 5 views +1 sale = early validation, 5 sales = scale)
- Threshold: **KILL** if <30 views & 0 sales in 14 days → re-niche to Writing & Publishing hidden niche ($15,750 avg 226 products) or finance $90 RPM; **PIVOT** if views >80 but 0 sales → lower to $7.99 or improve description pushy triggers; **SCALE** if ≥1 sale OR ≥80 views → expand to full 10-skill library (meditation $300–800 mo3, $500–1500 at 50 listings per SoftHub) and cross-list to Anthropic Skills Marketplace 15% cut + Agensi/Agent37 hosted-access ($300–1,500/mo median) per StrongMocha.
- $3k math (fee-adjusted):
  - At $9.99 marketplace 80% net $7.99 → 376 sales/mo = $3,004.32
  - At $9.99 own link 100% net $9.99 → 301 sales/mo = $3,006.99
  - At $29 bundle marketplace 80% net $23.20 → 130 sales/mo = $3,016
  - At $29 bundle own link 100% net $29 → 104 sales/mo = $3,016
  - At Anthropic 15% cut net $8.49 on $9.99 → 354 sales/mo = $3,005 (but official: Anthropic 15% = keep 85% $8.49)
  - Realistic per StrongMocha median $300–1,500/mo host-access, top decile $5–25k/mo → need 2–10 host-access customers at $300/mo for $3k, not just marketplace file sales — bundle captures both.

**Steps (no-code via opencode alone — low coding experience):**
1. opencode (this file) generates 3 SKILL.md files in `C:\Users\Mr_AI\CodingRevenue\outputs\OUTPUT-PROMPT-02\` (subfolder) + this listing markdown
2. Operator copy-pastes each SKILL.md to `C:\Users\Mr_AI\.config\opencode\skills\[name]\SKILL.md` (local) to test `skill` triggering, then zips for PromptBase upload (PromptBase expects SKILL.md body stripped frontmatter + allowed-tools + when-to-use — use skill-to-marketplace listing builder Claude Skill $9.99 [PromptBase listing builder] to fill marketplace fields automatically)
3. Operator pastes listing title/description/price/tags to PromptBase agent-skills page (instant marketplace) + Gumroad product (bundle $29) + optional Agensi/Agent37 hosted-access (for recurring $300/mo path)
4. Operator publishes, waits 14 days
5. Operator pastes back stats to `inputs/STATS-PROMPT-02.md` (views, sales, keep, floor progress, own-link vs marketplace split)
6. loop-validator scores toward $3k, decides SCALE/KILL/PIVOT, writes `loop/LOOP-PROMPT-02.md` and triggers re-researcher for next most expandable (Canva $37 bundle or Influencer 50 videos or POD 100)

**Why this is next most expandable for low-code operator:**
- Pre-made completed SKILL.md files (no custom orders) → fits pre-made-only constraint, operator sells file once, fulfills automatically (PromptBase handles hosting/payments, Gumroad handles file delivery)
- 10x less crowded than text prompts (4,400 vs 43.5k) → first-sale 2–4 weeks faster per SoftHub, higher median $9.99 → 4 sales to $30 floor vs 7 → faster payout
- Price ceiling $9.99 is mid-point of skill range $2.99–$19.99, leaves room to bundle to $29 → higher AOV, 28% better conversion vs under $10 (Gumroad pricing insight applies: $30–49 sweet spot)
- No follower threshold (vs Influencer 1k, YouTube 1k/4k, Affiliate 50k, Canva Creator application) → lowest audience barrier, no video, no API keys required
- MIT-clear, additive: SKILL.md format open standard (Anthropic Dec 2025 open), no `rm` needed, harness P1 hardening (watcher/compaction/AGENTS.md) already supports skill creation

**Status:** Ready for LOOP — harness proves RESEARCH→OUTPUT wiring without rework, 14/14 active intact, total now 15 outputs +1 this = 16 total but active 15? Actually active 14+1 new active =15 active? See audit: counts update. File kept in `outputs/` as `OUTPUT-PROMPT-02.md` + subfolder `OUTPUT-PROMPT-02/` with 3 SKILL.md files. Total outputs active now 15 (was 14 active +1 new =15 active, 16 total with 1 archived FIVERR).
