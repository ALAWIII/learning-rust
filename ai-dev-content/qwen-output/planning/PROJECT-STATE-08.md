# PROJECT-STATE-08 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-07.md`. Self-contained: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.

Status date: 2026-12-15 (close of Part 07).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

## 1. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.

`writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
naming, crate policy, section list, numbering, solution placement, meta emission).
`STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.
**S7-D13 below additionally overrides `writing_rules.md` §6's section list.**

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**. Re-verified in session 2026-12-15 via releases.rs and the
official release-blog index (latest announcement: 1.100.1, 2026-11-27).
Beta 1.101.0 due **2026-12-24**; nightly 1.102.0 due 2027-02-04.

**The next session is likely past 2026-12-24. Re-verify before writing anything.** If a new
stable shipped, run `UPDATE REFERENCES` and record the new pin here.
If browsing is unavailable, say so in the review note and state the assumption.

Browsing was available for `STRUCTURE: 07` and 07.01.01, then **unavailable for 07.02.01
onward**. Those pages' doc links are canonical but were not re-fetched; their API claims
rest on knowledge and are spot-check items (§10.5).

Confirmed still unstable at last check: `Vec::repeat` (in stabilization FCP). Excluded.

### 3.1 Facts verified by actual fetch this session (do not re-litigate)

| # | Fact | Source fetched |
| --- | --- | --- |
| 1 | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04 | releases.rs; blog release index |
| 2 | **Never type `!` stabilized in 1.100.0**, general type position | releases.rs/docs/1.100.0/ |
| 3 | `Infallible` is now a **type alias of `!`** | 1.100.0 changelog |
| 4 | Never-type fallback changed to `!` on **all editions** | 1.100.0 changelog |
| 5 | Custom allocators stabilized: `std::alloc::Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator` | 1.100.0 changelog |
| 6 | Also new in 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `str`/`[T]`/`Path` `trim_prefix`/`trim_suffix`, `bool::toggle`, `core::mem::DropGuard`, `core::mem::conjure_zst`, `UnsafeCell::replace` | 1.100.0 changelog |
| 7 | Next trait solver enabled by default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `Iterator::{min,max}(_by_key)` changed which `Ord` methods they use; `box` patterns no longer parse | 1.100.0 compatibility notes |
| 8 | Current term is **dyn compatibility**; the Reference notes it was formerly "object safety" | Reference `items/traits.html` |
| 9 | Trait-object page is at **`types/trait-object.html` (singular)**. The plural URL 404s | Reference |
| 10 | Edition 2024: RPIT captures **all** in-scope generics incl. lifetimes without `use<..>`; `use<..>` stable since 1.82, all editions; `impl_trait_overcaptures` lint | Edition Guide RPIT capture page |
| 11 | `pub struct Vec<T, A = Global> where A: Allocator` — defaulted allocator param is real | std Vec page |
| 12 | `Vec` of ZST elements never allocates; capacity reported as `usize::MAX` | std Vec page |
| 13 | Const params: allowed types are the integers, `char`, `bool`; may be declared unused (type/lifetime params may not); lifetimes come first, then type/const intermixed | Reference `items/generics.html` |
| 14 | `for` in a where clause introduces higher-ranked **lifetime** params only | Reference `items/generics.html` |
| 15 | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context) | Rspress auto-nav-sidebar docs |

The 1.100.0 **blog post URL 404'd** in both `/2026-11-12/Rust-1.100.0/` and `.html` forms.
The changelog was verified via `releases.rs/docs/1.100.0/` instead. Re-check the blog URL
at the next `UPDATE REFERENCES`.

No `rustc`/`cargo`/`rustup` in the authoring sandbox (checked 2026-12-15: all absent).

## 4. Progress

| Part | Pages | Exercises | Visuals | Status |
| --- | --- | --- | --- | --- |
| 01 | 7 | — | — | author-approved |
| 02 | 9 | — | — | author-approved |
| 03 | 10 | — | 3 asset requests | complete; nothing compiled |
| 04 | 8 | 61 | 5 Mermaid | complete; awaiting author review |
| 05 | 11 | 87 | 5 Mermaid | complete; awaiting author review |
| 06 | 9 | 76 | 5 Mermaid + tables + 1 asset request | complete; awaiting author review |
| 07 | 11 | 100 | 4 Mermaid + 3 tables | complete; awaiting author review |

**Total: 65 of 160 pages written. Next unfinished page: 08.01.01 Box.**

Part 07 per-page exercise counts: 10, 10, 10, 10, 10, 8, 10, 8, 8, 8, 8 = 100.
Part 07 visuals: 7 planned → 4 Mermaid (07.01.01 monomorphization, 07.02.01 impl resolution,
07.07.01 fat pointer + vtable, 07.11.01 plugin architecture) and 3 text-native tables
discharging planned visuals (07.04.01 trait map, 07.07.01 dispatch trade-offs, 07.09.01 ZST
sizes). **0 asset requests.** (The 07.11.01 review note said "4 tables"; that was a miscount.)

### Part 07 tree as built

```text
docs/en/part-07-generics-and-traits/          "Part 7 · Generics and Traits"
  ├── ch-01-generics/                         "1 · Generics"
  │   └── 07-01-01-generics/
  ├── ch-02-traits/                           "2 · Traits"
  │   └── 07-02-01-defining-traits/
  ├── ch-03-bounds/                           "3 · Bounds"
  │   └── 07-03-01-bounds-and-impl-trait/
  ├── ch-04-std-traits/                       "4 · Std traits"
  │   └── 07-04-01-standard-traits/
  ├── ch-05-operators-conversions/            "5 · Operators/conversions"
  │   └── 07-05-01-operators-and-conversions/
  ├── ch-06-associated-items/                 "6 · Associated items"
  │   └── 07-06-01-associated-items/
  ├── ch-07-trait-objects/                    "7 · Trait objects"
  │   └── 07-07-01-trait-objects/
  ├── ch-08-advanced-traits/                  "8 · Advanced traits"
  │   └── 07-08-01-advanced-traits/
  ├── ch-09-advanced-types/                   "9 · Advanced types"
  │   └── 07-09-01-advanced-types/
  ├── ch-10-hrtbs/                            "10 · HRTBs"
  │   └── 07-10-01-higher-ranked-trait-bounds/
  └── ch-11-mini-project/                     "11 · Mini-project"
      └── 07-11-01-mini-project-p5-plugin-engine/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry appended once: `part-07-generics-and-traits`, label `Part 7 · Generics and Traits`.
Confirm the repo's Part 07 folder name against the root `_meta.json` (the D5-06 lesson:
the author shortened Part 05's folder mid-Part).

### Part 06 tree (unchanged)

```text
docs/en/part-06-collections-strings-iterators-closures/
  ch-01-vec/06-01-01-vec · ch-02-strings/06-02-01-strings-in-depth
  ch-03-maps-sets/{06-03-01-hashmap-and-hashset, 06-03-02-choosing-collections}
  ch-04-closures/06-04-01-closures
  ch-05-iterators/{06-05-01-the-iterator-trait-and-laziness, 06-05-02-adaptors-and-consumers}
  ch-06-sorting/06-06-01-sorting-and-searching · ch-07-mini-project/06-07-01-log-analyzer
```

### Part 05 tree (unchanged)

```text
docs/en/part-05-errors-testing/
  ch-01-philosophy/05-01-01-panic-vs-result · ch-02-question-mark-operator/05-02-01-the-question-mark-operator
  ch-03-error-types/{05-03-01-custom-error-types, 05-03-02-thiserror-and-anyhow}
  ch-04-unit-tests/05-04-01-unit-testing · ch-05-integration-doc-tests/05-05-01-integration-and-doc-tests
  ch-06-modules/{05-06-01-modules-and-visibility, 05-06-02-file-layout-and-re-exports}
  ch-07-packages/05-07-01-packages-crates-workspaces · ch-08-debugging/05-08-01-debugging
  ch-09-mini-project/05-09-01-cli-tool
