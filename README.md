<h1 align="center">P-Research</h1>

<p align="center">
  <strong>The Open AI Research Commons</strong><br>
  Discover papers. Explore ideas. Build reproducible research.
</p>

<p align="center">
  <a href="https://github.com/pengpengyi92/p-research"><img src="https://img.shields.io/github/stars/pengpengyi92/p-research?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/pengpengyi92/p-research/forks"><img src="https://img.shields.io/github/forks/pengpengyi92/p-research" alt="GitHub forks"></a>
  <a href="https://github.com/pengpengyi92/p-research/issues"><img src="https://img.shields.io/github/issues/pengpengyi92/p-research" alt="Open issues"></a><br>
  <a href="https://github.com/pengpengyi92/p-research/actions/workflows/library.yml"><img src="https://github.com/pengpengyi92/p-research/actions/workflows/library.yml/badge.svg?branch=main" alt="Paper Library CI"></a>
  <a href="https://github.com/pengpengyi92/p-research/actions/workflows/weekly.yml"><img src="https://github.com/pengpengyi92/p-research/actions/workflows/weekly.yml/badge.svg?branch=main" alt="Weekly Discovery"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/pengpengyi92/p-research" alt="MIT license"></a>
  <a href="https://github.com/pengpengyi92/p-research/commits/main/"><img src="https://img.shields.io/github/last-commit/pengpengyi92/p-research/main" alt="Last update"></a>
</p>

<p align="center">
  <strong><a href="https://pengpengyi92.github.io/p-research/ide/">Research IDE</a></strong> ·
  <a href="https://pengpengyi92.github.io/p-research/">Research Website</a> ·
  <a href="https://pengpengyi92.github.io/p-research/ide/#all">Paper Library</a> ·
  <a href="https://pengpengyi92.github.io/p-research/ide/#reviews">Literature Reviews</a> ·
  <a href="https://pengpengyi92.github.io/p-research/ide/#topics">Research Topics</a> ·
  <a href="https://github.com/pengpengyi92/p-research/discussions/25">Community</a>
</p>

## 🖥️ Research IDE

