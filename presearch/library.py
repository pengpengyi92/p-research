"""One identity ledger over the review sources, manual entries and weekly corpus."""
from __future__ import annotations

from datetime import datetime, timezone
import json
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from urllib.parse import unquote, urlsplit, urlunsplit, parse_qsl, urlencode, quote
from urllib.request import Request, build_opener, HTTPRedirectHandler
from html.parser import HTMLParser

from .arxiv_client import parse_atom
from .database import PaperDatabase

STATUSES = ["Collected", "Abstract Reviewed", "Full-text Reviewed", "Reproduced"]
IDENTIFIER = re.compile(r"PR-PAPER-([0-9]{6})")
ARXIV = re.compile(r"(?:[0-9]{4}\.[0-9]{4,5}|[a-z.-]+/[0-9]{7})(?:v[0-9]+)?", re.I)
PILLARS = {"LLM Reasoning / Test-time Compute": "01", "Agentic AI / Deep Research Systems": "02",
           "RL / Alignment / Safety": "06", "Multimodal / World Models": "07",
           "Efficient Training & Inference": "05", "Quant × AI": "08"}


def check(ok, message):
    if not ok:
        raise ValueError(message)


def canonical(url):
    parts = urlsplit(url.strip())
    host = parts.hostname
    check(parts.scheme in {"http", "https"} and host and "." in host and not parts.username
          and not parts.password and not parts.port and not re.search(r"[\s\\]", url), "Invalid URL: " + url)
    query = sorted((k, v) for k, v in parse_qsl(parts.query, keep_blank_values=True)
                   if not k.lower().startswith("utm_") and k not in {"fbclid", "gclid"})
    return urlunsplit(("https", host, parts.path.rstrip("/"), urlencode(query), ""))


def identity(value):
    """Normalize a paper locator, not an arbitrary string or a mutable title."""
    text = value.strip()
    if text.startswith(("https://", "http://")):
        url = canonical(text)
        u = urlsplit(url)
        if u.hostname in ("arxiv.org", "www.arxiv.org", "export.arxiv.org"):
            text = re.sub("^/(abs|pdf|html)/", "", u.path).removesuffix(".pdf")
            check(ARXIV.fullmatch(text), "Not an arXiv paper URL")
        elif u.hostname in {"doi.org", "dx.doi.org"}:
            text = unquote(u.path[1:])
        elif u.hostname == "dl.acm.org" and u.path.startswith("/doi/"):
            text = re.sub("^/doi/(pdf/|abs/)?", "", u.path)
        else:
            return "url:" + url
    text = re.sub(r"^(arxiv:|doi:|10\.48550/arxiv\.)", "", text, flags=re.I).lower()
    if ARXIV.fullmatch(text):
        return "arxiv:" + re.sub(r"v\d+$", "", text)
    check(re.fullmatch(r"10\.\d{4,9}/[^\s?#]+", text), "Expected arXiv ID, DOI or paper URL")
    return "doi:" + text


def aliases(row):
    keys = {identity(row["primary_url"])}
    for field, kind in (("doi", "doi"), ("arxiv_id", "arxiv")):
        if row.get(field):
            key = identity(row[field])
            check(key.startswith(kind + ":"), "Invalid " + field)
            keys.add(key)
    return keys


# Topic assignments are discovery hints, never claims about a method's use.
# Match titles rather than publishing protected abstracts in the web bundle.
TOPIC_ALIASES = {
    "Large Language Models": r"LLMs?|large language models?",
    "Test-time Compute": r"test.time|inference.time scaling",
    "Reasoning & Planning": r"reasoning|planning",
    "Verifiers": r"verifiers?|verification",
    "Intelligent Agents": r"agents?|agentic",
    "Multi-Agent Systems": r"multi.agent",
    "RAG": r"RAG|retrieval.augmented",
    "Tool Use": r"tool.use|tool.calling",
    "Benchmarking": r"benchmarks?|benchmarking",
    "Evaluation Engineering": r"evaluating|evaluation",
    "AI Safety": r"safety|alignment",
    "Trustworthy AI": r"trustworthy|trustworthiness",
    "KV Cache": r"KV.cache",
    "Efficient Inference": r"inference|decoding",
    "GPU Computing": r"GPUs?",
    "HPC": r"HPC|high.performance computing",
    "Reinforcement Learning": r"RL|reinforcement learning|RLVR",
    "Decision-making": r"decision.making",
    "Vision-Language Models": r"VLMs?|vision.language",
    "Video Understanding": r"video understanding|video QA",
    "Audio Intelligence": r"audio|speech",
    "World Models": r"world models?",
    "Quantitative Research": r"quantitative finance|trading|asset pricing|returns?|financial markets",
    "Financial Foundation Models": r"financial (foundation|language) models?",
    "Alpha Research": r"alpha|stock prediction",
    "Portfolio Optimization": r"portfolio",
}