```

Parts 03 and 04 trees unchanged; page folders follow the same `PP-CC-NN-slug` scheme.

## 5. Standing author decisions

### Carried from Parts 03–04

- **S3-D1** (named-field-only struct stopgap) — lifted at 04.01.01.
- **S3-D3** (single sanctioned minimal `impl`) — lifted at 04.01.01.
- **S3-D4** (no `Drop` impls) — **still holds. Lifts at 08.03.01.** `Option::take/replace`
  and `mem::take/replace/swap` also wait for 08.03.01. See S8-D2 for the `mem::drop` question.
- **S4-D1** — combinators-first at 04.03.01; the closure-taking half lifted at 06.04.01.
- **S4-D2** — builders before `Option`; the `Option`-field upgrade was 04.03.01 Ex 7.
- **S4-D3** — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
- **S4-D4** — Part-04 closed list with owners; P2's fixed arrays lifted at 06.01.01.

### Part 05 (S5-D1 … S5-D8)

- **S5-D1** — narrow, staged trait-impl lift (`From`, `Display`, `Error` as fixed shapes).
  **Discharged at 07.02.01**; contracts at 07.04.01 and 07.05.01. Derives were always allowed.
- **S5-D2** — superseded by S5-D7.
- **S5-D3** — command allowance. `cargo test` is the single reminder on test-heavy pages only
  (05.04.01, 05.05.01, 05.09.01, 06.07.01, 07.11.01). All other pages: plain `cargo run`.
  05.08.01 used `RUST_BACKTRACE=1 cargo run`. Never `--bin`; never `cargo add` as a step.
- **S5-D4** — concrete error enums only in Parts 05–06; no learner-written `dyn`.
  **Superseded for `dyn` by S7-D6 at 07.07.01.** `Box<dyn Error>` is still a reading shape;
  it opens at 08.01.01 (S8-D3). **Scope note still to log in `BASELINE-v1.0.md`:**
  `page_index.md` lists `Box<dyn Error>` in 05.03.01's scope; it moved to the 08.01.01 revisit.
  IDs/titles/order unchanged.
- **S5-D5** — testing before modules. Resolved.
- **S5-D6** — framing, not condemnation. Never "those pages were wrong"; always "here is
  when that was acceptable".
- **S5-D7** — snippet-based (author override). Code examples inside `lesson.mdx`; solution
  code inside `exercises.mdx`. No `exercise/` or `solution/` crate folders are emitted.
  Layout-heavy topics teach structure as annotated code blocks and file trees inside MDX.
- **S5-D8** — self-contained examples (author override). Every lesson example is a complete
  standalone program, or complete items plus a `main` on the same page. Multi-file topics
  print every file inline. Within-page reuse is allowed; cross-page project memory is not.
  Migrations of a running project are mapping tables + method-level before/after + a
  standalone demo. Exercises follow the same spirit.

### Part 06 (S6-D1 … S6-D10) — all resolved

- **S6-D1** — Part 06 continued snippet-based. Confirmed by proceeding.
- **S6-D2** — closure ban held through 06.03.02; 06.04.01 got the payoff. `sort`/`min`/`max`
  never applied to floats before 06.06.01.
- **S6-D3** — `impl Iterator for OurType` deferred. **Discharged: first impl at 07.02.01
  (`Cursor<'a>`, fixed `type Item`), formalized at 07.06.01.**
- **S6-D4** — deref coercion named as a fixed reading shape at 06.01.01; our code prefers
  explicit `as_slice()`/`as_str()`. **Full mechanism still 08.02.01 (S8-D4).**
- **S6-D5** — 06.04.01 owned the closure combinators and the `map_err`/`with_context` retrofits.
- **S6-D6** — iterator invalidation shown concretely at 06.01.01 and 06.05.01.
- **S6-D7** — P4 reads stdin or its bundled `FIXTURE`. No file I/O, no clap, no timestamp validation.
- **S6-D8** — `cargo test` single reminder on 06.07.01 only.
- **S6-D9** — sidebar label form. Chapter `_meta.json` page entries use the **plain page
  title** as `label`, never an ID prefix. Page `_meta.json` keeps `label: "Lesson"` /
  `"Exercises"`.
- **S6-D10** — cross-reference style. No dense page-ID citations. Reference other pages in
  plain prose ("as with `Vec`", "the next page", "later in this Part"). Frontmatter
  `Prerequisites` and Further reading keep their required IDs and links.

### Part 07 (S7-D1 … S7-D13) — all resolved

Resolved in `planning/structure-07.md`; S7-D1/D6/D7 were flagged for confirmation and the
author confirmed **by proceeding** (the S6-D1 precedent).

- **S7-D1** — crate policy: continue S5-D7/S5-D8, snippet-based. Part 08 re-confirms (S8-D1).
- **S7-D2** — 07.02.01 opened `impl Trait for Type` without restriction and re-read the three
  Part 05 shapes as ordinary impls (mapping table). Display/Debug/Error contracts at
  07.04.01; From/Into at 07.05.01.
- **S7-D3** — split ownership: 07.02.01 wrote `impl Iterator for Cursor<'a>` with
  `type Item = f64;` as the book's **last fixed-shape note**; 07.06.01 formalized it.
- **S7-D4** — 07.01.01 formalized `Option<T>`, `Result<T, E>`, `Vec<T>`, `HashMap<K, V>`,
  `parse::<T>`, turbofish. Const generics intro connects `[T; N]`; full at 12.04.01.
  Pedagogical constraint honoured: before bounds, generic bodies only did what works for
  every `T`.
- **S7-D5** — 07.04.01 owned the contracts and what each derive generates; revisited V4-08
  (`Default` bypassing a validating constructor) and `unwrap_or_default`.
- **S7-D6** — 07.07.01 taught `&dyn Trait` / `&mut dyn Trait` only. `Box<dyn Trait>` and
  `Box<dyn Error>` stayed named reading shapes. **Opens at 08.01.01.**
- **S7-D7** — P5 used `&[&dyn Plugin]` with caller-owned plugins. The owned upgrade
  (`Vec<Box<dyn Plugin>>`) was **named in prose, never coded**. **Discharge at 08.01.01.**
- **S7-D8** — deref coercion stayed a reading shape; 07.05.01 taught `AsRef`/`Borrow` with an
  explicit warning separating them from `Deref`. No `Deref` impls written in Part 07.
- **S7-D9** — writing-time checks. Resolved: dyn compatibility terminology; `!` stable in
  general position (verified); edition-2024 capture rules; GAT scope. See §10.5 for what
  remains unverified.
- **S7-D10** — `cargo test` single reminder on 07.11.01 only.
- **S7-D11** — GATs (07.06.01) and HRTBs (07.10.01) are bounded intros; each page states its
  own boundary. No async overlap; Part 11 owns `async fn` in traits.
- **S7-D12** — `Send`/`Sync` named as auto traits at 07.08.01; full treatment 10.03.01. No
  thread examples, no spawn.
- **S7-D13 — NEW, author instruction 2026-12-15, overrides `writing_rules.md` §6.**
  "Worked examples" means **spread examples through the page inside the section that
  explains them** — *not* an isolated `## Worked examples` section. Follow `STYLE-ANCHOR.md`'s
  shape: numbered H2 **topic** sections (why → mental model → topic sections carrying their
  own programs → engineering notes → common misconceptions → summary + Self-check →
  📚 Further reading). 07.01.01 and 07.02.01 were emitted with an isolated section; **the
  author is removing those themselves** — do not re-emit or "fix" them. From 07.03.01 onward
  every page uses topic sections (10–12 numbered H2s). **Part 08 follows this shape.**

## 6. What Part 07 discharged (do not redo)

