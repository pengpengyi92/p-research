# Literature Review

**Title:** P-Research · Literature Review — from literature discovery to research questions

**Last reviewed:** 2026-12-15T22:34:05+08:00 (Asia/Shanghai)

**Status:** PUBLIC / LIVING CURATED SERIES / FOUNDATIONAL BASELINE / FULL-TEXT REVIEW PENDING

A separate, manually curated layer of the Open AI Research Commons. The aim is to understand what the literature contributes, how methods differ, what evidence supports them, and which questions remain worth testing. This complements the automated [deepresearch notes](../../docs/research/README.md) and the existing [survey draft](../../data/survey/draft.md); it does not replace their corpus or verification rules.

## Reviews

| ID | Literature Review | Scope | Evidence |
| --- | --- | --- | --- |
| LR001 | [LLM serving, KV-cache management and scheduling](LR001-llm-serving-and-kv-cache.md) | 5 foundational papers, 2022–2024 | Primary abstracts checked; no independent reproduction |
| LR002 | [Agentic systems, reliability and evaluation](LR002-agentic-reliability-and-evaluation.md) | 5 foundational papers, 2022–2024 | Primary abstracts checked; no independent reproduction |

[Machine-readable source register](sources.json) · [Review template](REVIEW_TEMPLATE.md)

## Recent single-paper literature reviews

- [VIC-HTN — verifiable intent compilation](2026-12-18-VIC-HTN.md) · arXiv:2612.21640 v2 · selected full-text methods and evaluation checked; NOT_RUN / UNMEASURED. A dated supplementary reading note, separate from the foundational LR001/LR002 registry and website import; permanent IDE intake is not claimed.

## Research website reading list

[Scientific Research Library — website import](website-reading-list.md) · [JSON snapshot](website-reading-list.json)

Imported on 2026-12-18 (Asia/Shanghai): seven papers from the public Research website, including two existing permanent-ID references and five newly collected reading-list entries. This is a bibliographic collection, separate from the two existing scoping-review records; no new full-text review or reproduction is claimed.

[Browse the Research IDE](https://pengpengyi92.github.io/p-research/ide/#reviews) · [Permanent paper IDs and intake](../LIBRARY.md)

These are purposive scoping reviews, not systematic reviews or claims to represent the December 2026 frontier. Selected sources provide stable foundational comparisons; follow-up searches should add newer work, contrary evidence and full-text verification.

## How the series works

1. **Literature discovery:** formulate a dated question and record search terms, inclusion/exclusion rules, venues, and corpus or external source IDs.
2. **Review:** identify the problem, method, evidence and assumptions of each paper; extract results only with their experimental context.
3. **Synthesis:** compare papers by consistent axes; distinguish authors' findings from our interpretation. Identify disagreements and missing comparisons.
4. **Research hypothesis:** propose a falsifiable question, a baseline, held-out workload, metrics and negative controls. Do not equate a possible question with established novelty.
5. **Reproduction and output:** version the code, data and environment; report null results and limitations. Promote evidence status only when the underlying step was actually completed.

Evidence levels: PRIMARY_ABSTRACT_CHECKED (bibliographic record and abstract consulted); FULL_TEXT_CHECKED (specific sections and claims checked); REPRODUCED (a documented independent run). No automatic promotion from one to another. All initial entries are primary-abstract checked. A paper's reported experiment is not our measured result.

## Next reading queues (proposed, not completed)

- Learning & Decision Intelligence: test-time compute, process supervision, verifiers, RL and planning.
- Foundation Models & Intelligent Agents: memory, retrieval, tool use, multi-agent coordination and evaluation.
- Scalable AI Systems & Infrastructure: distributed training, inference, rollout scheduling, heterogeneous compute.
- Multimodal / World Models, alignment and safety; Quant × AI stays an application branch.

Use the existing [paper guide](../README.md), [AI infrastructure working paper](../ai-infra/working-paper.md), [repository catalog](../../repo/README.md) and [contribution rules](../../CONTRIBUTING.md) for cross-links. These are public-source reading notes, not endorsement, benchmark results, or peer-reviewed publications.

## Rights and provenance

Original synthesis and citations only; link to primary abstracts and proceedings instead of copying third-party content. The original works retain their own licenses. Dataset use, code and model weights require separate license and access review. No proprietary strategy, internal evaluation trace, unpublished material or private data is included.
