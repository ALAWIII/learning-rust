# PROJECT-STATE-6 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-5.md`. Overrides `master-prompt.md` §8 and §10 wherever they
conflict (lesson naming, crate policy, page section list, numbering, solution placement,
meta emission). Read with `HANDOFF4.md`, `page_index.md`, `GLOSSARY.md`, `STYLE-ANCHOR.md`.

Status date: 2026-12-12 (close of Part 05).
This file is self-contained: `structure-05.md`, `HANDOFF3.md` and `PROJECT-STATE-4/5.md`
are **not** required in the next session. Everything still load-bearing is folded in here
or in `HANDOFF4.md`.

## 1. Precedence

1. The author's repo version of any page is always authoritative. The author edits every page.
2. `page_index.md` fixes the 160-page split. Never change IDs, titles or order.
3. This file, then `HANDOFF4.md`, then `STYLE-ANCHOR.md`, then `structure-04.md` (method
   precedent only), then `master-prompt.md`.
4. `STYLE-ANCHOR.md` supplies the universal voice and structure. One override: its
   alphabetic `(a)(b)(c)` item labels are superseded — **numeric labels only**.
5. An explicit author instruction in session overrides every written file. Two such
   overrides landed during Part 05 and are now standing rules: S5-D7 and S5-D8 (§14).

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features are excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**, verified twice in-session on 2026-12-12 via releases.rs and
the official release-blog index (latest announcement: 1.100.1, Nov 27). Beta 1.101.0 was due
**2026-12-24**; nightly 1.102.0 due 2027-02-04.

**The next session may be past 2026-12-24. Re-verify before writing anything.** If a new
stable shipped, run `UPDATE REFERENCES` and record the new pin here. If browsing is
unavailable, say so and state the assumption explicitly.

Let chains: stable since 1.88.0, edition 2024 only. Canonical URL
`https://blog.rust-lang.org/2025/06/26/Rust-1.88.0/` (no `.html`).

Rspress `_meta.json` dir schema verified: `type`, `name`, `label`, `collapsible`, `collapsed`.
Chapter folders are pure groups — no `index.mdx`. A directory is clickable only if it
contains `index.mdx`; for files, `label` overrides the H1.

## 4. Files and identity

Lesson file is `lesson.mdx`, never `index.mdx`. Page `_meta.json` uses `name: "lesson"`.

Identity metadata lives only in YAML frontmatter, keys in this order:
`title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
Quote any value containing a colon. No invented keys (`id`, `rust`, `edition`). No visible
identity table.

`location` uses display labels without zero-padding:
`Part 6 · <Part Title> → N · <Chapter Label>`.

Lesson `Prerequisites: PP.CC.NN — Title`.
Exercises: `page_id: PP.CC.NN · exercises`, `Prerequisites: PP.CC.NN lesson — Title`
(quote when the title contains a colon).

## 5. MDX and containers

Blank line before, after **and inside** every `:::` container. Container titles unquoted;
types lowercase: `note`, `tip`, `important`, `info`, `warning`, `danger`, `details`.

Escape or avoid bare `{ } < >` in prose; put such text in backticks or fenced code. Every
code block carries a language tag. No custom React components.

No navigation footers, no "Next page", no back-links, no exercises-link section.
No self-corrections or meta-commentary inside a file. Report defects in the review note.

Doc-comment code fences inside a Rust block are safe: `///` prefixes them, so they do not
close the outer fence. Use a longer outer fence when a file contains same-length fences.

## 6. Visuals

Never create or claim to create image files. Prefer text-native visuals: Mermaid, tables,
annotated code.

Mermaid: no `%%{init}%%`, no `<br/>`, plain quoted labels, no manual line breaks. Because
`htmlLabels` is on globally, avoid `<`, `>` and `&` inside labels. Flowchart is the proven
form. One diagram per page where `page_index.md` plans a visual. Vis = 0 → prefer tables.
Vis = 2 → one Mermaid plus a table or an asset request.

