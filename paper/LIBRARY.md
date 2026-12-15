# P-Research | Paper Library & Research IDE

2026-12-15 · Pengyi Peng · [IDE](https://pengpengyi92.github.io/p-research/ide/) · [Review collection](literature-review/README.md)

Run from the repository root with Python 3.10+ (standard library only). The original weekly, verification, snapshot, survey and RSS commands are unchanged.

```sh
python -m presearch.cli library build
python -m presearch.cli library check
python -m unittest discover -s tests
python -m http.server 5197 --bind 127.0.0.1 --directory docs/ide
```

Open http://127.0.0.1:5197/ in a browser. A static server is required for JSON fetch. GitHub Pages publishes the existing main:/docs tree. Only commit reviewed public inputs and generated files. No server, login or cross-device synchronization is required.

## Intake

This example safely identifies an existing record. Substitute another source to make a real addition.

```sh
python -m presearch.cli library add https://arxiv.org/abs/2309.06180v2 --track 04 --also 05 --tag "KV Cache" --reason "Compare allocation under matched traffic"
```

- Supported locators: arXiv abs/PDF, raw ID, doi.org or plain DOI (Crossref), or HTTPS proceedings pages with citation tags on USENIX, NeurIPS, ACL Anthology, PMLR or OpenReview. Unsupported tags, redirects, network or provider errors: use a supported DOI or curate the original page manually. Never guess missing credits. No PDFs, abstracts or third-party figures are mirrored.
- Add one record at a time on an up-to-date checkout. Use [tracks](../data/library/tracks.json) 01–08; repeat --also and --tag. Review the returned ID, source, authors, track and year. Suggestions and discovered records start as Collected / NOT_RUN. A duplicate returns its existing ID. A submission updates the index immediately; reload the local IDE. Public deployment requires committing the reviewed outputs to main.
- The source of truth is the [review registry](literature-review/sources.json), the [weekly corpus](../data/papers.jsonl) and the small manual intake file data/library/submissions.json (created on first new submission). Edit the latter for original notes, method, contribution, limitations, code and related IDs. For new reviews, follow [the template](literature-review/REVIEW_TEMPLATE.md), retain the original local citation key and reference the published paper ID. The review owns its synthesis, proposed experiment and metrics. Status changes require evidence and review. No automatic upgrade from machine verification, browsing or bookmarking.
- The [append-only identity map](../data/library/ids.json) holds aliases, not another bibliography. Numeric slots do not depend on current order or topic. Keep every old alias, including retired IDs. A new source must match a known DOI, versionless arXiv ID, canonical page, source or legacy key to reuse an ID. Sources with no shared identifier require human reconciliation. Never merge on title alone. If two existing IDs collide, stop and resolve against the primary papers. Rebase concurrent submissions before committing and rerun build and check. Do not hand-edit the [generated projection](../docs/ide/library.json).
- The weekly job rebuilds after research updates. The projection includes metadata, citations and original notes, not full abstracts or source code. First-public dates and journal/conference years can differ. Preprint-only items use their arXiv publication year. Automated tracks are hints derived from the six pillars and title patterns, not verified venue assignments.

## Evidence and navigation

Use Featured for the manual selection. Search from there spans all records. In a specific track, collection or review, browse that subset. Filter by topic, track, personal/registry reading status or acquisition source. Bookmarks, notebook text, theme and personal status are localStorage preferences keyed by permanent ID, never upstream evidence. Clear site data to remove them. Search status uses the personal override when present; a paper's panel separately identifies its registry evidence. Personal Markdown exports are local downloads.

Literature Discovery → Paper Collection → Literature Review → Research Gap → Research Hypothesis → Experiments → Research Output. Keep falsifiers, comparators and held-out evaluation explicit. A design diagram is not a measured result.