| # | Promise | Discharged at |
| --- | --- | --- |
| 1 | The three fixed trait shapes (`From`, `Display`, `Error`) as ordinary impls | 07.02.01 |
| 2 | `impl Iterator for OurType`, first impl then formalized | 07.02.01, 07.06.01 |
| 3 | Generic reading shapes formalized; const generics intro | 07.01.01 |
| 4 | Standard-trait contracts; what derives generate; V4-08 | 07.04.01 |
| 5 | `From`/`Into` and the `?` conversion path; `TryFrom`; `AsRef`/`Borrow` | 07.05.01 |
| 6 | Associated types/consts; `Iterator` and `IntoIterator` in full; GAT intro | 07.06.01 |
| 7 | `dyn Trait`, dyn compatibility, fat pointer + vtable, dispatch trade-offs | 07.07.01 |
| 8 | Supertraits, blanket impls, marker/auto traits, `Sized`/`?Sized` | 07.08.01 |
| 9 | Newtype, aliases, ZSTs, `PhantomData`, never type, `Infallible` | 07.09.01 |
| 10 | `for<'a>`, early vs late bound, outlives bounds, lifetimes + generics | 07.10.01 |
| 11 | P5 plugin engine (borrowed registry) | 07.11.01 |

Glossary `(full: X)` pointers now satisfied: Display, Debug, Clone, unwrap_or_default,
Error trait (07.04); From conversion (07.05.01); Fn/FnMut/FnOnce (07.02.01); Iterator,
Item (07.06.01); Marker trait, DST (07.08); Newtype, Type alias, Never type, ZST (07.09);
Outlives bound (07.10).

## 7. Running examples — reuse, never replace

### Canonical data

- Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
  Sorted ascending `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`.
- Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
  `68 C3 A9 6C 6C 6F`. (Established canonical datum; the English-only rule targets stray
  non-English words, not this deliberate UTF-8 test string.)
- P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
  `5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
  `" reorder"` when `needs_restock`. `LOW_STOCK = 5`.
- P4 fixture: 9 lines (6 valid, 1 blank, 1 unknown level, 1 valid) → 7 entries; levels
  TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2; one
  failure at line 8.
- **P5 readings pipeline**: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
  `DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
  Report text is a contract (see §8).

### Canonical shapes (reprint, do not reinvent)

```rust
fn parse_reading(text: &str) -> Result<f64, &'static str>  // "empty input"; "not a number"
fn mean(readings: &[f64]) -> Option<f64>
enum ReadingError { Empty, NotANumber(std::num::ParseFloatError) }
enum ReportError { BadReading(ReadingError), NoReadings }
enum Stock { Available(u32), Reserved(u32), Sold(u32) }
enum Event { Reserve, Release, Sell, Restock(u32) }
enum StockError { NothingToReserve, RestockMustBePositive, RestockOverflows, SoldIsFinal, TransitionNotAllowed }
fn transition(stock: Stock, event: Event) -> Result<Stock, StockError>
mod sku { pub struct Sku(String); /* private field, pub new, pub as_str */ }
// P3: p3-core (lib) + p3-cli (lib + bin); Command, CommandError, parse_command, apply_command
// P4: p4-log-analyzer (lib + bin); Level, Entry<'a>, ParseError, parse_entry, Report<'a>, analyze, FIXTURE
// P5: p5-plugin-engine (lib); Named, Plugin, PluginError, StageError, Batch, Engine<'a>,
//     Scale, DropNegatives, RejectAbove; registry is &'a [&'a dyn Plugin]
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`,
`Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder.
New in Part 07 and reusable: `Pair<T>`, `Slot<T>`, `Window<'a, T>`, `Handle<T>` (PhantomData
typed index), `Table<T>`, `Batch`, `Engine<'a>`, `Summarize`/`Named` traits.

**Reconciliation flag:** `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` were defined
self-contained in Part 07 from documented behaviour, not quoted from the repo. Reconcile
against the author's carried definitions.

Not carried into P3 (deliberate): `Damaged(u32)` / `Event::Damage` / `"damaged is final"`;
`Store::counts`; `Script` / `run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| # | String | Owner / status |
| --- | --- | --- |
| 1 | empty input | `ReadingError::Empty`; preserved through 07.05.01 |
| 2 | not a number | `ReadingError::NotANumber`; preserved through 07.05.01 |
| 3 | could not read a value | retired at 05.02.01; old/new table shown |
| 4 | no readings | `ReportError::NoReadings`; reused by `PluginError::NoReadings` (07.11.01) |
| 5 | sku is blank | `InventoryError::BlankSku` / `SkuError::Blank` |
| 6 | unknown sku | `InventoryError::UnknownSku` |
| 7 | nothing to reserve | `InventoryError::NothingToReserve` |
| 8 | restock must be positive | `InventoryError::RestockMustBePositive` |
| 9 | restock overflows the count | `InventoryError::RestockOverflows` |
| 10 | sold is final | `InventoryError::SoldIsFinal` |
| 11 | transition not allowed | `InventoryError::TransitionNotAllowed` |
| 12 | damaged is final | not migrated; the `Damaged` extension was not carried into P3 |
| 13 | privileged port | `PortError::PrivilegedPort`; reused 07.05.01 |
| 14 | out of range | `PortError::OutOfRange`; reused 07.05.01, 07.09.01, `PluginError::OutOfRange` |
| 15 | need exactly three readings | Part 05 |
| 16 | unknown command, not a count, expected: `<command> <sku> [count]` | P3 `CommandError` |
| 17 | duplicate sku | Part 05; reused unchanged in Part 06 |
| 18 | negative reading, not finite | Part 05/06 pipelines; `not finite` reused by `PluginError::NotFinite` |
| 19 | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level | P4 `ParseError` |
| 20 | available: {n} / reserved: {n} / sold: {n} | `Summarize for Stock` (07.02.01), `Display for Stock` (07.04.01) |
| 21 | stage {name}: {cause} | `StageError` (07.11.01), e.g. `stage reject-above: out of range` |
| 22 | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset] | `Plugin::banner` default method |
| 23 | {name}: {summary} | `Summarize::headline` (07.08.01), e.g. `celsius: 21.5 C` |
| 24 | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n` | asserted as whole text in 07.11.01 tests |

## 9. Facts already stated — do not contradict

### Parts 01–06 (condensed; unchanged)

Two failure channels: `Result`/`Option` normal, panic emergency; the axis is recoverability.
`panic!` diverges, prints to stderr, unwinds the thread. `unwrap`/`expect` consume and panic;
`Result`'s versions require `E: Debug`. `?` yields or returns; `Result` errors convert via
`From::from`; `Option` has nothing to convert. `main` may return `Result<(), E>` when
`E: Debug`. An error enum's variants are the API; `Display` user, `Debug` developer;
`std::error::Error` requires both and defaults every method. `#[from]` generates `From` +
`source()`; `#[source]` only the override. Features are additive and unify. Privacy is
module-based; struct fields private by default; enum variants inherit visibility. A package
holds at most one library and any number of binaries; integration tests link a library.
Tests are independent and parallel; `cargo test` does not run `main`. `debug_assert!` is
compiled out when debug assertions are off; `dbg!` is not. A backtrace is a stack snapshot.
`Vec` guarantees: contiguous heap buffer, no small-buffer optimization, `new()` does not
allocate, `push`/`insert` never reallocate below capacity and always do at `len == capacity`,
amortized O(1) push, never shrinks on its own; growth factor, header field order and element
drop order are not guaranteed. `String`/`&str` are always valid UTF-8; `len` counts bytes;
slicing is boundary-checked. `HashMap`/`HashSet` promise no iteration order; `BTreeMap`/
`BTreeSet` iterate in key order; `BinaryHeap` iteration is unordered; `VecDeque` is a ring
buffer. Closures capture the places they use; `move` changes ownership, not the `Fn` family;
non-capturing closures coerce to `fn`. `Iterator` has one required method `next`; `for`
desugars through `IntoIterator`; adaptors are lazy; permanent exhaustion is not a trait
promise. `sort` is stable; `sort_unstable` in place; derived `Ord` compares in declaration
order; `binary_search` on unsorted input is unspecified; `dedup` removes consecutive only.