Where animation or complex layout genuinely helps, insert a
`{/* VISUAL ASSET REQUEST ... */}` placeholder with all fields and add a row to
`manifest/asset_manifest.md`.

Pending from Part 03: **BUGS-001, MOVES-001, BORROW-001**. Parts 04 and 05 requested none.

## 7. Lists, numbering, solutions

Numeric numbering only. Never `(a)`, `(b)`, `(c)` — not in sub-questions, solutions or table
rows. Use `1. 2. 3.` and a `#` column.

Every exercise has its own `:::details Solution` directly beneath it, optionally preceded by
`:::details Hint`. Never a grouped solutions section. Solution content: reasoning → code →
notes, as numbered items.

## 8. Lesson structure (universal)

H1 → lead → `Learning objectives. After this page and its exercises you can:` (numbered) →
`:::note What you will run` → numbered H2 sections in the order why → mental model →
mechanics → examples → engineering notes → common misconceptions → summary with
`### Self-check` → `## N. 📚 Further reading` last.

Further reading opens with: "Original explanations on this page; the sources below are
references, not adapted text." Emoji only in the Further reading marker and container types.
Misconceptions are `:::warning` with the false belief as the title.

## 9. Exercises structure

Heading: `## Exercise N ★ — Title (category)`. One difficulty line after the opening notes:
`Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.`

8–15 exercises per core chapter, rising difficulty, spanning comprehension, syntax, code
reading, prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic,
integrated. Include open-ended problems with several valid solutions. Counts come from
`page_index.md`. Part 05's were 8, 10, 7, 6, 10, 8, 8, 6, 8, 8, 8 = **87**.

End with a GFM task list under `## Done? Check yourself`, lead-in "You should now be able to:".
State expected output precisely in `text` blocks so the learner self-checks by running.

## 10. Navigation emission

During `WRITE NEXT PAGE`, emit only the page `_meta.json` and its immediate chapter
`_meta.json` (in full, listing only pages that exist). Do **not** re-emit `docs/en/_meta.json`
or any existing part `_meta.json`. All groups `collapsible: true`, `collapsed: true`,
including the active branch.

`STRUCTURE: NN` is the exception: it emits the new part's `_meta.json`, the chapter metas
(`[]` until pages exist), and the one-time root entry as a clearly marked append-only snippet.
`_nav.json` is correct — do not touch it.

## 11. Code and command policy

**Snippet-based. No `exercise/` or `solution/` crates.** Code examples live in `lesson.mdx`;
solution code lives in `exercises.mdx` (S5-D7). Every lesson example is a complete,
standalone program — or, for multi-file topics, every file printed inline (S5-D8).

This supersedes `master-prompt.md` §8/§10 and `page_index.md`'s crate legend and crate-naming
line. Whether Part 06 continues it is **open for `STRUCTURE: 06`** (§14, S6-D1).

Plain `cargo run`; **never `--bin`**. At most one short general command reminder per page,
near the top. No per-exercise run instructions. Other commands and flags appear as reference
tables, never as steps. `cargo test` is the single reminder on test-heavy pages only
(S5-D3); elsewhere back-reference the page that taught it.

Separate language guarantees, compiler behaviour, standard library, and implementation
details in the page text. Be fair in comparisons; no slogans.

## 12. Progress

| Part | Pages                                               | Status                                  |
| ---- | --------------------------------------------------- | --------------------------------------- |
| 01   | 7                                                   | author-approved                         |
| 02   | 9                                                   | author-approved                         |
| 03   | 10 (through 03.10.01)                               | review status in repo; nothing compiled |
| 04   | 8 pages, 61 exercises, 5 visuals                    | complete, awaiting author review        |
| 05   | 11 pages, 87 exercises, 5 visuals, 0 asset requests | complete, awaiting author review        |

**Total: 45 of 160 pages written.** Next unfinished page: **06.01.01 Vec**.

Correction carried forward: `PROJECT-STATE-5` §12's parenthetical said "Parts 01–02 together
accounted for 26 pages through 03.10.01". The 26 is **Parts 01–03** (7 + 9 + 10). Part 04 added
8 → 34; Part 05 added 11 → 45.

