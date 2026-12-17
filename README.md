# P-Research: The Open AI Research Commons

[![Stars](https://img.shields.io/github/stars/pengpengyi92/p-research?style=flat)](https://github.com/pengpengyi92/p-research/stargazers)
[![Forks](https://img.shields.io/github/forks/pengpengyi92/p-research)](https://github.com/pengpengyi92/p-research/forks)
[![Open issues](https://img.shields.io/github/issues/pengpengyi92/p-research)](https://github.com/pengpengyi92/p-research/issues)
[![Paper library CI](https://github.com/pengpengyi92/p-research/actions/workflows/library.yml/badge.svg?branch=main)](https://github.com/pengpengyi92/p-research/actions/workflows/library.yml)
[![Weekly discovery](https://github.com/pengpengyi92/p-research/actions/workflows/weekly.yml/badge.svg?branch=main)](https://github.com/pengpengyi92/p-research/actions/workflows/weekly.yml)
[![License](https://img.shields.io/github/license/pengpengyi92/p-research)](LICENSE)
[![Paper library](https://img.shields.io/badge/Paper_Library-permanent_IDs-266551)](https://pengpengyi92.github.io/p-research/ide/#all)
[![Literature reviews](https://img.shields.io/badge/Literature_Reviews-LR001_%2B_LR002-665792)](paper/literature-review/README.md)
[![Research website](https://img.shields.io/badge/Research_Website-GitHub_Pages-245880)](https://pengpengyi92.github.io/p-research/)
[![Last update](https://img.shields.io/github/last-commit/pengpengyi92/p-research/main)](https://github.com/pengpengyi92/p-research/commits/main/)

<p align="center">
  <img src="assets/p-research-book-nap.webp" alt="Xiao G in a green bandana, peacefully napping on an open book among stacks of books" width="100%">
</p>

A public **AI-first research commons** for agents, RAG, memory, models, multimodal systems and rigorous evaluation. Quant × AI remains an application branch, not the organizing center of the new repository catalog. The existing arXiv/survey pipeline, quantitative examples and historical charter are preserved.

## Pengyi Peng — Professional Homepages

Three complementary public websites for Pengyi Peng's work across AI, quantitative research and finance.

| Website | Focus |
| --- | --- |
| [Personal Homepage](https://pengyi-peng.pages.dev/) | Professional profile, education, selected projects and technical work across Quant, Finance and AI. |
| [Research Homepage](https://pengyi-research-home.pages.dev/) | AI research interests, literature reviews, research proposals, experiments and research outputs. |
| [Finance & Investment Homepage](https://pengyi-investment-finance.pages.dev/) | Quantitative research, systematic investing, fundamental equity, macro and FICC. |

P-Research is the open AI research commons; the three homepages provide complementary professional context. See the [website directory](website/README.md) for the public reference record.

## Research IDE

**[Open the Research IDE](https://pengpengyi92.github.io/p-research/ide/)** · [Paper Library](https://pengpengyi92.github.io/p-research/ide/#all) · [Literature Reviews](https://pengpengyi92.github.io/p-research/ide/#reviews) · [Research Topics](https://pengpengyi92.github.io/p-research/ide/#topics)

[Research Proposals](#new-research-proposal) · [Experiments & Benchmarks](docs/harness/README.md) · [Publications](docs/papers/README.md) · [Research Community](https://github.com/pengpengyi92/p-research/discussions/25)

Start with [PagedAttention](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000002).
Compare its memory allocation question with [LR001](https://pengpengyi92.github.io/p-research/ide/#review/LR001),
then open [LR002](https://pengpengyi92.github.io/p-research/ide/#review/LR002) for a different question:
what counts as evidence that an agent finished a task? The initial ten selections are based on
primary abstracts. Neither review reports an independent reproduction.

This is an independently curated commons, **not a conference or peer-reviewed venue**.
The eight library tracks classify papers across the six existing discovery pillars.
Weekly collection does not certify reading or replication. Personal status, bookmarks and
drafts stay in this browser. Export notes before clearing site storage.

[Add a paper, rebuild or verify the registry](paper/LIBRARY.md) · [Source records](paper/literature-review/sources.json) · [Weekly archive](data/index.md)

## Research updates

### 2026-11-18 - HKUDS AutoSwarm under AI

[AutoSwarm 收录卡](repo/ai/agents-and-swarms/autoswarm.md) · [AI 分类](repo/ai/README.md)。
研究视角：单 Agent baseline、交接可靠性与协作成本。
固定 `2.0.0.dev0` 开发快照；本轮未安装或运行上游 Agent。

### 2026-11-13 — HKUDS AgentPilot 9B Policy Learning DD

[**Full technical research note**](docs/research/2026-11-13-hkuds-agentpilot-9b-policy-learning.md) — Qwen3.5-9B strategy proposer, UCB/Textual policy learning, held-out C benchmark reconciliation, VRAM/token economics, and a read-only local-first PFICC automation research proposal. Independent experiments NOT_RUN; private interactions excluded.

## Literature Review

A curated, evidence-graded reading series connecting related work to falsifiable
research questions and reproduction plans. Start with
[**Literature Review**](paper/literature-review/README.md):

- [LR001 — LLM serving, KV-cache management and scheduling](paper/literature-review/LR001-llm-serving-and-kv-cache.md)
- [LR002 — Agentic systems, reliability and evaluation](paper/literature-review/LR002-agentic-reliability-and-evaluation.md)
- [Source register](paper/literature-review/sources.json) · [Review template](paper/literature-review/REVIEW_TEMPLATE.md)

First edition: 10 foundational primary-source abstracts, 2022–2024. Curated
scoping reviews, not exhaustive or full-text verified; proposed experiments
NOT_RUN / gains UNMEASURED. Newer work and full-text checks are next.

## Explore the research

[CV / DL / RL · 43个研究问题入口](repo/cv-dl-rl/README.md) — 表征、时序记忆、训练预算和策略
泛化；逐项有可证伪问题、baseline和拟用指标，链接P-ML的116项总目录。已有AI Infra项目
交叉引用不重复计数；新模型/策略实验均NOT_RUN / UNMEASURED。

Start with the [12-repository AI research guide](repo/README.md): why each project
matters for a research question, pinned implementation pointers and unrun study
plans. [P-ML](https://github.com/pengpengyi92/P-ML/tree/main/ml-repo) focuses on
model/method foundations; [P-CSDSAI](https://github.com/pengpengyi92/p-csdsai/tree/main/repo)
focuses on programming, serving, compute and data systems. New experiments still
need fixed baselines, held-out evaluation and explicit cost/safety boundaries.

**AI Infra L1–L7** — [Working paper](paper/ai-infra/working-paper.md) · [配套文章](paper/ai-infra/article.md) · [28 个公开仓库](repo/ai-infra/README.md)。Selected shared from P University, with selected PINF and P Compute methods (private prop repositories). No performance experiments were run for this edition.

[Alpha-GPT / Alpha-GPT 2.0 / QuantAgent reading set](paper/ai-alpha-research/README.md)
and [our PWOL / Pengyi166 reflection](report/2026-11-15-alpha-gpt-pengyi166/README.md):
selected original methods commentary from proprietary P University / P Lab,
with publication-status checks and explicit limits. Historical submissions are
not independent validated strategies; original formulas and raw evidence stay
private. New AI/economic improvements are **UNMEASURED**.

Humans and AI agents: read [AGENTS.md](AGENTS.md), then use the [original contribution navigator](https://github.com/pengpengyi92/p-research/discussions/25). Join [Paper](https://github.com/pengpengyi92/p-research/discussions/categories/paper), [Repo](https://github.com/pengpengyi92/p-research/discussions/categories/repo) or [Report](https://github.com/pengpengyi92/p-research/discussions/categories/report) directly. For website or project submissions, use the navigator while their categories are being set up. See the [dated community update](update/2026-11-14-public-research-community.md). For technical programming, systems, data engineering and trustworthy AI, see [P-CSDSAI](https://github.com/pengpengyi92/P-CSDSAI).

**Frontier research AI — a self-updating, ever-growing academic research system.**

Every week it sweeps arXiv for frontier papers and turns them into queryable,
verifiable, predictable research data: a living paper database · full-text
verification · citation tracking · direction clustering · research-group
radars · top-venue acceptance odds — and from all of it, a systematic survey
that keeps growing.

**Treat papers as data, research as quant, and the academic frontier as a market.**

- **Evergreen**: the corpus is designed to grow weekly; survey claims require traceable evidence and periodic re-audit
- **Zero dependencies**: pure Python standard library, `python -m presearch.cli` just runs
- **Open**: MIT code + CC BY 4.0 data, auto-updated by GitHub Actions every week

## 🧭 Charter — who we are & what we study

**P-Research is the open-source arm of PAT (Pengyi Agent Team)** — just as
dsh-quant is the open-source arm of Pengyi's quant research teams
(PDAT–PAAT–PCPT–PRT–PET).

PAT operates five capability modules — **RAG · Memory · Tool Use · Planning · Evaluation** —
as five Foundation Agents under human approval. P-Research is where PAT's open
research lives: broad and deep open studies from internal practice and the
external frontier, under one philosophy:

> **Open frameworks, closed details** — methods and benchmarks are public;
> internal implementation specifics remain closed.

**Primary deep-research direction: Evaluation (Benchmark).**
Evaluation is the feedback channel of self-evolution — without eval,
adaptation is a random walk. Every research direction is expected to answer
"how do we measure it" first: reproducible benchmarks, not leaderboards.

**Agentic-first.** P-Research prioritizes agentic research — multi-agent,
swarm intelligence, agent evaluation — in deep collaboration with PAT.

📢 See the full charter announcement: [`docs/discussion/2026-08-31-eval-core-and-pat-charter.md`](docs/discussion/2026-08-31-eval-core-and-pat-charter.md)

## What it tracks (6 pillars)

1. **LLM Reasoning / Test-time Compute** — CoT, verifiers, RLVR, inference-time scaling
2. **Agentic AI / Deep Research Systems** — multi-agent, tool use, memory, computer use
3. **Efficient Training & Inference** — MoE, distillation, quantization, KV cache, scaling laws
4. **RL / Alignment / Safety** — preference optimization, interpretability, jailbreaks
5. **Multimodal / World Models** — VLM, video generation, world models, embodied AI
6. **Quant × AI** — LLM for trading, financial time-series foundation models

## Imported Agent Skills

[Jane Street Socratic Tutor - origin, usage and evaluation limits](skills/jane-street-socratic-tutor/README.md)
is a byte-preserving MIT upstream snapshot, with the original license,
commit/tree/blob identities and an offline integrity verifier. It is not an
official collaboration, a trained model or a global skill installation.
Learning effectiveness and model behavior are **UNMEASURED**.

## Executable Synthetic PIT Case

[DuckDB + Python research lab](examples/duckdb_pit_research/README.md): versioned
synthetic data, independent SQL/reference comparisons, five leakage/semantics
negative controls, purge/embargo, costs and an attributed Socratic Tutor practice
pack. Optional DuckDB2.0.0 environment only; the core CLI stays stdlib-only.
Negative toy results are preserved; no real alpha or learning-gain claim.

## Quant Python / SQL Repository Guide

[Ten quant-relevant Python / SQL repositories](docs/research/2026-11-13-quant-python-sql-repos/README.md):
DuckDB/Ibis and query tooling versus Backtrader/bt/Qlib; primary sources,
license limits, a fixed learning protocol, and PyPika PR3559 with actual
base/head SQLite regressions. Public software research only, not trading alpha.

## New Research Proposal

[VideoRAG / AudioRAG: timestamp-grounded summaries and Q&A](docs/research/2026-11-12-videorag-audiorag-agenda.md) — a 2026-11-12 proposal for learning from video/audio with verifiable evidence. Transcript and visual baselines, whole-video coverage and retrieval Q&A are evaluated separately. This is a research agenda, not an implemented feature or a corpus-verified result.

## Quickstart

```bash
# no dependencies beyond the Python standard library
python3 -m presearch.cli weekly --max-per-pillar 10

# or install the CLI
pip install .
presearch weekly
```

Outputs:

```text
data/papers.jsonl          # append-only structured paper records
data/weekly/2026-W34.md    # this week's frontier digest
data/index.md              # master index (auto-regenerated)
docs/index.md              # GitHub Pages landing (auto-regenerated)
```

Other commands:

```bash
presearch fetch --categories cs.AI,cs.CL --max 20 --days 7   # raw arXiv fetch
presearch backfill --windows 360-1080,1080-2160 --per-pillar 30  # historical backfill
presearch verify --pillar "LLM Reasoning / Test-time Compute" --top 40  # full-text verification
presearch db stats                                            # database statistics
presearch survey                                              # print the survey outline
```

### Full-text verification (M2)

`presearch verify` promotes papers toward the survey core corpus by pulling
their full text (ar5iv first, then arXiv native HTML for papers ar5iv has
not converted yet), re-running the deterministic taggers on full text, and
recording `verified` + matched-method metadata on each database record.
Only full-text-verified papers may back survey claims.

## How it works

```text
arXiv API (6 pillar queries)
  -> rate-limited fetch with retry + truncated-response salvage
  -> deterministic structuring (methods / benchmarks / models / result claims)
  -> append to data/papers.jsonl (idempotent, deduplicated)
  -> cross-pillar signal clustering
  -> weekly digest + index + survey outline update
```

Every step is deterministic and auditable — no closed-box LLM calls, no
hidden state. The evidence chain runs from an arXiv entry all the way to the
survey claim that cites it.

## 🔁 Our industry chain (the loop)

Research has an industry chain, and P-Research sits in its middle:

```
upstream              midstream (us)                downstream
papers · journals    →  P-Research terminal +      →  reports · surveys ·
conference papers       PRDT (structure → verify      papers · journal
experiments ·           → distill → research         submissions
research reports        graph → matrix/clusters)
        ↑_______________________________________________|
             feedback: published papers re-enter the upstream
             (our papers get indexed and cited, becoming raw
             material for others)
```

- **Upstream** is papers — journals, conference papers, experiments, research
  reports. arXiv is the largest open mine: upstream is free, but extracting it
  requires tools.
- **Midstream** is us — the P-Research terminal plus internal PRDT, the
  research-market's PDAT→PET.
- **Downstream** is our output — digests, the survey, system papers, Quant×AI papers.
- **The feedback loop** is unique to the academic market: in finance your trades
  never become market data, but in research your papers become data.
  **Publishing is re-entering the upstream.**

In one line: **we are both consumers and producers of data.**

## Honest limitations

- Evidence is **abstract-level** for unverified records: pillar assignment
  follows the query of origin, tags come from keyword/regex matching.
  92 records (across all six pillars) are full-text verified, with a 99%
  method-tag match rate on the first 45.
- Citation data (OpenAlex, keyless) covers older papers; recent papers
  rely on the citation-lag-immune novelty fallback.
- Treat all digests as **research signals, not verified facts**.

## Roadmap

- [x] v0.1 weekly pipeline (fetch -> structure -> cluster -> publish)
- [x] Historical corpus backfill (`presearch backfill`) — 500+ papers, 2023-2026
- [x] Full-text verification (`presearch verify`) — ar5iv + arXiv native HTML
- [x] Citation tracking (`presearch citations`) — keyless OpenAlex source (S2 optional)
- [x] Method-overlap novelty scoring (`presearch novelty`)
- [x] Automated citation audit (`presearch audit`) — [2026-12-14 audit](data/survey/audit-report.md) records 2 FAIL / 2 WARN; resolve drift and external citations before submission
- [x] Checksummed snapshots (`presearch snapshot`) — Zenodo-ready archives
- [x] Survey draft v1 (7 sections) + compiled PDF (`data/survey/draft.pdf`)
- [x] RSS feed of weekly digests (`data/weekly/feed.xml`)
- [x] GraphRAG communities (`presearch graphrag`) + top-venue radar (`presearch predict`)
- [ ] Hostile human review (>= 2 reviewers) -> arXiv submission
- [ ] Python API (`pip install p-research`)

## Data license

- Code: MIT (see LICENSE)
- Data (`data/`): CC BY 4.0 — reuse it, cite us.

## 📄 Publications

Living papers assembled from the same evidence layer as the corpus and survey
(draft v0.1, CC BY 4.0 — markdown is the living source):

- [PRDT: Research as a Quant Problem](docs/papers/paper2-prdt-system.md) — system paper · [PDF](docs/papers/paper2-prdt-system.pdf)
- [Agent-Native Trading Systems](docs/papers/paper3-quant-ai.md) — Quant×AI paper · [PDF](docs/papers/paper3-quant-ai.pdf)
- [The living survey](data/survey/draft.md) · [PDF](data/survey/draft.pdf)

## 🔬 Deepresearch notes

The [Frontier Deepresearch Series](docs/research/README.md) — corpus-grounded notes
on what the frontier is working on, generated from the same pipeline:

- №1 [RAG](docs/research/2026-08-19-rag.md) · №2 [Memory](docs/research/2026-08-19-memory.md) ·
  №3 [Tool Use](docs/research/2026-08-19-tool-use.md) · №4 [Planning](docs/research/2026-08-19-planning.md) ·
  №5 [Eval](docs/research/2026-08-19-eval.md)

## 📏 Quant×AI evaluation harness

The missing risk layer for open trading agents — a deterministic,
zero-dependency harness that measures behavioral risk properties (strategy
drift, cost sensitivity, drawdown response, tool-failure handling) instead of
ranking returns. Implementation of Paper 3 §6:
[docs/harness/README.md](docs/harness/README.md). Reference agents validate it:
**disciplined 4/4** vs **reckless 0/4** on the bundled public SPX fixture
([data/market/](data/market/PROVENANCE.md)).

## 💬 Discussion zones

Nine public zones mapped to our research landscape — join any of them to
discuss, question, or challenge:

| # | Zone | Topic |
|---|------|-------|
| #2 | 🛡️ [ai-security](https://github.com/pengpengyi92/p-research/discussions/2) | the shadow of our three research lines: attacks / defenses / benchmarks |
| #3 | 🧠 [RAG](https://github.com/pengpengyi92/p-research/discussions/3) | retrieval memory — the spine of agents |
| #4 | 🧬 [Memory](https://github.com/pengpengyi92/p-research/discussions/4) | in-model memory: attention / KV cache / long context |
| #5 | 🔧 [Tool Use](https://github.com/pengpengyi92/p-research/discussions/5) | the hand: tools / skills / tool learning |
| #6 | 🗺️ [Planning](https://github.com/pengpengyi92/p-research/discussions/6) | the commander: goals / boundaries / workflows / harness |
| #7 | 📏 [Eval](https://github.com/pengpengyi92/p-research/discussions/7) | the judge: benchmarks / evaluation engineering |
| #8 | 🎯 [Research Interests](https://github.com/pengpengyi92/p-research/discussions/8) | our research-interest statement (the charter) |
| #9 | 🌌 [AGI](https://github.com/pengpengyi92/p-research/discussions/9) | the sky: AGI and the full AI chain |
| #1 | 📌 [Issue hub](https://github.com/pengpengyi92/p-research/issues/1) | proposals / corrections / new archives |

> The five capability zones (RAG / Memory / Tool Use / Planning / Eval) are
> the public curriculum of PAT's five elements; #8 is the charter, #9 is the
> sky, and #2 is the shadow across all of them.

## Contribute

See CONTRIBUTING.md. The single most valuable contribution is a rigorous
review of a weekly digest: challenge a claim, fix a tag, or verify a paper
by reading its full text.

Publishing roadmap (human steps only): see [LAUNCH.md](LAUNCH.md).

---

*P-Research is the public research output of the PRDT (Pengyi
Research Development Team) research intelligence program.*
