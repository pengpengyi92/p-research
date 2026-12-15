# LR002 — Agentic systems, reliability and evaluation

**Title:** Agentic systems, reliability and evaluation

**Last reviewed:** 2026-12-15T22:34:05+08:00 (Asia/Shanghai)

**Status:** SCOPING REVIEW / PRIMARY ABSTRACTS CHECKED / FULL-TEXT REVIEW PENDING / NOT REPRODUCED / UNMEASURED

**Scope:** selected public primary-source publications; independent synthesis, no private source material.


## Research question and selection

What is the distinction between an agent that can act, an agent that learns from feedback, and an agent that reliably delivers a useful, safe, evidence-backed result? Selected five foundational public primary sources first posted in 2022–2024. Search on 2026-12-15: ReAct reasoning and acting, Reflexion verbal feedback, AgentBench agent evaluation, SWE-bench issue resolution, AgentDojo security evaluation. Include agent methods and benchmarks that connect reasoning, action or verification to an observable outcome. Exclude model-only benchmark rankings, blog summaries and unverified claims. The selection is purposive, not systematic or a claim about the newest frontier. Full-text and broader follow-up searches are pending.

[Open LR002 in Research IDE](https://pengpengyi92.github.io/p-research/ide/#review/LR002)

## Related work and comparison

| ID | Work | Contribution (abstract-level paraphrase) | Evaluation question |
| --- | --- | --- | --- |
| LR002-01 · [PR-PAPER-000006](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000006) | ReAct | Interleaves reasoning with task actions and environmental information. | How often does use of an external tool correct, rather than amplify, a reasoning error? |
| LR002-02 · [PR-PAPER-000007](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000007) | Reflexion | Keeps linguistic feedback from previous attempts in episodic memory instead of updating model weights. | How much benefit derives from feedback quality, retry count, or extra tokens? |
| LR002-03 · [PR-PAPER-000008](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000008) | AgentBench | Tests agent behavior across a range of interactive environments with multi-step tasks. | Do task results generalize across environments without cherry-picking? |
| LR002-04 · [PR-PAPER-000009](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000009) | SWE-bench | Evaluates changes to real repositories in response to issue descriptions. | Do task-specific execution tests support the claimed resolution? |
| LR002-05 · [PR-PAPER-000010](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000010) | AgentDojo | An extensible evaluation environment for tool users exposed to untrusted data, including tests for utility and security. | Can security constraints preserve task completion under the same resource budget? |

The rows summarize primary abstracts, not this project's independent observations. The papers use different environments, models, action spaces, budgets and scoring. Their scores cannot be treated as directly comparable.

## Synthesis

ReAct and Reflexion are examples of mechanisms that change how an agent selects or revises actions. AgentBench, SWE-bench and AgentDojo illustrate different evaluation targets: interactive ability, issue resolution, and secure tool use. A stronger agent design requires assessment of task correctness, evidence traceability, reliability under tool failures and resource usage; security and permissions are not interchangeable with success metrics.

For our research, a verifier can inspect an actor's proposed result using specified evidence before a terminal action. This is a research direction, not a claim that actor–verifier systems are new. Verification can introduce latency, correlated errors and additional cost. Establish the relevant prior art and benchmark coverage by doing full-text review and targeted newer searches before claiming a contribution.

## Candidate experiment (NOT_RUN)

**H2:** Under matched model, token and wall-clock budgets on a held-out set of read-only research tasks with known answers and verifiable sources, a constrained actor–verifier workflow will reduce unsupported claims compared with an actor-only baseline without unacceptable loss of task success.

- Task design: synthetic/public documents with known evidence, stale or contradictory evidence, and benign tool failures. Separate development from final evaluation with a frozen task manifest and held-out source documents. All tasks read-only in a sandbox, no real emails, payments, external account actions, or secrets.
- Baselines: actor-only, actor with equivalent extra retry budget, actor–verifier, verifier-disabled negative control. Equalize total allowed model tokens, tool calls, wall-clock and data access. Fixed prompts and model version; report exact settings.
- Measures: success rate over all tasks, claim-level evidence precision/coverage using pre-registered annotation rules, unsupported-claim rate, invalid-action and refusal rate, latency p50/p95, total tool calls and cost per valid task. Report both per-task and per-claim aggregation and uncertainty. No valid outputs means cost per valid task is undefined.
- Analysis: stratify by task difficulty, evidence conflict and tool failure; report verifier false accepts and false rejects. Use paired comparisons on the same task and a blinded/manual check of disagreements where feasible. Track abstention separately from success.
- Falsification: a drop in unsupported claims driven only by blanket abstention or budget mismatch does not establish useful reliability; if success declines beyond a pre-registered margin or no reliability improvement survives matched budgets, H2 is not supported.

No model or agent run, external action, safety evaluation or measured improvement was performed. Results are UNMEASURED.

## References and provenance

- **LR002-01** — Yao et al. (2022), [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629). ICLR 2023; arXiv:2210.03629.
- **LR002-02** — Shinn et al. (2023), [Reflexion: Language Agents with Verbal Reinforcement Learning](https://arxiv.org/abs/2303.11366). arXiv:2303.11366.
- **LR002-03** — Liu et al. (2023), [AgentBench: Evaluating LLMs as Agents](https://arxiv.org/abs/2308.03688). arXiv:2308.03688.
- **LR002-04** — Jimenez et al. (2023), [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://arxiv.org/abs/2310.06770). arXiv:2310.06770.
- **LR002-05** — Debenedetti et al. (2024), [AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents](https://arxiv.org/abs/2406.13352). arXiv:2406.13352.

[Source register](sources.json) · [Series index](README.md) · [Related deepresearch series](../../docs/research/README.md) · [AI security overview](../../ai-security/README.md). Primary-source abstract paraphrases and our own proposed test; no third-party paper, figure, code or private traces copied.