Part 05 tree as built (author renamed the part folder mid-Part; references corrected):

    docs/en/part-05-errors-testing/          "Part 5 · Errors, Testing, Project Structure"
    ├── ch-01-philosophy/                    "1 · Philosophy"
    │   └── 05-01-01-panic-vs-result/
    ├── ch-02-question-mark-operator/        "2 · The ? Operator"
    │   └── 05-02-01-the-question-mark-operator/
    ├── ch-03-error-types/                   "3 · Error Types"
    │   ├── 05-03-01-custom-error-types/
    │   └── 05-03-02-thiserror-and-anyhow/
    ├── ch-04-unit-tests/                    "4 · Unit Tests"
    │   └── 05-04-01-unit-testing/
    ├── ch-05-integration-doc-tests/         "5 · Integration and Doc Tests"
    │   └── 05-05-01-integration-and-doc-tests/
    ├── ch-06-modules/                       "6 · Modules"
    │   ├── 05-06-01-modules-and-visibility/
    │   └── 05-06-02-file-layout-and-re-exports/
    ├── ch-07-packages/                      "7 · Packages"
    │   └── 05-07-01-packages-crates-workspaces/
    ├── ch-08-debugging/                     "8 · Debugging"
    │   └── 05-08-01-debugging/
    └── ch-09-mini-project/                  "9 · Mini-project"
        └── 05-09-01-cli-tool/

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Part 04's tree is in `structure-04.md` §2 and is unchanged.

## 13. Verification debt

**Nothing in Parts 03, 04 or 05 was compiled.** No `rustc`/`cargo`/`rustup` exists in the
authoring sandbox (checked repeatedly, most recently 2026-12-12). Compiler, Clippy, libtest
and panic output shown in pages is trimmed, paraphrased and flagged. Error codes are stable;
wording is not. **Never invent an error code — describe the rule in prose.**

### 13.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13, which is not carried into this
session. Author action: paste that list here unchanged when merging. Known shape: several
compiler-behaviour claims plus hand-derived numeric output.

### 13.2 Part 04 — compiler-behaviour claims (carried, still open)

| ID    | Claim                                                                        | Page                         |
| ----- | ---------------------------------------------------------------------------- | ---------------------------- |
| V4-01 | `Option<f64>` / `Result<f64, &str>` are `Copy`                               | 04.03.01 §4, Ex 4            |
| V4-02 | Range exhaustiveness with associated-const endpoints (`10..=u8::MAX`)        | 04.04.01 §4                  |
| V4-03 | Float types rejected in patterns                                             | 04.04.01 §5                  |
| V4-04 | `unreachable_patterns` is a warning, not an error                            | 04.04.01 §4                  |
| V4-05 | Default binding modes give `&f64` under `match self`                         | 04.04.01 §6                  |
| V4-06 | `if let` scrutinee temporaries dropped before `else` (edition 2024)          | 04.04.02 §3                  |
| V4-07 | `irrefutable_let_patterns` lint name and warn-by-default level               | 04.04.02                     |
| V4-08 | `#[derive(Default)]` bypasses a validating constructor                       | 04.05.01 §6                  |
| V4-09 | Newtype adds no tag or indirection (layout left to 13.03)                    | 04.05.01 §5                  |
| V4-10 | `for item in &mut self.items` yields `&mut Item`                             | 04.06.01 §5; reused 05.09.01 |
| V4-11 | `assert_eq!` on `Result<Stock, &str>` needs only derived `PartialEq`/`Debug` | 04.06.01 §7                  |
| V4-12 | `Option<&str>` same size as `&str` via niche optimisation                    | 04.02.01 §6                  |

Part 04's 24 hand-derived numeric rows are reproduced in `HANDOFF4.md` §8.1.

### 13.3 Part 05 — compiler, library and tooling claims (all unverified)

