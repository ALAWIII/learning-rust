# PROJECT-STATE-2 — consolidated handoff (2026-12-08)

Supersedes `PROJECT-STATE-1.md` (2026-12-05). Authoritative summary of author decisions,
conventions and progress. `master-prompt.md` remains the base contract; **where this file
conflicts with master §8/§10 (index.mdx, crate-per-page, page section list), THIS FILE WINS.**

Read alongside: `page_index.md` (approved curriculum), `GLOSSARY.md` (terminology),
`STYLE-ANCHOR.md` (**universal** lesson + exercises format), `HANDOFF-02-to-03.md`
(promises Part 03 must discharge).

## 0. What changed since v1

1. Part 02 is complete (9 pages). Next: `STRUCTURE: 03`, then `03.01.01`.
2. **F12 — numeric numbering only.** Alphabetic item labels `(a) (b) (c)` are banned
   everywhere: sub-questions, solution items, table rows. v1's F4 provision for alphabetic
   items is withdrawn. `STYLE-ANCHOR.md` still shows `(a)(b)(c)` in its exercises; that is
   the **one** thing in the anchor that is superseded. Everything else in it is binding.
3. **F13 — one `:::details Solution` per exercise, directly beneath it.** Never a grouped
   `## Solutions` section at the end of the page.
4. **Emission rule — do not re-emit `docs/en/_meta.json` or any existing part `_meta.json`.**
   They are author-maintained. During `WRITE NEXT PAGE`, emit only the page `_meta.json`
   and its immediate chapter `_meta.json`.
