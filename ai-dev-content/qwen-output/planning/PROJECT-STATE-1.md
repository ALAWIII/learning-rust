# PROJECT-STATE — consolidated handoff (2026-12-05)

Authoritative summary of author decisions, conventions and progress. It supersedes the six
scattered note files (FORMAT-CONVENTIONS 1/2/3, DECISIONS, EXERCISE-POLICY 1/2).
`master-prompt.md` remains the base contract; **where this file conflicts with §8/§10
(index.mdx, crate-per-page, page section list), THIS FILE WINS** — these are author decisions.
Read alongside: `page_index.md` (approved curriculum), `GLOSSARY.md`, `STYLE-ANCHOR.md`.

## 1. Progress

Part 01 — Getting Started: **complete, author-corrected and approved.**

| ID       | Title                              |
| -------- | ---------------------------------- |
| 01.01.01 | What Rust Is and Why It Exists     |
| 01.01.02 | Where Rust Fits                    |
| 01.02.01 | rustup, rustc, and Cargo           |
| 01.02.02 | Editions, MSRV, and Editor Setup   |
| 01.03.01 | Hello World and the Cargo Workflow |
| 01.03.02 | Reading Compiler Diagnostics       |
| 01.04.01 | Navigating Rust Documentation      |

Nothing after 01.04.01 is written. **Next: `STRUCTURE: 02`, then `WRITE NEXT PAGE` → 02.01.01.**
Curriculum: 160 approved pages in page_index.md (Part 15 + Appendix A provisional).
The author edits every page personally; the author's repo version is always authoritative.

## 2. Toolchain and repository

- Stable **1.100.1**, edition **2024** (verified 2026-12-04 against releases.rs and the official
  release blog). 1.101.0 was expected 2026-12-24 → **re-verify before writing** (§3) and run
  UPDATE REFERENCES if it shipped.
- `rust-toolchain.toml`: channel 1.100.1, profile minimal, components rustfmt + clippy.
- Root `Cargo.toml`: virtual workspace, resolver 3, members
  `docs/en/part-*/ch-*/*/exercise` and `.../solution`; `[workspace.package]` edition 2024,
  rust-version 1.100, license "MIT OR Apache-2.0", publish false.
- **The workspace currently has zero members** (basics crates were removed by policy below),
  so root cargo commands error until the first real crate exists. CI gates on crate presence.
- Licensing: book content CC0-1.0, code MIT OR Apache-2.0 (`LICENSE.md`).
- Site: Rspress v2 (`@rspress/core` ^2.1.4), pnpm. Auto nav/sidebar; no nav/sidebar keys in
  `rspress.config.ts`.

## 3. Installed plugins (author-configured — use freely)

mermaid, file-tree, katex, giscus, reading-time, pdf-generator, third-parties.
Core v2 already provides image zoom, search, sitemap, dead-link checking.
**Verify file-tree and katex syntax against their docs before first use** — never guess.

## 4. Mermaid rules (hard)

Global config lives in `rspress.config.ts`: fontSize 18px, htmlLabels, useMaxWidth,
wrappingWidth 200, padding 16, diagramPadding 12, nodeSpacing 32, rankSpacing 44,
overflow-visible themeCSS; plus a global pan/zoom component `theme/MermaidPanZoom.tsx`.

- **Never emit `%%{init: ...}%%` overrides.**
- **Never emit `<br/>` in labels.** Auto-wrapping and fit sizing handle overflow.
- Plain quoted labels, no manual line breaks.

## 5. Page format rules

- **F1 — identity in frontmatter only.** No visible identity table. Keys:
  `title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
  `location` uses the display labels, e.g. `Part 2 · Core Language Basics → 1 · Variables`.
- **F3 — no navigation footers.** No "Next page" text, no back-links; Rspress renders prev/next.
- **F4 — real lists everywhere.** Solutions use numbered items, one per line. Alphabetic
  items (a) (b) (c) are separated by blank lines so MDX does not collapse them.
- **F5 — exercises end with a GFM task list** under `## Done? Check yourself`, lead-in
  "You should now be able to:".
- **F8 — container titles are unquoted:** `:::warning Rust replaces Python`.
- **F9 — blank lines inside AND outside every container:**

  text

  :::type Title

  content

  :::

  text

- **F10 — the lesson file is `lesson.mdx`, never `index.mdx`** (index.mdx broke prev/next
  routing). Page `_meta.json` uses `{ "type": "file", "name": "lesson", "label": "Lesson" }`.
- **F11 — no exercises-link section** when exercises.mdx is adjacent. Link only to a distant
  or specific exercise.
- Lesson section order in practice: H1 → lead → **Learning objectives** (numbered) →
  numbered H2 sections (why → mental model → mechanics → examples → engineering notes →
  common misconceptions → summary + self-check) → `## 📚 Further reading` last.
- Emoji only in the Further reading marker and container types; no decorative sections.

## 6. Exercise policy (overrides master-prompt §8/§10)

- **No `exercise/` or `solution/` crates for basics pages** (Parts 01–02 and any small
  syntax page). They polluted the book and assumed a repo clone.
- Provide **code snippets, examples and exercises only**. The learner places them in their
  own project (`src/main.rs` or `src/bin/*`) — do not dictate per-exercise file paths.
