PROJECT-STATE-4 — consolidated handoff (2026-12-11)

Supersedes `PROJECT-STATE-2.md` (2026-12-08) and any interim `-3` draft. Authoritative summary
of author decisions, conventions and progress. `master-prompt.md` remains the base contract;
where this file conflicts with master §8/§10 (index.mdx, crate-per-page, page section list),
THIS FILE WINS.

Read alongside: `page_index.md` (approved curriculum), `GLOSSARY.md` (terminology),
`STYLE-ANCHOR.md` (universal lesson + exercises format), `HANDOFF2.md` (promises Part 04 must
discharge, running examples, facts not to contradict).

0. What changed since v2

- Part 03 is complete (10 pages). Next: `STRUCTURE: 04`, then `04.01.01`.
- Part 03 structure exists: `part-03-ownership` with ten chapters. Decisions S3-D1–D4 (§12)
  resolved the struct/impl ordering tension; Part 04 supersedes the stopgaps.
- Three author-produced assets requested and pending: BUGS-001, MOVES-001, BORROW-001.
- 32 glossary rows added across Part 03 (§18 lists them in full).
- `manifest/source_register.md` still empty — all Part 03 content is original.
- **Verification debt is recorded honestly in §13.** Nothing in Part 03 was compiled, and
  browsing was available only for the first page. Read §13 before trusting any Part 03 claim.
- All rules from v2 are retained verbatim below; nothing was relaxed.

1. Progress

Part 01 — Getting Started: complete, author-corrected, approved.
01.01.01 What Rust Is and Why It Exists · 01.01.02 Where Rust Fits ·
01.02.01 rustup, rustc, and Cargo · 01.02.02 Editions, MSRV, and Editor Setup ·
01.03.01 Hello World and the Cargo Workflow · 01.03.02 Reading Compiler Diagnostics ·
01.04.01 Navigating Rust Documentation

Part 02 — Core Language Basics: complete, author-corrected, approved.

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

Part 03 — Ownership and Borrowing: written this session; author review status lives in the repo.

| ID       | Title                             | Ex  | Vis delivered                                 |
| -------- | --------------------------------- | --- | --------------------------------------------- |
| 03.01.01 | Memory Strategies and Bug Classes | 8   | Mermaid (strategies) + BUGS-001 request       |
| 03.02.01 | Ownership Rules                   | 10  | Mermaid (String layout) + drop-timeline table |
| 03.03.01 | Move Semantics                    | 10  | MOVES-001 request + usability table           |
| 03.04.01 | Copy and Clone                    | 8   | Mermaid (copy vs clone decision)              |
| 03.05.01 | References and Borrowing          | 10  | BORROW-001 request + Mermaid (XOR rule)       |
| 03.06.01 | The Borrow Checker in Practice    | 10  | Mermaid (NLL regions)                         |
| 03.07.01 | Slices                            | 10  | Mermaid (slice layout) + UTF-8 tables         |
| 03.08.01 | Lifetimes I                       | 10  | Mermaid (regions) + elision table             |
| 03.09.01 | Lifetimes II                      | 8   | Mermaid (struct borrow)                       |
| 03.10.01 | Ownership Design Patterns         | 8   | none (tables, Vis = 0)                        |

Totals: 26 of 160 approved pages written. Part 03 delivered 92 exercises and 15 visuals
(8 Mermaid diagrams, 3 asset requests, remainder tables/annotated code).
Nothing after 03.10.01 exists. The author edits every page personally; the author's repo
version is always authoritative.

2. Toolchain and repository

Stable **1.100.1**, edition **2024**. Verified 2026-12-09 against releases.rs (page generated
2026-12-08: stable 1.100.1, beta 1.101.0 due 2026-12-24) and the official release-blog index
(1.100.1 released 2026-11-27). **1.101.0 expected 2026-12-24** — re-verify before writing
Part 04 and run `UPDATE REFERENCES` if it shipped. Re-pinning is the author's decision.