5. **All sidebar groups `collapsed: true`**, including the active branch (v1's "except the
   active/open branch" is withdrawn).
6. `_nav.json` Book link **already targets `lesson.mdx`** — resolved, do not touch.
7. 02.08 mini-project crate decision **resolved: no crate.** The no-crates-for-basics policy
   covers Part 02; P1 is built in the learner's own project.
8. New §10 (research and sources) and §11 (accuracy and review notes).
9. `STYLE-ANCHOR.md` is the **universal** page style for all Parts, not a Part-01 artifact.
   Do not replace it with a Part-02 page.

## 1. Progress

**Part 01 — Getting Started: complete, author-corrected, approved.**

| ID       | Title                              |
| -------- | ---------------------------------- |
| 01.01.01 | What Rust Is and Why It Exists     |
| 01.01.02 | Where Rust Fits                    |
| 01.02.01 | rustup, rustc, and Cargo           |
| 01.02.02 | Editions, MSRV, and Editor Setup   |
| 01.03.01 | Hello World and the Cargo Workflow |
| 01.03.02 | Reading Compiler Diagnostics       |
| 01.04.01 | Navigating Rust Documentation      |

**Part 02 — Core Language Basics: complete, author-corrected.**

| ID       | Title                         | Ex  | Vis delivered                   |
| -------- | ----------------------------- | --- | ------------------------------- |
| 02.01.01 | Variables and Mutability      | 10  | Mermaid (shadowing vs mutation) |
| 02.02.01 | Integers and Overflow         | 8   | Mermaid (overflow modes)        |
| 02.02.02 | Floats, bool, and char        | 6   | Mermaid (char vs bytes)         |
| 02.03.01 | Tuples, Arrays, and Unit      | 8   | Mermaid (array layout)          |
| 02.04.01 | Expressions and Functions     | 10  | none (tables)                   |
| 02.05.01 | Control Flow                  | 10  | Mermaid (label flow)            |
| 02.06.01 | Printing and Formatting       | 8   | none (tables)                   |
| 02.07.01 | Style and Tools               | 8   | none (tables)                   |
| 02.08.01 | Mini-project P1: Number Tools | 8   | none (tables)                   |

16 of 160 approved pages written. Nothing after 02.08.01 exists.
The author edits every page personally; **the author's repo version is always authoritative.**
Both manifests remain empty — all Part 02 content is original, no adaptations.

## 2. Toolchain and repository

Stable **1.100.1**, edition **2024** (verified 2026-12-04 against releases.rs and the official
release blog). **1.101.0 expected 2026-12-24 → re-verify before writing Part 03** and run
`UPDATE REFERENCES` if it shipped.

- `rust-toolchain.toml`: channel 1.100.1, profile minimal, components rustfmt + clippy.
- Root `Cargo.toml`: virtual workspace, resolver 3, members
  `docs/en/part-*/ch-*/*/exercise` and `.../solution`; `[workspace.package]` edition 2024,
  rust-version 1.100, license "MIT OR Apache-2.0", publish false.
- The workspace has **zero members** (basics crates removed by policy), so root cargo commands
  error until the first real crate exists. CI gates on crate presence.
- Licensing: book content CC0-1.0, code MIT OR Apache-2.0 (`LICENSE.md`).
- Site: Rspress v2 (`@rspress/core` ^2.1.4), pnpm. Auto nav/sidebar; **no `nav`/`sidebar` keys**
  in `rspress.config.ts`.

## 3. Installed plugins (author-configured — use freely)

mermaid, file-tree, katex, giscus, reading-time, pdf-generator, third-parties.
Core v2 already provides image zoom, search, sitemap, dead-link checking.
**Verify file-tree and katex syntax against their docs before first use — never guess.**

## 4. Mermaid rules (hard)

Global config in `rspress.config.ts`: fontSize 18px, htmlLabels, useMaxWidth, wrappingWidth 200,
padding 16, diagramPadding 12, nodeSpacing 32, rankSpacing 44, overflow-visible themeCSS;
plus global pan/zoom `theme/MermaidPanZoom.tsx`.

- Never emit `%%{init: ...}%%` overrides.
- Never emit `<br/>` in labels.
- Plain quoted labels, no manual line breaks. Auto-wrapping and fit sizing handle overflow.
- One diagram per page where `page_index.md` plans a visual; prefer tables when Vis = 0.

## 5. Page format rules

- **F1** — identity in frontmatter only, no visible identity table. Keys, in order:
  `title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
  Quote any value containing a colon. `location` uses display labels, e.g.
  `Part 3 · Ownership and Borrowing → 2 · Ownership`.
  Exercises use `page_id: PP.CC.NN · exercises` and `Prerequisites: PP.CC.NN lesson — Title`.
- **F3** — no navigation footers, no "Next page", no back-links. Rspress renders prev/next.
- **F4** — real Markdown lists everywhere. Solution items are numbered, one per line.
- **F5** — exercises end with a GFM task list under `## Done? Check yourself`, lead-in
  "You should now be able to:".
- **F8** — container titles unquoted: `:::warning Rust replaces Python`.
- **F9** — blank lines **inside and outside** every container.
- **F10** — the lesson file is `lesson.mdx`, never `index.mdx` (index.mdx broke prev/next
  routing). Page `_meta.json` uses `{ "type": "file", "name": "lesson", "label": "Lesson" }`.
- **F11** — no exercises-link section when `exercises.mdx` is adjacent.
- **F12** — **numeric numbering only.** Never `(a)`, `(b)`, `(c)` as item labels — not in
  sub-questions, not in solutions, not in table rows. Use `1. 2. 3.` and a `#` column.
- **F13** — **one `:::details Solution` per exercise, immediately under it.** Optional
  `:::details Hint` above it. Never a grouped solutions section.
- **F14** — exercise heading: `## Exercise N ★ — Title (category)`. One difficulty line after
  the opening notes: `Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.`
- **F15** — no self-corrections, meta-commentary or "Wait —" inside a file. If a defect is
  noticed after emission, report it in the review note; never patch it inside the content.

Lesson section order (universal, per `STYLE-ANCHOR.md`):
H1 → lead → `Learning objectives. After this page and its exercises you can:` (numbered) →
`:::note What you will run` → numbered H2 sections (why → mental model → mechanics →
examples → engineering notes → common misconceptions → summary + `### Self-check`) →
`## N. 📚 Further reading` **last**.

Emoji only in the Further reading marker and container types. No decorative sections.
Further reading opens with: "Original explanations on this page; the sources below are
references, not adapted text." — unless material was adapted, which requires a manifest row
and a visible attribution note.

## 6. Exercise policy (overrides master §8/§10)

- **No `exercise/` or `solution/` crates for basics pages** (Parts 01–02 and any small syntax
  page). They polluted the book and assumed a repo clone.
- Provide snippets, examples and exercises only. The learner places them in their own project;
  do not dictate per-exercise file paths.
- Plain `cargo run`. **Never** `cargo run --bin NAME`.
- At most one short general command reminder per page, near the top. No per-exercise run
  instructions. Tool-specific commands (`cargo fmt`, `cargo clippy`) are content, not reminders.
- State expected output precisely so the learner self-checks by running.
- Crates with automated tests return when manual comparison is impractical — **from Part 05
  onward**, or on explicit author request. Part 03 and 04 remain snippet-based unless the
  author asks otherwise.
- 8–15 exercises per core chapter, rising difficulty, spanning the master §10 categories.
- Solutions: reasoning → code → notes, as numbered items inside that exercise's own container.

## 7. Navigation and labels

Folders: `docs/en/part-NN-slug/ch-NN-slug/PP-CC-NN-slug/` containing `lesson.mdx`,
`exercises.mdx`, `_meta.json`.

- **D6** — display labels have no zero-padding: part `Part 3 · Ownership and Borrowing`,
  chapter `2 · Ownership` (number within its part), page = title only.
- IDs, folder names and crate names keep padding (`03.02.01`, `part-03-ownership`).
- **All groups `collapsible: true`, `collapsed: true`.**
- **Emission rule:** during `WRITE NEXT PAGE`, emit only the page `_meta.json` and its
  immediate chapter `_meta.json` (in full, listing only pages that exist). Root and existing
  part metas are author-maintained — **do not re-emit them**.
- **Exception:** `STRUCTURE: NN` for a **new** part emits that part's `_meta.json` plus the
  one-time root entry, clearly marked as such. Existing chapter metas start `[]`.
- `_nav.json` is correct and must not be touched (`activeMatch: "^/part-"`, link ends `/lesson`).

### Part 02 tree as built (author-corrected)

```text
docs/en/part-02-core-basics/
├── ch-01-variables/02-01-01-variables-mutability
├── ch-02-scalars/02-02-01-integers-overflow
├── ch-02-scalars/02-02-02-floats-bool-char
├── ch-03-compounds/02-03-01-tuples-arrays-unit
├── ch-04-expressions/02-04-01-expressions-functions
├── ch-05-control-flow/02-05-01-control-flow
├── ch-06-formatting/02-06-01-printing-formatting
├── ch-07-style/02-07-01-style-and-tools
└── ch-08-mini-project/02-08-01-number-tools
```

Chapter labels: `1 · Variables`, `2 · Scalars`, `3 · Compounds`, `4 · Expressions`,
`5 · Control Flow`, `6 · Formatting`, `7 · Style`, `8 · Mini-project`.

## 8. Content rules (from master, still binding)

English only — never Arabic content, scripts or slides. Learners are experienced programmers
(JS/TS/Python/Java/C#, C/C++, or Rust devs as reference): do not teach general programming
basics. No version-history or edition-history notes; edition 2024 only. Unstable features
excluded from main text, or a clearly labelled `:::warning`. Dependency-aware: never use a
concept before it is introduced or explicitly forward-referenced. Separate language
guarantees from implementation details. Be fair in comparisons.
CC-001: Part 01 comparisons are limited to C and Python (learner personas unchanged).

## 9. Visuals and attribution

The assistant never creates image files. Prefer text-native visuals (Mermaid, tables,
annotated code). For author-produced assets: `{/* VISUAL ASSET REQUEST ... */}` placeholder
plus a row in `manifest/asset_manifest.md`. When adapting a source: row in
`manifest/source_register.md` plus a visible 📚 note in Further reading. Both manifests empty.

## 10. Research and sources (strengthened)

Browse authoritative sources **before writing each page**. Priority: the Rust Reference for
language rules, std API docs for behaviour, the Cargo/rustc/rustdoc books for tooling, the
official release blog and releases.rs for versions. Then reputable community resources for
pedagogy and exercise inspiration — **exercises and explanations must still be original**.

Permission scope (master §6): the author has permission for the resources listed in master
§5, including Too Many Linked Lists. **Any resource not in that list is reference-only:**
cite it in Further reading, never adapt its text, examples or exercise sets. Never fabricate
a licence or permission. Verify every URL before citing; fix or drop broken ones.

## 11. Accuracy and review notes

- If code cannot be executed, say **"not compiled"** in the review note. Never claim testing.
- Compiler and Clippy output shown in pages must come from a real run, or be **trimmed and
  paraphrased and flagged** in the review note. Error codes are stable; wording is not.
- Hand-derived numeric output (float displays, padding counts, ULP arithmetic, panic
  locations) must be listed as spot-check items in the review note.
- Distinguish guarantees from implementation details in the page text itself.
- If unsure, state uncertainty. Never invent an error code — describe the rule in prose instead.

## 12. Known open items

1. `planning/progress.md` is stale (bootstrap-era) — update at the next approved step.
2. `ch-08-mini-project` uses an underscore where every other folder is kebab-case. Cosmetic;
   renaming breaks links. Author's call — do not change silently.
3. Part 03 structure does not exist. `STRUCTURE: 03` must create the part folder, its chapter
   folders with `[]` metas, and the one-time root entry.
4. **Ordering tension to resolve at STRUCTURE: 03:** 03.04 (deriving Copy/Clone) and 03.09
   (lifetimes in structs and impl blocks) need struct/impl syntax, which `page_index.md`
   places at 04.01. Either forward-reference the minimal struct shape (already shown with
   `#[derive(Debug)]` in 02.06.01) or introduce it locally. Decide before writing 03.04.01.
5. Ensure root `.gitignore` ignores `/target`; commit root `Cargo.lock` once crates return.
6. Re-verify stable before Part 03 (1.101.0 expected 2026-12-24).

## 13. Repo files not in the shared slots (request if needed)

`planning/baseline-v1.md`, `planning/progress.md`, `planning/structure-01.md`,
`planning/structure-02.md`, `planning/CI.md`, `manifest/source_register.md`,
`manifest/asset_manifest.md`, `Cargo.toml`, `rust-toolchain.toml`, `LICENSE.md`, `README.md`.

## 14. Working protocol

One page per response. Every file complete in a single fenced block, path immediately above,
four-backtick fence around MDX containing code. Short review note outside the blocks stating
what was verified and what was not. Then stop and wait for author review. Ask at most one
precise question, only if the answer would materially change the content.

### Anti-drift checklist (symptoms that mean: stop and re-read the shared files)

1. Re-emitting root or part `_meta.json` during a page write.
2. Alphabetic `(a)(b)(c)` items anywhere.
3. A grouped `## Solutions` section instead of per-exercise containers.
4. Invented frontmatter keys (`id`, `rust`, `edition`) instead of the F1 set.
5. `index.mdx` instead of `lesson.mdx`.
6. `cargo run --bin`, or per-exercise run instructions.
7. Self-corrections or meta-commentary inside a file.
8. Missing blank lines inside containers; quoted container titles.
9. `%%{init}%%` or `<br/>` in Mermaid.
10. A "Next page" footer or an exercises-link section.