**[Open the Research IDE](https://pengpengyi92.github.io/p-research/ide/)** to search AI papers, follow a question across studies and keep a reading notebook. No installation or account required.

[![Research IDE showing the Paper Library search bar, eight research tracks and paper cards with permanent IDs](assets/screenshots/research-ide-overview.webp)](https://pengpengyi92.github.io/p-research/ide/)

## 📢 Updates

- **2026-12-15** 🚀 [Research IDE](paper/LIBRARY.md) launched with permanent paper IDs and a browser-local notebook.
- **2026-12-15** 📖 [LR001 and LR002](paper/literature-review/README.md) connect serving and agent evaluation questions to ten source papers.
- **2026-12-14** 📚 [Weekly discovery](data/weekly/2026-W51.md) added 83 arXiv records from 95 candidates.
- **2026-11-18** 🔬 [AutoSwarm](repo/ai/agents-and-swarms/autoswarm.md) outlines a single-agent baseline for studying handoff failures and coordination costs.
- **2026-11-13** 🔬 [AgentPilot](docs/research/2026-11-13-hkuds-agentpilot-9b-policy-learning.md) examines policy learning, held-out evaluation and inference costs. Independent runs: `NOT_RUN`.

[Changelog](CHANGELOG.md) · [Research archive](update/2026-12-15-research-guide.md) · [Weekly digests](data/weekly/)

## ✨ Features

- **Find a paper.** Search by title, author, topic or ID. Filter across research tracks, then bookmark a paper for later.
- **Read in context.** Follow links between a paper, its sources and the reviews that cite it. Export notebook entries as Markdown.
- **Check the evidence.** Trace a [weekly discovery](data/index.md) to its record, inspect the [review sources](paper/literature-review/sources.json) or [challenge a claim](https://github.com/pengpengyi92/p-research/discussions/25).

## 📚 Paper Library

Try [PR-PAPER-000002 · PagedAttention](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000002). The paper explains how to allocate memory in blocks. Use the Research Notebook to write down a harder question: **if more requests fit in memory, do they also finish sooner?**

[![PagedAttention paper reader with permanent ID PR-PAPER-000002, research summary, blank Research Notebook and link to LR001](assets/screenshots/research-ide-paper-reader.webp)](https://pengpengyi92.github.io/p-research/ide/#paper/PR-PAPER-000002)

**Notes, bookmarks and reading status stay in this browser.** They do not sync across devices or change the public record. Export notes before clearing site data.

## 📖 Literature Reviews

[LR001 · LLM serving](https://pengpengyi92.github.io/p-research/ide/#review/LR001) proposes replaying the same requests under different scheduling policies. Compare first-token latency and completed tasks under one memory budget.

[![LR001 literature review with its hypothesis, scheduling comparison, proposed benchmarks and source papers](assets/screenshots/research-ide-literature-review.webp)](https://pengpengyi92.github.io/p-research/ide/#review/LR001)

[LR002 · Agent reliability](https://pengpengyi92.github.io/p-research/ide/#review/LR002) asks what evidence shows that an agent actually completed a task.

Both scoping reviews draw on primary abstracts. Their proposed experiments are **`NOT_RUN`** and gains **`UNMEASURED`**. Neither reports an independent reproduction.

## 🔬 Research Directions

P-Research is **AI-first**. Six [discovery pillars](update/2026-12-15-research-guide.md#what-it-tracks-6-pillars) cover reasoning, agents, efficient training and inference, alignment and safety, multimodal systems and **Quant × AI** as an application branch. Evaluation connects them.

[Research charter](docs/discussion/2026-08-31-eval-core-and-pat-charter.md) · [Research notes](docs/research/README.md) · [Repository guides](repo/README.md) · [VideoRAG / AudioRAG proposal](docs/research/2026-11-12-videorag-audiorag-agenda.md) · [Quant × AI benchmarks](docs/harness/README.md)

## 🏗️ Architecture

The weekly arXiv pipeline structures and deduplicates metadata. The [library builder](paper/LIBRARY.md) combines these records with curated papers, preserves ID aliases and generates a static index for the IDE. Eight browsing tracks let one paper appear in several contexts under the same ID.

Automated discovery is a research signal. [Full-text verification](update/2026-12-15-research-guide.md#full-text-verification-m2) checks tags against source text. Neither step reproduces an experiment.

## ⚡ Quick Start

[Read online](https://pengpengyi92.github.io/p-research/ide/) or run the checked-in library locally with Python 3.10+ and its standard library:

```sh
git clone https://github.com/pengpengyi92/p-research.git
cd p-research
python -m presearch.cli library check
python -m http.server 5197 --bind 127.0.0.1 --directory docs/ide
```

Open `http://127.0.0.1:5197/`. See [paper intake and rebuilds](paper/LIBRARY.md) or the [weekly CLI guide](update/2026-12-15-research-guide.md#quickstart).

## 📄 Publications

[PRDT: Research as a Quant Problem](docs/papers/paper2-prdt-system.md) and [Agent-Native Trading Systems](docs/papers/paper3-quant-ai.md) are working drafts. The [living survey](data/survey/draft.md) draws on the same corpus. [PDF editions](docs/papers/README.md)

This independent research commons is not a conference or a peer-reviewed publication venue.

## 🗺️ Roadmap

- Check the [review sources](paper/literature-review/README.md) against full texts and extend coverage beyond the initial reading list.
- Resolve the [survey audit](data/survey/audit-report.md) findings before submission. The December 14 audit recorded two failures and two warnings.
- Seek two independent human reviews. See the [historical roadmap](update/2026-12-15-research-guide.md#roadmap).

## 🤝 Community

<p align="center">
  <img src="assets/p-research-book-nap.webp" width="280" alt="Xiao G in a green bandana, asleep on an open book">
</p>

Found a questionable tag? Share the paper ID, the source passage and your correction in [Discussions](https://github.com/pengpengyi92/p-research/discussions/25). For a focused pull request, read the [contribution guide](CONTRIBUTING.md) and [agent instructions](AGENTS.md).

## 📜 License & Citation

Code: [MIT](LICENSE). Data in `data/`: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Third-party works retain their own licenses.

Cite the original paper for its findings. For a P-Research record or review, include the permanent ID, link and repository revision or access date.
