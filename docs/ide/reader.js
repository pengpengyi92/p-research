"use strict";
const $ = (selector) => document.querySelector(selector);
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const repo = "https://github.com/pengpengyi92/p-research";
const icons = {
  library: "M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z",
  reviews: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  note: "M5 3h14v18H5zM3 7h4M3 12h4M3 17h4M11 8h5M11 12h5",
  save: "M6 3h12v18l-6-4-6 4z",
  time: "M21 12A9 9 0 1 1 3 12a9 9 0 1 1 18 0M12 6v6l4 2",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  search: "M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 1 1 13 0M15 15l6 6",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12",
  menu: "M3 6h18M3 12h18M3 18h18",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1",
  close: "M5 5l14 14M19 5L5 19",
  filter: "M4 6h16M7 12h10M10 18h4",
};
const icon = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[name] +
  '"/></svg>';
const abbreviate = (a) => esc(a[0]) + (a.length > 1 ? " et al." : "");
const field = (s, v) =>
  "<section><h2>" + s + "</h2><p>" + esc(v) + "</p></section>";

const byId = new Map();
let db,
  view,
  arg,
  listed = [],
  page = 1;
const main = $("#workspace");
const memory = new Map();
function get(key, fallback) {
  try {
    return (
      memory.get(key) ??
      JSON.parse(localStorage.getItem("presearch:1:" + key) ?? "null") ??
      fallback
    );
  } catch {
    return memory.get(key) ?? fallback;
  }
}
function set(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem("presearch:1:" + key, JSON.stringify(value));
    return true;
  } catch {
    notice("Storage unavailable. Changes are temporary.");
    return false;
  }
}
const personal = (p) => get(p.id, {});
const update = (p, patch) => set(p.id, { ...personal(p), ...patch });
let timer;
function notice(text) {
  $("#live").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#live").textContent = ""), 3100);
}
function theme(light) {
  document.documentElement.classList.toggle("light", light);
  $("#theme").innerHTML = icon(light ? "moon" : "sun");
  $("#theme").ariaLabel = light
    ? "Switch to dark mode"
    : "Switch to light mode";
}
theme(get("light", false));
$("#theme").onclick = () => {
  const light = !document.documentElement.classList.contains("light");
  theme(light);
  set("light", light);
};
$("#repository").innerHTML =
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 21v-3c-4 1-4-2-6-2m12 5v-3c0-1-.3-2-1-2 5-.6 7-3 7-7 0-1.4-.6-2.6-1.6-3.6.2-1.1.2-2.1-.3-3-1-.2-2.4.4-4 1.4a13 13 0 0 0-6 0C7.5 2.8 6 2.2 5 2.4c-.5.9-.5 1.9-.3 3C3.7 6.4 3 7.6 3 9c0 4 2 6.4 7 7-.7.4-1 1-1 2"/></svg> GitHub';
$("#menu").innerHTML = icon("menu");
function menu(show) {
  document.body.classList.toggle("open", show);
  $("#menu").setAttribute("aria-expanded", show);
  $("#scrim").hidden = !show;
  if (show) $("#navigation a")?.focus();
}
$("#menu").onclick = () => menu(!document.body.classList.contains("open"));
$("#scrim").onclick = () => menu(false);
$("#rail").onclick = (e) => {
  if (e.target.closest("a")) menu(false);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
  if (
    e.key === "/" &&
    !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) &&
    $("#search")
  ) {
    e.preventDefault();
    $("#search").focus();
  }
});
const count = (n) => n.toLocaleString("en-US");
const words = {
  featured: "Paper Library",
  all: "All papers",
  recent: "Recently added",
  saved: "Bookmarks",
  notes: "My notebook",
  reviews: "Literature Reviews",
  review: "Literature Reviews",
  track: "Research tracks",
  paper: "Paper reader",
  years: "Annual collections",
  topics: "Topic collections",
};
const inTrack = (p, id) => p.track === id || p.secondary.includes(id);
const number = (p) => Number(p.id.slice(-6));
const featured = (p) => p.origin !== "Weekly";
function navigation() {
  const entry = (path, name, glyph, n) =>
    '<a href="#' +
    path +
    '" ' +
    (path === view + (arg ? "/" + arg : "") ? 'aria-current="page"' : "") +
    ">" +
    glyph +
    "<span>" +
    esc(name) +
    "</span>" +
    (n == null ? "" : "<small>" + count(n) + "</small>") +
    "</a>";
  $("#navigation").innerHTML =
    '<div class="nav-head">Workspace</div>' +
    entry("featured", "Paper Library", icon("library")) +
    entry("reviews", "Literature Reviews", icon("reviews"), db.reviews.length) +
    entry("notes", words.notes, icon("note")) +
    '<div class="nav-head">Research tracks</div>' +
    db.tracks
      .map((t) =>
        entry("track/" + t.id, t.title, '<i class="spine t' + t.id + '"></i>'),
      )
      .join("") +
    '<div class="nav-head">Collections</div>' +
    entry(
      "saved",
      "Bookmarks",
      icon("save"),
      db.papers.filter((p) => personal(p).saved).length,
    ) +
    entry("recent", "Recently added", icon("time")) +
    entry("topics", "Topics", icon("layers")) +
    entry("years", "By year", icon("reviews"));
}
const colors = [
  "#c67752",
  "#6592a5",
  "#92a972",
  "#bd9060",
  "#7b86ae",
  "#b9777e",
  "#689d93",
  "#aa8ac0",
  "#568aab",
  "#b99750",
];
function cover(p) {
  const n = number(p) - 1;
  // Individual line engravings. No third-party covers or publisher artwork.
  let lines = "";
  for (let i = 0; i < 23; i++) {
    const a = i * 0.3 + n;
    switch (n % 5) {
      case 0:
        lines +=
          '<path d="M-5 ' +
          (37 + i * 1.8) +
          " C20 " +
          (14 + i * 2) +
          " 46 " +
          (83 - i * 1.8) +
          " 98 " +
          (33 + i * 1.7) +
          '"/>';
        break;
      case 1:
        lines +=
          '<ellipse cx="47" cy="56" rx="32" ry="13" transform="rotate(' +
          i * 8 +
          ' 47 56)"/>';
        break;
      case 2:
        lines +=
          '<path d="M' +
          i * 4 +
          " 86L48 " +
          (19 + i * 0.8) +
          " 90 " +
          (47 + i * 1.5) +
          '"/>';
        break;
      case 3:
        lines +=
          '<ellipse cx="48" cy="' +
          (27 + i * 2.5) +
          '" rx="' +
          (28 + 7 * Math.sin(a)) +
          '" ry="9"/>';
        break;
      default:
        lines +=
          '<rect x="23" y="33" width="47" height="47" transform="rotate(' +
          i * 4 +
          ' 46 56) scale(1)"/>';
    }
  }
  return (
    '<div class="cover" aria-hidden="true" style="--book:' +
    colors[n % 10] +
    '"><svg viewBox="0 0 92 128" fill="none" stroke="currentColor" stroke-width=".64">' +
    lines +
    "</svg><b>" +
    esc(p.short?.split(" /")[0] || "P–Research") +
    "</b><span>" +
    esc(p.venue || "arXiv") +
    " · " +
    p.year +
    "</span></div>"
  );
}
function mark(p) {
  const saved = !!personal(p).saved;
  return (
    '<button class="icon mark" data-save="' +
    p.id +
    '" aria-label="' +
    (saved ? "Remove bookmark" : "Bookmark") +
    " " +
    p.id +
    '" aria-pressed="' +
    saved +
    '">' +
    icon("save") +
    "</button>"
  );
}
function card(p) {
  const state = personal(p);
  return (
    '<article class="book">' +
    cover(p) +
    '<div class="copy"><div class="meta">' +
    p.id +
    '</div><h2><a href="#paper/' +
    p.id +
    '">' +
    esc(p.title) +
    "</a></h2>" +
    '<p class="byline">' +
    abbreviate(p.authors) +
    " · " +
    esc(p.venue || (p.arxiv_id ? "arXiv" : "DOI")) +
    " " +
    p.year +
    "</p>" +
    '<div class="foot"><span class="tag t' +
    p.track +
    '">' +
    esc(p.tags[0] || "Manual") +
    '</span><span class="status ' +
    esc((state.status || p.reading_status).split(" ")[0]) +
    '">' +
    esc(state.status || p.reading_status) +
    "</span></div></div>" +
    mark(p) +
    "</article>"
  );
}