| ID    | Claim                                                                                                                                                                             | Page                            |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| V5-01 | Panic transcript shape; recent toolchains may print a numeric thread id after the thread name                                                                                     | 05.01.01 §3                     |
| V5-02 | Panic column points at the method-name start for `unwrap`/`expect` (cross-checked against Book examples, not run)                                                                 | 05.01.01, 05.08.01              |
| V5-03 | Main-thread panic exit status non-zero, "commonly 101" as implementation detail                                                                                                   | 05.01.01 §3                     |
| V5-04 | `Result::unwrap`/`expect` require `E: Debug`; `Option::unwrap` has no bound                                                                                                       | 05.01.01 §4                     |
| V5-05 | Reflexive `From<T> for T` makes same-error `?` a no-op conversion                                                                                                                 | 05.02.01 §3                     |
| V5-06 | `Termination` for `Result<(), E>` needs `E: Debug`; prints `Error:` plus Debug; exit value 1                                                                                      | 05.02.01 §3                     |
| V5-07 | `Try`/`FromResidual` are nightly-only; the `match` desugaring is the stable semantic model                                                                                        | 05.02.01 §2 (std pages fetched) |
| V5-08 | `std::error::Error` requires `Debug` + `Display`; every method defaulted, `source()` → `None`                                                                                     | 05.03.01 §3                     |
| V5-09 | `source()` signature `Option<&(dyn Error + 'static)>`                                                                                                                             | 05.03.01 §3                     |
| V5-10 | `Display` fixed shape; `write!` returns `fmt::Result`; `match` as tail expression                                                                                                 | 05.03.01 §3                     |
| V5-11 | `to_string()` available for every `Display` type via a blanket impl                                                                                                               | 05.03.01 §4                     |
| V5-12 | `ParseFloatError` Debug `ParseFloatError { kind: Invalid }`; Display `invalid float literal`; `ParseIntError` Display `invalid digit found in string`                             | 05.03.01, 05.03.02              |
| V5-13 | thiserror attribute → impl mapping (`#[error]`, `#[from]`, `#[source]`, `{0}` forwards inner Display); `Debug` not generated                                                      | 05.03.02 §3                     |
| V5-14 | anyhow: `chain()` yields the error itself first; `.context()` needs `use anyhow::Context;`; `anyhow::Error` is not `std::error::Error`                                            | 05.03.02 §3                     |
| V5-15 | `cargo test` builds a separate test binary; `main` not run; `#[test]` items absent from the normal build (05.06.01 frames the rationale around helpers, which is safe either way) | 05.04.01 §2, 05.06.01 §3        |
| V5-16 | Tests run in parallel, no ordering guarantee; a failure does not stop the others                                                                                                  | 05.04.01 §2                     |
| V5-17 | `assert_eq!` failure block wording; custom message printed before the comparison                                                                                                  | 05.04.01 §4, Ex 3               |
| V5-18 | `#[should_panic(expected)]` matches a substring of the real panic message; `#[ignore = "reason"]`                                                                                 | 05.04.01 §3                     |
| V5-19 | `Result` tests need `E: Debug`; `expect_err` needs `T: Debug`                                                                                                                     | 05.04.01, 05.09.01              |
| V5-20 | libtest summary-line format and `finished in` field                                                                                                                               | all test pages                  |
| V5-21 | Doc tests collected from the library target only; names embed source line numbers                                                                                                 | 05.05.01 §3                     |
| V5-22 | Each `tests/*.rs` is its own crate; subdirectory modules are not test targets                                                                                                     | 05.05.01 §4                     |
| V5-23 | Crate-name normalisation: package hyphens become identifier underscores                                                                                                           | 05.05.01 §3                     |
| V5-24 | Privacy: defining module plus descendants; `pub` needs a reachable ancestor chain; `pub(crate)`/`pub(super)`/`pub(in path)`                                                       | 05.06.01 §2–3                   |
| V5-25 | Tuple-struct constructor visibility follows field visibility; enum variants inherit the enum's visibility and cannot be restricted                                                | 05.06.01 §3                     |
| V5-26 | `#[cfg(test)]` excludes the module and its helpers from the normal build; `dead_code` warns for a helper whose only caller is compiled out; `#[cfg(debug_assertions)]` gates it   | 05.06.01, 05.08.01 Ex 6         |
| V5-27 | File resolution: `name.rs` or `name/mod.rs`; both present is an ambiguity error; an undeclared file is silently ignored with no diagnostic                                        | 05.06.02 §3                     |
| V5-28 | `pub use` of a `pub` item inside a private module is legal (facade); `pub(crate) use`; `#[path]` is relative to the declaring file                                                | 05.06.02 §3                     |
| V5-29 | Duplicate `mod` in lib.rs and main.rs yields two nominal types, duplicated tests, phantom dead-code warnings                                                                      | 05.06.02 §4                     |
| V5-30 | Package `version` requires three components; `default-run` resolves an ambiguous run                                                                                              | 05.07.01 §3, Ex 2/4             |
| V5-31 | Edition 2024 implies resolver 3; a workspace root does not infer it from members; MSRV-aware resolution                                                                           | 05.07.01 §3                     |
| V5-32 | `dep:` syntax, optional dependencies, feature unification across members, `default-features = false` as a downstream decision                                                     | 05.07.01 §3, Ex 6               |
| V5-33 | Lockfile format/layout are implementation details; library lockfile practice presented as a trade-off, not a rule                                                                 | 05.07.01 §4                     |
| V5-34 | A bare run at a workspace root selects the single binary target                                                                                                                   | 05.07.01 §4                     |
| V5-35 | `dbg!` format `[file:line:col] expr = value`, stderr, evaluates once, returns the value, takes ownership; a bare statement drops a non-`Copy` value                               | 05.08.01 §3–4                   |
| V5-36 | `#[track_caller]` on `unwrap`/`expect` reports the caller's location                                                                                                              | 05.08.01 §3                     |
| V5-37 | Eight panic-message wordings (index out of bounds, overflow, `unreachable!`, `todo!`, …)                                                                                          | 05.08.01 §3                     |
| V5-38 | `RUST_BACKTRACE` 0/1/full and the short-versus-full filtering difference                                                                                                          | 05.08.01 §3                     |
| V5-39 | `debug_assert!` gated on the same profile switch as overflow checks                                                                                                               | 05.08.01 §3                     |
| V5-40 | `clippy::dbg_macro` is in the restriction group, allow by default                                                                                                                 | 05.08.01 §5                     |
| V5-41 | `rust-gdb`/`rust-lldb` are rustup wrappers; the command forms in the reference table                                                                                              | 05.08.01 §3                     |
| V5-42 | `split_whitespace` iterated with `for`; workspace test-section ordering                                                                                                           | 05.09.01                        |

