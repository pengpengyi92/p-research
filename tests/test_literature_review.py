"""Offline contracts for the manually curated literature review series."""
from datetime import datetime, timedelta
import json
from pathlib import Path
import re
import unittest
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / "paper/literature-review"


class LiteratureReviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manifest = json.loads((REVIEW / "sources.json").read_text(encoding="utf-8"))
        cls.papers = cls.manifest["papers"]
        cls.reviews = {item["id"]: REVIEW / item["file"] for item in cls.manifest["reviews"]}

    def test_review_metadata_unique_and_traceable(self):
        self.assertEqual(self.manifest["schema_version"], 1)
        self.assertEqual(self.manifest["timezone"], "Asia/Shanghai")
        self.assertEqual(datetime.fromisoformat(self.manifest["reviewed_at"]).utcoffset(), timedelta(hours=8))
        self.assertEqual(len(self.papers), len({row["id"] for row in self.papers}))
        self.assertEqual(len(self.papers), len({row["primary_url"] for row in self.papers}))
        for row in self.papers:
            self.assertIn(row["review_id"], self.reviews)
            self.assertTrue(row["id"].startswith(row["review_id"] + "-"))
            self.assertTrue(row["title"] and row["authors_short"] and row["contribution"])
            url = urlparse(row["primary_url"])
            self.assertEqual(url.scheme, "https")
            self.assertIn(url.netloc, {"www.usenix.org", "arxiv.org", "proceedings.neurips.cc"})

    def test_each_source_has_matching_review_reference(self):
        for row in self.papers:
            text = self.reviews[row["review_id"]].read_text(encoding="utf-8")
            self.assertIn(row["id"], text)
            self.assertIn(row["primary_url"], text)
            self.assertIn(row["title"], text)

    def test_foundational_reviews_do_not_claim_executed_results(self):
        self.assertEqual(self.manifest["source_evidence"], "PRIMARY_ABSTRACT_CHECKED")
        self.assertEqual(self.manifest["full_text_review"], "PENDING")
        self.assertEqual(self.manifest["independent_reproduction"], "NOT_RUN")
        self.assertEqual(self.manifest["performance_claims"], "UNMEASURED")
        for row in self.papers:
            self.assertEqual(row["evidence"], "PRIMARY_ABSTRACT_CHECKED")
            self.assertEqual(row["full_text_review"], "PENDING")
            self.assertEqual(row["independent_reproduction"], "NOT_RUN")
        for path in self.reviews.values():
            text = path.read_text(encoding="utf-8")
            for term in ("NOT_RUN", "UNMEASURED", "Baseline", "Falsification", "Primary"):
                self.assertIn(term.lower(), text.lower(), (path.name, term))

    def test_local_navigation_and_source_registry(self):
        for path in list(REVIEW.glob("*.md")) + [ROOT / "README.md", ROOT / "paper/README.md"]:
            for href in re.findall(r"(?<!!)\[[^\]]+\]\(([^)\s]+)\)", path.read_text(encoding="utf-8")):
                if urlparse(href).scheme or href.startswith("#"):
                    continue
                target = (path.parent / href.split("#", 1)[0]).resolve()
                self.assertTrue(target.is_relative_to(ROOT.resolve()))
                self.assertTrue(target.exists(), (path.name, href))

    def test_public_release_is_notes_metadata_and_no_private_sources(self):
        self.assertTrue(all(path.suffix in {".md", ".json"} for path in REVIEW.iterdir()))
        for path in REVIEW.iterdir():
            text = path.read_text(encoding="utf-8")
            self.assertNotRegex(text, r"(?i)https://github\.com/pengpengyi92/(?:p[-_]?university|pinf|p[-_]?compute|p-dd|pwol)(?:/|\b)")
            self.assertNotRegex(text, r"github_pat_[A-Za-z0-9_]{30,}|gh[pousr]_[A-Za-z0-9]{30,}")


if __name__ == "__main__":
    unittest.main()