def corpus_row(row, topics):
    track = PILLARS[row["pillar"]]
    title = row["title"]
    if re.search(r"\b(serving|kv[ -]cache|speculative decoding|inference scheduling)\b", title, re.I):
        track = "04"
    elif re.search(r"\b(benchmark\w*|reliability|evaluation|safety)\b", title, re.I):
        track = "03"
    matches = [topic for topic, pattern in topics.items() if pattern.search(title)]
    tagset = list(dict.fromkeys(matches + [row["pillar"], *row["methods"]]))
    return dict(title=title, authors=row["authors"], year=row["year"], track=track,
                tags=tagset, primary_url=row["url"], arxiv_id=row["arxiv_id"],
                secondary=[], collected_at=row["swept_on"], legacy_id=row["id"],
                reason="Weekly discovery · " + row["pillar"])


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def write(path, body):
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile("w", encoding="utf-8", newline="\n", dir=path.parent, delete=False) as out:
        out.write(body)
    Path(out.name).replace(path)


def compile_library(root, extra=None):
    data = root / "data"
    index = data / "library"
    review_dir = root / "paper/literature-review"
    register = read(review_dir / "sources.json")
    tracks = read(index / "tracks.json")
    track_ids = {track["id"] for track in tracks}
    patterns = {t: re.compile(r"\b(?:" + TOPIC_ALIASES.get(t, re.escape(t)) + r")\b", re.I)
                for track in tracks for t in track["topics"]}
    check(len(track_ids) == len(tracks) == 8, "Invalid tracks")
    previous = index / "ids.json"
    ledger = read(previous) if previous.exists() else {}
    serial = 0
    lookup = {}
    for pid, keys in ledger.items():
        check(IDENTIFIER.fullmatch(pid) and keys, "Invalid ledger entry: " + pid)
        serial = max(serial, int(pid[-6:]))
        for key in keys:
            check(key not in lookup, "Ambiguous ledger alias " + key)
            lookup[key] = pid

    records = {}
    reviews = {}
    for r in register["reviews"]:
        check(r["id"] not in reviews and re.fullmatch(r"LR\d+", r["id"]), "Duplicate or invalid review")
        check(Path(r["file"]).name == r["file"] and (review_dir / r["file"]).is_file(), "Missing review")
        reviews[r["id"]] = {**r, "papers": []}

    def add(src, origin):
        nonlocal serial
        check(isinstance(src["title"], str) and isinstance(src["authors"], list)
              and isinstance(src["year"], int), "Invalid title, author list or year")
        check(all(isinstance(v, str) and v.strip() for v in src["tags"]), "Invalid tag")
        keys = aliases(src)
        if src.get("legacy_id"):
            keys.add("legacy:" + src["legacy_id"])
        if origin == "Review":
            keys.add("source:" + src["id"])
        matched = {lookup[k] for k in keys if k in lookup}
        check(len(matched) <= 1, "Conflicting permanent IDs: " + str(matched))
        if matched:
            pid = matched.pop()
        else:
            serial += 1
            pid = f"PR-PAPER-{serial:06d}"
            check(IDENTIFIER.fullmatch(pid), "Identifier range exhausted")
        if "paper_id" in src:
            check(src["paper_id"] == pid, "Permanent ID mismatch " + pid)
        ledger[pid] = sorted(keys.union(ledger.get(pid, [])))
        lookup.update(dict.fromkeys(keys, pid))
        if origin == "Review":
            review = src["review_id"]
            check(review in reviews and pid not in reviews[review]["papers"], "Invalid review placement")
            reviews[review]["papers"].append(pid)
        if pid in records:
            existing = records[pid]
            if origin == "Review":
                existing["reviews"].append(review)
            if src.get("legacy_id"):
                existing["legacy_id"] = src["legacy_id"]
            return pid
        manual = origin != "Weekly"
        record = {k: src.get(k) for k in (
            "title", "authors", "year", "venue", "doi", "code_url", "track", "secondary", "tags",
            "reason", "question", "method", "summary", "limitations", "contribution", "legacy_id",
            "short", "first_public_year", "figure")}
        record.update(id=pid, origin=origin, url=canonical(src["primary_url"]),
                      arxiv_id=next((k[6:] for k in keys if k.startswith("arxiv:")), None),
                      reviews=[review] if origin == "Review" else [],
                      related=src.get("related", []),
                      collected_at=src.get("collected_at") or register["reviewed_at"],
                      reading_status=src.get("reading_status", "Collected"),
                      reproduction_status=src.get("independent_reproduction", "NOT_RUN"))
        if manual and src.get("code_url"):
            record["code_url"] = canonical(src["code_url"])
        records[pid] = record
        return pid

    # Review metadata wins over machine signals. IDs remain in the ledger even
    # when a work is withdrawn; a removed number can never be reused.
    for src in sorted(register["papers"], key=lambda p: p["paper_id"]):
        add(src, "Review")
    manual_path = index / "submissions.json"
    manual = read(manual_path) if manual_path.exists() else []
    for src in manual:
        add(src, "Manual")
    db = PaperDatabase(data)
    raw = db.load()
    check(len(raw) == sum(bool(line.strip()) for line in db.path.read_text(encoding="utf-8").splitlines()),
          "Cannot publish a partial corpus: malformed JSONL")
    for row in raw:
        add(corpus_row(row, patterns), "Weekly")
    added = None
    if extra:
        check(not aliases(extra).intersection(lookup), "Duplicate submission")
        added = add(extra, "Manual")
        manual.append({**extra, "paper_id": added})

    for pid, record in records.items():
        check(record["title"].strip() and record["authors"] and all(a.strip() for a in record["authors"])
              and 1000 <= record["year"] <= 2100, "Incomplete citation " + pid)
        check(record["track"] in track_ids and set(record["secondary"]) <= track_ids
              and record["track"] not in record["secondary"], "Invalid track " + pid)
        check(record["reading_status"] in STATUSES and
              (record["reading_status"] == "Reproduced") == (record["reproduction_status"] == "REPRODUCED"),
              "Invalid evidence status " + pid)
        check(datetime.fromisoformat(record["collected_at"].replace("Z", "+00:00")).tzinfo,
              "Timestamp must include timezone " + pid)
        check(all(ref in records and ref != pid for ref in record["related"]), "Broken relation " + pid)
    for rid, review in reviews.items():
        content = (review_dir / review["file"]).read_text(encoding="utf-8")
        check(review["papers"] and all(pid in content for pid in review["papers"]), "Broken review " + rid)
    catalog = dict(tracks=tracks, reviews=list(reviews.values()), statuses=STATUSES,
                   papers=sorted(records.values(), key=lambda r: r["id"]))
    outputs = {
        previous: "{\n" + ",\n".join(f'  "{k}": {encode(ledger[k])}' for k in sorted(ledger)) + "\n}\n",
        root / "docs/ide/library.json": encode(catalog) + "\n",
    }
    if extra:
        outputs[manual_path] = json.dumps(manual, ensure_ascii=False, indent=2) + "\n"
    return outputs, catalog, added