`rust-toolchain.toml`: channel 1.100.1, profile minimal, components rustfmt + clippy.
Root `Cargo.toml`: virtual workspace, resolver 3, members
`docs/en/part-*/ch-*/*/exercise` and `.../solution`; `[workspace.package]` edition 2024,
rust-version 1.100, license "MIT OR Apache-2.0", publish false.
The workspace has zero members (basics crates removed by policy), so root cargo commands
error until the first real crate exists. CI gates on crate presence.
Licensing: book content CC0-1.0, code MIT OR Apache-2.0 (`LICENSE.md`).
Site: Rspress v2 (`@rspress/core` ^2.1.4), pnpm. Auto nav/sidebar; no `nav`/`sidebar` keys in
`rspress.config.ts`. Rspress `_meta.json` dir schema re-verified 2026-12-09:
`type: "dir"`, `name`, `label`, `collapsible`, `collapsed`; `label` overrides the display name.

3. Installed plugins (author-configured — use freely)

mermaid, file-tree, katex, giscus, reading-time, pdf-generator, third-parties.
Core v2 already provides image zoom, search, sitemap, dead-link checking.
Verify file-tree and katex syntax against their docs before first use — never guess.

4. Mermaid rules (hard)

Global config in `rspress.config.ts`: fontSize 18px, htmlLabels, useMaxWidth, wrappingWidth 200,
padding 16, diagramPadding 12, nodeSpacing 32, rankSpacing 44, overflow-visible themeCSS;
plus global pan/zoom `theme/MermaidPanZoom.tsx`.

- Never emit `%%{init: ...}%%` overrides.
- Never emit `<br/>` in labels.
- Plain quoted labels, no manual line breaks. Auto-wrapping and fit sizing handle overflow.
- Because htmlLabels is on, **avoid `<`, `>` and `&` inside labels** — write "Excerpt with
  lifetime a", not `Excerpt<'a>`. Angle brackets can be swallowed as HTML.
- One diagram per page where `page_index.md` plans a visual; prefer tables when Vis = 0.
  Where a page plans two visuals, deliver one Mermaid plus a table, or one Mermaid plus an
  asset request.

5. Page format rules

F1 — identity in frontmatter only, no visible identity table. Keys, in order:
`title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
Quote any value containing a colon. `location` uses display labels, e.g.
`Part 4 · Custom Data and Pattern Matching → 1 · Structs`.
Exercises use `page_id: PP.CC.NN · exercises` and `Prerequisites: PP.CC.NN lesson — Title`.
F3 — no navigation footers, no "Next page", no back-links. Rspress renders prev/next.
F4 — real Markdown lists everywhere. Solution items are numbered, one per line.
F5 — exercises end with a GFM task list under `## Done? Check yourself`, lead-in
"You should now be able to:".
F8 — container titles unquoted: `:::warning Rust replaces Python`.
F9 — blank lines inside and outside every container.
F10 — the lesson file is `lesson.mdx`, never `index.mdx` (index.mdx broke prev/next routing).
Page `_meta.json` uses `{ "type": "file", "name": "lesson", "label": "Lesson" }`.
F11 — no exercises-link section when `exercises.mdx` is adjacent.
F12 — numeric numbering only. Never `(a)`, `(b)`, `(c)` as item labels — not in
sub-questions, not in solutions, not in table rows. Use `1. 2. 3.` and a `#` column.
F13 — one `:::details Solution` per exercise, immediately under it. Optional
`:::details Hint` above it. Never a grouped solutions section.
F14 — exercise heading: `## Exercise N ★ — Title (category)`. One difficulty line after
the opening notes: `Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.`
F15 — no self-corrections, meta-commentary or "Wait —" inside a file. If a defect is
noticed after emission, report it in the review note; never patch it inside the content.

MDX safety: escape or avoid bare `{ } < >` in prose; put such text in backticks or fenced
code. Every code block has a language tag. JSX comments are `{/* ... */}`. No custom React
components unless the author has implemented them. Containers use lowercase types
(note, tip, important, info, warning, danger, details) with the unquoted custom-title form.

