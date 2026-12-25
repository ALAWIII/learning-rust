# PROJECT-STATE-07 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-6.md`. **Self-contained**: `HANDOFF4.md`, `structure-04/05/06.md`
and `PROJECT-STATE-4/5/6.md` are not required. Everything still load-bearing is here.
Status date: 2026-12-14 (close of Part 06).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

## 1. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.
4. `writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict
   (lesson naming, crate policy, section list, numbering, solution placement, meta emission).
5. `STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**. Verified in-session 2026-12-13 via releases.rs and the
official release-blog index (latest announcement: 1.100.1, 2026-11-27).
Beta 1.101.0 due **2026-12-24**; nightly 1.102.0 due 2027-02-04.

1. The next session may be past 2026-12-24. **Re-verify before writing anything.** If a new
   stable shipped, run `UPDATE REFERENCES` and record the new pin here.
2. If browsing is unavailable, say so in the review note and state the assumption.
3. Let chains: stable since 1.88.0, edition 2024 only. Canonical URL
   `https://blog.rust-lang.org/2025/06/26/Rust-1.88.0/` (no `.html`).
4. Confirmed still unstable at last check: `Vec::repeat` (in stabilization FCP). Excluded.
5. Rspress `_meta.json` dir schema verified against the official auto-nav-sidebar docs:
   `type`, `name`, `label`, `collapsible`, `collapsed`. Chapter folders are pure groups —
   no `index.mdx`. A directory is clickable only if it contains `index.mdx`.

## 4. Progress

| Part | Pages | Exercises | Visuals                              | Status                           |
| ---- | ----- | --------- | ------------------------------------ | -------------------------------- |
| 01   | 7     | —         | —                                    | author-approved                  |
| 02   | 9     | —         | —                                    | author-approved                  |
| 03   | 10    | —         | 3 asset requests                     | complete; nothing compiled       |
| 04   | 8     | 61        | 5 Mermaid                            | complete; awaiting author review |
| 05   | 11    | 87        | 5 Mermaid                            | complete; awaiting author review |
| 06   | 9     | 76        | 5 Mermaid + tables + 1 asset request | complete; awaiting author review |

**Total: 54 of 160 pages written. Next unfinished page: 07.01.01 Generics.**

Part 06 per-page exercise counts: 10, 10, 8, 6, 10, 7, 7, 10, 8 = 76.
Part 06 visuals: 8 planned → 5 Mermaid diagrams (06.01.01, 06.02.01, 06.03.01, 06.04.01,
06.05.01), text-native tables elsewhere, 1 asset request (VEC-001).

### Part 06 tree as built

```text
docs/en/part-06-collections-strings-iterators-closures/   "Part 6 · Collections, Strings, Iterators, Closures"
 ├── ch-01-vec/                    "1 · Vec"
 │   └── 06-01-01-vec/
 ├── ch-02-strings/                "2 · Strings"
 │   └── 06-02-01-strings-in-depth/
 ├── ch-03-maps-sets/              "3 · Maps/sets"
 │   ├── 06-03-01-hashmap-and-hashset/
 │   └── 06-03-02-choosing-collections/
 ├── ch-04-closures/               "4 · Closures"
 │   └── 06-04-01-closures/
 ├── ch-05-iterators/              "5 · Iterators"
 │   ├── 06-05-01-the-iterator-trait-and-laziness/
 │   └── 06-05-02-adaptors-and-consumers/
 ├── ch-06-sorting/                "6 · Sorting"
 │   └── 06-06-01-sorting-and-searching/
 └── ch-07-mini-project/           "7 · Mini-project"
     └── 06-07-01-log-analyzer/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
**Confirm the repo's Part 06 folder name.** It was emitted as the full title-derived slug;
the author shortened Part 05's folder mid-Part (`part-05-errors-testing`). If Part 06 was
renamed, the root `_meta.json` entry must match (the D5-06 lesson).

### Part 05 tree (unchanged)

```text
docs/en/part-05-errors-testing/    "Part 5 · Errors, Testing, Project Structure"
 ch-01-philosophy/05-01-01-panic-vs-result · ch-02-question-mark-operator/05-02-01-the-question-mark-operator
 ch-03-error-types/{05-03-01-custom-error-types, 05-03-02-thiserror-and-anyhow}
 ch-04-unit-tests/05-04-01-unit-testing · ch-05-integration-doc-tests/05-05-01-integration-and-doc-tests
 ch-06-modules/{05-06-01-modules-and-visibility, 05-06-02-file-layout-and-re-exports}
 ch-07-packages/05-07-01-packages-crates-workspaces · ch-08-debugging/05-08-01-debugging
 ch-09-mini-project/05-09-01-cli-tool
```

Part 04's tree is unchanged; page folders follow the same `PP-CC-NN-slug` scheme.

## 5. Standing author decisions

### Carried from Parts 03–04

1. **S3-D1** (named-field-only struct stopgap) — lifted at 04.01.01.
2. **S3-D3** (single sanctioned minimal `impl`) — lifted at 04.01.01.
3. **S3-D4** (no `Drop` impls) — **still holds until 08.03.01**. `Option::take/replace`,
   `mem::take/replace/swap` also wait for 08.03.01.
4. **S4-D1** — combinators-first at 04.03.01; the closure-taking half lifted at 06.04.01.
5. **S4-D2** — builders before `Option`; the `Option`-field upgrade was 04.03.01 Ex 7.
6. **S4-D3** — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
7. **S4-D4** — Part-04 closed list with owners; P2's fixed arrays lifted at 06.01.01.

### Part 05 (S5-D1 … S5-D8)

1. **S5-D1 — narrow, staged trait-impl lift.** The `impl Trait for Type` ban was lifted for
   exactly three shapes: `impl From<Source> for Target` (05.02.01), `impl Display for E`
   and `impl std::error::Error for E` (05.03.01); thiserror's derives generate these from
   05.03.02. Each carried a `:::note` forward-referencing 07.02.01/07.04.01.
   **Part 07 owns the full system and must discharge those notes.** Derives were always allowed.
2. **S5-D2** — superseded by S5-D7.
3. **S5-D3 — command allowance.** `cargo test` is the single reminder on test-heavy pages
   only (05.04.01, 05.05.01, 05.09.01, 06.07.01). All other pages: plain `cargo run`.
   05.08.01 used `RUST_BACKTRACE=1 cargo run`. Never `--bin`; never `cargo add` as a step.
4. **S5-D4 — concrete error enums only.** No `Box<dyn Error>`, no learner-written `dyn`
   anywhere in Parts 05–06. `dyn` appears only inside quoted API signatures as read-only
   reading shapes. `anyhow::Error` allowed as an opaque library type.
   **Scope note still to log in `BASELINE-v1.0.md`**: `page_index.md` lists `Box<dyn Error>`
   in 05.03.01's scope; it moved to the 07.07/08.01 revisit. IDs/titles/order unchanged.
5. **S5-D5 — testing before modules.** Resolved; 05.06.01 formalised `#[cfg(test)] mod tests`.
6. **S5-D6 — framing, not condemnation.** Never "those pages were wrong"; always "here is
   when that was acceptable".