### Part 07 additions

- Monomorphization: one specialized copy per concrete type; no runtime type tags or
  indirection; the cost is compile time and binary size. It is rustc's **implementation
  strategy**, not a language guarantee; the guarantee is static per-type checking.
- A generic body is checked **once** against its signature. Bounds are assumed in the body
  and proved at every call site. Adding a bound to a public generic is a breaking change.
- Method resolution: inherent methods before trait methods; trait methods are candidates
  only where the trait is in scope. Ambiguity is resolved with a fully qualified path.
- Coherence: at most one impl of a trait per type across the program. Orphan rule: the trait
  or the implementing type must be local. No specialization on stable.
- Derives generate bounded impls on generic types (`impl<T: Debug> Debug for Pair<T>`).
- Trait ladder: `Copy: Clone`; `Eq: PartialEq`; `Ord: Eq + PartialOrd`; `Error: Debug + Display`.
- `f64` is `PartialEq`, `PartialOrd`, `Hash`, `Copy`, `Default` — **not `Eq`, not `Ord`**.
  `NaN != NaN`; `0.0 == -0.0`. Sort floats with `total_cmp`.
- `Hash`/`Eq` agreement is one-directional: equal values must hash equally; collisions are fine.
- `Display` is never derivable. `ToString` is a library blanket over `Display`; never
  implement `ToString`. `Debug` output is not a serialization format.
- `From` → `Into` blanket; `TryFrom` → `TryInto` blanket; `From` → `TryFrom` blanket with
  `Error = Infallible`. Never implement `Into`/`TryInto`; a `From` plus a hand-written
  `TryFrom` for the same pair conflicts.
- `AsRef`: cheap explicit view, no extra contract, **no reflexive library impl**.
  `Borrow`: same shape **plus** `Hash`/`Eq`/`Ord` agreement with the owner; reflexive impl exists.
- Associated types are outputs fixed once per impl; parameters are inputs allowing many
  impls. `Iterator::Item`, `Add::Output`, `TryFrom::Error` are associated; `From<T>`,
  `AsRef<T>`, `Add<Rhs>` are parameters.
- Equality constraint `I: Iterator<Item = f64>` pins the type; `I::Item: Debug` bounds the
  projection. Inline `Item: Debug` is the same as the where form.
- Associated constants and generic associated types make a trait **not dyn compatible**.
- Dyn compatibility rules: dyn-compatible supertraits; no `Self: Sized` requirement; no
  associated consts; no GATs; no method type parameters (lifetimes fine); `Self` only as
  receiver; supported receiver pointer forms; no opaque return; `where Self: Sized` excludes
  a method from dispatch (the escape hatch).
- Trait objects are DSTs behind a pointer. The pointer is fat: data pointer + vtable pointer.
  The vtable is **per type**, holds a fn pointer per dispatchable method including supertrait
  methods. Slot order and the drop/size/align slots are implementation details. `&dyn`
  allocates nothing and copies nothing.
- Supertraits require both impls; callers bounded by the subtrait, and trait objects of it,
  reach the whole chain.
- Blanket impls are permitted when the trait is local, and permanently exclude overlapping
  concrete impls.
- Marker traits carry no methods. The compiler verifies `Copy` eligibility and computes
  `Sized`; it does **not** verify `Eq` reflexivity or custom markers.
- Auto traits (`Send`, `Sync`, `Unpin`, `UnwindSafe`, `RefUnwindSafe`) are derived
  structurally from fields. Manual implementation is `unsafe` and out of scope.
- Every generic parameter carries an implicit `Sized` bound; `?Sized` opts out. `size_of::<T>()`
  needs `Sized`; `size_of_val(&T)` accepts `?Sized`.
- A single-field tuple struct adds no tag and no indirection; `#[repr(transparent)]` makes
  the layout equivalence a guarantee. A type alias introduces no new type; the orphan rule
  sees through it.
- ZSTs have values occupying zero storage; `[(); 1000]` is zero-sized; `Option<()>` is one
  byte on current toolchains. `PhantomData<T>` is zero-sized and affects variance, drop
  checking and auto traits; it stores and drops nothing.
- `!` is stable in general type position on the pin. It is uninhabited, coerces to any type,
  and a consumer discharges an impossible branch with an empty match. `Infallible` is an
  alias of `!`.
- HRTB: a lifetime parameter is early-bound (caller fixes one region); `for<'a>` is
  late-bound (fresh per use). `Fn(&str)` elides to `for<'a> Fn(&'a str)`; `Fn(&str) -> &str`
  ties output to input per call. `'a: 'b` says region covers; `T: 'a` says the type holds no
  shorter borrows (owned types satisfy `'static`).
- P5: the registry is an ordered slice of trait-object references the caller owns; order is
  a contract; validation lives in `Batch`'s constructor; the host adds the stage name with
  `map_err` because `From` cannot see it.

## 10. Verification debt

**Nothing in Parts 03–07 was compiled.** Compiler, Clippy, libtest and panic output shown in
pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not. Never
invent an error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
**Author action:** paste it here when available. Known shape: several compiler-behaviour
claims plus hand-derived numeric output.

### 10.2 Part 04 — V4 (still open)

| ID | Claim | Page |
| --- | --- | --- |
| V4-01 | `Option<f64>` / `Result<f64, &str>` are `Copy` | 04.03.01 |
| V4-02 | Range exhaustiveness with associated-const endpoints (`10..=u8::MAX`) | 04.04.01 |
| V4-03 | Float types rejected in patterns | 04.04.01 |
| V4-04 | `unreachable_patterns` is a warning, not an error | 04.04.01 |
| V4-05 | Default binding modes give `&f64` under `match self` | 04.04.01 |
| V4-06 | `if let` scrutinee temporaries dropped before `else` (edition 2024) | 04.04.02 |
| V4-07 | `irrefutable_let_patterns` lint name and warn-by-default level | 04.04.02 |
| V4-08 | `#[derive(Default)]` bypasses a validating constructor (revisited 07.04.01) | 04.05.01 |
| V4-09 | Newtype adds no tag or indirection (revisited 07.09.01) | 04.05.01 |
| V4-10 | `for item in &mut self.items` yields `&mut Item` | 04.06.01, 05.09.01 |
| V4-11 | `assert_eq!` on `Result<Stock, &str>` needs only derived `PartialEq`/`Debug` | 04.06.01 |
| V4-12 | `Option<&str>` same size as `&str` via niche optimisation | 04.02.01 |

### 10.3 Part 05 — V5 (still open)

V5-01…03 panic transcript shape, column at method-name start, exit status "commonly 101".
V5-04 `Result::unwrap/expect` require `E: Debug`; `Option::unwrap` has no bound.
V5-05…07 reflexive `From<T> for T`; `Termination` for `Result<(), E>`; `Try`/`FromResidual` nightly.
V5-08…11 `Error` supertraits and defaulted methods; `source()` signature; `write!` returns
`fmt::Result`; `to_string()` via blanket.
V5-12 `ParseFloatError` Debug `ParseFloatError { kind: Invalid }`, Display `invalid float
literal`; `ParseIntError` Display `invalid digit found in string`.
V5-13…14 thiserror attribute→impl mapping; anyhow `chain()` order, `Context` import.
V5-15…20 `cargo test` separate binary, `main` not run, `#[test]` stripping; parallel tests;
`assert_eq!` block wording; `should_panic` substring; `expect_err` needs `T: Debug`; libtest summary.
V5-21…23 doc tests from library only, names embed line numbers; each `tests/*.rs` its own
crate; crate-name normalisation.
V5-24…29 privacy rules; tuple-struct constructor visibility; `#[cfg(test)]` and `dead_code`;
file resolution and ambiguity; `pub use` facade; duplicate `mod` in lib and bin.
V5-30…34 three-component version; `default-run`; edition 2024 implies resolver 3; `dep:`
syntax and feature unification; lockfile practice; bare run at workspace root.
V5-35…42 `dbg!` format and ownership; `#[track_caller]`; eight panic wordings;
`RUST_BACKTRACE` filtering; `debug_assert!` gating; `clippy::dbg_macro` group; rust-gdb/lldb
wrappers; `split_whitespace` in `for`.

