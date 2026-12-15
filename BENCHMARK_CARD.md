## Paper Library & Research IDE · 2026-12-15

**Baseline** → 121 passing regression tests. Two independent review files and 1,682 weekly JSONL rows. Can an edition, title or track change without changing the paper's public ID?

**Change** → Version permanent aliases in data/library/ids.json. Project the two sources and manual intake into a static reader; keep historic research workflows and the cover intact.

**Measure** → Freeze the ten LR citations and weekly snapshot at ecb0f89. Check alias conflicts, removals and revised URLs, ingest three metadata formats, reject bad references, compare generated outputs. Run `python -X utf8 -m unittest discover -s tests` and the [browser checks](scripts/check-library.mjs). On desktop and simulated 390/320 px mobile verify reading, note isolation, reload, bookmarks, search, collections and routes.

**Result** → Local release candidate: 128/128 tests; 1,692 unique IDs; all ten paired citations resolve. The 21 distinct article, arXiv and code links returned HTTP 200 on 2026-12-15. Real metadata lookups returned 2017/8 authors (arXiv 1706.03762), 2015/3 (Crossref 10.1038/nature14539), and 2022/5 (USENIX Orca). No evaluation of paper claims. Research results and phone hardware performance UNMEASURED.

**Trade-off** → Static downloads and browser-local notes keep the public site independent of an account or server. Search loads the metadata index; local notes are not synchronized. Title-derived topics are heuristic. No PDF mirrors.

**Next Action** → Confirm the next automatic sweep retains prior IDs and audit high-traffic classifications against actual papers.

## AutoSwarm AI reference update - 2026-11-18

Baseline: 112 Python tests and existing public catalogs. Change: pinned current
AutoSwarm development source, AI category and research-specific question.
Measure: source-object, role, version, PR-state/link contracts and regressions.
Result: dated validation log; Agent/runtime/quality gains NOT RUN / UNMEASURED.
Trade-off: reference curation is not software certification or provider budget.
Next: one owner-approved fixed-fixture study; no automatic installation/model call.

# P-Research Additive Import Benchmark

## CV / DL / RL cross-list - 2026-11-15

| Step | Evidence |
| --- | --- |
| Baseline | Existing source/AI Infra cards;94 Python tests pass before this change. |
| Change | Byte-preserved public P-ML snapshot,43 research questions/baselines/proposed metrics,89 pins and three links to existing entries; no duplicate new-project count. |
| Measure |18 new offline source/profile/privacy/identity/timestamp/claim controls, full Python regressions, generator freshness and preservation checks. |
| Result |Full112 Python tests PASS (94 existing +18 new), generator freshness and preservation checks PASS; receipts in repo/cv-dl-rl/CHECKS.json. No new ML experiment result. |
| Trade-off | Cross-list is a bounded view, not all repository contents or a fresh upstream audit. Upstream training/inference/simulation, quality, learning gains, costs and production security NOT_RUN / UNMEASURED. |
| Next Action | One fixed-fixture hypothesis/holdout/ablation study with independent baseline, negative controls and actual resource accounting. |

## AI Infra L1–L7 public release (2026-11-15)

- Baseline: the existing repo cards and collection guides, without a dedicated seven-layer cross-index.
- Change: selected working paper/article and a 28-entry (4 per layer) pinned public reading index.
- Measure: unique sources, fixed license/entry links, taxonomy coverage and public export checks.
- Result: document and catalog verification only; GPU, training and RL experiments NOT RUN.
- Trade-off: one primary tag per project simplifies finding code; it does not exhaust project capabilities. Performance/economic gain UNMEASURED.
- Next Action: freeze a synthetic trace and offline baseline before claiming results.

## AI alpha literature selection - 2026-11-15

| Step | Evidence |
| --- | --- |
| Baseline | Existing AI catalogs and synthetic cases; no dedicated three-paper reading set. Full suite81 passes in UTF-8 mode; default Windows decoding has one preexisting error. |
| Change | Three source-pinned cards, BibTeX, selected original PWOL/Pengyi166 methods essay, attribution and release-boundary checks. |
| Measure | See [observed test receipt](update/2026-11-15-alpha-gpt-selected-release.md); content checks do not evaluate model or trading performance. |
| Result | Research gains UNMEASURED; no paper or original-166 economic replication run. |
| Trade-off | Selective commentary omits protected evidence; automated scans are not complete rights clearance or scientific verification. |
| Next Action |Predeclare a small synthetic protocol, independent oracle, fixed budget and untouched audit before model experimentation. |

## Repository catalog — 2026-11-14

| Step | Evidence |
| --- | --- |
| Baseline | No role-specific multi-repository AI reading routes; existing project code and prior indexes preserved. |
| Change |12 project-specific cards, official source pins/PR states, license limits, study plans and catalog-only CI. |
| Measure |10 local catalog tests; 目录10项；完整 unittest 81项通过（含原有71项与新增10项），不是91项. [Observed delivery](update/2026-11-14-ai-repository-guides.md). |
| Result |Catalog checks PASS; runtime/model/learning/throughput improvements NOT RUN / UNMEASURED, not claimed from curation. |
| Trade-off |Curated bounded sample, changing paths/permissions and PR history; no full ecosystem audit or third-party certification. |
| Next Action |One fixed-fixture study with independent baseline and negative controls; no model/GPU spending without approval. |

The [executable synthetic PIT example](examples/duckdb_pit_research/BENCHMARK_CARD.md)
adds independent SQL/reference data paths, deterministic controls and an EADB
delivery. Economic validity and learner effectiveness remain separate/unmeasured.

The independent [Python/SQL repository-selection benchmark](docs/research/2026-11-13-quant-python-sql-repos/BENCHMARK_CARD.md)
records ten primary-source comparisons and actual PyPika base/head evidence.
It does not change the corpus/harness or measure learning/trading returns.

Baseline -> Change -> Measure -> Result -> Trade-off -> Next Action for the
current material import is maintained in
[Jane Street Socratic Tutor](skills/jane-street-socratic-tutor/BENCHMARK_CARD.md).

Scope is provenance and repository integration. Existing corpus/harness results
remain separate; learning benefit, latency and model cost are UNMEASURED.