7. **S5-D7 — snippet-based (author override).** Code examples inside `lesson.mdx`; solution
   code inside `exercises.mdx`. **No `exercise/` or `solution/` crate folders are emitted.**
   Layout-heavy topics teach structure as annotated code blocks and file trees inside MDX.
8. **S5-D8 — self-contained examples (author override).** Every lesson example is a complete
   standalone program, or complete items plus a `main` on the same page. Multi-file topics
   print **every** file inline. Within-page reuse ("replace `main` in Program A") is allowed;
   cross-page project memory is not. Migrations of a running project are shown as mapping
   tables plus method-level before/after plus a standalone demo. Exercises follow the same
   spirit.

### Part 06 (S6-D1 … S6-D10) — all resolved

1. **S6-D1** — Part 06 continued S5-D7/S5-D8 (snippet-based, no crates). Author confirmed by
   proceeding. **Part 07 must re-confirm or change this (S7-D1).**
2. **S6-D2** — closure ban held through 06.03.02; only non-closure forms used. 06.04.01 got
   the "here is what you were writing by hand" payoff (`retain`, `or_insert_with`,
   `sort_by_key`, `map_err`). Guardrail honoured: `sort`/`min`/`max` never applied to floats
   before 06.06.01.
3. **S6-D3** — iterator _methods_ used from 06.01; protocol formalised 06.05.01; adaptors and
   `collect` 06.05.02; **`impl Iterator for OurType` deferred to 07.02.01/07.06.01** with a
   fixed-shape note. Author confirmed by proceeding.
4. **S6-D4** — deref coercion named as a fixed reading shape at 06.01.01 (`&Vec<T>` → `&[T]`,
   `&String` → `&str`); our code prefers explicit `as_slice()`/`as_str()`.
   **Full mechanism still 08.02.01.**
5. **S6-D5** — 06.04.01 owned the `Option`/`Result` closure combinators and the `map_err` /
   `with_context` retrofits; `Option::filter` vs `Iterator::filter` disambiguated in a
   warning at 06.04.01 and cross-referenced at 06.05.02.
6. **S6-D6** — iterator invalidation shown concretely at 06.01.01 (E0502 rejection) and again
   as the iterator's own borrow at 06.05.01.
7. **S6-D7** — P4 reads stdin or its bundled `FIXTURE` constant. No file I/O (09.05.01), no
   clap (09.07.01), no timestamp validation.
8. **S6-D8** — `cargo test` was the single reminder on 06.07.01 only.
9. **S6-D9 — sidebar label form (author correction, 2026-12-13).** Chapter `_meta.json` page
   entries use the **plain page title** as `label` (`"Vec"`, `"Strings in Depth"`), never an
   ID prefix. Page `_meta.json` keeps `label: "Lesson"` / `label: "Exercises"`. Chapter and
   part labels unchanged. Author corrected 06.01.01 in the repo; 06.02.01 onward follow it.
10. **S6-D10 — cross-reference style (author instruction, 2026-12-13).** Stop dense page-ID
    citations. Reference other pages only when the dependency is real, in plain prose
    ("as with `Vec`", "the next page", "later in this Part"), not as `(PP.CC.NN)`. Prefer
    hypertext where a link is genuinely useful; source links go to official docs.
    Frontmatter `Prerequisites` and Further reading keep their required IDs and links.
    **The author will retrofit older pages.**

## 6. What Part 06 discharged (do not redo)

| #   | Promise                                                                      | Discharged at      |
| --- | ---------------------------------------------------------------------------- | ------------------ |
| Q1  | `Vec`, capacity and growth                                                   | 06.01.01           |
| Q2  | Iterator invalidation, concretely                                            | 06.01.01, 06.05.01 |
| Q3  | Strings in depth; UTF-8; chars/bytes/graphemes; `OsString`/`Path` intro      | 06.02.01           |
| Q4  | Closures and the nine `Option`/`Result` combinators                          | 06.04.01           |
| Q5  | `anyhow` `with_context`                                                      | 06.04.01           |
| Q6  | `Iterator` trait, cursor contract, `next`                                    | 06.05.01           |
| Q7  | Adaptors, consumers, laziness, `collect`                                     | 06.05.02           |
| Q8  | Full slice API, `binary_search`, sort family, float ordering via `total_cmp` | 06.06.01           |
| Q9  | P4 log analyzer                                                              | 06.07.01           |

Also lifted: P3's `[Item; 3]` → `Vec<Item>` (06.01.01, mapping table + standalone demo);
the labelled `Vec` forward reference in 05.09.01 Ex 8; Part 05's hand-written error `match`es
→ `map_err`; eager `.context()` → `with_context`.

## 7. Running examples — reuse, never replace

### Canonical data

1. Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
   Sorted ascending: `[-3.0, 7.0, 21.5]`. Doubled: `[14.0, 43.0, -6.0]`.
2. Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0, 1, 3, 4, 5, 6;
   bytes `68 C3 A9 6C 6C 6F`.