### 10.4 Part 06 — V6 (still open)

V6-01 Vec capacity trace 0→4→8→16 for `i32`. V6-02 E0502 wording. V6-03 index panic wording.
V6-04 `String` documented as a `Vec<u8>` wrapper. V6-05 `is_char_boundary` at/past `len`;
non-boundary slice panic. V6-06 `"ß".to_uppercase()` → `"SS"`; `"é"` counts. V6-07 OsString/Path
output. V6-08 `HashMap::new()` no allocation; seeded hasher. V6-09 map/set Debug braces.
V6-10 BTreeMap ordered iteration/range. V6-11 VecDeque `as_slices`/`make_contiguous`.
V6-12 BinaryHeap costs and `Reverse`. V6-13 capture modes and Fn receivers. V6-14 non-capturing
closure → fn coercion. V6-15 combinator closure parameter types. V6-16 `map_err(Constructor)`.
V6-17 `with_context` laziness; anyhow chain order. V6-18 Iterator declaration; `for` desugaring.
V6-19 `#[must_use]` iterator; `std::slice::Iter<'_, f64>`. V6-20 `FusedIterator`. V6-21 filter/map
parameter types; zip stops short. V6-22 Result/Option collect short-circuit. V6-23 `for_each`
cannot break; min/max need Ord. V6-24 zero-cost model. V6-25 stable sort scratch. V6-26
`sort_unstable_by_key` call count. V6-27 `sort_by_cached_key`/`is_sorted` stable. V6-28
`binary_search` duplicate index. V6-29 windows/chunks panic on 0; `&str` byte order.
V6-30 `thiserror = "2"` current major. V6-31 doc-test `Ok::<(), E>(())` tail convention.
V6-32 BTreeMap `Index` via `Borrow`; `Report<'_>` elision; `read_to_string` on Stdin.
V6-33 P4 test counts 7 unit / 3 integration / 2 doc = 12.

### 10.5 Part 07 — V7 (new, all open)

| ID | Claim | Page |
| --- | --- | --- |
| V7-01 | Monomorphization cost split; no allocation unless a consumer allocates | 07.01.01 |
| V7-02 | `Vec<T, A = Global>` reading-shape note (verified) | 07.01.01 |
| V7-03 | Inherent-before-trait resolution; trait-in-scope rejection wording | 07.02.01 |
| V7-04 | Orphan-rule wording under the next solver (orphanck, 1.100.0) | 07.02.01 |
| V7-05 | `Fn`/`FnMut`/`FnOnce` receiver table | 07.02.01 |
| V7-06 | `impl Display + use<>` satisfying a `'static` return bound (Program G) | 07.03.01 |
| V7-07 | `use<>` on a collecting RPIT (Ex 10) | 07.03.01 |
| V7-08 | Inline `Item: Debug` bound form; APIT cannot be turbofished | 07.03.01, 07.06.01 |
| V7-09 | Two-hidden-types rejection for `impl Iterator` branches | 07.03.01 |
| V7-10 | `f64` implements `Hash` but not `Eq`; `Result::unwrap_or_default` needs no `E: Debug` | 07.04.01 |
| V7-11 | Derived `Ord` field-order behaviour; reordering fields silently changes order | 07.04.01 |
| V7-12 | No reflexive `AsRef<T> for T`; reflexive `Borrow<T> for T` exists | 07.05.01 |
| V7-13 | `String`'s `Hash` forwards to `str`'s (the `Borrow` contract works) | 07.05.01 |
| V7-14 | `TryFrom`-over-`Into` blanket conflict wording | 07.05.01 |
| V7-15 | `ParseIntError` Debug kinds `InvalidDigit`, `PosOverflow` | 07.05.01 |
| V7-16 | GAT stability and the required `where Self: 'a` clause | 07.06.01 |
| V7-17 | `Port::MIN` resolving through an in-scope trait; two-`From`-impl inference | 07.06.01, 07.08.01 |
| V7-18 | `IntoIterator`'s two associated types and the linking bound | 07.06.01 |
| V7-19 | `&mut dyn Iterator<Item = f64>` accepting array and vec owning iterators | 07.07.01 |
| V7-20 | `where Self: Sized` on a **default** method; `[&dyn Stage; 0]` | 07.07.01 |
| V7-21 | Fat-pointer widths 8/16 on 64-bit (flagged in page as implementation detail) | 07.07.01 |
| V7-22 | Supertrait methods reachable on `dyn Sub`; `dyn Debug` is a valid object type | 07.08.01 |
| V7-23 | `size_of_val` on `&str` and `&[f64]` | 07.08.01 |
| V7-24 | `Result<f64, !>` in return position; `match never {}` on a `!` binding | 07.09.01 |
| V7-25 | `Celsius::try_from` via the `Into` blanket with `Error = Infallible` | 07.09.01 |
| V7-26 | `size_of::<Option<()>>() == 1`; `size_of::<(u32, Marker)>() == 4` | 07.09.01 |
| V7-27 | Hand-written `Clone`/`Copy` for `Handle<T>` without a `T: Copy` bound | 07.09.01 |
| V7-28 | `Fn(&str, &str) -> &str` expands with the first input's region | 07.10.01 |
| V7-29 | `View::longest` compiling with `where 'a: 'b`; both construction orders | 07.10.01 |
| V7-30 | `Window::first` returning `Option<&'a T>` through `&self` | 07.10.01 |
| V7-31 | `&[&dyn Plugin; N]` → `&[&dyn Plugin]` unsize coercion at `Engine::new` | 07.11.01 |
| V7-32 | `&'a [&'a dyn Plugin]` well-formedness; `p as &dyn Plugin` cast | 07.11.01 |
| V7-33 | P5 test counts 4 unit / 3 integration / 1 doc = 8; doc-test line number in transcript | 07.11.01 |

### 10.6 Numeric spot-checks — Part 04 (carried, hand-derived)

04.01.01 §5 `true 21.5` / `false -999` / `21.5` / `Reading { value: 21.5, is_valid: false }`;
§7 `"héllo"` len 6; Ex 2 36.6 °C → 97.88 → 97.9; Ex 7 Gauge 23.5 / out of range ×2, −15.0+2.0=−13.0.
04.01.02 §4 Sensor 21.500 / Report 21.50; Ex 6 Report 2 `[]`, Sensor 6 `[end]`, precision 9→6.
04.02.01 §3 quit/stay, write 6 bytes; Ex 8 circle 3.14 6.28, rect 12.00 14.00.
04.03.01 §5 21.5 / -999 / -999 / not a number; §6 21.5 / 0 / hé / none / é; Ex 7 false / Report 2 / true / Report 2; Ex 8 25.5/3 = 8.5.
04.04.01 §5 char table, 7/42/500; Ex 3 4 → single. 04.04.02 §5 cursor total 25.5; Ex 3 7/21.5/−3/pos 3.
04.05.01 §5 97.9; 7→44.6, 21.5→70.7, −3→26.6; Ex 2 1.75 m → 175 cm; Ex 7 80,1023 rejected; 1024,8080,65535 accepted.
04.06.01 §6 totals 5→12; Ex 4 total 1→0; Ex 7 `Sold(2)` after 2, `Available(5)` after 3; Ex 8 (5,0,1)→(2,3,1).
All: `checked_add(u32::MAX, 1)` → `None`.