Backtrace listings in 05.08.01 are explicitly labelled **schematic** — no frame numbers or
symbol names were invented as real output.

### 13.4 Part 05 — numeric spot-checks

Every expected-output block in Part 05 is hand-derived. The full table is `HANDOFF4.md` §8.2.

## 14. Author decisions log

### Carried from Parts 03–04

1. **S3-D1** (named-field-only struct stopgap) — lifted at 04.01.01.
2. **S3-D3** (single sanctioned minimal `impl`) — lifted at 04.01.01.
3. **S3-D4** (no `Drop` impls) — **still holds until 08.03.01**.
4. **S4-D1** — fixed read-only `match` previews before 04.04.01; 04.03.01 combinators-first.
   Permitted non-closure combinators: `is_some`, `is_none`, `is_ok`, `is_err`, `unwrap`,
   `expect`, `unwrap_or`, `unwrap_or_default`, `ok`, `err`, `ok_or`. **Closure-taking
   combinators wait for 06.04.01**; `Option::take`/`replace` for 08.03.01.
5. **S4-D2** — builders before `Option`; the `Option`-field upgrade is 04.03.01 Ex 7.
6. **S4-D3** — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
7. **S4-D4** — Part-04 closed list with owners; P2 stores items in fixed arrays because
   `Vec` is 06.01.01.

### Part 05 — resolved (these replace `structure-05.md`)

