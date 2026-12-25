planning/structure-05.md

# STRUCTURE-05 — Part 5 · Errors, Testing, Project Structure

Emitted 2026-12-12 for author review. Scope: folder skeleton, navigation metas, crate
layout, ordering decisions S5-D1…S5-D6 (resolving HANDOFF3 T1–T6). No lesson content yet.
Read with `PROJECT-STATE-5.md`, `HANDOFF3.md`, `page_index.md`, `STYLE-ANCHOR.md`.

## 1. Verification at structure time

- Stable re-verified 2026-12-12 against the official release-blog index (latest post:
  Announcing Rust 1.100.1, Nov 27) and releases.rs (stable 1.100.1; beta 1.101.0 due
  2026-12-24; nightly 1.102.0; page generated 2026-12-10). No point release after
  1.100.1. Pin stays 1.100.1 / edition 2024.
- 1.101.0 is due 2026-12-24, inside the Part 05 writing window. Re-verify before each
  page; run `UPDATE REFERENCES` when it ships.
- Rspress `_meta.json` dir schema re-verified against the auto-nav-sidebar guide:
  `type`, `name`, `label`, `collapsible`, `collapsed` (optional `icon`, `tag`,
  `overviewHeaders`, `context` unused here). A directory is clickable only if it
  contains `index.mdx`; chapter folders are pure groups. For files, `label` in
  `_meta.json` overrides the H1; page metas use `name: "lesson"`.
- No `rustc`/`cargo`/`rustup` in the authoring sandbox (checked again). Nothing
  compiled. Part 03/04 verification debt carries unchanged (V4-01…V4-12, 24 numeric
  rows, PROJECT-STATE-4 §13 list).

## 2. Slugs and labels (proposed — confirm)

Derived from the approved Part 05 title and chapter labels in `page_index.md`;
kebab-case throughout; `?` transliterates to `question-mark` in slugs only.

| Folder                                   | Display label                               |
| ---------------------------------------- | ------------------------------------------- |
| part-05-errors-testing-project-structure | Part 5 · Errors, Testing, Project Structure |
| ch-01-philosophy                         | 1 · Philosophy                              |
| ch-02-question-mark-operator             | 2 · The ? Operator                          |
| ch-03-error-types                        | 3 · Error Types                             |
| ch-04-unit-tests                         | 4 · Unit Tests                              |
| ch-05-integration-doc-tests              | 5 · Integration and Doc Tests               |
| ch-06-modules                            | 6 · Modules                                 |
| ch-07-packages                           | 7 · Packages                                |
| ch-08-debugging                          | 8 · Debugging                               |
| ch-09-mini-project                       | 9 · Mini-project                            |