- **Plain `cargo run` is the default. Never instruct `cargo run --bin NAME`.**
- **At most one short general command reminder per page**, usually near the top. No
  per-exercise run instructions.
- State expected output precisely so the learner self-checks by running.
- The author verifies correctness in their own environment; the assistant still reports
  "not compiled".
- Crates with automated tests return only when manual comparison is impractical (projects,
  libraries, concurrency, capstones) — from Part 05 onward, or on explicit author request.
- Solutions live in `:::details Solution` under each exercise: reasoning → code → notes.
- 8–15 exercises per core chapter, rising difficulty, spanning the §10 categories.

## 7. Navigation and labels

- Folders: `docs/en/part-NN-slug/ch-NN-slug/PP-CC-NN-slug/` containing `lesson.mdx`,
  `exercises.mdx`, `_meta.json`.
- **D6 — display labels have no zero-padding:** part `Part 1 · Getting Started`,
  chapter `1 · Why Rust` (number within its part), page = title only.
  IDs, folder names and crate names keep padding (`01.03.01`, `part-01-getting-started`).
- Global sidebar: root `docs/en/_meta.json` lists parts as collapsible `dir` entries.
  Expected current content (author-corrected — verify):
  `[{ "type": "dir", "name": "part-01-getting-started", "label": "Part 1 · Getting Started",
     "collapsible": true, "collapsed": false }]`
- Part `_meta.json` lists chapter dirs; chapter `_meta.json` lists page dirs; page
  `_meta.json` lists Lesson + Exercises. All groups `collapsible: true`, `collapsed: true`
  except the active/open branch.
- **Incremental references:** `_meta.json` only lists files that exist. Each WRITE NEXT PAGE
  emits the updated parent `_meta.json` in full.
- `_nav.json` unchanged so far; Book uses `activeMatch: "^/part-"`.

### Current project structure

```text
.
├── docs
│   └── en
│       ├── index.md
│       ├── _meta.json
│       ├── _nav.json
│       └── part-01-getting-started
│           ├── ch-01-why-rust
│           │   ├── 01-01-01-what-rust-is
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   ├── 01-01-02-where-rust-fits
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   └── _meta.json
│           ├── ch-02-toolchain
│           │   ├── 01-02-01-rustup-rustc-cargo
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   ├── 01-02-02-editions-msrv-editor
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   └── _meta.json
│           ├── ch-03-first-programs
│           │   ├── 01-03-01-hello-world-cargo
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   ├── 01-03-02-compiler-diagnostics
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   └── _meta.json
│           ├── ch-04-documentation-habits
│           │   ├── 01-04-01-navigating-docs
│           │   │   ├── exercises.mdx
│           │   │   ├── lesson.mdx
│           │   │   └── _meta.json
│           │   └── _meta.json
│           └── _meta.json
├── package.json
├── pnpm-lock.yaml
├── README.md
├── rspress.config.ts
├── theme
│   └── MermaidPanZoom.tsx
└── tsconfig.json
```

## 8. Content rules (from master-prompt, still binding)

English only — never write Arabic content, scripts or slides. Learners are experienced
programmers (JS/TS/Python/Java/C#, C/C++, or Rust devs as reference): do not teach general
programming basics. **No version-history or edition-history notes**; edition 2024 only.
Unstable features excluded from main text (or a clearly labeled `:::warning`).
Dependency-aware: never use a concept before it is introduced or explicitly forward-referenced.
Separate guarantees from implementation details. Be fair in comparisons.
**CC-001:** Part 01 comparisons are limited to **C and Python** (learner personas unchanged).

## 9. Visuals and attribution

The assistant never creates image files. Prefer text-native visuals (Mermaid, tables,
annotated code sketches) — every Part 01 visual was delivered this way.
For author-produced assets: `{/* VISUAL ASSET REQUEST ... */}` placeholder + a row in
`manifest/asset_manifest.md`. When adapting a source: row in `manifest/source_register.md`
plus a visible 📚 note in Further reading. Both manifests are currently empty (no adaptations).

## 10. Known open items

1. `planning/progress.md` is stale (bootstrap-era); update it at the next approved step.
2. `_nav.json` Book link may still target the page **directory**; with `lesson.mdx` it likely
   needs `/part-01-getting-started/ch-01-why-rust/01-01-01-what-rust-is/lesson`. Verify.
3. 01.03.01 `lesson.mdx` may still mention the removed exercise crate and "tests are provided"
   (author may have fixed these) — check before referencing.
4. Part 02 needs `STRUCTURE: 02`: new `part-02-core-basics/` folder + root `_meta.json` entry.
5. 02.08 mini-project: decide with the author whether a crate is warranted.
6. Ensure root `.gitignore` ignores `/target`; commit root `Cargo.lock` once crates return.

## 11. Repo files not in the shared slots (request if needed)

`planning/baseline-v1.md` (change control, CC-001), `planning/progress.md`,
`planning/structure-01.md`, `planning/CI.md`, `manifest/source_register.md`,
`manifest/asset_manifest.md`, `Cargo.toml`, `rust-toolchain.toml`, `LICENSE.md`, `README.md`,
and the six superseded note files.

## 12. Working protocol

One page per response. Every file complete in a single fenced block, path immediately above,
four-backtick fence around MDX containing code. Short review note outside the blocks stating
what was verified and what was not. Then **stop and wait for author review**. Ask at most one
precise question, only if the answer would materially change the content.