**S5-D1 — narrow, staged trait-impl lift.** The `impl Trait for Type` ban (07.02 owns the
trait system) is lifted for a closed list of exactly three traits, staged:
`impl From<Source> for Target` from **05.02.01** (`?` desugars through `From::from`, and
From-based conversion is in that page's approved scope — earlier than HANDOFF3's suggested
05.03); `impl Display for E` and `impl std::error::Error for E` from **05.03.01**;
thiserror's derives generate exactly these from **05.03.02**. Fixed shapes only, each with a
`:::note` forward-referencing 07.02.01 and 07.04.01. Still closed: trait definitions, bounds
and `where` clauses beyond the fixed shapes, blanket impls, supertrait mechanics, all other
trait impls. Derives remain allowed. The author proceeded past both pages, which is taken as
approval.

**S5-D2 — superseded by S5-D7.** Originally: crates return, `exercise/` + `solution/` per
page, packages `ex-PP-CC-NN`/`sol-PP-CC-NN`. The four crate files emitted for 05.01.01 were
withdrawn and the author deleted them. The workspace root `Cargo.toml` gained no Part 05
members; the glob assumption is moot.

**S5-D3 — command allowance.** `cargo test` is the single reminder on test-heavy pages
(05.04.01, 05.05.01, 05.09.01). All other pages keep plain `cargo run`; 05.08.01 uses
`RUST_BACKTRACE=1 cargo run` as its one reminder (a PowerShell variant of the same reminder is
allowed). Flags and other commands are reference tables, never per-exercise steps. Never
`--bin`; an ambiguous run is solved with `default-run` in the manifest. No `cargo add`
instruction — manifests are shown as snippets.

**S5-D4 — concrete error enums only.** No `Box<dyn Error>`, no learner-written `dyn Error`
anywhere in Part 05. `dyn` may appear only inside quoted API signatures as read-only reading
shapes (01.04.01 precedent). `source()` may be called and its chain walked with `while let`;
hand-written overrides return `dyn` and are deferred — thiserror generates them at 05.03.02.
`fn main() -> Result<(), E>` with derived `Debug` is allowed and taught. `anyhow::Error` is
allowed as an opaque library type; its internal type erasure is labelled an implementation
detail (07.07.01/08.01.01). **Scope adjustment:** `page_index.md` lists `Box<dyn Error>` inside
05.03.01's scope line; that element moved to the 07.07/08.01 revisit. IDs, titles and order
unchanged. **Author action: log this scope note in `planning/BASELINE-v1.0.md`.**

**S5-D5 — testing before modules.** 05.04.01 used inline `#[test]` in the crate root: no
`mod tests`, no `#[cfg(test)]`, no `use super::*`. 05.05.01 used a minimal fixed-shape preview
of `src/lib.rs` + `pub fn` + `tests/` + doc tests, each flagged (privacy → 05.06.01,
package/target theory → 05.07.01). 05.06.01 formalised visibility and upgraded the inline
tests to `#[cfg(test)] mod tests { use super::*; }`; `cfg` mechanics stay 12.03.01.

**S5-D6 — framing, not condemnation.** 05.01.01 presents the unwrap/expect policy as "here is
when that was acceptable", never "those pages were wrong". Part 04's mechanical usage on
provably-present values passes the policy; `expect` messages state an invariant.

**S5-D7 — snippet-based (author override, 2026-12-12).** Code examples are written inside
`lesson.mdx`; exercise solutions inside `exercises.mdx`. No crate folders are emitted.
Learners type snippets into their own project. Pages reprint any helper they use, unchanged.
Layout-heavy topics (05.04–05.07, 05.09) teach test, module and package structure as annotated
code blocks and file trees inside the MDX.

**S5-D8 — self-contained examples (author override, 2026-12-12).** Every `lesson.mdx` example
must be independent of any project: a complete program, or complete items plus a `main` on
the same page. Where a running project is the subject of an upgrade, the migration is shown
as data (mapping tables) and method-level before/after, and the idea is demonstrated in a
standalone program. Multi-file topics print **every** file inline. Within-page reuse
("replace `main` in Program A") is allowed; cross-page project memory is not. Exercises follow
the same spirit.