Label notes: index fragments expanded per Part 04 precedent ("Option/Result intro" →
"Option and Result"): "? operator" → "The ? Operator" (the page's exact title);
"Integration/docs" → "Integration and Doc Tests" (the page's exact title). Title case
as in Part 04. All groups `collapsible: true`, `collapsed: true`. `_nav.json` untouched.

Page folders (created by `WRITE NEXT PAGE`, not now):

| ID       | Folder                              |
| -------- | ----------------------------------- |
| 05.01.01 | 05-01-01-panic-vs-result            |
| 05.02.01 | 05-02-01-the-question-mark-operator |
| 05.03.01 | 05-03-01-custom-error-types         |
| 05.03.02 | 05-03-02-thiserror-and-anyhow       |
| 05.04.01 | 05-04-01-unit-testing               |
| 05.05.01 | 05-05-01-integration-and-doc-tests  |
| 05.06.01 | 05-06-01-modules-and-visibility     |
| 05.06.02 | 05-06-02-file-layout-and-re-exports |
| 05.07.01 | 05-07-01-packages-crates-workspaces |
| 05.08.01 | 05-08-01-debugging                  |
| 05.09.01 | 05-09-01-cli-tool                   |

`location` strings: `Part 5 · Errors, Testing, Project Structure → N · <Chapter Label>`.

## 3. Tree as emitted

```text
docs/en/part-05-errors-testing-project-structure/
├── _meta.json                        (nine chapter dirs)
├── ch-01-philosophy/_meta.json       ([])
├── ch-02-question-mark-operator/_meta.json ([])
├── ch-03-error-types/_meta.json      ([])
├── ch-04-unit-tests/_meta.json       ([])
├── ch-05-integration-doc-tests/_meta.json ([])
├── ch-06-modules/_meta.json          ([])
├── ch-07-packages/_meta.json         ([])
├── ch-08-debugging/_meta.json        ([])
└── ch-09-mini-project/_meta.json     ([])
```

Root `docs/en/_meta.json` gains one append-only entry (emitted separately as a snippet;
the file itself is not re-emitted).

## 4. Page plan (unchanged from page_index.md)

| ID       | Title                        | Ex  | Vis                   |
| -------- | ---------------------------- | --- | --------------------- |
| 05.01.01 | panic vs Result              | 8   | 1 (decision flow)     |
| 05.02.01 | The ? Operator               | 10  | 1 (? flow)            |
| 05.03.01 | Custom Error Types           | 7   | 0                     |
| 05.03.02 | thiserror and anyhow         | 6   | 0                     |
| 05.04.01 | Unit Testing                 | 10  | 0                     |
| 05.05.01 | Integration and Doc Tests    | 8   | 0                     |
| 05.06.01 | Modules and Visibility       | 8   | 1 (module tree)       |
| 05.06.02 | File Layout and Re-exports   | 6   | 0                     |
| 05.07.01 | Packages, Crates, Workspaces | 8   | 1 (package hierarchy) |
| 05.08.01 | Debugging                    | 8   | 1 (panic anatomy)     |
| 05.09.01 | Mini-project P3: CLI Tool    | 8   | 0                     |

Totals: 11 pages, 87 exercises, 5 visuals. Chapter exercise totals: 8, 10, 13, 10, 8,
14, 8, 8, 8 — all within the 8–15 core-chapter band. Crates return (S5-D2).

## 5. Decisions (T1–T6 resolved; T1 and T2 need explicit author confirmation)

### S5-D1 (T1) — Narrow, staged trait-impl lift — AUTHOR CONFIRMATION REQUIRED

The `impl Trait for Type` ban (07.02 owns the trait system) is lifted for a closed list
of exactly three traits, staged to match the approved page scopes:

1. At 05.02.01: `impl From<Source> for Target` only. `?` desugars through `From::from`
   on the `Err` path, and "From-based conversion" is in 05.02.01's approved scope, so
   the lift cannot wait for 05.03 (timing adjustment to HANDOFF3's recommendation,
   which said 05.03). The target is a plain in-page error enum — enums are open since
   04.02.01; error design stays 05.03.01.
2. At 05.03.01: `impl std::fmt::Display for E` (fixed `fmt` signature shape) and
   `impl std::error::Error for E` (empty body; `source()` defaults to `None`). `Debug`
   arrives by derive. `Error` requires `Debug` + `Display` first; state the requirement
   without supertrait mechanics (07.08.01).
3. At 05.03.02: thiserror's `#[derive(Error)]`, `#[error("…")]`, `#[from]`, `#[source]`
   generate exactly these impls (plus `From` and a `source()` override). Generated
   code stays inside the lift; the page says so explicitly.

Fixed shapes only, S4-D1 method: each impl is presented as a recipe with a `:::note`
forward-referencing 07.02.01 (what traits are, coherence, orphan rule) and 07.04.01
(standard-trait contracts). Still closed: trait definitions, bounds and `where`
clauses beyond the fixed shapes, blanket impls, supertrait mechanics, all other trait
impls. Derives remain allowed throughout.

### S5-D2 (T4) — Crates return; layout confirmed

Every Part 05 page ships `exercise/` (starter) and `solution/` (reference) crates beside
`lesson.mdx`, `exercises.mdx`, `_meta.json`:

```text
05-01-01-panic-vs-result/
├── lesson.mdx
├── exercises.mdx
├── _meta.json
├── exercise/
│   ├── Cargo.toml        name = "ex-05-01-01"
│   └── src/main.rs       starter; compiles; todo!() where the learner works
└── solution/
    ├── Cargo.toml        name = "sol-05-01-01"
    └── src/main.rs       reference; passes the same checks
```

- Package naming per `page_index.md`: `ex-PP-CC-NN` / `sol-PP-CC-NN`.
- Every `Cargo.toml`: `edition = "2024"`, `rust-version = "1.100"`.
- Tests live in `src` (inline, 05.04.01 per S5-D5) or `tests/` (05.05.01 onward).
  Starters compile (`todo!()` diverges, 02.04.01); their tests may fail until the
  learner completes them. Solutions pass the same tests.
- 05.05.01 additionally ships `src/lib.rs` (library target, minimal preview per
  S5-D5) plus a thin `src/main.rs`; integration tests in `tests/` import the crate by
  package name with hyphens as underscores (`ex_05_05_01`) — a taught detail.
- 05.03.02 crates pre-declare `thiserror` and `anyhow` in `[dependencies]`; exact
  versions verified against docs.rs/crates.io at write time (expected majors:
  thiserror 2.x, anyhow 1.x — assumption until verified). No `cargo add` needed.
- Conceptual exercises (reading, prediction, policy) remain snippets on the page;
  they do not need crate code.
- Workspace: assumption — the bootstrap root `Cargo.toml` uses member globs
  `docs/**/exercise` and `docs/**/solution`, and Part 05 crates sit at the same depth
  as Parts 01–02, so they are picked up automatically. If the author's root file
  lists members explicitly, append the 22 new paths. If Cargo rejects `**`, the
  explicit-depth fallback is `docs/en/*/*/*/exercise` and `docs/en/*/*/*/solution`.
  Root `Cargo.toml` and `rust-toolchain.toml` (1.100.1) are author-owned; not re-emitted.
- CI (documented commands, not run here): `cargo build --workspace` builds starters;
  `cargo test -p sol-PP-CC-NN` per solution crate must pass. `-p` appears in CI notes
  only, never in learner pages.

### S5-D3 (T5) — cargo test allowance

- `cargo test` is allowed as the single short command reminder near the top of
  test-heavy pages: 05.04.01, 05.05.01, 05.09.01. All other pages keep plain
  `cargo run`.
- Test flags and filters (`--nocapture`, `--ignored`, name filters, `--doc`) are
  taught as reference tables, not per-exercise run instructions.
- `RUST_BACKTRACE=1 cargo run` counts as the single reminder on 05.08.01.
- Never `--bin`. No other new commands.

### S5-D4 (T2) — Concrete error enums only — AUTHOR CONFIRMATION REQUIRED

- No `Box<dyn Error>` and no learner-written `dyn Error` anywhere in Part 05. `Box` is
  08.01.01; trait objects and type erasure are 07.07.01. Both are forward-referenced.
- `dyn Error` may appear only inside quoted API signatures (e.g. `source()` returning
  `Option<&(dyn Error + 'static)>`) as read-only reading shapes — the 01.04.01
  precedent of deferring symbols you have not learned.
- `source()` may be called and its chain walked with `while let` (04.04.02); the
  walked type is inferred, never written. Hand-written `source()` overrides return
  `dyn` and are therefore deferred: 05.03.01's hand-written `Error` impl is empty
  (default `None`); chaining arrives at 05.03.02 via thiserror's generated overrides
  and anyhow's context chain.
- `fn main() -> Result<(), E>` with derived `Debug` is allowed and taught (std
  `Termination` behavior: prints `Error:` plus the `Debug` rendering, non-zero exit).
- `anyhow::Error` is allowed at 05.03.02 as an opaque library type; its internal type
  erasure is labelled an implementation detail (07.07.01/08.01.01), never written.
- Scope adjustment to flag: `page_index.md` lists "Box<dyn Error>" inside 05.03.01's
  scope line. Under S5-D4 that element moves to the 07.07/08.01 revisit. IDs, titles
  and order are unchanged. If confirmed, log the scope note in
  `planning/BASELINE-v1.0.md` under Change control.

### S5-D5 (T3) — Testing before modules

- 05.04.01: inline `#[test]` functions in `src/main.rs`. No `mod tests`, no
  `#[cfg(test)]`, no `use super::*`. `cargo test` runs them; independence of the nine
  P2 acceptance rows is the demonstration.
- 05.05.01 precedes 05.06 in the approved order, but integration tests need a library
  target and `pub`. Resolution (S4-D1 method): minimal fixed-shape preview —
  `src/lib.rs` with `pub fn` items, `tests/` files importing the crate, doc tests in
  `///` blocks (doc comments 02.07.01, doc-test concept 01.04.01). Each use carries a
  `:::note`: privacy rules are owned by 05.06.01, package/target theory by 05.07.01.
  This adjusts HANDOFF3's "integration tests follow 05.06" suggestion, which the
  fixed page order cannot satisfy.
- 05.06.01 formalizes visibility, then upgrades 05.04.01's inline tests to the
  conventional `#[cfg(test)] mod tests { use super::*; }` as an exercise.
  `#[cfg(test)]` is taught as a fixed attribute shape ("compiled only under
  `cargo test`"); cfg mechanics are 12.03.01.

### S5-D6 (T6) — 05.01.01 framing: policy, not condemnation

- Part 04 used `unwrap`/`expect` mechanically on values known present, and said so.
  05.01.01 formalizes when that was acceptable: the page frames the policy as "here
  is when that was right, and here is the line it must not cross", never "those pages
  were wrong". `expect` messages state an invariant, not an emotion (P1 promise).
- 05.01.01 vocabulary boundary: no `?` (05.02.01), no `From`/`Display`/`Error` impls
  (05.02/05.03), no `cargo test` (05.04.01). It works with Part 04 vocabulary:
  `match`, `let else`, permitted combinators, concrete `&'static str` errors,
  `panic!`, `unwrap`, `expect`.

## 6. Stopgaps lifted, stopgaps held, and the P2 upgrade arc

Lifted in Part 05:

| Stopgap                                       | Lifted at           | How                                                                                                                                                                                              |
| --------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `&'static str` error placeholder (S4-D4)      | 05.02.01 → 05.03.01 | Plain error enum as `From` target first; full design + migration of all 14 printed strings with an explicit old→new mapping at 05.03.01, fixing `Store::apply_to` string comparison (P3 promise) |
| Unenforced newtype invariant (`Label`, `Sku`) | 05.06.01            | Module split with private fields; `Label(String::new())` stops compiling outside the module (P5 promise)                                                                                         |
| Assertion-based acceptance checks in `main`   | 05.04.01            | All nine P2 rows as independent `#[test]` functions; one failure no longer hides the rest (P4 promise)                                                                                           |

Held:

1. S3-D4 — no `Drop` impls until 08.03.01.
2. S4-D1 closure ban until 06.04.01 — no `map_err`, `ok_or_else`, `unwrap_or_else`,
   `and_then` in Part 05 code. Error transformation uses `match`, `let else` and `?`.
3. Generics ban (07.01.01) — library generics only with concrete type arguments
   (`anyhow::Result<f64>` is fine; no generic functions or structs of our own).
4. `Vec` (06.01.01), strings in depth (06.02.01), iterator adaptors (06.05), full
   slice API (06.06.01), deref coercion (08.02.01), `Cow` (08.06.01) — unchanged.
5. clap stays 09.07.01; P3 reads stdin like P1/P2.

P2 Inventory is upgraded, never replaced (HANDOFF3 §4.3 roster and API reused
unchanged): 05.01 policy audit of `apply_to` callers → 05.02 `?` refactor of `double`
and `Item::apply` → 05.03 error enum + string migration → 05.04 nine acceptance rows
as tests → 05.05 integration/doc tests around the pure core → 05.06 module split
enforcing `Sku`'s invariant → 05.09 P3 assembles errors, tests and modules (P6).

Write-time obligations:

1. The `double` refactor changes the propagated message: `let else` returned
   `"could not read a value"`; `?` propagates `parse_reading`'s `"empty input"` /
   `"not a number"`. Show old and new output explicitly at 05.02.01; never silently
   change a message a previous page printed (HANDOFF3 §5).
2. 05.03.01's migration table covers all 14 printed strings (HANDOFF3 §5 list).
3. Verify thiserror/anyhow versions and their generated-impl claims at 05.03.02
   write time.
4. All `cargo test` transcripts and panic/backtrace output are paraphrased and
   flagged; nothing is compiled here. Hand-derived outputs become spot-check rows.

## 7. Visuals (5 planned)

| Page     | Subject                  | Proposed form                                                                                                                   |
| -------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 05.01.01 | panic vs Result decision | Mermaid flowchart: failure → recoverable by caller? → Result / panic paths                                                      |
| 05.02.01 | ? control flow           | Mermaid flowchart: Ok → unwrap and continue; Err → From conversion → early return                                               |
| 05.06.01 | Module tree              | Mermaid flowchart: crate root → modules → items, privacy boundary labelled                                                      |
| 05.07.01 | Package hierarchy        | Mermaid flowchart: workspace → package → crate targets → modules                                                                |
| 05.08.01 | Panic anatomy            | Annotated panic transcript (text-native) plus a small Mermaid flow (panic → unwind or abort → stderr); final form at write time |

Mermaid house rules apply (no init overrides, no manual line breaks, no angle
brackets or ampersands in labels, plain quoted labels). Vis = 0 pages use tables.
Asset requests only if animation genuinely helps, with manifest rows.

## 8. Manifests, glossary, workspace

- `manifest/source_register.md`: no rows (structure only; nothing adapted).
- `manifest/asset_manifest.md`: no new rows; BUGS-001, MOVES-001, BORROW-001 remain
  Pending from Part 03.
- `GLOSSARY.md`: unchanged now; rows added per page at write time.
- Root `Cargo.toml`, `rust-toolchain.toml`, CI: unchanged (glob assumption in S5-D2);
  Part 05 crates join the existing workspace.

## 9. Open questions for the author

1. Confirm S5-D1 (staged narrow lift: `From` at 05.02.01, `Display` + `Error` at
   05.03.01) and S5-D4 (concrete enums; `dyn` only in quoted signatures;
   `Box<dyn Error>` deferred from 05.03.01's scope line). Both touch the approved
   dependency graph.
2. Confirm slugs and labels in §2 (especially `ch-02-question-mark-operator` and
   "5 · Integration and Doc Tests").
3. Confirm the root `Cargo.toml` member globs pick up the new crates (S5-D2); if
   members are explicit, append the 22 paths.

## 10. Next

`WRITE NEXT PAGE` → 05.01.01 panic vs Result (8 exercises, 1 visual, crates per
S5-D2), after author approval of this record.

## 11. Decision update (author, 2026-12-12) — S5-D2 superseded by S5-D7

S5-D7 — Snippet-based Part 05. Code examples are written inside `lesson.mdx`; exercise
solutions are written inside `exercises.mdx`. No `exercise/` or `solution/` crates are
emitted for Part 05. This is the author-preference override that PROJECT-STATE-5 §11
anticipated ("crates return from Part 05 or on explicit request").

Consequences:

1. Learners type snippets into their own project (master §10). Each page reprints any
   Part 04 helper it uses, unchanged, so the page is self-contained.
2. 05.04 / 05.05 / 05.06 / 05.07 teach test, module and package layout as annotated code
   blocks and file trees inside the MDX — not as emitted folders.
3. S5-D3 unchanged: `cargo test` is the single command reminder on test-heavy pages;
   `cargo run` elsewhere; never `--bin`.
4. The four crate files emitted for 05.01.01 (exercise/Cargo.toml, exercise/src/main.rs,
   solution/Cargo.toml, solution/src/main.rs) are withdrawn; the author deletes them.
   The page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` only.
5. The workspace root `Cargo.toml` gains no Part 05 members; the S5-D2 glob assumption
   is moot. Navigation metas are unaffected.

## 12. Decision update (author, 2026-12-12) — S5-D8 self-contained lesson examples

S5-D8 — Every code example in `lesson.mdx` must be independent of any project: a reader
can run it without remembering or reopening earlier project code. Extends S5-D7.

Consequences:

1. Each worked example is a complete program (or complete items plus a `main` on the same
   page). Any helper an example needs is reprinted in that example or in a labelled block
   on the same page — never "use your P2 project's X".
2. Where a running project is the subject of an upgrade (P2), the page shows the migration
   as data (mapping tables) and method-level before/after, and demonstrates the idea in a
   complete, standalone program. The reader is never required to have the project open.
3. Exercises follow the same spirit: each exercise's code is complete, or its helpers are
   reprinted in the opening container.
4. Within-page reuse ("replace `main` in Program A") is allowed; cross-page project memory
   is not.
