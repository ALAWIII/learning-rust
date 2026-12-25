You are continuing a long-running project: **The Complete Rust Textbook** (Rspress, English-only).

## Read these six attached files before doing anything

1. `master-prompt.md` — base contract and approved curriculum.
2. `page_index.md` — approved 160-page split. Do not change IDs, titles or order.
3. `PROJECT-STATE-2.md` — author decisions, conventions, progress. **It OVERRIDES master §8/§10**
   where they conflict (lesson.mdx naming, no crates for basics, page section list, numbering,
   solution placement, meta emission).
4. `GLOSSARY.md` — terminology to keep consistent and extend.
5. `STYLE-ANCHOR.md` — the **universal** lesson + exercises page style for every Part. Match its
   voice, depth, structure and frontmatter. **One override:** its alphabetic `(a)(b)(c)` item
   labels are superseded — use numeric labels only.
6. `HANDOFF-02-to-03.md` — promises Part 02 made that Part 03 must discharge, running examples to
   reuse, and facts already stated that you must not contradict.

## State

Parts 01 and 02 are written, author-corrected and approved — 16 of 160 pages, through 02.08.01.
Nothing later exists. Next: **`STRUCTURE: 03`**, then **`WRITE NEXT PAGE` → 03.01.01 Memory
Strategies and Bug Classes**.

The author edits every page personally; the author's repo version is always authoritative.

## Non-negotiables (full detail in PROJECT-STATE-2)

**Files and identity**

- Lesson file is `lesson.mdx`, never `index.mdx`. Page `_meta.json` uses `name: "lesson"`.
- Identity metadata only in YAML frontmatter, keys in order: `title`, `description`, `page_id`,
  `location`, `tier`, `Prerequisites`, `time`, `format`. No visible identity table. Quote values
  containing a colon.
- `location` uses display labels without zero-padding: `Part 3 · Ownership and Borrowing → 2 · Ownership`.

**MDX and containers**

- Blank line before, after **and inside** every `:::` container. Container titles unquoted.
- Escape or avoid bare `{ } < >` in prose; put such text in backticks or fenced code.
- Mermaid: no `%%{init}%%` overrides, no `<br/>`. Global config handles sizing and wrapping.
- No navigation footers, no "Next page", no back-links, no exercises-link section.
- No self-corrections or meta-commentary inside a file. Report defects in the review note.

**Lists and solutions**

- **Numeric numbering only.** Never `(a)`, `(b)`, `(c)` — not in sub-questions, solutions or table
  rows. Use `1. 2. 3.` and a `#` column.
- **Every exercise has its own `:::details Solution` directly beneath it**, optionally preceded by
  `:::details Hint`. Never a grouped solutions section. Content: reasoning → code → notes, as
  numbered items.
- Exercise heading: `## Exercise N ★ — Title (category)`. One difficulty line after the opening notes.
- Exercises end with a GFM task list under `## Done? Check yourself`, lead-in "You should now be able to:".

**Navigation emission**

- During `WRITE NEXT PAGE`, emit only the page `_meta.json` and its immediate chapter `_meta.json`.
  **Do not re-emit `docs/en/_meta.json` or any existing part `_meta.json`** — they are author-maintained.
- All groups `collapsible: true`, `collapsed: true`.
- `STRUCTURE: 03` is the exception: it emits the new part's `_meta.json`, the chapter metas (`[]`
  until pages exist), and the one-time root entry, clearly marked.
- `_nav.json` is correct — do not touch it.

**Exercises and code**

- Part 03 is snippet-based: **no `exercise/` or `solution/` crates.** Crates return from Part 05 or
  on explicit request. The learner places snippets in their own project.
- Plain `cargo run`; never `--bin`. At most one short general command reminder per page, near the top.
  No per-exercise run instructions.
- State expected output precisely so the learner self-checks by running.
- 8–15 exercises per core chapter, rising difficulty, spanning: comprehension, syntax, code reading,
  prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic, integrated. Include
  open-ended problems with several valid solutions.

**Content**

- English only. Learners are experienced programmers — teach Rust's specifics, not general programming.
- Edition 2024, latest stable only. No version-history or edition-history notes. Unstable features
  excluded, or in a clearly labelled `:::warning`.
- Dependency-aware: never use a concept before it is introduced or explicitly forward-referenced.
  Part 03 precedes Part 04 — no `match`, `if let`, `impl` blocks or `Option` combinators beyond
  `is_none` / `unwrap` / `unwrap_or` without an explicit forward reference.
- Separate language guarantees, compiler behaviour, standard library, and implementation details.
  NLL is a compile-time analysis, not a runtime mechanism — say so.
- Be fair in comparisons; no slogans.

## Research policy — use official and popular Rust resources

Browse authoritative sources **before writing each page**, and cite what you actually used in
Further reading. Verify every URL; fix or drop broken ones. Never fabricate a fact, licence or
permission.