Lesson section order (universal, per `STYLE-ANCHOR.md`):
H1 → lead → `Learning objectives. After this page and its exercises you can:` (numbered) →
`:::note What you will run` → numbered H2 sections (why → mental model → mechanics →
examples → engineering notes → common misconceptions → summary + `### Self-check`) →
`## N. 📚 Further reading` last.
Emoji only in the Further reading marker and container types. No decorative sections.
Further reading opens with: "Original explanations on this page; the sources below are
references, not adapted text." — unless material was adapted, which requires a manifest row
and a visible attribution note.
Self-check questions are numbered, each with its own `:::details Solution` of numbered items.
Typical lesson length 2,500–4,500 words; exercises 1,500–2,200 words. Quality over length.

6. Exercise policy (overrides master §8/§10)

No `exercise/` or `solution/` crates for basics pages. They polluted the book and assumed a
repo clone. **Parts 03 and 04 remain snippet-based** unless the author asks otherwise.
Provide snippets, examples and exercises only. The learner places them in their own project;
do not dictate per-exercise file paths.
Plain `cargo run`. Never `cargo run --bin NAME`.
At most one short general command reminder per page, near the top. No per-exercise run
instructions. Tool-specific commands (`cargo fmt`, `cargo clippy`, `rustc --explain`) are
content, not reminders.
State expected output precisely, in `text` blocks, so the learner self-checks by running.
Crates with automated tests return when manual comparison is impractical — from Part 05
onward, or on explicit author request.
8–15 exercises per core chapter, rising difficulty, spanning the master §10 categories:
comprehension, syntax, code reading, prediction, error diagnosis, debugging, refactoring,
abstraction, algorithmic, integrated. Include open-ended problems with several valid answers.
Solutions: reasoning → code → notes, as numbered items inside that exercise's own container.

7. Navigation and labels

Folders: `docs/en/part-NN-slug/ch-NN-slug/PP-CC-NN-slug/` containing `lesson.mdx`,
`exercises.mdx`, `_meta.json`.
D6 — display labels have no zero-padding: part `Part 4 · Custom Data and Pattern Matching`,
chapter `1 · Structs` (number within its part), page = title only.
IDs, folder names and crate names keep padding (`04.01.01`, `part-04-custom-data`).
All groups `collapsible: true`, `collapsed: true` — including the active branch.
Emission rule: during `WRITE NEXT PAGE`, emit only the page `_meta.json` and its immediate
chapter `_meta.json` (in full, listing only pages that exist). Root and existing part metas
are author-maintained — do not re-emit them.
Exception: `STRUCTURE: NN` for a new part emits that part's `_meta.json`, the chapter metas
(`[]` until pages exist), and the one-time root entry as a clearly marked append-only snippet.
`_nav.json` is correct and must not be touched (`activeMatch: "^/part-"`, link ends `/lesson`).

Part 03 tree as built:

```text
docs/en/part-03-ownership/
├── ch-01-strategies/03-01-01-memory-strategies
├── ch-02-ownership/03-02-01-ownership-rules
├── ch-03-moves/03-03-01-move-semantics
├── ch-04-copy-clone/03-04-01-copy-and-clone
├── ch-05-borrowing/03-05-01-references-borrowing
├── ch-06-borrow-checker/03-06-01-borrow-checker
├── ch-07-slices/03-07-01-slices
├── ch-08-lifetimes-i/03-08-01-lifetimes-i
├── ch-09-lifetimes-ii/03-09-01-lifetimes-ii
└── ch-10-design-patterns/03-10-01-ownership-design-patterns
```
Chapter labels: `1 · Strategies`, `2 · Ownership`, `3 · Moves`, `4 · Copy/Clone`,
`5 · Borrowing`, `6 · Borrow Checker`, `7 · Slices`, `8 · Lifetimes I`, `9 · Lifetimes II`,
`10 · Design Patterns`.

Part 02 tree as built (author-corrected): ch-01-variables, ch-02-scalars, ch-03-compounds,
ch-04-expressions, ch-05-control-flow, ch-06-formatting, ch-07-style, ch-08-mini-project.
Chapter labels: `1 · Variables`, `2 · Scalars`, `3 · Compounds`, `4 · Expressions`,
`5 · Control Flow`, `6 · Formatting`, `7 · Style`, `8 · Mini-project`.

