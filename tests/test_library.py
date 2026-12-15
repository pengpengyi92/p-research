"""Offline invariants for the joined paper catalogue and ingestion workflow."""
import json
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory
import unittest

from presearch.library import build, compile_library, identity, metadata, submit

ROOT = Path(__file__).resolve().parents[1]


class LibraryTest(unittest.TestCase):
    def setUp(self):
        sandbox = TemporaryDirectory()
        self.addCleanup(sandbox.cleanup)
        self.root = root = Path(sandbox.name)
        shutil.copytree(ROOT / "paper/literature-review", root / "paper/literature-review")
        (root / "data/library").mkdir(parents=True)
        shutil.copy(ROOT / "data/library/tracks.json", root / "data/library")
        self.path = root / "data/papers.jsonl"
        with (ROOT / "data/papers.jsonl").open(encoding="utf8") as corpus:
            self.seed = [json.loads(next(corpus)) for _ in range(2)]
        self.rows(self.seed)
        build(root)

    def rows(self, papers):
        self.path.write_text("".join(json.dumps(p) + "\n" for p in papers), encoding="utf8")

    def catalog(self):
        return compile_library(self.root)[1]["papers"]

    def test_public_artifacts(self):
        result = build(ROOT, check_only=True)
        self.assertGreaterEqual(result["papers"], 1692)
        records = compile_library(ROOT)[1]["papers"]
        self.assertEqual(len(records), len({p["id"] for p in records}))
        self.assertEqual(records[0]["id"], "PR-PAPER-000001")
        self.assertEqual(records[9]["reviews"], ["LR002"])
        self.assertIn("05", records[1]["secondary"])
        self.assertTrue(all(p["reading_status"] == "Collected" for p in records if p["origin"] == "Weekly"))
        self.assertNotIn("abstract", records[-1])

    def test_reserved_ids_survive_reordering_revision_and_removal(self):
        before = self.catalog()[-2:]
        a, b = self.seed
        a = dict(a, title="A new title", id="changed", pillar="Quant × AI",
                 arxiv_id=a["arxiv_id"].split("v1")[0] + "v8", url=a["url"].split("v1")[0] + "v8")
        self.rows([b, a])
        self.assertEqual(self.catalog()[-2]["id"], before[0]["id"])
        self.assertEqual(self.catalog()[-2]["title"], "A new title")
        self.rows([a])
        build(self.root)
        self.rows([a, dict(b, id="another", arxiv_id="2001.02345", url="https://arxiv.org/abs/2001.02345")])
        self.assertGreater(self.catalog()[-1]["id"], before[-1]["id"])

    def test_aliases_and_no_network_for_known_work(self):
        for item in ("2309.06180v7", "https://arxiv.org/pdf/2309.06180v1.pdf",
                     "doi:10.1145/3600006.3613165", "https://doi.org/10.1145/3600006.3613165",
                     "https://doi.org/10.48550/arXiv.2309.06180"):
            self.assertEqual(submit(self.root, item, "04", [], [], "check", self.fail),
                             {"duplicate": "PR-PAPER-000002"})
        self.assertEqual(identity("http://WWW.Example.org/Item/?utm_medium=1&ref=2#x"),
                         identity("https://www.example.org/Item?ref=2"))
        self.assertEqual(submit(self.root, "https://www.usenix.org/conference/osdi22/presentation/yu/",
                                "04", [], [], "test", self.fail)["duplicate"], "PR-PAPER-000001")

    def test_weekly_match_does_not_override_review(self):
        row = dict(self.seed[0], url="https://arxiv.org/abs/2309.06180v3", arxiv_id="2309.06180v3")
        self.rows([row])
        with self.assertRaisesRegex(ValueError, "Conflicting permanent IDs"):
            self.catalog()  # A different published ID already owns this legacy key.
        row["id"] = "new-sweep-key"
        self.rows([row])
        papers = self.catalog()
        self.assertEqual(len(papers), 10)
        self.assertEqual(papers[1]["origin"], "Review")
        self.assertEqual(papers[1]["legacy_id"], row["id"])

    def test_invalid_record_and_relation_rejected(self):
        path = self.root / "paper/literature-review/sources.json"
        manifest = json.loads(path.read_text(encoding="utf8"))
        for patch in ({"track": "09"}, {"related": ["PR-PAPER-999999"]},
                      {"reading_status": "Reproduced"}, {"review_id": "LR888"},
                      {"doi": "10.1145/3600006.3613165"}, {"primary_url": "javascript:alert(1)"}):
            obj = json.loads(json.dumps(manifest))
            obj["papers"][0].update(patch)
            path.write_text(json.dumps(obj), encoding="utf8")
            with self.assertRaises(ValueError, msg=patch):
                build(self.root)

    def test_ingest_doi_page_and_atom(self):
        def fake(url):
            if "crossref.org" in url:
                return json.dumps({"message": {"title": ["Sample"], "DOI": "10.5555/abc",
                    "issued": {"date-parts": [[2024]]}, "author": [{"name": "Test Author"}]}})
            if "usenix" in url:
                return ('<meta name="citation_title" content="Example">'
                        '<meta name="citation_date" content="2025/03">'
                        '<meta name="citation_author" content="A. Author">'
                        '<meta name="citation_doi" content="10.5555/abc">')
            return ('<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Sample</title>'
                    '<id>http://arxiv.org/abs/2001.12345v1</id><published>2020-01-02</published>'
                    '<author><name>B. Author</name></author></entry></feed>')
        first = submit(self.root, "10.5555/ABC", "05", ["GPU Computing"], ["04"], "Study", fake)
        page = submit(self.root, "https://www.usenix.org/example", "04", [], [], "Test", fake)
        self.assertEqual(first["added"], page["duplicate"])
        submit(self.root, "2001.12345", "03", [], [], "Test", fake)
        last = self.catalog()[-1]
        self.assertEqual(last["reading_status"], "Collected")
        self.assertEqual(last["reproduction_status"], "NOT_RUN")
        self.assertEqual(last["authors"], ["B. Author"])
        build(self.root, check_only=True)
        with self.assertRaises(ValueError):
            metadata("https://example.org/unknown", self.fail)
        with self.assertRaises(ValueError):
            submit(self.root, "2001.12346", "99", [], [], "bad track", self.fail)

    def test_malformed_and_stale_data_cannot_ship(self):
        self.rows([])
        with self.assertRaises(ValueError):
            build(self.root, check_only=True)
        self.path.write_text("{bad json", encoding="utf8")
        with self.assertRaises(ValueError):
            build(self.root)