### 10.7 Numeric spot-checks — Part 05 (carried, hand-derived)

05.01.01 panic at `src/main.rs:12:37`; Ex 2 `13:41`; Ex 5 B-2 7 rejected; Ex 6 three Results;
Ex 7 interactive/batch; Ex 8 five lines. 05.02.01 §3–4 8.5, `Error: BadReading(NotANumber)`;
Ex 3/6/7/9/10 blocks. 05.03.01 §4/§4B; Ex 6/7. 05.03.02 §4 chain; Ex 4/6.
05.04.01 §4 2-test/9-test summaries, `left: Ok(Available(12))`; Ex 5/8/9/10.
05.05.01 §4 A 2/2/1, B +5 doc, C +1 integration; Ex 5/8. 05.06.01 §4 seven lines, 3 tests; Ex 8.
05.06.02 §4 8.5, B-2 lines, 3 unit + 2 integration; Ex 2/3/5. 05.07.01 §4 A-1, 1 unit; Ex 4/5/8.
05.08.01 §4 dbg lines, panic 14:29; Ex 2/3/5/6/8. 05.09.01 §4 nine-row session, totals 5→12,
7 core unit + 2 doc + 3 cli unit + 2 integration = 14; Ex 3/5/8.

### 10.8 Numeric spot-checks — Part 06 (carried, hand-derived)

06.01.01 Program A six lines; trace capacity 0,4,4,4,4,8,8,8,8,16; `with_capacity(9)` booleans;
index/get four lines; insert/remove/swap_remove three lines; Store demo total 5 / found B-2 /
total 9 / items 5; totals 25.5 ×3; `[14.0, 43.0, -6.0]`; Ex 2–10 acceptance blocks.
06.02.01 6/5 → 13/12; bytes; char_indices 0,1,3,4,5; slices; transforms; ß/é counts; OsString/Path.
06.03.01 nine lines; entry counter; tally 9/Some(3)/Some(1)/None/11. 06.03.02 roster report;
nine tally lines; deque eight lines; heap lines. 06.04.01 Program A; families; combinators;
eager 1 / lazy 0. 06.05.01 opening block; manual next; three forms; `(0..).take(3)`; total 25.5.
06.05.02 built/Some(14.0); sum 37, product -5292; collect forms. 06.06.01 sorted readings;
stability; search Ok(2)/Err(4)/Err(0); partition 1 4; windows means 14.25/9.25/4.5.
06.07.01 fixture render (7 entries, 5 levels, 4 services, `line 8: unknown level`); 12 tests.

### 10.9 Numeric spot-checks — Part 07 (new, hand-derived)

| Page | Claim |
| --- | --- |
| 07.01.01 | A `7`/`3`; B `7`/`3`/`None`; C `21.5`/`0`/`[14.0, 43.0, -6.0]`; D `Pair { first: 7.0, second: 21.5 }`/`14.5`/`Pair { first: "A-1", second: "B-2" }`/`A-1`; E `21.5`/`-999`; F `Some(8.5)`/`Some(21.5)`/`None`; Window `3`; Ex 2 `Some(-3.0)`/`Some(1)`/`None`; Ex 6 `[7.0, 21.5]`; Ex 7 `7`/`3`/`A-1`; Ex 9 `25.5`/`Some(8.5)`/`Some(21.5)`/`None`; Ex 10 `true`/`21.5`/`-999`/`Some("A-1")`/`A-1` |
| 07.02.01 | A `available: 3`; B four lines; C `available: 3`; D `7`/`21.5`/`-3`/`25.5`; Ex 2 `available`; Ex 3 four lines; Ex 4 `inherent`; Ex 5 `21.5 degrees`; Ex 6 `available: 3`; Ex 7 four lines; Ex 8 `[3, 2, 1]`/`6`; Ex 9 `[7.0, 28.5, 25.5]`/`Some(25.5)`; Ex 10 four lines |
| 07.03.01 | A `Some(21.5)`/`Some(3)`/`Some("C-3")`/`None`; B three `label:` lines; C `7 then 21.5`/`A-1 then 3`; D `7 / 21.5`; E `28`/`10`/`2`; running-total `2`; F `[14.0, 43.0, -6.0]`/`51`; G `readings`; pick blocks; Ex 2/4/5/6/7/8/9/10 blocks |
| 07.04.01 | A three lines; B two lines; C `[Debug, Info, Error]`/`true`/`Equal`; D `false`/`None`/`true`; repair `[-3.0, 7.0, 21.5]`; E `Some(3)`/`2`; F four lines; G `0 0`/`0`/`""`/`0`; H four lines; Ex 2–10 blocks |
| 07.05.01 | A four `Point` lines; B two; C `Fahrenheit(70.7)` ×2, `(44.6)`, `(26.6)`; D `A-1 B-2`; E three lines; F seven lines; G four lines; H `Some(3)`/`None`/`2`; Ex 3/5/6/7/8/9/10 blocks |
| 07.06.01 | A two lines; B `21.5`/`3`; C six lines; D `false true`/`1024 65535`/`65535`; E `celsius`/`fahrenheit`; F `25.5`/`[14.0, 43.0, -6.0]`/`["7", "21.5", "-3"]`; G two lines; Ex 2/3/5/6/7/8 blocks |
| 07.07.01 | A two lines; B `3`; C two lines; D two lines; E `25.5`/`51`; F four render lines + `thin 8`/`fat 16`/`words 2`; Ex 2/3/5/6/7/8/9/10 blocks |
| 07.08.01 | A four lines; B three lines; C `published Port(8080)`; D four lines; E two identical headlines; F `8`/`8`/`5`/`24`; Ex 2/3/5/6/7/8 blocks (**Ex 7 defective, D7-01**) |
| 07.09.01 | A six lines; B five lines; C six size lines; D `0 1`/`Celsius(21.5)`/`4 4`; E `7`/`-999`/`43`; F `Celsius(21.5)`; Ex 2–8 blocks |
| 07.10.01 | A `A-1`/`local` (both spellings); B `reserve restock`; C `5`; D two lines; E `7.0`/`"A-1"`/`empty`; Ex 2/3/5/6/7/8 blocks |
| 07.11.01 | A four lines; B three lines; C `stages 2`/`[14.0, 43.0]`; report five lines; **8 tests (4 unit / 3 integration / 1 doc)**; Ex 2 `[15.5, 44.5, -4.5]`; Ex 3 two reports; Ex 5 `scale`; Ex 6 `1`; Ex 7 two lines; Ex 8 six lines |

## 11. Glossary

`GLOSSARY.md` is extended per page; emit append-only rows, never a replacement file.

**Gap: the uploaded `GLOSSARY.md` ends at 06.07.01. Part 06's rows are merged; Part 07's 84
rows are NOT.** Do not re-emit them blindly. The next session appends only genuinely new
Part 08 terms and notes this gap in its review note.