8. Content rules (from master, still binding)

English only — never Arabic content, scripts or slides. Learners are experienced programmers
(JS/TS/Python/Java/C#, C/C++, or Rust devs as reference): do not teach general programming
basics. No version-history or edition-history notes; edition 2024 only. Unstable features
excluded from main text, or a clearly labelled `:::warning`. Dependency-aware: never use a
concept before it is introduced or explicitly forward-referenced. Separate language
guarantees, compiler behaviour, standard-library behaviour and implementation details.
Be fair in comparisons; no slogans.
CC-001: Part 01 comparisons are limited to C and Python (learner personas unchanged).
Part 03 kept that spirit: C snippets for bug motivation (labelled, never run), Python for GC.

9. Visuals and attribution

The assistant never creates image files. Prefer text-native visuals (Mermaid, tables,
annotated code). For author-produced assets: a `{/* VISUAL ASSET REQUEST ... */}` placeholder
with all fields (ID, TYPE, PURPOSE, PLACEMENT, DESCRIPTION, SEQUENCE, DURATION, FORMAT,
SUGGESTED_PATH, ALT_TEXT, CAPTION, SOURCE, STATUS) plus a row in `manifest/asset_manifest.md`.
When adapting a source: row in `manifest/source_register.md` plus a visible 📚 note in
Further reading.
Asset manifest now holds three rows, all Pending:

| ID                                                       | Type             | Page     | Suggested path                                       |
| -------------------------------------------------------- | ---------------- | -------- | ---------------------------------------------------- |
| BUGS-001                                                 | Animated diagram | 03.01.01 | public/img/part-03/bugs-001-use-after-free.svg       |
| MOVES-001                                                | Animated diagram | 03.03.01 | public/img/part-03/moves-001-move.svg                |
| BORROW-001                                               | Animated diagram | 03.05.01 | public/img/part-03/borrow-001-shared-xor-mutable.svg |
| Source register: empty. No Part 03 material was adapted. |

10. Research and sources

Browse authoritative sources before writing each page. Priority: the Rust Reference for
language rules, std API docs for behaviour, the Cargo/rustc/rustdoc books for tooling, the
official release blog and releases.rs for versions. Then reputable community resources for
pedagogy — explanations and exercises must still be original.
Permission scope (master §5/§6): the author has permission for the resources listed in
master §5, including Too Many Linked Lists. Any resource not in that list is reference-only:
cite it in Further reading, never adapt its text, examples or exercise sets. Never fabricate
a licence or permission. Verify every URL before citing; fix or drop broken ones.
If browsing is unavailable, say so in the review note and state the version assumption.
Cite only pages actually extracted in-session, or clearly flag an author-listed canonical
root that was not re-browsed.

11. Accuracy and review notes

If code cannot be executed, say "not compiled" in the review note. Never claim testing.
Compiler and Clippy output shown in pages must come from a real run, or be trimmed and
paraphrased and flagged in the review note. Error codes are stable; wording is not.
Hand-derived numeric output (float displays, byte counts, panic indices, sums) must be listed
as spot-check items in the review note.
Distinguish guarantees from implementation details in the page text itself.
If unsure, state uncertainty. Never invent an error code — describe the rule in prose instead.
Every review note states: what was verified, what was not, assets requested, manifest rows,
glossary rows, and the next page ID.

12. Part 03 decisions — and what Part 04 inherits

Recorded in `planning/structure-03.md`; reproduced here because that file is not a shared slot.

- **S3-D1 — structs: forward-reference the known shape, no new struct syntax.** Part 03 reused
  `struct Reading { value: f64, is_valid: bool }` from 02.06.01. New example structs were
  allowed only in the same named-field shape with already-known field types. No tuple structs,
  no unit structs, no builders in Part 03.
- **S3-D2 — partial moves: tuples first.** Tuples (02.03.01) carried the partial-move mechanics;
  `Reading` served as the whole-move and Copy-field contrast. The arrays-cannot-be-partially-
  moved edge case used only known syntax.
- **S3-D3 — one sanctioned minimal `impl`.** 03.09.01 introduced `impl<'a> Excerpt<'a>` in a
  clearly marked note, limited to two short methods. **No other Part 03 page contains an impl
  block.** Methods and associated functions were forward-referenced to 04.01.01.
- **S3-D4 — no `Drop` impls anywhere in Part 03.** Drop timing shown through scope ends, moves
  and shadowing. Custom destructors, field drop order and `mem::drop` belong to 08.03.01.

**Part 04 supersedes D1 and D3.** From 04.01.01 onward, struct forms (named, tuple, unit),
`impl` blocks, inherent methods and all three receivers are fully open. D4 still holds until
08.03. Trait implementations (`impl Trait for Type`) remain closed until 07.02 — derives are
allowed and already used.

13. Verification debt — read before trusting Part 03

Honest record of what was and was not checked. The author should spot-check these.

- **Nothing in Part 03 was compiled.** No Rust toolchain was available in the authoring
  environment. Every page's review note says so.
- **Browsing was available only for `STRUCTURE: 03` and `03.01.01`.** From 03.02.01 onward the
  extraction tool was absent; each page stated the assumption "stable 1.100.1 / edition 2024,
  verified in-session 2026-12-09".
- Sources actually extracted on 2026-12-09: Reference destructors; Reference
  behavior-considered-undefined; Book ch04-01; std `String`; releases.rs; the release-blog
  index; Rspress auto-nav-sidebar. The ~70% memory-safety statistic was verified against the
  Chromium memory-safety page and the MSRC blog.
- **Cited but not re-browsed:** the Reference root (03.08, 03.09), the error-index root (03.06),
  the API Guidelines root (03.10). All are author-listed primary sources.
- **Error codes listed from knowledge, not re-verified:** E0499, E0502, E0506, E0505, E0716,
  E0515, E0597 (03.06). E0382 appeared in the verified Book extraction; E0381 came from 02.01.01.
- **Compiler-behaviour claims to confirm:** two-phase borrows accepting
  `s.push_str(&s.to_uppercase())` and yielding `hiHI` (03.06); the three elision rules and the
  `&self` expansion (03.08); `impl Excerpt<'_>` shorthand, the `'b: 'a` fix, and
  `static LABEL: &str` (03.09); the `'static` two-meanings table (03.09).
- **03.10.01's "before" P1 core is a teaching reconstruction**, not a quotation of 02.08.01,
  and its thresholds (`FREEZING_C = 0.0`, `COLD_BELOW_C = 10.0`) were assumed for the example.
  Align both with the author's approved 02.08.01 if they differ.
- All diagnostics in Part 03 are prose or labelled schematics; no compiler output was
  reproduced as if from a real run.

14. Known open items

- `planning/progress.md` is stale (bootstrap-era). Update at the next approved step; its
  current content is not in the shared slots — request it then.
- `ch-08-mini-project` uses an underscore where every other folder is kebab-case. Cosmetic;
  renaming breaks links. Author's call — do not change silently. Do not repeat it in Part 04.
- Ensure root `.gitignore` ignores `/target`; commit root `Cargo.lock` once crates return.
- Part 04 structure does not exist. `STRUCTURE: 04` must create the part folder, its chapter
  folders with `[]` metas, and the one-time root entry.
- Re-verify stable before Part 04 (1.101.0 expected 2026-12-24).
- Three pending assets (§9) await author production.

15. Repo files not in the shared slots (request if needed)

`planning/baseline-v1.md`, `planning/progress.md`, `planning/structure-01.md`,
`planning/structure-02.md`, `planning/structure-03.md`, `planning/CI.md`,
`manifest/source_register.md`, `manifest/asset_manifest.md`, `Cargo.toml`,
`rust-toolchain.toml`, `LICENSE.md`, `README.md`.

16. Working protocol

One page per response. Every file complete in a single fenced block, path immediately above,
four-backtick fence around MDX containing code. Short review note outside the blocks stating
what was verified and what was not. Then stop and wait for author review. Ask at most one
precise question, only if the answer would materially change the content.
Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`, `GENERATE EXERCISES: [ID]`,
`REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

Anti-drift checklist (symptoms that mean: stop and re-read the shared files):

1. Re-emitting root or part `_meta.json` during a page write.
2. Alphabetic `(a)(b)(c)` items anywhere.
3. A grouped `## Solutions` section instead of per-exercise containers.
4. Invented frontmatter keys (`id`, `rust`, `edition`) instead of the F1 set.
5. `index.mdx` instead of `lesson.mdx`.
6. `cargo run --bin`, or per-exercise run instructions.
7. Self-corrections or meta-commentary inside a file.
8. Missing blank lines inside containers; quoted container titles.
9. `%%{init}%%` or `<br/>` in Mermaid; angle brackets inside Mermaid labels.
10. A "Next page" footer or an exercises-link section.

11. Part 04 plan and the tensions to resolve at STRUCTURE: 04

Eight pages, 61 planned exercises, 5 planned visuals.

| ID       | Title                             | Ex  | Vis                |
| -------- | --------------------------------- | --- | ------------------ |
| 04.01.01 | Structs and Methods               | 7   | 1 (receivers)      |
| 04.01.02 | Associated Functions and Builders | 6   | 0                  |
| 04.02.01 | Enums and Algebraic Data Types    | 10  | 1 (enum layout)    |
| 04.03.01 | Option and Result (intro)         | 8   | 1 (null vs Option) |
| 04.04.01 | match and Patterns                | 8   | 0                  |
| 04.04.02 | Pattern Conveniences              | 6   | 0                  |
| 04.05.01 | Modeling with Types               | 8   | 1 (state modeling) |
| 04.06.01 | Mini-project P2: Inventory        | 8   | 1 (state machine)  |

Proposed slugs (confirm in the structure record): part `part-04-custom-data`; chapters
`ch-01-structs`, `ch-02-enums`, `ch-03-option-result`, `ch-04-patterns`, `ch-05-type-modeling`,
`ch-06-mini-project`. Chapter labels `1 · Structs`, `2 · Enums`, `3 · Option and Result`,
`4 · Patterns`, `5 · Type Modeling`, `6 · Mini-project`.
Proposed page folders: 04-01-01-structs-and-methods, 04-01-02-associated-functions-builders,
04-02-01-enums-and-adts, 04-03-01-option-and-result, 04-04-01-match-and-patterns,
04-04-02-pattern-conveniences, 04-05-01-modeling-with-types, 04-06-01-inventory.

**Tension 1 (must resolve):** enums (04.02.01) and `Option`/`Result` (04.03.01) are taught
_before_ `match` (04.04.01) and `if let` (04.04.02). Decide how those pages inspect variants:
permitted combinators only, explicitly forward-referenced read-only `match` previews, or a
local minimal introduction. Record the decision and apply it consistently.
**Tension 2 (must resolve):** 04.01.02 builders precede `Option` (04.03.01), yet builder fields
are conventionally `Option<T>`. Decide: plain fields with defaults, or an explicit forward
reference.
**Also verify:** let chains are recorded in `page_index.md` as stable 1.88 / edition 2024 —
confirm against the pinned toolchain before writing 04.04.02.

18. Glossary rows added in Part 03 (apply if not already present)

Append to the table in `GLOSSARY.md`; existing rows unchanged.

| Term                         | Working definition                                                                                                                 | Introduced                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Iterator invalidation        | A view or iterator into a container outlives the buffer layout it was created from; growth may relocate the buffer                 | 03.01.01 (full: 06.01)        |
| Conservative analysis        | A check that never accepts an incorrect program but may reject some correct ones; the borrow checker is sound, not complete        | 03.01.01 (full: 03.06)        |
| Lost update                  | Two unsynchronized read-modify-write sequences overwrite each other's result; a visible symptom of a data race, not its definition | 03.01.01                      |
| Partial move                 | Moving one field out of an owned compound; the remaining fields stay usable, the whole does not                                    | 03.03.01                      |
| Consuming receiver (self)    | A method parameter written self (no &) that takes ownership, invalidating the caller's binding                                     | 03.03.01 (full: 04.01)        |
| Clone                        | Explicit duplication via clone(&self); may run arbitrary code and allocate                                                         | 03.04.01 (full: 07.04)        |
| Marker trait                 | A trait with no methods asserting a property the compiler checks, such as Copy                                                     | 03.04.01 (full: 07.08)        |
| Bitwise duplication          | Copying a value's own bytes; sound only when the bytes fully own the value                                                         | 03.04.01                      |
| Shared reference (&T)        | A read-only view of a value; any number may coexist; the reference itself is Copy                                                  | 03.05.01                      |
| Mutable reference (&mut T)   | An exclusive read-write view; one at a time, no shared borrow live; not Copy                                                       | 03.05.01                      |
| Aliasing XOR mutability      | A value may have many shared borrows or one mutable borrow, never both, while live                                                 | 03.05.01                      |
| Reborrow                     | Implicitly lending a mutable reference onward for a shorter region without moving it                                               | 03.05.01 (full: 03.06)        |
| Borrow liveness              | The region from a borrow's creation to its last use, not to the end of the scope                                                   | 03.05.01 (full: 03.06)        |
| Non-lexical lifetimes (NLL)  | Compile-time analysis computing a borrow's region from its actual uses, ending at the last use rather than the scope end           | 03.06.01                      |
| Place                        | An expression naming a memory location: a binding, field, index or dereference; borrows are of places                              | 03.06.01                      |
| Two-phase borrow             | A mutable loan reserved during argument evaluation and activated at the call, permitting shared loans in between                   | 03.06.01                      |
| String slice (&str)          | A borrowed view into UTF-8 text; byte-indexed and non-owning                                                                       | 03.07.01 (full: 06.02)        |
| Fat pointer                  | A reference carrying an address plus metadata, such as a length for slices                                                         | 03.07.01 (full: 13.03)        |
| Character boundary           | A byte index where a UTF-8 scalar value starts or ends; string slicing must land on one                                            | 03.07.01                      |
| Dynamically sized type (DST) | A type whose size is not known at compile time, such as [T] or str; accessed behind a reference                                    | 03.07.01 (full: 07.08)        |
| Lifetime (reference)         | The compile-time region where a reference is valid; must be inside the owner's live region                                         | 03.08.01 (full: 03.09)        |
| Lifetime parameter ('a)      | A named region variable in a signature, determined by the call site's scopes                                                       | 03.08.01                      |
| Lifetime elision             | Signature-only rules assigning elided output lifetimes from inputs or self                                                         | 03.08.01                      |
| Struct lifetime parameter    | A lifetime on a struct holding references; bounds the struct's usable region to the borrowed data's life                           | 03.09.01                      |
| 'static (reference)          | A reference valid for the whole program run; supplied by literals, static items, or deliberate leaks                               | 03.09.01                      |
| 'static (bound)              | T: 'static means the type holds no borrowed data shorter than 'static; owned types satisfy it                                      | 03.09.01                      |
| Outlives bound ('a: 'b)      | States that region 'a is at least as long as 'b, so a value of 'a may stand in where 'b is required                                | 03.09.01 (full: 07.10)        |
| Self-referential struct      | A struct holding a reference into its own data; not constructible in safe code                                                     | 03.09.01 (full: 08.07, 11.04) |
| Ownership contract           | What a signature promises about who owns, keeps and may change a value, and what the caller pays                                   | 03.10.01                      |
| Over-narrow parameter        | Taking &String or &[T; N] where &str or &[T] would accept strictly more inputs at the same cost                                    | 03.10.01                      |
| Round-trip ownership         | Taking a value by value and returning it unchanged, costing moves and ceremony for nothing                                         | 03.10.01                      |
| Borrowed-or-owned API        | A contract that returns a view when nothing changes and owned data otherwise; Cow is the type for it                               | 03.10.01 (full: 08.06)        |