3. P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
   `5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
   `" reorder"` when `needs_restock`. `LOW_STOCK = 5`.
4. P4 fixture: 9 lines (6 valid, 1 blank, 1 unknown level, 1 valid) → 7 entries;
   levels TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2;
   one failure at line 8.

### Canonical shapes (reprint, do not reinvent)

```rust
fn parse_reading(text: &str) -> Result<f64, &'static str>  // trim; "empty input"; "not a number"
fn mean(readings: &[f64]) -> Option<f64>
fn double(text: &str) -> Result<f64, &'static str>         // refactored to `?` at 05.02.01
enum ReadingError { Empty, NotANumber(std::num::ParseFloatError) }
enum ReportError { BadReading(ReadingError), NoReadings }
enum Stock { Available(u32), Reserved(u32), Sold(u32) }
enum Event { Reserve, Release, Sell, Restock(u32) }
enum StockError { NothingToReserve, RestockMustBePositive, RestockOverflows, SoldIsFinal, TransitionNotAllowed }
fn transition(stock: Stock, event: Event) -> Result<Stock, StockError>
mod sku { pub struct Sku(String); /* private field, pub new, pub as_str */ }
// P3: p3-core (lib) + p3-cli (lib + bin); Command, CommandError, parse_command, apply_command
// P4: p4-log-analyzer (lib + bin); Level, Entry<'a>, ParseError, parse_entry, Report<'a>, analyze, FIXTURE
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`,
`Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder.

**Not carried into P3** (deliberate): `Damaged(u32)` / `Event::Damage` / `"damaged is final"`;
`Store::counts`; `Script` / `run`.

## 8. Error-string registry

Every string an earlier page printed. **Never silently change one.** If a change alters a
printed message, show old and new side by side.

| #   | String                                                                     | Owner / status                                                |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | `empty input`                                                              | `ReadingError::Empty`; preserved                              |
| 2   | `not a number`                                                             | `ReadingError::NotANumber`; preserved                         |
| 3   | `could not read a value`                                                   | retired at 05.02.01; old/new table shown                      |
| 4   | `no readings`                                                              | `ReportError::NoReadings`; preserved                          |
| 5   | `sku is blank`                                                             | `InventoryError::BlankSku` / `SkuError::Blank`                |
| 6   | `unknown sku`                                                              | `InventoryError::UnknownSku`                                  |
| 7   | `nothing to reserve`                                                       | `InventoryError::NothingToReserve`                            |
| 8   | `restock must be positive`                                                 | `InventoryError::RestockMustBePositive`                       |
| 9   | `restock overflows the count`                                              | `InventoryError::RestockOverflows`                            |
| 10  | `sold is final`                                                            | `InventoryError::SoldIsFinal`                                 |
| 11  | `transition not allowed`                                                   | `InventoryError::TransitionNotAllowed`                        |
| 12  | `damaged is final`                                                         | not migrated; the `Damaged` extension was not carried into P3 |
| 13  | `privileged port`                                                          | `PortError::PrivilegedPort`                                   |
| 14  | `out of range`                                                             | `PortError::OutOfRange`                                       |
| 15  | `need exactly three readings`                                              | Part 05                                                       |
| 16  | `unknown command`, `not a count`, `expected: <command> <sku> [count]`      | P3 `CommandError`                                             |
| 17  | `duplicate sku`                                                            | Part 05; reused unchanged in Part 06                          |
| 18  | `negative reading`, `not finite`                                           | Part 05 / Part 06 pipelines                                   |
| 19  | `empty line`, `expected: TIMESTAMP LEVEL SERVICE MESSAGE`, `unknown level` | P4 `ParseError` (new in Part 06)                              |

## 9. Facts already stated — do not contradict

1. Two failure channels: `Result`/`Option` on the normal path, panic on the emergency path.
   The axis is recoverability by the caller, not severity.
2. `panic!` formats with the `format!` grammar, diverges, prints message and location to
   stderr, unwinds the current thread, ends the process when that thread is main.
3. `unwrap`/`expect` consume and panic on failure; `expect` only prepends text. `Result`'s
   versions require `E: Debug`.
4. `?` yields the payload or returns from the enclosing function; `Result` errors convert
   through `From::from`; `Option` has nothing to convert. Bridge with `ok_or`/`ok`.
5. `main` may return `Result<(), E>` when `E: Debug`; zero exit on `Ok(())`, non-zero on `Err`.
6. An error enum's variants are the API; `Display` is the user rendering, `Debug` the
   developer rendering. `std::error::Error` requires both and defaults every method.
7. `#[from]` generates `From` and a `source()` override; `#[source]` only the override.
8. Features are additive and unify across the graph; `default-features = false` is a
   downstream decision.
9. Privacy is module-based: an item is visible in its defining module and every descendant.
   `pub` needs a reachable ancestor chain. Struct fields are private by default; a tuple
   struct's constructor follows its fields. Enum variants inherit the enum's visibility.
10. `mod name;` declares a module whose body is in another file. `pub use` republishes a name
    without changing the tree.
11. A package holds at most one library crate and any number of binaries; the library
    identifier is the package name with underscores. Integration tests link a library, never
    a binary. Each `tests/*.rs` is its own crate.
12. Tests are independent and parallel with no ordering guarantee; a failure does not stop
    the others. `cargo test` does not run `main`.
13. `debug_assert!` is compiled out when debug assertions are off; `dbg!` is not. `dbg!`
    evaluates once, returns the value, and takes ownership.
14. A backtrace is a stack snapshot at the panic, not a history, and carries no values.
15. `Vec` guarantees: contiguous heap buffer, no small-buffer optimization, `new()` does not
    allocate, `push`/`insert` never reallocate below capacity and always do at
    `len == capacity`, amortized O(1) push, never shrinks on its own. Growth factor, header
    field order and element drop order are **not** guaranteed.
16. `String`/`&str` are always valid UTF-8; `len` counts bytes; integer indexing is refused;
    slicing is boundary-checked; `get` returns `None` off a boundary.
17. `HashMap`/`HashSet` promise no iteration order; the default hasher is randomly seeded per
    process. `BTreeMap`/`BTreeSet` iterate in key order. `BinaryHeap` iteration is unordered;
    only extraction is ordered. `VecDeque` is a ring buffer, not always one contiguous slice.
18. Closures capture the places they use; `move` changes ownership, not the `Fn` family.
    Non-capturing closures coerce to `fn(...)`; capturing ones do not.
19. `Iterator` has one required method, `next(&mut self) -> Option<Self::Item>`. `for`
    desugars through `IntoIterator::into_iter` plus a loop on `next`. Adaptors are lazy.
    Permanent exhaustion is a property of specific iterators, not a trait promise.