Part 07 rows emitted this session, by page (term names only, for the author's merge):

| Page | Rows | Terms |
| --- | --- | --- |
| 07.01.01 | 7 | Type parameter; Type argument; Parametric polymorphism; Monomorphization; Instantiation; Const generic parameter; Default type parameter |
| 07.02.01 | 7 | Trait; Required method; Default method; Trait impl; Coherence; Orphan rule; Trait in scope |
| 07.03.01 | 9 | Trait bound; where clause; APIT; RPIT; Opaque type; Hidden type; Capture set; Precise capturing; Bounded impl |
| 07.04.01 | 8 | Trait contract; Derive; Ordering; Reflexive equality; Hash/Eq agreement; Default value; ToString; clone_from |
| 07.05.01 | 10 | Operator overloading; Output (operator); Compound assignment trait; Index trait; From/Into pair; TryFrom/TryInto pair; Infallible; AsRef; Borrow (conversion); BorrowMut |
| 07.06.01 | 8 | Associated item; Associated type; Associated const; Equality constraint; Associated type bound; Fully qualified path; Generic associated type (GAT); Lending iterator |
| 07.07.01 | 8 | Trait object; Type erasure; dyn compatibility; Dispatchable method; Non-dispatchable method; vtable; Static dispatch; Dynamic dispatch |
| 07.08.01 | 7 | Supertrait; Subtrait; Blanket impl; Auto trait; Structural derivation; Sized; Opt-out bound (?Sized) |
| 07.09.01 | 7 | PhantomData; Transparent representation; Uninhabited type; Never-to-any coercion; Empty match; Generic type alias; Type-state |
| 07.10.01 | 7 | Higher-ranked trait bound (HRTB); for<'a> binder; Early-bound lifetime; Late-bound lifetime; Type outlives bound (T: 'a); Lifetime-parameterized trait; Fn elision (HRTB) |
| 07.11.01 | 6 | Plugin; Host; Plugin contract; Borrowed registry; Owned registry; Stage error |

Rows with a `(full: X)` pointer that Part 08 must discharge: **Drop** (01.01.01 → 08.03),
**Deref coercion** (06.01.01 → 08.02.01), **Borrowed-or-owned API** (03.10.01 → 08.06),
**Lossy conversion** (06.02.01 → 08.06.01), **Self-referential struct** (03.09.01 → 08.07, 11.04).
`Fat pointer` (03.07.01 → 13.03) was demonstrated for trait objects at 07.07.01; full stays 13.03.

## 12. Manifests and assets

`manifest/source_register.md` — **empty**. No permitted source has been adapted; all
explanations are original. **08.07.01 will be the first adaptation** (Too Many Linked Lists)
and must add the first row plus a visible 📚 attribution note. See S8-D9.

`manifest/asset_manifest.md` — pending: **BUGS-001, MOVES-001, BORROW-001** (Part 03) and
**VEC-001** (06.01.01, `public/img/part-06/vec-001-growth.svg`). Parts 04, 05 and 07 added none.
Part 08 plans 10 visuals; decide at structure time which are Mermaid, which tables, which
need an asset (S8-D6, S8-D9, S8-D10).

Never create or claim to create image files. The author produces them.

## 13. Known defects awaiting author decision

| ID | Page | Issue | Suggested fix |
| --- | --- | --- | --- |
| D4-01…05 | Part 04 | unchanged; see the Part 04 review notes | author decides |
| D5-01 | 05.06.01 §6 | stray non-English word in the "I can mark an enum variant private" warning | delete it; English-only violation. Reported five times |
| D5-02 | 05.04.01, 05.09.01 | `transition` restated, not quoted; nine-row table not verbatim | reconcile against 04.06.01 |
| D5-04 | 05.03.01 scope | `Box<dyn Error>` listed in scope but deferred | log the scope note in `BASELINE-v1.0.md`; opens 08.01.01 |
| D5-05 | 05.01.01 | four crate files emitted then withdrawn | confirm deleted from the repo |
| D5-06 | Part 05 root | folder renamed to `part-05-errors-testing` | confirm root `_meta.json` matches; same check for Part 07 |
| D5-08 | 05.09.01 | `Item::line` / `Store::report` renderings stated explicitly | reconcile with the author's P2 |
| D6-01 | 06.03.02 §3 | `BTreeSet` example printed twice (collect version, then corrected loop) — violates no-self-correction | delete the first block and the sentence |
| D6-02 | 06.07.01 exercises | solutions extend the lesson's project rather than reprinting the core | confirm this reading of S5-D8, or ask for full reprints |
| D6-03 | 05.08.01 Ex 6 vs 06.06.01 | "debug panics on unsorted" vs documented "unspecified and meaningless" | reconcile; 06.06.01 states the contract |
| **D7-01** | **07.08.01 Ex 7** | **`publish(erased)` with `T = dyn Publish` and an `Audited` bound. A trait object carries only its base trait, auto traits and explicit bounds, so `dyn Publish: Audited` does not hold — the call is rejected and the exercise is not runnable to its stated output. The solution notes this but the block is wrong.** | **make `Audited` a supertrait of `Publish`, or drop the marker from the erased path and demonstrate erasure in Ex 8 only. Author decision needed.** |
| D7-02 | 07.05.01 Ex 2 | expected block assumes `Debug` prints `Celsius(100)`; it prints `Celsius(100.0)`. The solution notes it but the block is wrong | correct the block to the `.0` form, or switch to `{}` on the field |
| D7-03 | 07.01.01 Ex 2 | task states the `{}`-unwrapped form (`-3, 1, None`); solution prints `{:?}` (`Some(-3.0), Some(1), None`) and reconciles both | pick one form |
| D7-04 | 07.04.01 Ex 4 part 3 | wordy: the sample data does not separate the two field orders | use a data set that does |
| D7-05 | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained from documented behaviour | reconcile against the repo's carried shapes |
| D7-06 | 07.11.01 doc test | uses `unwrap()` rather than P4's `Ok::<(), E>(())` tail convention (V6-31), deliberately, to avoid `Box<dyn Error>` while it was closed | confirm, or revisit once 08.01.01 opens `Box` |
| D7-07 | 07.01.01, 07.02.01 | isolated `## Worked examples` section (S7-D13) | **author is removing these personally; do not re-emit** |

## 14. Part 08 plan

**Part 08 — Smart Pointers and Resource Management [C/I]. 8 pages, 68 exercises, 10 planned visuals.**

Chapters (verbatim labels from `page_index.md`): 08.01 Box · 08.02 Deref · 08.03 Drop ·
08.04 Rc/Weak · 08.05 Interior mutability · 08.06 Cow · 08.07 Data structures.

| ID | Title | Tier | Ex | Vis | XPrereq |
| --- | --- | --- | --- | --- | --- |
| 08.01.01 | Box | C | 8 | 1 (box layout) | — |
| 08.02.01 | Deref | C | 8 | 1 (coercion chain) | — |
| 08.03.01 | Drop and RAII | C | 10 | 1 (drop order) | — |
| 08.04.01 | Rc and Weak | I | 10 | 2 (refcount anim, cycle) | — |
| 08.05.01 | Interior Mutability | I | 10 | 1 (RefCell states) | — |
| 08.06.01 | Cow | I | 8 | 0 | 03.10.01 |
| 08.07.01 | Linked Lists Done Right | I | 7 | 2 (list operations) | — |
| 08.07.02 | Trees, Graphs, and Arenas | I | 7 | 2 (arena layout) | — |

Proposed slugs (derive at structure time, never invent): part
`part-08-smart-pointers-and-resource-management`; chapters `ch-01-box`, `ch-02-deref`,
`ch-03-drop`, `ch-04-rc-weak`, `ch-05-interior-mutability`, `ch-06-cow`,
`ch-07-data-structures`; pages `08-01-01-box`, `08-02-01-deref`, `08-03-01-drop-and-raii`,
`08-04-01-rc-and-weak`, `08-05-01-interior-mutability`, `08-06-01-cow`,
`08-07-01-linked-lists-done-right`, `08-07-02-trees-graphs-and-arenas`.
The author may shorten the part folder (D5-06); confirm against the root `_meta.json`.

### Open tensions — resolve as S8-D1 … S8-D14 in `planning/structure-08.md`

**S8-D1 — crate policy.** Continue S5-D7/S5-D8 (recommended) or return to crates.
**Author confirmation required.**

