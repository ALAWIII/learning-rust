# STRUCTURE-01 — Part 01 navigation plan (2026-12-04, awaiting author review)

Policy: `_meta.json` only references files that exist (keeps `pnpm build` and dead-link
checking green at every step). Entries for future pages are added by their WRITE NEXT PAGE,
which always emits the updated parent `_meta.json` in full.

## A. Apply now (4 files, no new folders)

| Path (under docs/en/)                             | Action                                                |
| ------------------------------------------------- | ----------------------------------------------------- |
| _meta.json                                        | NEW — global sidebar root; lists Part 01 only for now |
| part-01-getting-started/_meta.json                | REPLACE — lists ch-01 only for now                    |
| part-01-getting-started/ch-01-why-rust/_meta.json | REPLACE — lists page 01-01-01 only                    |
| .../01-01-01-what-rust-is/_meta.json              | REPLACE — Lesson + Exercises labels                   |

Root growth pattern: each future STRUCTURE: NN appends one dir entry, e.g.
{ "type": "dir", "name": "part-02-core-basics", "label": "Part 02 · Core Language Basics",
"collapsible": true, "collapsed": true }

## B. Target folder tree for Part 01 (folders appear per schedule in §C)

docs/en/
├─ _nav.json unchanged
├─ _meta.json NEW (global sidebar root)
├─ index.md existing, untouched
└─ part-01-getting-started/
├─ _meta.json
├─ ch-01-why-rust/
│ ├─ _meta.json
│ ├─ 01-01-01-what-rust-is/ existing folder, kept
│ │ ├─ _meta.json · index.mdx · exercises.mdx
│ └─ 01-01-02-where-rust-fits/ NEW
│ ├─ _meta.json · index.mdx · exercises.mdx
├─ ch-02-toolchain/ NEW
│ ├─ _meta.json
│ ├─ 01-02-01-rustup-rustc-cargo/ (+ _meta.json, index.mdx, exercises.mdx)
│ └─ 01-02-02-editions-msrv-editor/ (+ _meta.json, index.mdx, exercises.mdx)
├─ ch-03-first-programs/ NEW
│ ├─ _meta.json
│ ├─ 01-03-01-hello-world-cargo/ (+ page files + exercise/ + solution/ crates)
│ └─ 01-03-02-compiler-diagnostics/ (+ page files + exercise/ + solution/ crates)
└─ ch-04-documentation-habits/ NEW
├─ _meta.json
└─ 01-04-01-navigating-docs/ (+ _meta.json, index.mdx, exercises.mdx)

Visual assets: author creates docs/public/img/part-01/ when delivering the first asset.
Mermaid diagrams are code blocks — no files needed.

## C. Delivery schedule (what each WRITE NEXT PAGE creates)

| Page     | New folders                                            | Files                                              | Parent _meta updates              | Crates                                               |
| -------- | ------------------------------------------------------ | -------------------------------------------------- | --------------------------------- | ---------------------------------------------------- |
| 01.01.01 | none                                                   | index.mdx + exercises.mdx regenerated from scratch | none (page _meta already correct) | none                                                 |
| 01.01.02 | 01-01-02-where-rust-fits/                              | _meta.json, index.mdx, exercises.mdx               | ch-01                             | none                                                 |
| 01.02.01 | ch-02-toolchain/, 01-02-01-rustup-rustc-cargo/         | chapter _meta + page files                         | part-01, ch-02                    | none                                                 |
| 01.02.02 | 01-02-02-editions-msrv-editor/                         | page files                                         | ch-02                             | none                                                 |
| 01.03.01 | ch-03-first-programs/, 01-03-01-hello-world-cargo/     | chapter _meta + page files                         | part-01, ch-03                    | ex-01-03-01 + sol-01-03-01 (first workspace members) |
| 01.03.02 | 01-03-02-compiler-diagnostics/                         | page files                                         | ch-03                             | ex-01-03-02 + sol-01-03-02                           |
| 01.04.01 | ch-04-documentation-habits/, 01-04-01-navigating-docs/ | chapter _meta + page files                         | part-01, ch-04                    | none                                                 |