20. `sort` is stable; `sort_unstable` is in place and allocation-free. Derived `Ord` compares
    fields/variants in **declaration order**. `binary_search` returns `Ok(index)` or
    `Err(insertion point)`; on unsorted input the result is unspecified. `dedup` removes
    **consecutive** duplicates only.

## 10. Verification debt

**Nothing in Parts 03–06 was compiled.** No `rustc`/`cargo`/`rustup` in the authoring sandbox
(checked repeatedly, most recently 2026-12-13). Compiler, Clippy, libtest and panic output
shown in pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not.
Never invent an error code — describe the rule in prose.

Browsing was available for `STRUCTURE: 06` and 06.01.01, then **unavailable for 06.02.01
onward**. Those pages' doc links are canonical but were not re-fetched; their API claims
rest on knowledge and are spot-check items.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
**Author action: paste it here when available.** Known shape: several compiler-behaviour
claims plus hand-derived numeric output.

### 10.2 Part 04 — compiler-behaviour claims (V4, still open)

| ID    | Claim                                                                        | Page               |
| ----- | ---------------------------------------------------------------------------- | ------------------ |
| V4-01 | `Option<f64>` / `Result<f64, &str>` are `Copy`                               | 04.03.01           |
| V4-02 | Range exhaustiveness with associated-const endpoints (`10..=u8::MAX`)        | 04.04.01           |
| V4-03 | Float types rejected in patterns                                             | 04.04.01           |
| V4-04 | `unreachable_patterns` is a warning, not an error                            | 04.04.01           |
| V4-05 | Default binding modes give `&f64` under `match self`                         | 04.04.01           |
| V4-06 | `if let` scrutinee temporaries dropped before `else` (edition 2024)          | 04.04.02           |
| V4-07 | `irrefutable_let_patterns` lint name and warn-by-default level               | 04.04.02           |
| V4-08 | `#[derive(Default)]` bypasses a validating constructor                       | 04.05.01           |
| V4-09 | Newtype adds no tag or indirection                                           | 04.05.01           |
| V4-10 | `for item in &mut self.items` yields `&mut Item`                             | 04.06.01, 05.09.01 |
| V4-11 | `assert_eq!` on `Result<Stock, &str>` needs only derived `PartialEq`/`Debug` | 04.06.01           |
| V4-12 | `Option<&str>` same size as `&str` via niche optimisation                    | 04.02.01           |

### 10.3 Part 05 — claims (V5, still open)

| ID       | Claim                                                                                                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| V5-01…03 | Panic transcript shape; column points at method-name start; exit status "commonly 101"                                                                                                                   |
| V5-04    | `Result::unwrap/expect` require `E: Debug`; `Option::unwrap` has no bound                                                                                                                                |
| V5-05…07 | Reflexive `From<T> for T`; `Termination` for `Result<(), E>`; `Try`/`FromResidual` nightly-only                                                                                                          |
| V5-08…11 | `Error` requires `Debug`+`Display`, all methods defaulted; `source()` signature; `write!` returns `fmt::Result`; `to_string()` via blanket impl                                                          |
| V5-12    | `ParseFloatError` Debug `ParseFloatError { kind: Invalid }`, Display `invalid float literal`; `ParseIntError` Display `invalid digit found in string`                                                    |
| V5-13…14 | thiserror attribute→impl mapping; anyhow `chain()` order, `Context` import, not an `std::error::Error`                                                                                                   |
| V5-15…20 | `cargo test` separate binary, `main` not run, `#[test]` stripping; parallel tests; `assert_eq!` block wording; `should_panic` substring; `expect_err` needs `T: Debug`; libtest summary format           |
| V5-21…23 | Doc tests from library only, names embed line numbers; each `tests/*.rs` its own crate; crate-name normalisation                                                                                         |
| V5-24…29 | Privacy rules; tuple-struct constructor visibility; `#[cfg(test)]` and `dead_code`; file resolution and ambiguity; `pub use` facade; duplicate `mod` in lib and bin                                      |
| V5-30…34 | Three-component version; `default-run`; edition 2024 implies resolver 3; `dep:` syntax and feature unification; lockfile practice; bare run at workspace root                                            |
| V5-35…42 | `dbg!` format and ownership; `#[track_caller]`; eight panic wordings; `RUST_BACKTRACE` filtering; `debug_assert!` gating; `clippy::dbg_macro` group; rust-gdb/lldb wrappers; `split_whitespace` in `for` |

### 10.4 Part 06 — claims (V6, new, all open)

