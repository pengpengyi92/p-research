# LR001 — LLM serving, KV-cache management and scheduling

**Title:** LLM serving, KV-cache management and scheduling

**Last reviewed:** 2026-12-15T22:34:05+08:00 (Asia/Shanghai)

**Status:** SCOPING REVIEW / PRIMARY ABSTRACTS CHECKED / FULL-TEXT REVIEW PENDING / NOT REPRODUCED / UNMEASURED

**Scope:** selected public primary-source publications; independent synthesis, no private source material.


## Research question and selection

How do scheduling, KV-memory management and phase placement affect useful LLM inference capacity under latency constraints? This purposive foundational sample covers five primary sources published or first posted in 2022–2024. Search on 2026-12-15: Orca iteration scheduling, PagedAttention vLLM, SGLang RadixAttention, Sarathi-Serve chunked prefill, DistServe phase disaggregation. Include papers introducing systems mechanisms for autoregressive serving. Exclude training-only work, benchmarks without a serving mechanism and unverified secondary reports. Primary abstracts were consulted; full texts and newer related work are queued. This is not an exhaustive review.

[Open LR001 in Research IDE](https://pengpengyi92.github.io/p-research/ide/#review/LR001)

## Related work, mechanism and comparison axis

| ID | Work | Contribution (abstract-level paraphrase) | A question for later verification |
| --- | --- | --- | --- |
| LR001-01 · [PR-PAPER-000001](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000001) | Orca | Lets the serving scheduler refresh batches at token-generation iterations; selected operations can be batched. | How much do heterogeneous request lengths influence waiting time? |
| LR001-02 · [PR-PAPER-000002](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000002) | vLLM / PagedAttention | Allocates KV blocks using virtual-memory-inspired paging; supports sharing to reduce redundant storage. | What happens to cache residency and effective batch size under heavy memory pressure? |
| LR001-03 · [PR-PAPER-000003](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000003) | SGLang | Programs multiple generation calls and uses a radix-structured mechanism to reuse common prefixes, plus structured decoding optimization. | How does reuse change with prefix locality, branching and tenant isolation? |
| LR001-04 · [PR-PAPER-000004](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000004) | Sarathi-Serve | Divides prompt processing into chunks and schedules them alongside ongoing decoding. | What chunk size trades off first-token latency, token cadence and capacity? |
| LR001-05 · [PR-PAPER-000005](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000005) | DistServe | Places prompt processing and token generation on separate GPUs and tunes allocations to phase-specific service objectives. | When does the transfer/placement overhead outweigh reduced interference? |

All mechanisms above are based on the cited primary abstracts. The original authors report system evaluations, but we do not transfer their numeric speedups across different hardware, model sizes, traffic, SLO definitions or comparators.

## Synthesis

The serving bottleneck is not one-dimensional. Orca changes scheduling granularity; PagedAttention changes allocation of request state; SGLang targets repeated prefixes and structured multi-call programs; Sarathi-Serve moderates contention between prompt and token processing; DistServe uses placement to separate those phases. These are design axes, not mutually exclusive product categories. Versions may combine mechanisms, so reproduced experiments need exact release and configuration pins.

Agent workflows add repeated calls, unequal context growth, verification branches and cancellations. Our research question is whether a baseline optimized for request throughput also serves an agent's end-to-end objective. Existing papers may already address aspects of this question; full-text reading and updated searches are needed before claiming novelty.

## Candidate experiment (NOT_RUN)

**H1:** With a fixed agent-oriented workload and one compute/memory budget, a prefix-aware scheduling policy will improve successful, SLO-compliant task throughput relative to FCFS for repeated-prefix workloads. It may not improve tasks with little prefix locality or strict isolation.

- Baseline: FCFS admission with the same model, decoding parameters and resource limits; a separate no-prefix-reuse control. Do not claim a toy scheduler reproduces Orca, vLLM or SGLang.
- Factorial design: low/high prefix reuse × homogeneous/mixed prompt lengths × shared/isolated cache policy, with identical request arrivals and input/output limits. Fixed calibration traces and a separate held-out workload. Compare implementations only when the same model and meaningful resources are available; record actual hardware and version.
- Metric definitions: TTFT = arrival-to-first-token time; TPOT = average interval of remaining tokens (undefined for a one-token response); end-to-end latency; p50/p95; total and successful requests/s; successful tasks meeting predeclared SLOs per second; KV peak, eviction and hit statistics; costs per successful task. Record timed-out tasks separately, including failures in denominators.
- Controls: no prefix sharing, equal budgets, warm-up protocol and repeated seeds/traces, randomized run order, task correctness and isolation checked before performance. Report variability and all regressions.
- Falsification: if repeated-prefix goodput does not improve under the registered SLO and resource budget, or if validity/isolation worsens, the proposed advantage is not established.

No GPU run, model download, cost measurement or runtime benchmark was performed. Actual speedup and cost advantage are UNMEASURED.

## References and provenance

- **LR001-01** — Yu et al. (2022), [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu). OSDI 2022.
- **LR001-02** — Kwon et al. (2023), [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180). arXiv:2309.06180.
- **LR001-03** — Zheng et al. (2023), [SGLang: Efficient Execution of Structured Language Model Programs](https://proceedings.neurips.cc/paper_files/paper/2024/hash/724be4472168f31ba1c9ac630f15dec8-Abstract-Conference.html). NeurIPS 2024; arXiv:2312.07104.
- **LR001-04** — Agrawal et al. (2024), [Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve](https://arxiv.org/abs/2403.02310). arXiv:2403.02310.
- **LR001-05** — Zhong et al. (2024), [DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving](https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin). OSDI 2024.

[Source register](sources.json) · [Series index](README.md) · [Related AI Infra seven-layer paper](../ai-infra/working-paper.md) · [Public implementation catalog](../../repo/ai-infra/README.md). Primary-source abstract paraphrases and our own hypothesis; no third-party paper, code or figure copied.