def build(root, *, check_only=False, extra=None):
    outputs, catalog, pid = compile_library(root, extra)
    for path, body in outputs.items():
        if path.exists() and path.read_text(encoding="utf-8") == body:
            continue
        check(not check_only, f"Stale output {path.name}: run presearch library build")
        write(path, body)
    return {"papers": len(catalog["papers"]), "reviews": len(catalog["reviews"]), "added": pid}


# Only contact known public metadata services. A submitted URL is not a
# general fetch target: for other publishers, supply their DOI instead.
PUBLISHERS = {"www.usenix.org", "proceedings.neurips.cc", "aclanthology.org",
              "proceedings.mlr.press", "openreview.net", "arxiv.org"}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def retrieve(url):
    request = Request(url, headers={"User-Agent": "P-Research/1.0 (https://github.com/pengpengyi92/p-research)"})
    with build_opener(NoRedirect()).open(request, timeout=18) as response:
        payload = response.read(2_000_001)
    check(len(payload) <= 2_000_000, "Oversized metadata response")
    return payload.decode("utf-8")


class CitationTags(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        name = (attrs.get("name") or "").lower()
        value = (attrs.get("content") or "").strip()
        if tag == "meta" and name.startswith("citation_") and value:
            self.fields.setdefault(name[9:], []).append(" ".join(value.split()))


def from_page(url, fetch):
    check(urlsplit(url).hostname in PUBLISHERS, "Unsupported publication host; supply its DOI")
    parser = CitationTags()
    parser.feed(fetch(url))
    fields = parser.fields

    def first(name):
        return fields.get(name, [None])[0]

    date = first("publication_date") or first("date") or first("online_date") or ""
    year = re.search(r"(?:19|20)\d{2}", date)
    check(first("title") and fields.get("author") and year, "Incomplete citation tags; try DOI")
    return dict(title=first("title"), authors=fields["author"], year=int(year[0]),
                venue=first("conference_title") or first("journal_title"),
                doi=first("doi"), primary_url=url)


def metadata(value, fetch=retrieve):
    key = identity(value)
    kind, code = key.split(":", 1)
    if kind == "arxiv":
        primary = "https://arxiv.org/abs/" + code
        try:
            feed = fetch("https://export.arxiv.org/api/query?id_list=" + quote(code))
            entries = parse_atom(feed)
        except OSError:
            entries = []
        if not entries:
            return dict(from_page(primary, fetch), arxiv_id=code)
        entry = entries[0]
        check(identity(entry["arxiv_id"]) == key, "arXiv returned a different paper")
        return dict(title=" ".join(entry["title"].split()), authors=entry["authors"],
                    year=int(entry["published"][:4]), arxiv_id=code, primary_url=primary)
    if kind == "doi":
        msg = json.loads(fetch("https://api.crossref.org/works/" + quote(code, safe="/")))["message"]
        check(identity(msg["DOI"]) == key, "Crossref returned a different DOI")
        authors = [a.get("name") or " ".join(filter(None, (a.get("given"), a.get("family"))))
                   for a in msg["author"]]
        return dict(title=msg["title"][0], authors=authors, year=msg["issued"]["date-parts"][0][0],
                    venue=(msg.get("container-title") or [None])[0], doi=code, primary_url="https://doi.org/" + code)
    return from_page(code, fetch)


def submit(root, value, track, tags, also, reason, fetch=retrieve):
    _, current, _ = compile_library(root)
    tracks = {t["id"] for t in current["tracks"]}
    check(track in tracks and set(also) <= tracks - {track}, "Choose distinct tracks 01 to 08")
    check(reason.strip(), "Give a collection rationale")
    key = identity(value)
    for row in current["papers"]:
        if key in aliases(dict(row, primary_url=row["url"])):
            return {"duplicate": row["id"]}
    info = metadata(value, fetch)
    for row in current["papers"]:
        if aliases(info) & aliases(dict(row, primary_url=row["url"])):
            return {"duplicate": row["id"]}
    info.update(track=track, tags=list(dict.fromkeys(tags)), secondary=sorted(set(also)),
                reason=reason.strip(), collected_at=datetime.now(timezone.utc).isoformat())
    return build(root, extra=info)


def configure(subparsers):
    command = subparsers.add_parser("library", help="Publish the Research IDE index")
    actions = command.add_subparsers(dest="action", required=True)
    actions.add_parser("build")
    actions.add_parser("check")
    ingest = actions.add_parser("add")
    ingest.add_argument("source", help="arXiv identifier, DOI or official publication page")
    ingest.add_argument("--track", required=True)
    ingest.add_argument("--also", action="append", default=[])
    ingest.add_argument("--tag", action="append", default=[])
    ingest.add_argument("--reason", required=True)
    return command


def run(root, args):
    if args.action == "add":
        return submit(root, args.source, args.track, args.tag, args.also, args.reason)
    return build(root, check_only=args.action == "check")