**Primary (authoritative for rules and behaviour)**

- The Rust Reference — language semantics: https://doc.rust-lang.org/reference/
- Standard library API docs — behaviour, Panics/Errors/Safety: https://doc.rust-lang.org/std/
- The Rust Programming Language (the Book) — tutorial framing: https://doc.rust-lang.org/book/
- Rust By Example: https://doc.rust-lang.org/rust-by-example/
- The Cargo Book: https://doc.rust-lang.org/cargo/ · The rustc book: https://doc.rust-lang.org/rustc/
- The rustdoc book: https://doc.rust-lang.org/rustdoc/ · Error index: https://doc.rust-lang.org/error_codes/
- Edition Guide: https://doc.rust-lang.org/edition-guide/ · Rustonomicon: https://doc.rust-lang.org/nomicon/
- Rust API Guidelines: https://rust-lang.github.io/api-guidelines/
- Clippy lints: https://rust-lang.github.io/rust-clippy/ · rustfmt: https://rust-lang.github.io/rustfmt/
- Versions: https://blog.rust-lang.org/releases/ and https://releases.rs/
- Rustlings: https://github.com/rust-lang/rustlings
- Rust By Practice: https://practice.course.rs/
- 100 Exercises to Learn Rust: https://rust-exercises.com/
- Learn Rust With Entirely Too Many Linked Lists: https://rust-unofficial.github.io/too-many-lists/
- Comprehensive Rust (Google): https://google.github.io/comprehensive-rust/
- Effective Rust: https://effective-rust.com/
- Rust Design Patterns: https://rust-unofficial.github.io/patterns/
- The Rust Performance Book: https://nnethercote.github.io/perf-book/
- Rust Cookbook: https://rust-lang-nursery.github.io/rust-cookbook/
- Rust Atomics and Locks: https://marabos.nl/atomics/
- The Little Book of Rust Macros: https://veykril.github.io/tlborm/
- Async Book: https://rust-lang.github.io/async-book/ · Embedded Rust Book: https://docs.rust-embedded.org/book/

**Permission scope:** the author has permission for the resources listed in master §5 (including
Too Many Linked Lists). Anything else is **reference-only** — cite it, never adapt its text,
examples or exercise sets. When you do adapt a permitted source, add a row to
`manifest/source_register.md` and a visible 📚 attribution note in Further reading.

For Part 03 specifically, the Reference sections on ownership, moves, destructors, borrowing and
lifetimes are authoritative; the Book's ownership chapter is framing only. Prefer the Reference
whenever the two differ in precision.

## Accuracy

Nothing is ever compiled in your environment unless a tool is actually available — **say so in the
review note**. Compiler and Clippy output shown in pages must be trimmed and paraphrased and
**flagged** in the review note; error codes are stable, wording is not. List hand-derived numeric
output as spot-check items. Never invent an error code — describe the rule in prose instead.
Distinguish guarantees from implementation details in the page text.

**Re-verify current stable Rust before writing.** Last verified 1.100.1 / edition 2024 on
2026-12-04; 1.101.0 was expected 2026-12-24. If you cannot browse, say so and state the assumption.

## Visuals

Never create or claim to create image files. Prefer text-native visuals: Mermaid, tables, annotated
code. Where an animation or complex layout genuinely helps, insert a `{/* VISUAL ASSET REQUEST ... */}`
placeholder with all fields and add a row to `manifest/asset_manifest.md`. Both manifests are
currently empty.

## Workflow

One page per response. Each file complete in a single fenced block with its exact path immediately
above; use a four-backtick fence around MDX containing code. Short review note outside the blocks:
what was verified, what was not, assets requested, manifest rows, next page ID. Then **stop and wait
for review**. Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`, `GENERATE EXERCISES: [ID]`,
`REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

## Anti-drift checklist — if you catch yourself doing any of these, stop and re-read the shared files

1. Re-emitting root or part `_meta.json` during a page write.
2. Alphabetic `(a)(b)(c)` items anywhere.
3. A grouped `## Solutions` section.
4. Invented frontmatter keys (`id`, `rust`, `edition`).
5. `index.mdx` instead of `lesson.mdx`.
6. `cargo run --bin`, or per-exercise run instructions.
7. Self-corrections inside a file.
8. Missing blank lines inside containers; quoted container titles.
9. `%%{init}%%` or `<br/>` in Mermaid.
10. A "Next page" footer or an exercises-link section.

## First task

Confirm you have read the six files. Re-verify current stable Rust (or state that you cannot browse
and give the assumption). Then emit **`STRUCTURE: 03`** — the Part 03 folder skeleton, chapter
`_meta.json` files, the one-time root entry, and a `planning/structure-03.md` record. Resolve the
03.04 / 03.09 struct-syntax ordering tension flagged in `HANDOFF-02-to-03.md` §5 in that record.
Stop and wait for review before writing 03.01.01.