**S8-D2 — S3-D4 lift timing.** `Drop` impls, `Option::take/replace`, `mem::take/replace/swap`
open at **08.03.01**. Question: may `mem::drop` (the free function, not a `Drop` impl) be used
from 08.01.01 as the explicit-release spelling? Recommendation: yes — it is not a `Drop` impl
and 08.01.01 needs it to show early release. S3-D4 otherwise holds through 08.02.01.

**S8-D3 — the two owned-pointer promises.** 08.01.01 must discharge both:
(a) P5's owned registry `Vec<Box<dyn Plugin>>`, named at 07.11.01 — mapping table +
method-level before/after + standalone demo (S5-D8), never a replacement;
(b) `Box<dyn Error>` from 05.03.01's scope note (S5-D4), with the library-vs-application
error strategy revisited against anyhow. **Author confirmation required — touches the
dependency graph.**

**S8-D4 — deref coercion.** Reading shape since 06.01.01; full mechanism at 08.02.01.
Decide: `Deref`/`DerefMut` impls, coercion chains, and the anti-patterns (Deref polymorphism,
implementing `Deref` for non-pointer types). Our newtype code may now use coercion, but
explicit accessors stay idiomatic — state the policy. Discharge S6-D4 and S7-D8.

**S8-D5 — Drop page scope.** 08.03.01 (10 ex): drop order (locals reverse declaration, fields
declaration order, tuples left to right), `Drop` + `Copy` exclusivity, drop flags and
conditional initialization, why moving a field out of a `Drop` type is rejected, `mem::drop`
vs scope end, `Option::take`/`replace`, `mem::take`/`replace`/`swap`, RAII guards.
Decide how much of drop flags is language guarantee vs implementation detail.

**S8-D6 — Rc/Weak depth and visuals.** 08.04.01 (10 ex, Vis = 2). Recommendation: one Mermaid
(the ownership graph with strong and weak edges) plus **one asset request** for the refcount
evolution, which is genuinely temporal. Decide at structure time. Depth: `Rc::clone` vs
`Clone::clone`, strong/weak counts, `downgrade`/`upgrade`, `Weak::new`, cycles and leaks,
`Rc::make_mut` (needs `Clone`), `Rc` is not `Send`/`Sync`. Decide whether `Rc::new_cyclic`
is in scope or a reading shape.

**S8-D7 — Cell/RefCell depth.** 08.05.01 (10 ex, Vis = 1). `Cell::get/set/replace/take`,
`RefCell::borrow/borrow_mut`, `Ref`/`RefMut` guards (Deref, so 08.02.01 is a prerequisite),
`try_borrow_mut`, the `BorrowMutError` panic, `Rc<RefCell<T>>` and why it is the common combo.
`UnsafeCell` **named as the primitive, never used** (Part 13). No `Sync` claims beyond naming.

**S8-D8 — Cow discharges.** 08.06.01 (8 ex, Vis = 0, XPrereq 03.10.01). Must discharge
`Borrowed-or-owned API` (03.10.01) and `Lossy conversion` (06.02.01). `Cow<'a, B>`,
`Borrowed`/`Owned`, `to_mut`, `into_owned`, `String::from_utf8_lossy`, and a zero-copy parsing
upgrade of P4's `Entry<'a>` shown as a mapping table + standalone demo.

**S8-D9 — linked lists and the first attribution.** 08.07.01 (7 ex, Vis = 2) is informed by
*Learn Rust With Entirely Too Many Linked Lists*. **This is the first adapted source in the
book**: add the first `manifest/source_register.md` row and a visible 📚 attribution note in
Further reading. Original structure and exercises. Decide the scope: `Option<Box<Node>>`
singly-linked list, `push`/`pop` via `take()`, `Iter`/`IterMut`/`IntoIter`, why a long list's
default drop can overflow the stack and the manual `Drop` that fixes it. Decide whether the
persistent/`Rc` list is included or deferred.

**S8-D10 — arenas and P6.** 08.07.02 (7 ex, Vis = 2) is **P6, the tree/graph library** on the
project roadmap. Index arenas (`Vec<Node>` + indices), the `Handle<T>` typed index from
07.09.01 upgraded, adjacency lists, why `Rc<RefCell<>>` graphs are painful, arena trade-offs
(indices are not pointers; stale indices are a logical use-after-free, generation counters
as the mitigation). Decide the visual split.

**S8-D11 — `cargo test` allowance.** Recommendation: single reminder on **08.07.02 only**
(P6, test-heavy library), with 08.07.01 back-referencing it. Alternative: both 08.07 pages.
Author decides.

**S8-D12 — Send/Sync and Arc.** Still closed until Part 10. `Rc` not being `Send`/`Sync` must
be **named** (why it cannot cross threads) with no thread examples and no `spawn`. `Arc`
named as the thread-safe sibling; full at 10.02.01. `Mutex`/`RwLock` not used.

**S8-D13 — closed-concept guardrails.** Still closed in Part 08: raw pointers and
`Box::into_raw`/`from_raw` (13.02/13.05), `NonNull`/`MaybeUninit`/`ManuallyDrop` (13.05.01),
`UnsafeCell` usage (13.04), `Pin`/`Unpin` (11.04.01), custom allocators and `Box::new_in`
(13.07.01 — stabilized in 1.100.0, mention as a reading shape only), threads (Part 10), async
(Part 11), proc macros (Part 12), `unsafe` (Part 13), files and I/O (09.05.01), logging
(09.03.01), clap (09.07.01). `Box::leak` is safe and may be used to discharge 03.09.01's
"`'static` from deliberate leaks".

**S8-D14 — version-sensitive checks at writing time.** Verify: the `Allocator` API's stable
scope on the pin (verified stabilized in 1.100.0 — confirm what is usable without `unsafe`);
`Box::take` (new in 1.100.0) versus `Option::take` at 08.03.01; `Rc::map`/`Arc::map` (new in
1.100.0); `core::mem::DropGuard` and `conjure_zst` (new, probably out of scope); `RefCell`
panic wording; `Rc` count APIs (`strong_count`, `weak_count`) and their documented caveats.

### What Part 08 must discharge

| # | Promise | Owning page |
| --- | --- | --- |
| 1 | `Box`, heap allocation, recursive types | 08.01.01 |
| 2 | `Vec<Box<dyn Plugin>>` owned registry (named at 07.11.01) | 08.01.01 |
| 3 | `Box<dyn Error>` (S5-D4 scope note) | 08.01.01 |
| 4 | `Deref`/`DerefMut`, coercion chains (S6-D4, S7-D8) | 08.02.01 |
| 5 | `Drop` impls, drop order, `mem::drop/take/replace/swap`, `Option::take/replace` (S3-D4) | 08.03.01 |
| 6 | `Rc`, `Weak`, cycles and leaks | 08.04.01 |
| 7 | `Cell`, `RefCell`, runtime borrow checking | 08.05.01 |
| 8 | `Cow`; borrowed-or-owned APIs; lossy conversion | 08.06.01 |
| 9 | Safe linked lists; self-referential-struct workaround (partial) | 08.07.01 |
| 10 | Trees, graphs, arenas — **P6** | 08.07.02 |
| 11 | `'static` from deliberate leaks (`Box::leak`) | 08.01.01 |

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows, next page ID. Then stop and wait for review.
Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

## 16. Next actions

1. Author reviews Part 07 (11 pages) and decides **D7-01 … D7-07**; D7-01 and D7-02 are
   outright errors in exercise blocks and should be fixed before those pages ship.
2. Author merges Part 07's **84 glossary rows** (§11) and updates the discharged `(full: X)`
   pointers.
3. Author confirms the Part 07 folder name against the root `_meta.json`.
4. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
5. `STRUCTURE: 08` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-08.md` resolving S8-D1 … S8-D14.
   Flag S8-D1, S8-D3 and S8-D11 for explicit author confirmation.
6. `WRITE NEXT PAGE` → 08.01.01 Box (8 exercises, Vis = 1).
