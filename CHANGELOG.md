## 2026-12-15 — Research IDE showcase

- Reorganized the [README](README.md) around a reading path from PagedAttention to LR001.
  Preserved the [detailed research guide and update history](update/2026-12-15-research-guide.md), including the charter, CLI, evaluation limits and discussion map.
- Added [three production screenshots](assets/README.md) and moved Xiao G to Community at 280 px. No library, survey, workflow or application changes.

## 2026-12-15 — Paper Library & Research IDE

- Added the [Research IDE](https://pengpengyi92.github.io/p-research/ide/), stable paper routes and eight browsing tracks. No existing weekly series, example, survey or homepage image was replaced.
- Linked LR001/LR002 and their ten source records in both directions. Added publication provenance, limitations and proposed studies. Retained previous review references and distinguished personal status from evidence.
- Added `presearch library add|build|check`, the permanent alias ledger and a generated web projection. Weekly sweeps now refresh both. [Maintainer guide](paper/LIBRARY.md).

## 2026-12-14 — Weekly discovery

- [Week 51](data/weekly/2026-W51.md) added 83 records. These are discovery signals, not independent replications.

## 2026-11-18 — HKUDS AutoSwarm

- [Research card](repo/ai/agents-and-swarms/autoswarm.md) on coordination costs and handoff reliability. The upstream agent was not run.

## 2026-11-13 — HKUDS AgentPilot model/policy-learning note

Added official-source-only deep dive of AgentPilot's Qwen3.5-9B proposer, held-out benchmark evaluation, local inference memory/cost model and proposed PFICC research-automation prototype. No personal screenshots or private DD records synced. Research-only, no models executed.

# Changelog

## [Unreleased] - 2026-11-13

### Added

- Optional synthetic DuckDB/Python PIT research example v0.1.0: versioned input,
  independent snapshots/labels, five wrong-query controls, future/label invariance,
  costs, missing-data handling and calendar purge/embargo. Negative results retained.
- EADB three-document delivery, manifests/test receipts and an original Socratic
  Tutor exercise pack; four root stdlib reference tests. Core dependencies,
  corpus/survey, imported skill bytes and root package version unchanged.

- Quant Python/SQL ten-repo public guide, dated metadata, primary sources,
  validation/failure ledger and falsifiable training protocol; PyPika PR3559.
- Five offline catalogue-integrity tests, separate from upstream software tests.

- Exact six-file Jane Street agent_skills snapshot, pinned to 7c6715c, under
  skills/jane-street-socratic-tutor/upstream; MIT copyright/license retained.
- Chinese origin, meaning, usage, safety and evaluation documentation; Git
  tree/blob and SHA-256 manifest, offline verifier and 13 integrity tests.
- No model or learning-effectiveness claim; no global skill installation,
  survey/corpus changes, or root package version bump.

## [0.2.0] - 2026-08-18

### Added

- Historical corpus backfill with non-overlapping date windows (`presearch backfill`) — corpus grew to 500+ papers across 2023-2026.
- Full-text verification (`presearch verify`): ar5iv-first with arXiv native HTML fallback, abs-page rejection, partial-response salvage, and `verified` metadata on database records.
- Survey outline v0.2: 7-section compute-allocation structure + inclusion criteria.
- Database record updates (atomic rewrite) for verification metadata.

## [0.1.0] - 2026-08-18

### Added

- Weekly frontier-AI pipeline: six-pillar arXiv sweep -> deterministic
  structuring -> append-only JSONL database -> cross-pillar clustering ->
  weekly digest + index + survey outline.
- `presearch` CLI: `weekly`, `fetch`, `db stats`, `survey`.
- Rate-limited arXiv client with retries and truncated-response salvage.
- GitHub Actions weekly cron with auto-commit.
- Offline unit tests (25 in the internal suite; ported subset here).
