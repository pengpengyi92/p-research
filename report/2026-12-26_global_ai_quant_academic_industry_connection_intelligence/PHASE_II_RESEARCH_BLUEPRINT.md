# Global AI × Quant Research–Industry Connection Intelligence
## Phase II Research Blueprint

- **Title:** Global AI × Quant Research–Industry Connection Intelligence — Phase II
- **Timestamp:** 2026-12-26 20:09 (Asia/Shanghai)
- **Status:** Research design baseline; evidence collection and empirical validation in progress
- **Phase I baseline:** Existing Global Connection graph: 911 people, 73 organizations, 1,283 relationships, 599 roster memberships (previously reported import-validation counts; revalidate against the current database before publication).

## 1. Research objective

Move from mapping who is connected to explaining how relationships form, how knowledge and talent move, and whether research capabilities are translated into deployable technology and commercial investment outcomes.

The three workstreams are:

1. **LLM Commercialization Graph** — trace financial LLM and agent research from papers and research groups into documented products, internal workflows, and deployed systems.
2. **Quant Research Talent Mobility Graph** — trace verified appointments, supervision, co-authorship, alumni links, and career transitions among universities, research institutes, industry labs, and quantitative firms.
3. **Academic-to-Investment Value Chain** — examine the chain from academic output through research capability, technology, strategy design, execution, risk management, and investment outcomes.

## 2. Core research questions

### Track A — LLM Commercialization Graph
- Which financial LLM, embedding, retrieval, ranking, and agent research outputs have documented downstream industry use?
- What is the evidence for a paper-to-product, paper-to-workflow, or research-to-deployment transition?
- Which institutions publish models, benchmarks, datasets, evaluation methods, or systems that are subsequently referenced by industry?
- Where is the evidence absent? Distinguish public research relevance from verified adoption.

### Track B — Quant Research Talent Mobility Graph
- Which people have verifiable roles spanning more than one university, research group, institute, or company?
- Which doctoral supervision, co-authorship, visiting appointments, alumni links, and employment transitions connect academic and quant-finance institutions?
- Which people or organizations act as bridges between otherwise separate communities?
- How do these connections change over time?

### Track C — Academic-to-Investment Value Chain
- What intermediate capabilities are required to turn a research result into a production technology?
- How can technology affect signal quality, research throughput, portfolio capacity, execution costs, operational reliability, or risk?
- Which links in the value chain have empirical evidence, and which remain hypotheses?
- What measurable incremental contribution can be attributed to a technology or research intervention?

## 3. Evidence and relationship ontology

Never collapse distinct relationship types into a generic “connection”. Use typed, dated, source-backed edges.

| Relation type | Meaning | Minimum evidence expectation |
|---|---|---|
| FORMAL_PARTNERSHIP | Formal institutional partnership | Official institutional or company announcement |
| EMPLOYMENT | Employment or public appointment | Official biography, employer profile, or dated CV |
| COAUTHORSHIP | Joint scholarly publication | Publisher, DOI, or recognized bibliographic record |
| SUPERVISION | Doctoral or research supervision | University profile, thesis record, or official lab page |
| ALUMNI | Education or alumni relationship | Official biography or institutional record |
| TALENT_MOBILITY | Transition between organizations | Dated profiles or reliable public career record at both ends |
| INDUSTRY_ENGAGEMENT | Talk, seminar, sponsorship, or conference participation | Event organizer or institution source; do not infer employment |
| RESEARCH_MEMBERSHIP | Membership in a research group or institute | Official roster or dated institutional page |
| TOPICAL_ASSOCIATION | Shared research interest only | Related publication or topic evidence; explicitly non-organizational |

Every edge should carry: source_id, target_id, relation_type, evidence_status, evidence_grade, source_url, source_title, observed_on, valid_from, valid_to, last_verified_at, and analyst_note. Preserve the original source record and append enrichment rather than overwriting provenance.

Suggested evidence grades:
- **A:** primary official source or original publication record.
- **B:** reputable secondary source corroborated by another independent source.
- **C:** single secondary source or incomplete public profile.
- **HYPOTHESIS:** plausible interpretation not yet established by evidence.

## 4. Data architecture

Keep the original Global Connection graph immutable as the baseline. Add an evidence-enrichment layer and analytical views.

Suggested entities:
- person
- organization
- research_group
- paper
- model_or_dataset
- product_or_workflow
- strategy_or_capability
- investment_outcome
- evidence_source