| ID    | Claim                                                                                                  | Page               |
| ----- | ------------------------------------------------------------------------------------------------------ | ------------------ |
| V6-01 | Representative `Vec` capacity trace 0→4→8→16 for `i32` (implementation detail, hand-derived)           | 06.01.01           |
| V6-02 | E0502 wording (cross-checked against Book 8.1 listing, not run)                                        | 06.01.01, 06.05.01 |
| V6-03 | Index-out-of-bounds panic wording                                                                      | 06.01.01           |
| V6-04 | `String` documented as a `Vec<u8>` wrapper upholding UTF-8                                             | 06.02.01           |
| V6-05 | `is_char_boundary` true at `len`, false past `len`; non-boundary slice panic wording                   | 06.02.01           |
| V6-06 | `"ß".to_uppercase()` → `"SS"`; `"é"` vs `"e\u{301}"` counts 2/1 vs 3/2 and `==` false                  | 06.02.01           |
| V6-07 | `OsString`/`Path` program output; `to_str`/`file_name`/`extension` shapes                              | 06.02.01           |
| V6-08 | `HashMap::new()` does not allocate; average O(1), worst O(n); randomly seeded default hasher           | 06.03.01           |
| V6-09 | Map/set `Debug` renders with braces (`{"A-1": 3, …}`, `{"alpha", …}`)                                  | 06.03.01, 06.03.02 |
| V6-10 | `BTreeMap` ordered iteration, half-open `range`, `first/last_key_value`; `BTreeSet` set-algebra order  | 06.03.02           |
| V6-11 | `VecDeque` ring buffer, `as_slices`/`make_contiguous`, `Debug` in logical order                        | 06.03.02           |
| V6-12 | `BinaryHeap` peek O(1), pop O(log n), unordered iteration, `into_sorted_vec` ascending, `Reverse`      | 06.03.02           |
| V6-13 | Capture modes and `Fn`/`FnMut`/`FnOnce` receiver contracts; minimal place capture                      | 06.04.01           |
| V6-14 | Non-capturing closure → `fn` pointer coercion, including in argument position                          | 06.04.01           |
| V6-15 | Combinator closure parameter types (`T` vs `&T`) table                                                 | 06.04.01           |
| V6-16 | `map_err(VariantConstructor)` as a function item                                                       | 06.04.01           |
| V6-17 | `with_context` laziness counters; anyhow chain order; `invalid digit found in string`                  | 06.04.01           |
| V6-18 | `Iterator` declaration shape; `for` desugaring; three `into_iter` forms                                | 06.05.01           |
| V6-19 | Unused iterator is `#[must_use]`; `(0..).take(3)`; `std::slice::Iter<'_, f64>` as a concrete parameter | 06.05.01           |
| V6-20 | Exhaustion not guaranteed permanent; `FusedIterator` marker exists                                     | 06.05.01           |
| V6-21 | `filter` receives `&Item`, `map` receives `Item`; `zip` stops at the shorter source                    | 06.05.02           |
| V6-22 | `collect` into `Result`/`Option` short-circuits (attempts counter = 2)                                 | 06.05.02           |
| V6-23 | `for_each` cannot `break`/`continue`; `min`/`max` require `Ord`                                        | 06.05.02           |
| V6-24 | Zero-cost model claims: monomorphization, inlining, no allocation unless a consumer allocates          | 06.05.02           |
| V6-25 | Stable `sort` may allocate scratch space (**hedged in page**, left to the docs)                        | 06.06.01           |
| V6-26 | How often `sort_unstable_by_key` calls its key function (**hedged in page**)                           | 06.06.01           |
| V6-27 | `sort_by_cached_key` and `is_sorted` exist and are stable on the pin                                   | 06.06.01           |
| V6-28 | `binary_search` duplicate-match index "deterministic but subject to change"                            | 06.06.01           |
| V6-29 | `windows`/`chunks` panic on size 0; `&str` ordering is byte order, not collation                       | 06.06.01           |
| V6-30 | `thiserror = "2"` is the current major (**unverified**)                                                | 06.07.01           |
| V6-31 | Doc-test `Ok::<(), E>(())` tail wrapping convention (**unverified**)                                   | 06.07.01           |
| V6-32 | `BTreeMap` `Index` with a `&str` key via `Borrow`; `Report<'_>` elision; `read_to_string` on `Stdin`   | 06.07.01           |
| V6-33 | P4 test counts 7 unit / 0 bin / 3 integration / 2 doc = 12                                             | 06.07.01           |

### 10.5 Numeric spot-checks — Part 04 (24 rows, hand-derived)

| Page          | Claim                                                                            |
| ------------- | -------------------------------------------------------------------------------- |
| 04.01.01 §5   | `true 21.5` / `false -999` / `21.5` / `Reading { value: 21.5, is_valid: false }` |
| 04.01.01 §7   | `"héllo"` len 6; `free` escapes, `tied` refused                                  |
| 04.01.01 Ex 2 | 36.6 °C → 97.88 → 97.9                                                           |
| 04.01.01 Ex 7 | Gauge `23.5` / out of range / out of range; −15.0 + 2.0 = −13.0                  |
| 04.01.02 §4   | Sensor `21.500` / Report `21.50`                                                 |
| 04.01.02 Ex 6 | Report 2 `[]` / Sensor 6 `[end]` / `Sensor: 21.5`; precision 9 → 6               |
| 04.02.01 §3   | quit / stay arms; write 6 bytes                                                  |
| 04.02.01 Ex 8 | circle `3.14 6.28`; rect `12.00 14.00`                                           |
| 04.03.01 §5   | `21.5` / `-999` / `-999` / not a number                                          |
| 04.03.01 §6   | `21.5` / `0` / `hé` / none / `é`                                                 |
| 04.03.01 Ex 7 | false / Report 2 / true / Report 2                                               |
| 04.03.01 Ex 8 | 25.5 / 3 = 8.5 → mean 8.50                                                       |
| 04.04.01 §5   | char table incl. `'é'` → other; 7 / 42 / 500                                     |
| 04.04.01 Ex 3 | 4 → single (range arm precedes even-guard)                                       |
| 04.04.02 §5   | cursor total 25.5; while-chain prints 7 / 21.5, consumes −3.0                    |
| 04.04.02 Ex 3 | 7 / 21.5 / −3 / pos 3 (four calls)                                               |
| 04.05.01 §5   | 97.9; 7 → 44.6, 21.5 → 70.7, −3 → 26.6                                           |
| 04.05.01 Ex 2 | 1.75 m → 175 cm exact                                                            |
| 04.05.01 Ex 7 | 80, 1023 rejected; 1024, 8080, 65535 accepted                                    |
| 04.06.01 §6   | totals 5 → 12                                                                    |
| 04.06.01 Ex 4 | total 1 → total 0                                                                |
| 04.06.01 Ex 7 | `Sold(2)` after 2 / `Available(5)` after 3                                       |
| 04.06.01 Ex 8 | (5,0,1) → (2,3,1)                                                                |
| all           | `checked_add(u32::MAX, 1)` → `None`                                              |

### 10.6 Numeric spot-checks — Part 05 (hand-derived)