const option = (v, label = v) =>
  '<option value="' + esc(v) + '">' + esc(label) + "</option>";
const select = (label, id, options) =>
  '<select aria-label="' +
  esc(label) +
  '" id="' +
  id +
  '">' +
  option("", label) +
  options +
  "</select>";
let filters = { q: "", track: "", topic: "", status: "", sort: "", origin: "" };
function filtered() {
  const terms = filters.q.toLowerCase().trim().split(/\s+/);
  const globalSearch =
    view === "featured" &&
    (filters.q.trim() ||
      filters.track ||
      filters.origin ||
      filters.topic ||
      filters.status);
  const pool = globalSearch ? db.papers : listed;
  if (view === "featured") {
    const current = globalSearch ? "#all" : "#featured";
    main.querySelectorAll(".tabs a").forEach((a) => {
      if (a.hash === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  return pool
    .filter(
      (p) =>
        (!filters.track || inTrack(p, filters.track)) &&
        (!filters.topic || p.tags.includes(filters.topic)) &&
        (!filters.status ||
          (personal(p).status || p.reading_status) === filters.status) &&
        (!filters.origin || filters.origin === p.origin) &&
        terms.every((term) => p.search.includes(term)),
    )
    .sort((a, b) => {
      switch (filters.sort || view) {
        case "year":
          return b.year - a.year;
        case "old":
          return a.year - b.year;
        case "recent":
          return Date.parse(b.collected_at) - Date.parse(a.collected_at);
        case "first":
          return Date.parse(a.collected_at) - Date.parse(b.collected_at);
        default:
          return number(a) - number(b);
      }
    });
}
function display() {
  const results = filtered(),
    rows = results.slice(0, 24 * page);
  $("#total").textContent =
    count(results.length) + " " + (results.length === 1 ? "paper" : "papers");
  $("#results").innerHTML =
    rows.map(card).join("") ||
    '<div class="empty">No papers in this selection. <a href="#all">Browse the full library</a> or <button id="clear">reset filters</button>.</div>';
  $("#more").hidden = rows.length === results.length;
  $("#results").classList.toggle("compact", get("compact", false));
  for (const b of main.querySelectorAll("[data-mode]"))
    b.setAttribute(
      "aria-pressed",
      String((b.dataset.mode === "list") === get("compact", false)),
    );
  if ($("#clear")) $("#clear").onclick = resetFilters;
}
function resetFilters() {
  for (const key in filters) filters[key] = "";
  page = 1;
  library();
}
function tabs() {
  // A second click on the active hash doesn't fire a hashchange. Restore
  // the curated selection when returning from a whole-library query.
  return (
    '<div class="tabs">' +
    [
      ["featured", "Featured"],
      ["all", "All papers"],
      ["recent", "Recent"],
      ["saved", "Bookmarks"],
    ]
      .map(
        ([key, t]) =>
          '<a href="#' +
          key +
          '" ' +
          (key === view ? 'aria-current="page"' : "") +
          ">" +
          t +
          "</a>",
      )
      .join("") +
    "</div>"
  );
}
function mast(title, subtitle) {
  return (
    '<div class="mast"><div><h1>' +
    esc(title) +
    "</h1><p>" +
    subtitle +
    "</p></div></div>"
  );
}
function library() {
  const track = db.tracks.find((t) => t.id === arg);
  let title = "Paper Library";
  let sub =
    count(db.papers.length) +
    " papers <i>·</i> " +
    db.tracks.length +
    " research tracks <i>·</i> " +
    db.reviews.length +
    " literature reviews";
  listed = db.papers;
  if (view === "featured") listed = listed.filter(featured);
  if (view === "saved") listed = listed.filter((p) => personal(p).saved);
  if (view === "track" && track) {
    listed = listed.filter((p) => inTrack(p, arg));
    title = track.title;
    sub = "Research track " + arg + " · " + count(listed.length) + " papers";
  }
  if (view === "notes") {
    listed = listed.filter((p) => personal(p).note || personal(p).status);
    title = words.notes;
    sub = "Your notes and reading progress · stored only in this browser";
  }
  if (view === "topics" || view === "years") {
    const byYear = view === "years";
    title = words[view];
    sub = byYear
      ? "Browse by publication or preprint year"
      : "Browse cross-listed topics across the eight tracks";
    if (arg)
      listed = listed.filter((p) =>
        byYear ? String(p.year) === arg : p.tags.includes(arg),
      );
    title = arg || title;
    if (!arg) {
      const links = (keys) =>
        '<div class="topic-links">' +
        keys
          .map(
            (key) =>
              '<a href="#' +
              view +
              "/" +
              encodeURIComponent(key) +
              '">' +
              esc(key) +
              " <small>" +
              count(
                listed.filter((p) =>
                  byYear ? String(p.year) === key : p.tags.includes(key),
                ).length,
              ) +
              "</small></a>",
          )
          .join("") +
        "</div>";
      main.innerHTML =
        mast(title, sub) +
        (byYear
          ? links(
              [...new Set(listed.map((p) => String(p.year)))].sort().reverse(),
            )
          : db.tracks
              .map((t) => "<h2>" + esc(t.title) + "</h2>" + links(t.topics))
              .join(""));
      return;
    }
  }

  const tags = [
    ...new Set(
      (view === "featured" ? db.papers : listed).flatMap((p) => p.tags),
    ),
  ].sort();
  main.innerHTML =
    mast(title, sub) +
    '<div class="bar"><label class="search">' +
    icon("search") +
    '<input id="search" type="search" placeholder="Search by title, author, ID or topic" aria-label="Search papers"><kbd>/</kbd></label>' +
    '<button class="filter" aria-expanded="false" aria-controls="filters">' +
    icon("filter") +
    " Filters</button>" +
    select(
      "Sort by",
      "sort",
      option("year", "Year: newest") +
        option("old", "Year: oldest") +
        option("recent", "Recently added") +
        option("first", "First collected"),
    ) +
    '</div><div id="filters" hidden>' +
    select(
      "All tracks",
      "track",
      db.tracks.map((t) => option(t.id, t.title)).join(""),
    ) +
    select("All topics", "topic", tags.map((t) => option(t)).join("")) +
    select(
      "Reading status",
      "status",
      db.statuses.map((s) => option(s)).join(""),
    ) +
    select(
      "All sources",
      "origin",
      option("Review", "Review selection") +
        option("Weekly", "Automatic discovery") +
        option("Manual", "Manual intake"),
    ) +
    '<button id="reset">Reset</button></div>' +
    '<div class="switcher">' +
    (["featured", "all", "recent", "saved"].includes(view)
      ? tabs()
      : '<a class="return" href="#all">All papers</a>') +
    '<div class="layouts"><span id="total" aria-live="polite"></span><button data-mode="grid" class="icon" aria-label="Book view">' +
    icon("grid") +
    '</button><button data-mode="list" class="icon" aria-label="List view">' +
    icon("list") +
    "</button></div></div>" +
    '<div id="results"></div><button id="more">Load more papers</button>';
  const active = ["track", "topic", "status", "origin"].some((k) => filters[k]);
  function showFilters(open) {
    $("#filters").hidden = !open;
    $(".filter").setAttribute("aria-expanded", open);
  }
  showFilters(active);
  $(".filter").onclick = () => showFilters($("#filters").hidden);
  $("#reset").onclick = resetFilters;
  main
    .querySelector(".tabs a[aria-current]")
    ?.addEventListener("click", resetFilters);
  for (const key in filters) {
    const input = $("#" + (key === "q" ? "search" : key));
    input.value = filters[key];
    input.oninput = () => {
      filters[key] = input.value;
      page = 1;
      display();
    };
  }
  for (const b of main.querySelectorAll("[data-mode]"))
    b.onclick = () => {
      set("compact", b.dataset.mode === "list");
      display();
    };
  $("#more").onclick = () => {
    page++;
    display();
  };
  display();
}
const reviewLink = (r) =>
  '<a href="#review/' + r.id + '">' + r.id + " · " + esc(r.title) + "</a>";
function experiment(r) {
  const conditions =
    r.id === "LR001"
      ? ["FCFS", "Prefix reuse", "No reuse"]
      : ["Actor", "Verifier", "Retry"];
  return (
    '<figure><svg viewBox="0 0 292 115" role="img" aria-label="Proposed comparison using matched inputs"><path d="M146 24v12H46v12m100-12v12m0-12h100v12M46 70v12h200V70M146 70v20" stroke="currentColor" fill="none"/><text x="146" y="18">Fixed workload</text>' +
    conditions
      .map(
        (s, i) =>
          '<rect x="' +
          (2 + i * 100) +
          '" y="46" width="88" height="25" rx="4"/><text x="' +
          (46 + i * 100) +
          '" y="63">' +
          s +
          "</text>",
      )
      .join("") +
    '<text x="146" y="107">Matched measurement</text></svg><figcaption>Proposed comparison · not results</figcaption></figure>'
  );
}
function reviewNotes(r) {
  return (
    field("Hypothesis", r.hypothesis) +
    field("Experimental design", r.design) +
    field("Proposed benchmarks", r.benchmarks.join(" · ")) +
    experiment(r) +
    '<a class="textlink" href="' +
    repo +
    "/blob/main/paper/literature-review/" +
    encodeURIComponent(r.file) +
    '">Full review &amp; references</a>'
  );
}
function reviews() {
  const current = db.reviews.find((r) => r.id === arg);
  if (view === "review" && !current) return missing();
  if (current) {
    main.innerHTML =
      '<a class="return" href="#reviews">Literature Reviews</a><div class="essay"><div class="meta">' +
      current.id +
      " · Scoping review · NOT RUN</div><h1>" +
      esc(current.title) +
      "</h1>" +
      reviewNotes(current) +
      '</div><h2>Source papers</h2><div id="results">' +
      current.papers.map((id) => card(byId.get(id))).join("") +
      "</div>";
  } else
    main.innerHTML =
      mast(
        "Literature Reviews",
        "Independent synthesis · primary abstracts checked",
      ) +
      db.reviews
        .map(
          (r) =>
            '<article class="review"><div class="meta">' +
            r.papers.length +
            " papers · Proposed experiment</div><h2>" +
            reviewLink(r) +
            "</h2><p>" +
            esc(r.hypothesis) +
            "</p></article>",
        )
        .join("");
}
function missing() {
  main.innerHTML =
    '<h1>Record not found</h1><a class="textlink" href="#all">Browse all papers</a>';
}
function reader() {
  const p = byId.get(arg);
  if (!p) return missing();
  const state = personal(p);
  const refs = p.reviews.map((id) => db.reviews.find((r) => r.id === id));
  function link(url, label) {
    return (
      '<a class="link" href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(label) +
      "</a>"
    );
  }
  const info = (label, v) => (v ? field(label, v) : "");
  const venue =
    esc(p.venue || (p.arxiv_id ? "arXiv" : "Publication")) + " · " + p.year;
  const related = p.related.map((id) => byId.get(id));
  const tracks = [p.track, ...p.secondary].map((id) =>
    db.tracks.find((t) => t.id === id),
  );
  main.innerHTML =
    '<a href="#' +
    esc(previous) +
    '" class="return">Back to ' +
    esc(words[previous.split("/")[0]] || "library") +
    "</a>" +
    '<div class="reader"><article><div class="citation">' +
    cover(p) +
    '<div><div class="meta">' +
    p.id +
    " · " +
    venue +
    "</div><h1>" +
    esc(p.title) +
    "</h1><p>" +
    esc(p.authors.join(", ")) +
    "</p></div>" +
    mark(p) +
    "</div>" +
    '<div class="links">' +
    link(p.url, "Original paper") +
    (p.arxiv_id && !p.url.startsWith("https://arxiv.org/")
      ? link("https://arxiv.org/abs/" + p.arxiv_id, "arXiv:" + p.arxiv_id)
      : "") +
    (p.code_url ? link(p.code_url, "Official code") : "") +
    '<button id="copy">Copy link</button></div>' +
    '<p class="ident">' +
    esc(
      [
        p.arxiv_id && "arXiv:" + p.arxiv_id,
        p.doi && "DOI: " + p.doi,
        p.first_public_year && "First public: " + p.first_public_year,
      ]
        .filter(Boolean)
        .join(" · "),
    ) +
    "</p>" +
    '<div class="topics">' +
    tracks
      .map(
        (t) =>
          '<a class="textlink" href="#track/' +
          t.id +
          '">' +
          esc(t.title) +
          "</a>",
      )
      .join(" · ") +
    "</div>" +
    '<div class="topic-links">' +
    p.tags
      .map(
        (t) =>
          '<a href="#topics/' + encodeURIComponent(t) + '">' + esc(t) + "</a>",
      )
      .join("") +
    "</div>" +
    field("Overview", p.reason) +
    field(
      "Research summary",
      p.summary ||
        "No editorial summary yet. Follow the original publication for the source text.",
    ) +
    info("Methodology", p.method) +
    info("Key contributions", p.contribution) +
    info("Limitations", p.limitations) +
    (refs.length
      ? "<h2>Related literature reviews</h2>" +
        refs.map(reviewLink).join("<br>")
      : "") +
    (related.length
      ? "<h2>Related papers</h2>" +
        related
          .map(
            (q) =>
              '<a class="related" href="#paper/' +
              q.id +
              '"><small>' +
              q.id +
              "</small>" +
              esc(q.title) +
              "</a>",
          )
          .join("")
      : "") +
    '</article><aside class="notebook"><h2>' +
    icon("note") +
    " Research notebook</h2>" +
    '<p class="audit">' +
    {
      Weekly: "Automatic discovery",
      Manual: "Manual intake",
      Review: "Manually selected",
    }[p.origin] +
    "<br>Collected " +
    esc(p.collected_at) +
    "<br>Registry: " +
    esc(p.reading_status) +
    " · " +
    esc(p.reproduction_status) +
    "</p>" +
    "<label>My reading status" +
    select(
      "Not marked",
      "progress",
      db.statuses.map((s) => option(s)).join(""),
    ) +
    "</label>" +
    '<label>Personal notes<textarea id="note" rows="5" placeholder="Questions, evidence and next steps…"></textarea></label>' +
    '<small id="local">Only in this browser. Export before clearing site data.</small><button id="export">Export Markdown</button>' +
    info("Research question", p.question) +
    refs.map(reviewNotes).join("") +
    field(
      "Reproduction results",
      p.reproduction_status === "NOT_RUN"
        ? "Not run. No independent result is claimed."
        : p.reproduction_status,
    ) +
    "<h2>References</h2>" +
    link(p.url, p.short || "Source publication") +
    "</aside></div>";
  $("#progress").value = state.status || "";
  $("#progress").onchange = (e) => {
    if (update(p, { status: e.target.value })) notice("Personal status saved");
  };
  $("#note").value = state.note || "";
  $("#note").oninput = (e) => {
    const saved = update(p, { note: e.target.value });
    $("#local").textContent = saved
      ? "Saved in this browser only."
      : "Not persisted. Export a copy.";
  };
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      notice("Link copied");
    } catch {
      notice(location.href);
    }
  };
  $("#export").onclick = () => {
    const a = document.createElement("a");
    a.download = p.id + ".md";
    a.href = URL.createObjectURL(
      new Blob(
        [
          "# " +
            p.title +
            "\n\n" +
            p.id +
            " · " +
            p.url +
            "\n\nMy status: " +
            ($("#progress").value || "Not marked") +
            "\n\n" +
            $("#note").value,
        ],
        { type: "text/markdown" },
      ),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
}

let previous = "featured",
  lastPath = "";
function route() {
  const path = location.hash.slice(1) || "featured";
  if (path === "workspace") {
    main.focus();
    return;
  }
  const [next, ...parts] = path.split("/");
  if (
    next === "paper" &&
    view !== "paper" &&
    view &&
    Object.hasOwn(words, view)
  )
    previous = lastPath;
  if (next !== "paper" && !(view === "paper" && path === previous)) {
    for (const k in filters) filters[k] = "";
    page = 1;
  }
  lastPath = path;
  view = next;
  try {
    arg = decodeURIComponent(parts.join("/"));
  } catch {
    arg = "";
  }
  menu(false);
  navigation();
  if (view === "paper") reader();
  else if (view === "reviews" || view === "review") reviews();
  else if (Object.hasOwn(words, view)) library();
  else missing();
  $("#trail").textContent = words[view] || "Library";
  document.title = ($("h1")?.textContent || "Library") + " · P-Research";
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
main.onclick = (e) => {
  const b = e.target.closest("[data-save]");
  if (!b) return;
  const p = byId.get(b.dataset.save);
  const saved = !personal(p).saved;
  update(p, { saved });
  b.outerHTML = mark(p);
  navigation();
  if (view === "saved") library();
};
async function start() {
  const response = await fetch("./library.json");
  if (!response.ok) throw Error("Catalogue request failed");
  db = await response.json();
  for (const p of db.papers) {
    p.search = [
      p.title,
      p.id,
      p.legacy_id,
      p.short,
      ...p.authors,
      ...p.tags,
      p.doi,
      p.arxiv_id,
      p.venue,
      p.year,
      ...p.reviews,
    ]
      .join(" ")
      .toLowerCase();
    byId.set(p.id, p);
  }
  window.addEventListener("hashchange", route);
  route();
}
start().catch((e) => {
  console.error(e);
  main.innerHTML =
    '<h1>Library unavailable</h1><p>Reload this page or use the <a href="' +
    repo +
    '/tree/main/paper/literature-review">source registry</a>.</p>';
});