Suggested analytical tables:
- relationship_edge
- person_affiliation_period
- paper_industry_reference
- technology_adoption_case
- value_chain_link
- evidence_audit_log

Use stable IDs and explicit foreign keys. Store dates as ISO 8601. Keep source URL, retrieval date, evidence grade, and verification state on every evidence record. Avoid inferring causality from co-occurrence.

## 5. Analytical methods

### Network analysis
Use NetworkX for degree, betweenness, closeness, eigenvector centrality where appropriate, connected components, community detection, shortest paths, and bipartite projections. Report graph scope and filtering rules alongside every metric.

### Temporal analysis
Represent affiliations and edges with validity intervals. Build time-sliced graphs to distinguish current membership from historical affiliation and to observe mobility.

### Knowledge and commercialization analysis
Create paper → method/model/dataset → product/workflow → organization mappings. Require a documented evidence chain for each claimed adoption case. Label unverified intermediate links as hypotheses.

### Commercial value analysis
Map potential mechanisms to measurable outcomes:
- research productivity: time-to-experiment, experiment throughput, reproducibility;
- signal quality: out-of-sample IC, Rank IC, information ratio, decay, stability;
- execution: implementation shortfall, spread capture, market impact, fill quality;
- portfolio: capacity, turnover, drawdown, risk-adjusted return;
- operations: latency, availability, compute cost, model monitoring and failure rates;
- economics: incremental revenue, cost reduction, incremental P&L, and risk-adjusted contribution.

Do not attribute investment returns to a paper or technology without a defensible identification strategy and appropriate controls.

## 6. Initial case-study hypotheses

1. **Oxford-Man Institute → Man Group:** investigate as a long-running academic–industry research model. Separate documented institutional funding/partnership, research outputs, and any specific commercial deployment claims.
2. **HKUST FinNLP:** examine financial language models, embeddings, benchmarks, and ranking research; seek explicit evidence of external adoption rather than assuming it.
3. **Columbia FinAI / FinBen:** examine financial LLM and agent evaluation infrastructure and identify documented industry use.
4. **Cross-domain academic people:** investigate Rama Cont, Mihai Cucuringu, Chao Zhang, and other graph-identified individuals using dated primary biographies and publication records. Distinguish supervision, co-authorship, institute membership, employment, and invited talks.
5. **Quant firms:** use Jane Street, Man Group, QRT, Point72/Cubist, and Millennium as research targets, not as presumed adopters or partners.

These are research leads, not conclusions. Validate every case against source evidence.

## 7. First execution sequence

1. Snapshot and integrity-check the Phase I SQLite database; record row counts, schema, duplicate IDs, orphan edges, and provenance coverage.
2. Normalize organizations, people, and relation types without destroying original labels.
3. Prioritize 20–30 high-value candidate edges and people for primary-source verification.
4. Build three evidence registers, one per workstream.
5. Implement reproducible SQL views and Python/NetworkX notebooks.
6. Produce SVG figures for the network overview, talent mobility, commercialization pathways, and value-chain map.
7. Publish a Phase II report with confidence labels, limitations, and unresolved questions.
8. Update all project indexes only after the corresponding artifacts exist and have passed validation.

## 8. Deliverables

- Evidence register with source-level provenance.
- Normalized relationship-edge dataset and data dictionary.
- SQLite schema/migration and reproducible import/validation scripts.
- Python/NetworkX notebook with reproducible metrics.
- Three track-specific case-study registers.
- SVG network and value-chain figures.
- Phase II research report and limitations register.

## 9. Quality controls

- No unsupported claims of partnership, employment, deployment, or investment impact.
- Public speaking engagements are not employment.
- Alumni status is not a current institutional affiliation.
- Shared topics are not proof of collaboration.
- Co-authorship is not proof of commercial adoption.
- Network centrality is not proof of influence or economic value.
- Every reported count must specify database snapshot, filters, and timestamp.
- Every commercialization or investment-impact claim must state its evidence and uncertainty.

## 10. Immediate priority

Start with **Track C — Academic-to-Investment Value Chain** as the integrative framework, while collecting evidence in Tracks A and B. The value-chain model defines what evidence the other two tracks need to supply: research provenance, talent/capability links, technology transfer, implementation, and measurable outcomes.

---
*Prepared as the Phase II research design baseline. No unverified industry adoption or investment-return claim is asserted by this document.*