| Page              | Claim                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 05.01.01 §3       | panic at `src/main.rs:12:37`; `called Result::unwrap() on an Err value: "not a number"`                                      |
| 05.01.01 §5       | accepted A-1 / rejected: sku is blank                                                                                        |
| 05.01.01 Ex 2     | panic at `13:41`; prints `21.5` first                                                                                        |
| 05.01.01 Ex 3     | five message lines                                                                                                           |
| 05.01.01 Ex 5     | B-2 7 rejected: not a number / `8.5`                                                                                         |
| 05.01.01 Ex 6     | `Ok([7.0, 21.5, -3.0])` / `Err("not a number")` / `Err("need exactly three readings")`                                       |
| 05.01.01 Ex 7     | interactive `7` / rejected "abc" / `21.5`; batch stdout `7`, stderr aborting                                                 |
| 05.01.01 Ex 8     | A-1 / B-2 / C-3 / `Ok(Sku("B-2"))` / `Err("sku is blank")`                                                                   |
| 05.02.01 §3–4     | `8.5`; `Error: BadReading(NotANumber)`; double old/new table                                                                 |
| 05.02.01 Ex 3     | `8.5`; BadReading(NotANumber); NoReadings                                                                                    |
| 05.02.01 Ex 6     | `Ok(28.5)` / `Err(Step(BadNumber))` / `Err(Step(OutOfRange))` / `Err(NoSteps)`                                               |
| 05.02.01 Ex 7     | `Ok(7.0)` / `Err("no readings")` / `Err("not a number")`                                                                     |
| 05.02.01 Ex 9     | `Ok(14.25)` / `Err(Reading(Negative))` / `Err(EmptyBatch)`                                                                   |
| 05.02.01 Ex 10    | `Ok(())` / unknown sku / sold is final                                                                                       |
| 05.03.01 §4       | found at 1 / unknown sku / sku is blank; reword drops the fragile line                                                       |
| 05.03.01 §4B      | `21.5` / not a number / `cause: ParseFloatError { kind: Invalid }`                                                           |
| 05.03.01 Ex 6     | PrivilegedPort / OutOfRange / `Ok(8080)` / privileged port                                                                   |
| 05.03.01 Ex 7     | `Ok(22.5)` / not a number / unknown sku / `Err(Inventory(UnknownSku))`                                                       |
| 05.03.02 §4       | 21.5 / not a number / invalid float literal; 8.5 / building the report / no readings                                         |
| 05.03.02 Ex 4     | reading the batch size / invalid digit found in string                                                                       |
| 05.03.02 Ex 6     | 14.25 then four chain lines ending negative reading                                                                          |
| 05.04.01 §4       | 2-test and 9-test summaries; `left: Ok(Available(12))`, `right: Ok(Available(11))`; 8 passed 1 failed                        |
| 05.04.01 Ex 5     | `expected = "sold is final"` fails; `SoldIsFinal` matches                                                                    |
| 05.04.01 Ex 8     | `left: Some(0.15000000000000002)`, `right: Some(0.15)`                                                                       |
| 05.04.01 Ex 9     | `Item { stock: Available(0) }` vs `Item { stock: Sold(1) }`                                                                  |
| 05.04.01 Ex 10    | 10 tests pass; `70000` classified NotANumber by design                                                                       |
| 05.05.01 §4       | A: 2 unit / 2 integration / 1 doc; B adds 5 doc → 6; C adds 1 integration → 3                                                |
| 05.05.01 Ex 5/8   | 5 doc tests; 2 unit / 3 integration / 2 doc                                                                                  |
| 05.06.01 §4       | A-1 / sku is blank; Available(3) counts 3 / Sold(1) counts 0; 7 / 8 / A-1 1; 3 tests                                         |
| 05.06.01 Ex 8     | B-2 / true; 3 tests                                                                                                          |
| 05.06.02 §4       | `8.5`; B-2 / Available(2): reorder / Available(5): ok; 3 unit + 2 integration                                                |
| 05.06.02 Ex 2/3/5 | 12; `8.50`; `Counter { value: 0 }` and 1 test                                                                                |
| 05.07.01 §4       | A-1, 1 unit; B-2 / sku B-2                                                                                                   |
| 05.07.01 Ex 4/5/8 | 42 and report 4; 42; C-3 / sku C-3, 2 unit                                                                                   |
| 05.08.01 §4       | `[src/main.rs:19:5] sum = 28.5`, `[20:5] readings.len() = 3`, `Some(9.5)`; panic `14:29`; fixed `Some(8.5)` / `None`         |
| 05.08.01 Ex 2     | sum 28.5, len 3, name "A-1" at `7:16`; stdout A-1 / 9.5                                                                      |
| 05.08.01 Ex 3     | panic `9:21`; None                                                                                                           |
| 05.08.01 Ex 5     | before `Some(9.5)` / `Some(0)`; after `Some(14.25)` / `None`                                                                 |
| 05.08.01 Ex 6     | `Some(1)` / `Some(0)`; debug panics on unsorted (**contradicted by 06.06.01's documented "unspecified result" — reconcile**) |
| 05.08.01 Ex 8     | `left: 26.5`, `right: 25.5`; seed 1.0                                                                                        |
| 05.09.01 §4       | 9-row session table; totals 5 → 12; 7 core unit + 2 doc + 3 cli unit + 0 bin + 2 integration = 14                            |
| 05.09.01 Ex 3     | seven-row session ending total available: 0                                                                                  |
| 05.09.01 Ex 5     | 3 / duplicate sku                                                                                                            |
| 05.09.01 Ex 8     | clean 2 applied; mixed 2 applied + 2 failures, total 12                                                                      |

### 10.7 Numeric spot-checks — Part 06 (new, hand-derived)

| Page        | Claim                                                                                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 06.01.01    | Program A: `start: len 0 cap-zero true`, `[7.0, 21.5, -3.0]`, `len 3`, `Some(-3.0)`, `[7.0, 21.5]`, `None`                                                                                          |
| 06.01.01    | trace len 0…9 with capacity 0,4,4,4,4,8,8,8,8,16 (flagged); `with_capacity(9)` booleans true/true                                                                                                   |
| 06.01.01    | index/get: `21.5`, `Some(21.5)`, `None`, `no reading at 3`; insert/remove/swap_remove: `[7.0, 12.0, 21.5, -3.0]`, `7.0 [12.0, 21.5, -3.0]`, `12.0 [-3.0, 21.5]`                                     |
| 06.01.01    | Store demo: total 5 / found B-2 Available(2) / total 9 / items 5; totals 25.5 ×3; `[14.0, 43.0, -6.0]`                                                                                              |
| 06.01.01 Ex | Ex 2/3/4/6/7/8/9/10 acceptance blocks; interleave rows; `Ok(()) Ok(()) Err("duplicate sku") 5 2`                                                                                                    |
| 06.02.01    | Program A 6/5 → 13/12; bytes `[68][C3][A9][6C][6C][6F]`; char_indices 0,1,3,4,5; slices `h`,`é`,`llo`; `Some("é")`,`None`,`false`                                                                   |
| 06.02.01    | split_whitespace `["reserve","A-1"]`; transforms `[Héllo]`,`[  HÉLLO  ]`,`[  HéLLo  ]`; `ß 2 1` / `SS 2 2`; `é 2 1` / `é 3 2` / false                                                               |
| 06.02.01    | OsString/Path four lines; first_word/label_for block; parse_reading three results; Ex 2–10 blocks incl. `preview` rows                                                                              |
| 06.03.01    | Program A nine lines; entry counter `Some(2)/Some(1)/2`; `total 6` + key-list report; `Cell` `Some("exit")/None/2`                                                                                  |
| 06.03.01    | set programs `true true false / len 2 / true false`; clean dedup `["alpha","beta","gamma"]`; store `Ok/Ok/Err/Some(2)/None/5/2`; tally `9/Some(3)/Some(1)/None/11`                                  |
| 06.03.02    | roster report + `{"A-1": 3, "B-2": 2, "C-3": 1}`; nine alphabetical tally lines; set braces + `both gamma`; deque eight lines; heap `Some(9)`/9,9,5,3/3,7,21                                        |
| 06.04.01    | Program A `25.5`/`[7.0, 21.5, -3.0]`/`2`/`sensor-1`; syntax 5,16,9,7; move 15,10,`21 mV`; families; `apply_twice` 18,12                                                                             |
| 06.04.01    | Option `Some(17.0)/None/Some(8.5)/true/0/computed 8.5/Some(8.5)`; chaining `Some(7.0)/None/Some(0.0)/Err("no readings")`                                                                            |
| 06.04.01    | Result `Ok(21.5)/Err("negative reading")/Err("not a number")/Ok(0.0)/-999`; render 21.5/empty input/not a number                                                                                    |
| 06.04.01    | `eager builds 1` / `lazy builds 0`; anyhow chain; payoff `[7.0, 21.5]`/`Some([0, 2])`/`Some([1])`/`None`/sorted tuples                                                                              |
| 06.05.01    | opening three-loop block; manual next four calls; doubled for/loop; three forms; laziness interleaving; `(0..).take(3)`; total 25.5                                                                 |
| 06.05.02    | `built`/`Some(14.0)`; doubled/non-negative; filter_map 25.5; inspect/take/enumerate/zip; sum 37, product -5292; String/map collect; Result/Option collect; alerts block                             |
| 06.06.01    | sorted readings; descending counts; stability rows; derived-vs-custom six lines; `then_with` report; search `Ok(2)/Err(4)/Err(0)/true/Some(1)`; partition `1 4`; dedup; by_key `Ok(1)/B-2 2/Err(3)` |
| 06.06.01    | windows means 14.25/9.25/4.5; chunks/split_at; reverse/swap/fill; Ex 3–10 blocks incl. merge rows and index `Some(3)`                                                                               |
| 06.07.01    | fixture render (7 entries, 5 levels, 4 services, `line 8: unknown level`); test counts 12; Ex 2 five results; Ex 3 render; Ex 6/7 outputs                                                           |

## 11. Glossary

`GLOSSARY.md` is extended per page; **emit append-only rows, never a replacement file**.
The uploaded glossary now contains Parts 01–05 (ends at 05.09.01). Part 06 appended rows for
06.01.01 (10), 06.02.01 (9), 06.03.01 (7), 06.03.02 (9), 06.04.01 (12), 06.05.01 (9),
06.05.02 (11), 06.06.01 (12), 06.07.01 (8) — the author merges them.

Update flags emitted in Part 06 (substance unchanged): Iterator invalidation, Non-panicking
access, String slice, Character boundary, UTF-8 code unit, Grapheme cluster, Normalization,
Combinator, Context (anyhow), Function pointer, Function item type, Partial vs total order,
Slice, Contiguous layout, Loop variable scope, Range, Pure core, Shell, Acceptance table,
Facade.

**Gap to watch:** if the author has not merged Part 06's rows, do not re-emit them blindly —
append only genuinely new Part 07 terms and note the gap in the review note.

## 12. Manifests and assets

1. `manifest/source_register.md` — **empty**. No permitted source has been adapted; all
   explanations are original. When you adapt one, add a row and a visible 📚 attribution
   note in Further reading.
2. `manifest/asset_manifest.md` — pending: BUGS-001, MOVES-001, BORROW-001 (Part 03) and
   **VEC-001** (06.01.01, `Vec` growth-and-relocation animation,
   `public/img/part-06/vec-001-growth.svg`). Parts 04 and 05 added none.
3. Never create or claim to create image files. The author produces them.

## 13. Known defects awaiting author decision

| ID        | Page                      | Issue                                                                                                                                                                           | Suggested fix                                                      |
| --------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| D4-01…05  | Part 04                   | unchanged; see the Part 04 review notes                                                                                                                                         | author decides                                                     |
| D5-01     | 05.06.01 §6               | stray non-English word in the "I can mark an enum variant private" warning                                                                                                      | delete it; English-only violation. Reported four times             |
| D5-02     | 05.04.01, 05.09.01        | `transition` restated, not quoted; nine-row table not verbatim                                                                                                                  | reconcile against the authoritative 04.06.01                       |
| D5-03     | 05.09.01 Ex 8             | `Vec` used under a forward-reference label                                                                                                                                      | **discharged at 06.01.01**; the note is now a back-reference       |
| D5-04     | 05.03.01 scope            | `Box<dyn Error>` listed in scope but deferred by S5-D4                                                                                                                          | log the scope note in `BASELINE-v1.0.md`                           |
| D5-05     | 05.01.01                  | four crate files emitted then withdrawn                                                                                                                                         | confirm deleted from the repo                                      |
| D5-06     | Part 05 root              | folder renamed to `part-05-errors-testing`                                                                                                                                      | confirm root `_meta.json` matches                                  |
| D5-07     | all Part 05               | mixed chapter shorthand and full page IDs                                                                                                                                       | **superseded by S6-D10**; the author is retrofitting               |
| D5-08     | 05.09.01                  | `Item::line` / `Store::report` renderings stated explicitly                                                                                                                     | reconcile with the author's P2                                     |
| **D6-01** | **06.03.02 §3**           | **the `BTreeSet` example is printed twice — a first version using `collect`, then a corrected loop version with a sentence between them. Violates the no-self-correction rule** | **delete the first block and the sentence; keep the loop version** |
| D6-02     | 06.07.01 exercises        | solutions extend the project printed in the lesson rather than reprinting the core eight times (same `page_id`, so within-page reuse)                                           | confirm this reading of S5-D8, or ask for full reprints            |
| D6-03     | 05.08.01 Ex 6 vs 06.06.01 | "debug panics on unsorted" vs the documented "unspecified and meaningless"                                                                                                      | reconcile; 06.06.01 states the documented contract                 |

## 14. Part 07 plan

**Part 07 — Generics and Traits [C]. 11 pages, 100 exercises, 7 planned visuals.**
Chapters (verbatim labels from `page_index.md`): 07.01 Generics · 07.02 Traits ·
07.03 Bounds · 07.04 Std traits · 07.05 Operators/conversions · 07.06 Associated items ·
07.07 Trait objects · 07.08 Advanced traits · 07.09 Advanced types · 07.10 HRTBs ·
07.11 Mini-project.

| ID       | Title                          | Ex  | Vis                     |
| -------- | ------------------------------ | --- | ----------------------- |
| 07.01.01 | Generics                       | 10  | 1 (monomorphization)    |
| 07.02.01 | Defining Traits                | 10  | 1 (impl resolution)     |
| 07.03.01 | Bounds and impl Trait          | 10  | 0                       |
| 07.04.01 | Standard Traits                | 10  | 1 (trait map)           |
| 07.05.01 | Operators and Conversions      | 10  | 0                       |
| 07.06.01 | Associated Items               | 8   | 0                       |
| 07.07.01 | Trait Objects                  | 10  | 2 (vtable, fat pointer) |
| 07.08.01 | Advanced Traits                | 8   | 0                       |
| 07.09.01 | Advanced Types                 | 8   | 1 (ZST layout)          |
| 07.10.01 | Higher-Ranked Trait Bounds     | 8   | 0 (XPrereq 03.09.01)    |
| 07.11.01 | Mini-project P5: Plugin Engine | 8   | 1 (plugin architecture) |

### Open tensions — resolve as S7-D1 … S7-D12 in `planning/structure-07.md`

1. **S7-D1 — crate policy.** Continue S5-D7/S5-D8 (recommended) or return to crates.
   **Author confirmation required.**
2. **S7-D2 — the three lifted trait shapes.** `From`, `Display`, `std::error::Error` were
   fixed shapes with forward-reference notes since Part 05. 07.02.01 owns the full system
   and must discharge those notes, retrofitting the Part 05 examples rather than re-deriving.
3. **S7-D3 — `impl Iterator for OurType`.** Deferred from 06.05.01. Lands 07.02.01 (first
   impl) and/or 07.06.01 (associated `Item`). Decide which page owns it and discharge the note.
4. **S7-D4 — generics retrofit.** `Option<T>`, `Result<T, E>`, `Vec<T>`, `HashMap<K, V>`,
   `parse::<T>()` have been read-only shapes since Part 04. 07.01.01 formalises them;
   const generics intro connects to `[T; N]` (full treatment 12.04.01).
5. **S7-D5 — standard-trait contracts.** Derives have been allowed since Part 03; the
   contracts land at 07.04.01. Revisit V4-08 (`Default` bypassing a validating constructor)
   and the `unwrap_or_default` / `or_default` usages from Parts 04–06.
6. **S7-D6 — `dyn` without `Box`.** Trait objects are 07.07.01; `Box` is 08.01.01.
   Recommendation: teach `&dyn Trait` at 07.07.01 and keep `Box<dyn Trait>` a read-only
   shape until 08.01.01. **Author confirmation required — touches the dependency graph.**
7. **S7-D7 — P5's plugin registry.** Under S7-D6, a heterogeneous owned collection needs
   `Box`. Recommendation: P5 uses `&[&dyn Plugin]` with plugins owned by the caller, and
   names the owned-registry upgrade for 08.01.01. **Author confirmation required.**
8. **S7-D8 — deref coercion.** Still a reading shape until 08.02.01. 07.05.01 teaches
   `AsRef`/`Borrow`; it must not silently teach `Deref` through them.
9. **S7-D9 — edition-2024 and stability checks.** Verify at writing time: `impl Trait`
   capture rules (07.03.01), "object safety" vs "dyn compatibility" terminology (07.07.01),
   the never type `!`'s stable scope (07.09.01 — general `!` annotations may still be
   unstable; confine to a labelled warning), GAT stability (07.06.01).