### Open for Part 06 — resolve in `planning/structure-06.md`

S6-D1 crate policy (continue S5-D7/S5-D8 or return to crates); S6-D2 closure boundary across
06.01–06.03; S6-D3 `Iterator` usage versus implementation before 07.02; S6-D4 deref coercion
stopgap; S6-D5 the Part 04 combinator debt and where it lands; S6-D6 iterator invalidation
discharge; S6-D7 P4 input source and file-I/O boundary; S6-D8 `cargo test` allowance for
Part 06. See `HANDOFF4.md` §7 for the full statements and recommendations.

## 15. Manifests and assets

`manifest/source_register.md` — **empty**. No permitted source has been adapted; all
explanations are original. When you adapt one, add a row and a visible 📚 attribution note in
Further reading.

`manifest/asset_manifest.md` — BUGS-001, MOVES-001, BORROW-001 remain Pending from Part 03.
Parts 04 and 05 added no rows.

## 16. Glossary

`GLOSSARY.md` is extended per page; emit append-only rows, never a replacement file.
Part 04 added 63 rows. **Part 05 added 93 rows** (6, 7, 6, 7, 8, 8, 10, 9, 13, 11, 6 by page)
and flagged these existing rows for update:

| Row                                            | Update                                                |
| ---------------------------------------------- | ----------------------------------------------------- |
| Panic (02.03.01)                               | full delivered 05.01.01; backtraces 05.08.01          |
| Source (error cause) (05.03.01)                | full delivered 05.03.02                               |
| Acceptance table (02.08.01)                    | executed as tests 05.04.01                            |
| Transition table (04.06.01)                    | executed as tests 05.04.01                            |
| Smart constructor (04.05.01)                   | enforced by privacy 05.06.01                          |
| Invariant (04.05.01)                           | enforced by privacy 05.06.01                          |
| use declaration (05.06.01)                     | full delivered 05.06.02                               |
| Test helper module (05.05.01)                  | full delivered 05.06.02                               |
| Crate (01.02.01)                               | provisional wording replaced; full delivered 05.07.01 |
| Manifest, Binary target, Cargo.lock (01.03.01) | full delivered 05.07.01                               |
| Resolver (01.02.02)                            | full delivered 05.07.01                               |
| Pure core, Shell (program) (02.08.01)          | applied at scale 05.09.01                             |

The uploaded `GLOSSARY.md` ends at 04.06.01. If the author has not merged the Part 05 rows,
the next session must not re-emit them blindly — ask, or append only genuinely new Part 06
terms and note the gap.

## 17. Known defects awaiting author decision

D4-01 … D4-05 (Part 04) are unchanged; see `structure-04.md` and the summary in
`HANDOFF4.md` §9. New: **D5-01 … D5-08**, listed in `HANDOFF4.md` §9. The two that matter most:

1. **D5-01** — a stray non-English word ("构造") in 05.06.01's "I can mark an enum variant
   private" warning. English-only violation; delete on merge. Reported three times.
2. **D5-02** — P2's `transition` was **restated**, not quoted: the nine-row table is not
   verbatim in the handoff. 05.04.01 and 05.09.01 use the same restatement. The author must
   reconcile it against the authoritative 04.06.01 page.

## 18. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, **outside** the copyable block. Use a four-backtick fence around MDX
containing code. Short review note outside the blocks: what was verified, what was not,
assets requested, manifest rows, glossary rows, next page ID. Then stop and wait for review.
Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`, `GENERATE EXERCISES: [ID]`,
`REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

## 19. Next actions

1. Author reviews Part 05 (11 pages) and decides D5-01 … D5-08; reconciles the `transition`
   restatement; logs the S5-D4 scope note in `BASELINE-v1.0.md`.
2. `STRUCTURE: 06` — skeleton, chapter metas, one-time root entry,
   `planning/structure-06.md` resolving S6-D1 … S6-D8.
3. `WRITE NEXT PAGE` → **06.01.01 Vec** (10 exercises, Vis = 2).