## D. Target _meta.json contents (final state after Part 01 is written)

part-01-getting-started/_meta.json:

```json
[
	{
		"type": "dir",
		"name": "ch-01-why-rust",
		"label": "01.01 · Why Rust",
		"collapsible": true,
		"collapsed": false
	},
	{
		"type": "dir",
		"name": "ch-02-toolchain",
		"label": "01.02 · Toolchain",
		"collapsible": true,
		"collapsed": true
	},
	{
		"type": "dir",
		"name": "ch-03-first-programs",
		"label": "01.03 · First Programs",
		"collapsible": true,
		"collapsed": true
	},
	{
		"type": "dir",
		"name": "ch-04-documentation-habits",
		"label": "01.04 · Documentation Habits",
		"collapsible": true,
		"collapsed": true
	}
]
```

ch-01-why-rust/_meta.json:

```json
[
	{
		"type": "dir",
		"name": "01-01-01-what-rust-is",
		"label": "What Rust Is and Why It Exists",
		"collapsible": true,
		"collapsed": true
	},
	{
		"type": "dir",
		"name": "01-01-02-where-rust-fits",
		"label": "Where Rust Fits",
		"collapsible": true,
		"collapsed": true
	}
]
```

ch-02-toolchain/_meta.json:

```json
[
	{
		"type": "dir",
		"name": "01-02-01-rustup-rustc-cargo",
		"label": "rustup, rustc, and Cargo",
		"collapsible": true,
		"collapsed": true
	},
	{
		"type": "dir",
		"name": "01-02-02-editions-msrv-editor",
		"label": "Editions, MSRV, and Editor Setup",
		"collapsible": true,
		"collapsed": true
	}
]
```

ch-03-first-programs/_meta.json:

```json
[
	{
		"type": "dir",
		"name": "01-03-01-hello-world-cargo",
		"label": "Hello World and the Cargo Workflow",
		"collapsible": true,
		"collapsed": true
	},
	{
		"type": "dir",
		"name": "01-03-02-compiler-diagnostics",
		"label": "Reading Compiler Diagnostics",
		"collapsible": true,
		"collapsed": true
	}
]
```

ch-04-documentation-habits/_meta.json:

```json
[
	{
		"type": "dir",
		"name": "01-04-01-navigating-docs",
		"label": "Navigating Rust Documentation",
		"collapsible": true,
		"collapsed": true
	}
]
```

Every page-level _meta.json (identical pattern, all 7 pages):

```json
[
	{ "type": "file", "name": "index", "label": "Lesson" },
	{ "type": "file", "name": "exercises", "label": "Exercises" }
]
```

## E. _nav.json — UNCHANGED (reference copy of current content)

```json
[
	{
		"text": "Home",
		"link": "/",
		"activeMatch": "^/$"
	},
	{
		"text": "Book",
		"link": "/part-01-getting-started/ch-01-why-rust/01-01-01-what-rust-is",
		"activeMatch": "^/part-"
	}
]
```
Note: when Appendix A gets a non-/part- route, activeMatch will be extended then.

## F. Installed plugins — usage policy (author installed 2026-12-04)

- rspress-plugin-mermaid: used now; static diagrams as ```mermaid code blocks.
- rspress-plugin-file-tree: will use for crate/project layouts; exact syntax verified
  against the plugin README before first use (research step of that page).
- rspress-plugin-katex: used where math helps (IEEE-754, complexity); syntax verified
  before first use.
- reading-time / giscus / third-parties / pdf-generator: site-level, author-configured;
  no per-page syntax required from the assistant.
- Core v2: image zoom (mediumZoom) on by default; no extra plugin needed.

## G. Review checklist (author)

1. pnpm build passes (dead-link check included).
2. Sidebar shows: Part 01 → 01.01 · Why Rust → What Rust Is and Why It Exists → Lesson / Exercises.
3. Clicking the page directory opens the lesson (index.mdx).
4. Active trail auto-expands when you are on a page. If it does NOT, tell me — I will flip
   the collapsed flags on the active branch (behavior not yet verified by a real build here).
5. Navbar "Book" stays highlighted on part routes; homepage unaffected.