10. **S7-D10 — `cargo test` allowance.** Recommendation: single reminder on 07.11.01 only;
    `cargo run` elsewhere.
11. **S7-D11 — depth bounds.** GATs (07.06.01) and HRTBs (07.10.01) are intros, clearly
    bounded; no async overlap (Part 11 owns `async fn in trait`).
12. **S7-D12 — `Send`/`Sync`.** Named as auto traits at 07.08.01; full treatment 10.03.01.
    No thread examples before Part 10.

### Still closed unless Part 07 explicitly opens it

`Box` (08.01.01); `Deref`/`DerefMut` impls (08.02.01); `Drop` impls and `mem::take/replace`
(08.03.01, S3-D4); `Rc`/`Weak` (08.04.01); `Cell`/`RefCell` (08.05.01); `Cow` (08.06.01);
files and I/O (09.05.01); logging (09.03.01); clap (09.07.01); threads and `move` closures
for spawn (10.01.01); `async` (Part 11); procedural macros (12.02.01); `unsafe` (Part 13).

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows, next page ID. Then **stop and wait for review**.
Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

## 16. Next actions

1. Author reviews Part 06 (9 pages) and decides D6-01 … D6-03; merges the Part 06 glossary
   rows; confirms the Part 06 folder name against the root `_meta.json`.
2. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
3. `STRUCTURE: 07` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-07.md` resolving S7-D1 … S7-D12.
   Flag S7-D1, S7-D6 and S7-D7 for explicit author confirmation.
4. `WRITE NEXT PAGE` → 07.01.01 Generics (10 exercises, Vis = 1).
