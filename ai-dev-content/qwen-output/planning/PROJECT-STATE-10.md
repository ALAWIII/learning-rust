# PROJECT-STATE-10 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-09.md`. **Self-contained**: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.
Status date: 2026-12-19 (close of Part 09).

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
S7-D13 overrides `writing_rules.md` §6's section list (topic sections, no isolated
worked-examples section). S8-D15 overrides the review-note output form for glossary rows.
**S9-D15 and S9-D16 (§5) are author corrections and override any conflicting reading of
`writing_rules.md` §3 and §11.**

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

**Pin: 1.100.1 / edition 2024.**

Verified live 2026-12-19 at `STRUCTURE: 09` and again before 09.01.01:
releases.rs (snapshot generated 2026-12-18 23:54) reported Stable **1.100.1**, Beta
**1.101.0 due 2026-12-24** ("5 days left"), Nightly **1.102.0 due 2027-02-04** ("47 days
left"). The release-blog index's newest announcement was 1.100.1 (2026-11-27).

**Correction to the previous state file.** `PROJECT-STATE-09.md` §16 asserted 1.101.0
"has very likely shipped". That was wrong at the actual session date: 2026-12-19 is
_before_ the 2026-12-24 due date. The pin did not change during Part 09.

Browsing and the code sandbox became unavailable from 09.02.01 onward (extractor, search
and interpreter tools absent from the toolset). Pages 09.02.01–09.09.01 state the
assumption in their review notes.

**The next session may be past 2026-12-24. Re-verify before writing anything.** If 1.101.0
or later shipped, run `UPDATE REFERENCES`, record the new pin here, and re-check every
version-sensitive claim in §10 that touches threads, synchronization, atomics or `OnceCell`.
If browsing is unavailable, say so in the review note and state the assumption.

No `rustc`/`cargo`/`rustup` in the authoring sandbox (re-checked 2026-12-19: all absent).
**Nothing in Parts 03–09 has ever been compiled.**

### 3.1 Facts verified by actual fetch — do not re-litigate

Carried from earlier Parts:

| #   | Fact                                                                                                                                                                                                                                                                                                                                      | Source                            |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                               | releases.rs; blog release index   |
| 2   | Never type `!` stabilized in 1.100.0, general type position                                                                                                                                                                                                                                                                               | releases.rs/docs/1.100.0/         |
| 3   | `Infallible` is now a type alias of `!`                                                                                                                                                                                                                                                                                                   | 1.100.0 changelog                 |
| 4   | Never-type fallback changed to `!` on all editions                                                                                                                                                                                                                                                                                        | 1.100.0 changelog                 |
| 5   | Custom allocators stabilized: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`                                                                                                                                                                                  | 1.100.0 changelog                 |
| 6   | Also new in 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, `mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`                                                                                                                                             | 1.100.0 changelog                 |
| 7   | Next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                                                          | 1.100.0 compatibility notes       |
| 8   | Current term is **dyn compatibility** (formerly "object safety")                                                                                                                                                                                                                                                                          | Reference items/traits.html       |
| 9   | Trait-object page is `types/trait-object.html` (**singular**); plural 404s                                                                                                                                                                                                                                                                | Reference                         |
| 10  | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable since 1.82; `impl_trait_overcaptures` lint                                                                                                                                                                                                            | Edition Guide RPIT page           |
| 11  | `pub struct Vec<T, A = Global> where A: Allocator`                                                                                                                                                                                                                                                                                        | std Vec page                      |
| 12  | `Vec` of ZSTs never allocates; capacity reported as `usize::MAX`                                                                                                                                                                                                                                                                          | std Vec page                      |
| 13  | Const params: integers, `char`, `bool`; lifetimes first, then type/const intermixed                                                                                                                                                                                                                                                       | Reference items/generics.html     |
| 14  | `for` in a where clause introduces higher-ranked **lifetime** params only                                                                                                                                                                                                                                                                 | Reference items/generics.html     |
| 15  | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context)                                                                                                                                                                                                                  | Rspress auto-nav-sidebar docs     |
| 16  | Reference _Destructors_: two-phase destructor; locals reverse declaration; struct and active-variant fields declaration order; tuple/array/owned-slice first-to-last; closure captures unspecified; params drop last, reverse order; `mem::forget` safe; non-unwinding exit skips destructors; types may not rely on `Drop` for soundness | Reference destructors.html        |
| 17  | Reference _Trait objects_: DSTs behind a pointer; fat pointer = data + vtable; vtable per type                                                                                                                                                                                                                                            | Reference types/trait-object.html |
| 18  | std `Box<T, A = Global>` uniquely owns a heap allocation; `downcast` on `Box<dyn Any>`                                                                                                                                                                                                                                                    | std Box page                      |
| 19  | Book 15.1 E0072 transcript: "recursive type has infinite size"; help suggests `Box`, `Rc`, or `&`                                                                                                                                                                                                                                         | Book ch15-01                      |
| 20  | Book 9.2: `main` may return `Result<(), Box<dyn Error>>`; exit 0 on `Ok(())`, nonzero on `Err`                                                                                                                                                                                                                                            | Book ch09-02                      |

New at 2026-12-19 (Part 09 research):

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Source fetched                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 21  | **Still in stabilization FCP, therefore excluded**: `mpmc_channel`, std `Rng`/`SystemRng` (std randomness), `once_cell_get_mut`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`, `core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`, `doc_cfg`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | releases.rs                          |
| 22  | `std::error::Error::source` signature is `fn source(&self) -> Option<&(dyn Error + 'static)>`; `description` deprecated 1.42, `cause` deprecated 1.33; `provide` and `sources` are nightly; `impl Error for !` and `impl Error for AllocError` landed 1.100.0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | std Error page                       |
| 23  | `Box<dyn Error>` blanket `From<E: Error + 'a>`, plus `From<&str>`, `From<String>`, `From<Cow<str>>`; `Send`/`Sync` variants exist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | std Error page                       |
| 24  | API Guidelines checklist item IDs (full list): naming C-CASE, C-CONV, C-GETTER, C-ITER, C-ITER-TY, C-FEATURE, C-WORD-ORDER; interoperability C-COMMON-TRAITS, C-CONV-TRAITS, C-COLLECT, C-SERDE, C-SEND-SYNC, C-GOOD-ERR, C-NUM-FMT, C-RW-VALUE; documentation C-CRATE-DOC, C-EXAMPLE, C-QUESTION-MARK, C-FAILURE, C-LINK, C-METADATA, C-RELNOTES, C-HIDDEN; predictability C-SMART-PTR, C-CONV-SPECIFIC, C-METHOD, C-NO-OUT, C-OVERLOAD, C-DEREF, C-CTOR; flexibility C-INTERMEDIATE, C-CALLER-CONTROL, C-GENERIC, C-OBJECT; type safety C-NEWTYPE, C-CUSTOM-TYPE, C-BITFLAG, C-BUILDER; dependability C-VALIDATE, C-DTOR-FAIL, C-DTOR-BLOCK; debuggability C-DEBUG, C-DEBUG-NONEMPTY; future proofing C-SEALED, C-STRUCT-PRIVATE, C-NEWTYPE-HIDE, C-STRUCT-BOUNDS; necessities C-STABLE, C-PERMISSIVE | api-guidelines/checklist.html        |
| 25  | C-CONV cost table: `as_` free borrowed→borrowed; `to_` expensive; `into_` variable, consumes. `into_inner` for wrappers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | api-guidelines/naming.html           |
| 26  | C-COMMON-TRAITS list: `Copy`, `Clone`, `Eq`, `PartialEq`, `Ord`, `PartialOrd`, `Hash`, `Debug`, `Display`, `Default`; orphan rule is the reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | api-guidelines/interoperability.html |
| 27  | C-CONV-TRAITS: implement `From`/`TryFrom`/`AsRef`/`AsMut`; **never** `Into`/`TryInto` (blanket impls)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | api-guidelines/interoperability.html |
| 28  | C-GOOD-ERR: error types implement `Error` + `Send` + `Sync`; `Display` lowercase without trailing punctuation; never `()` as an error type; unit struct is the minimum; do not implement `description()`; `Error + Send + Sync + 'static` for trait objects                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | api-guidelines/interoperability.html |
| 29  | C-SEND-SYNC: `Send`/`Sync` auto-implemented; `assert_send::<T>()` / `assert_sync::<T>()` test pattern                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | api-guidelines/interoperability.html |
| 30  | C-RW-VALUE: take `R: Read` / `W: Write` **by value**; `impl Read for &mut R` and `impl Write for &mut W` exist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | api-guidelines/interoperability.html |
| 31  | Cargo SemVer catalog: removing/renaming/moving public items major; adding public items minor; adding a public field to an all-public struct major; adding a private field when one exists minor; adding an enum variant without `non_exhaustive` major; non-defaulted trait item major; defaulted trait item possibly-breaking; tightening bounds major, loosening minor; adding/removing fn params major; `unsafe`→safe minor; adding a Cargo feature minor, removing major; raising MSRV possibly-breaking; `0.y.z` treats y as major                                                                                                                                                                                                                                                                 | cargo/reference/semver.html          |
| 32  | Sealed-trait pattern (private `Sealed` supertrait); adding `non_exhaustive` to an existing enum is itself breaking; C-STRUCT-BOUNDS (deriving more std traits is non-breaking, adding a struct bound is breaking)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | api-guidelines/future-proofing.html  |
| 33  | `cargo bench`: `#[bench]` unstable and **nightly-only**; Criterion named as the stable alternative; `harness = false` disables the libtest harness; the bench profile enables optimizations and disables debug info; libtest runs benches serially in one thread                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | cargo/commands/cargo-bench.html      |
| 34  | `cargo-audit`, `cargo-deny`, `cargo-auditable` exist; audit reads `Cargo.lock` against the RustSec advisory DB; deny checks advisories, licenses, bans, sources                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | rustsec.org; cargo-deny book         |
| 35  | **`chrono` is deprecated and no longer maintained** per its own docs; recommends migrating to `jiff` or `time`; advisory **RUSTSEC-2026-0543**; `chrono-tz` also stops receiving tz updates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | docs.rs/chrono/latest                |

The 1.100.0 blog-post URL 404s in both `/2026-11-12/Rust-1.100.0/` and `.html` forms; the
changelog was read at `releases.rs/docs/1.100.0/`. Re-check at the next `UPDATE REFERENCES`.

### 3.2 Crate versions verified 2026-12-19 (snapshot — re-verify at writing time)

| Crate              | Version  | Notes verified                                                                                                                                                                                                 |
| ------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| thiserror          | 2.0.21   | `#[error]`, `#[from]`, `#[source]`, `#[error(transparent)]`                                                                                                                                                    |
| anyhow             | 1.0.105  | `Context`, `chain()`, `bail!`, `ensure!`                                                                                                                                                                       |
| serde              | 1.0.230  | `derive` feature; `Serialize`/`Deserialize`/`Serializer`/`Deserializer`                                                                                                                                        |
| serde_json         | 1.0.157  | `Value` variants, `from_str`/`to_string`, `json!`, `&Value` indexing → `Null` for absent keys                                                                                                                  |
| tracing            | 0.1.45   | MSRV 1.71; `attributes` and `std` default features; `log`, `log-always`                                                                                                                                        |
| tracing-subscriber | 0.3.24   | features `std`, `alloc`, `env-filter`, `fmt`, `ansi`, `registry`, `json`, `local-time`; optional `tracing-log` (default), `time`, `smallvec` (default), `parking_lot`                                          |
| clap               | 4.6.10   | `derive = ["dep:clap_derive"]`; crate metadata `rust_version` 1.85, edition 2024. The docs.rs front-page prose says MSRV 1.74 — stale; use crate metadata                                                      |
| rand               | 0.10.5   | `rand::random()`, `rand::random_range()`, `rand::rng()` (thread_rng feature); traits `TryRng` (base), `Rng` (infallible), `RngExt`, `Fill`, `SeedableRng`, `CryptoRng`, `TryCryptoRng`                         |
| time               | 0.3.55   | `Date`, `OffsetDateTime`, `PlainDateTime`, `SignedDuration`, `Time`, `Timestamp`, `UtcDateTime`, `UtcOffset`; features `macros`, `formatting`, `parsing`, `local-offset`, `serde`, `rand08`/`rand09`/`rand010` |
| chrono             | not used | deprecated — see fact 35                                                                                                                                                                                       |

**rayon and crossbeam were NOT verified.** Part 10 needs them; verify at writing time.

## 4. Progress

| Part | Pages | Exercises | Visuals                                 | Status                           |
| ---- | ----- | --------- | --------------------------------------- | -------------------------------- |
| 01   | 7     | —         | —                                       | author-approved                  |
| 02   | 9     | —         | —                                       | author-approved                  |
| 03   | 10    | —         | 3 asset requests                        | complete; nothing compiled       |
| 04   | 8     | 61        | 5 Mermaid                               | complete; awaiting author review |
| 05   | 11    | 87        | 5 Mermaid                               | complete; awaiting author review |
| 06   | 9     | 76        | 5 Mermaid + tables + 1 asset request    | complete; awaiting author review |
| 07   | 11    | 100       | 4 Mermaid + 3 tables                    | complete; awaiting author review |
| 08   | 8     | 68        | 6 Mermaid + 2 tables + 2 asset requests | complete; awaiting author review |
| 09   | 9     | 72        | 2 Mermaid + tables                      | complete; awaiting author review |

**Total: 82 of 160 pages written. Next unfinished page: 10.01.01 Threads.**

### Part 09 per-page record

| ID       | Title                 | Tier         | Ex  | Visual discharge                                           |
| -------- | --------------------- | ------------ | --- | ---------------------------------------------------------- |
| 09.01.01 | API Design            | Core         | 8   | Tables only (Vis = 0); prose-and-table heavy               |
| 09.02.01 | Documentation         | Core         | 8   | Tables only (Vis = 0)                                      |
| 09.03.01 | Logging and Tracing   | Intermediate | 8   | Tables only (Vis = 0)                                      |
| 09.04.01 | Serialization         | Intermediate | 8   | Tables only (Vis = 0)                                      |
| 09.05.01 | Files and I/O         | Core         | 8   | Mermaid: File → handle → BufReader buffer → lines → parser |
| 09.06.01 | Dependency Management | Intermediate | 8   | Tables only (Vis = 0)                                      |
| 09.07.01 | Everyday Crates       | Intermediate | 8   | Tables only (Vis = 0)                                      |
| 09.08.01 | Performance Basics    | Intermediate | 8   | Tables only (Vis = 0)                                      |
| 09.09.01 | Capstone 1            | Intermediate | 8   | Mermaid workspace crate graph + contract/gates tables      |

Totals: 72 exercises; 2 planned visuals discharged as 2 Mermaid + text-native tables;
**no asset requests**; no `source_register` rows (API Guidelines used reference-only).

### Part 09 tree as built

```text
docs/en/part-09-professional-rust-practice/   "Part 9 · Professional Rust Practice"
   ├── ch-01-api-design/          "1 · API design"      └── 09-01-01-api-design/
   ├── ch-02-docs/                "2 · Docs"            └── 09-02-01-documentation/
   ├── ch-03-tracing/             "3 · Tracing"         └── 09-03-01-logging-and-tracing/
   ├── ch-04-serde/               "4 · Serde"           └── 09-04-01-serialization/
   ├── ch-05-io/                  "5 · I/O"             └── 09-05-01-files-and-io/
   ├── ch-06-dependencies/        "6 · Dependencies"    └── 09-06-01-dependency-management/
   ├── ch-07-everyday-crates/     "7 · Everyday crates" └── 09-07-01-everyday-crates/
   ├── ch-08-performance/         "8 · Performance"     └── 09-08-01-performance-basics/
   └── ch-09-capstone-1/          "9 · Capstone 1"      └── 09-09-01-capstone-1/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name
`part-09-professional-rust-practice`, label `Part 9 · Professional Rust Practice`,
`collapsible: true`, `collapsed: true`. Confirm the repo's Part 09 folder name against the
root `_meta.json` (the D5-06 lesson: the author shortened Part 05's folder mid-Part).

### Earlier trees (unchanged, compact)

```text
part-08-smart-pointers-and-resource-management/
  ch-01-box/08-01-01-box · ch-02-deref/08-02-01-deref · ch-03-drop/08-03-01-drop-and-raii
  ch-04-rc-weak/08-04-01-rc-and-weak · ch-05-interior-mutability/08-05-01-interior-mutability
  ch-06-cow/08-06-01-cow
  ch-07-data-structures/{08-07-01-linked-lists-done-right, 08-07-02-trees-graphs-and-arenas}
part-07-generics-and-traits/
  ch-01-generics/07-01-01-generics · ch-02-traits/07-02-01-defining-traits
  ch-03-bounds/07-03-01-bounds-and-impl-trait · ch-04-std-traits/07-04-01-standard-traits
  ch-05-operators-conversions/07-05-01-operators-and-conversions
  ch-06-associated-items/07-06-01-associated-items · ch-07-trait-objects/07-07-01-trait-objects
  ch-08-advanced-traits/07-08-01-advanced-traits · ch-09-advanced-types/07-09-01-advanced-types
  ch-10-hrtbs/07-10-01-higher-ranked-trait-bounds
  ch-11-mini-project/07-11-01-mini-project-p5-plugin-engine
part-06-collections-strings-iterators-closures/
  ch-01-vec/06-01-01-vec · ch-02-strings/06-02-01-strings-in-depth
  ch-03-maps-sets/{06-03-01-hashmap-and-hashset, 06-03-02-choosing-collections}
  ch-04-closures/06-04-01-closures
  ch-05-iterators/{06-05-01-the-iterator-trait-and-laziness, 06-05-02-adaptors-and-consumers}
  ch-06-sorting/06-06-01-sorting-and-searching · ch-07-mini-project/06-07-01-log-analyzer
part-05-errors-testing/
  ch-01-philosophy/05-01-01-panic-vs-result
  ch-02-question-mark-operator/05-02-01-the-question-mark-operator
  ch-03-error-types/{05-03-01-custom-error-types, 05-03-02-thiserror-and-anyhow}
  ch-04-unit-tests/05-04-01-unit-testing · ch-05-integration-doc-tests/05-05-01-integration-and-doc-tests
  ch-06-modules/{05-06-01-modules-and-visibility, 05-06-02-file-layout-and-re-exports}
  ch-07-packages/05-07-01-packages-crates-workspaces · ch-08-debugging/05-08-01-debugging
  ch-09-mini-project/05-09-01-cli-tool
```

Parts 03 and 04 trees unchanged; same `PP-CC-NN-slug` scheme.

### Navigation conventions in force

Part label `Part N · <Title>`; chapter label `C · <Chapter Label>`; page `_meta.json` is
`[{file lesson Lesson},{file exercises Exercises}]`; all groups `collapsible: true`,
`collapsed: true`; `_nav.json` untouched (`activeMatch: "^/part-"`).

**Chapter `_meta.json` page entries are `type: "dir"` with `collapsible: true`,
`collapsed: true`, and `label` = the plain page title.** See S9-D16. A chapter lists
**only its own** pages.

## 5. Standing author decisions

### Carried from Parts 03–04

- S3-D1 (named-field-only struct stopgap) — lifted at 04.01.01.
- S3-D3 (single sanctioned minimal `impl`) — lifted at 04.01.01.
- S3-D4 (no `Drop` impls) — lifted at 08.03.01. `Drop` impls, `Option::take/replace`,
  `mem::take/replace/swap` open from that page. `mem::drop` opened at 08.01.01.
- S4-D1 — combinators-first at 04.03.01; closure-taking half lifted at 06.04.01.
- S4-D2 — builders before `Option`; the `Option`-field upgrade was 04.03.01 Ex 7.
- S4-D3 — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
- S4-D4 — Part-04 closed list with owners; P2's fixed arrays lifted at 06.01.01.

### Part 05 (S5-D1 … S5-D8)

- S5-D1 — narrow staged trait-impl lift; discharged 07.02.01, contracts 07.04/07.05.
- S5-D2 — superseded by S5-D7.
- S5-D3 — command allowance. `cargo test` is the single reminder on test-heavy pages only.
  Never `--bin`; never `cargo add` as a step. 05.08.01 used `RUST_BACKTRACE=1 cargo run`.
- S5-D4 — concrete error enums only in Parts 05–06; superseded for `dyn` by S7-D6 and for
  `Box<dyn Error>` by S8-D3. **Scope note still to log in `planning/BASELINE-v1.0.md`:**
  `page_index.md` lists `Box<dyn Error>` in 05.03.01's scope; treatment moved to 08.01.01.
- S5-D5 — testing before modules. Resolved.
- S5-D6 — framing, not condemnation. Never "those pages were wrong"; always "here is when
  that was acceptable".
- **S5-D7 — snippet-based (author override).** Code examples inside `lesson.mdx`; solution
  code inside `exercises.mdx`. No `exercise/` or `solution/` crate folders are emitted.
  Layout-heavy topics teach structure as annotated code blocks and file trees inside MDX.
- **S5-D8 — self-contained examples (author override).** Every lesson example is a complete
  standalone program, or complete items plus a `main` on the same page. Multi-file topics
  print every file inline plus a file tree. Within-page reuse is allowed; cross-page
  project memory is not. Migrations of a running project are mapping tables +
  method-level before/after + a standalone demo. Exercises follow the same spirit.

### Part 06 (S6-D1 … S6-D10) — all resolved

S6-D1 snippet-based · S6-D2 closure ban held to 06.03.02, payoff 06.04.01 · S6-D3 first
`impl Iterator` at 07.02.01, formalized 07.06.01 · S6-D4 deref coercion reading shape,
discharged 08.02.01 · S6-D5 06.04.01 owned closure combinators and `map_err`/`with_context`
retrofits · S6-D6 iterator invalidation shown 06.01.01 and 06.05.01 · S6-D7 P4 reads stdin
or its bundled `FIXTURE` · S6-D8 `cargo test` on 06.07.01 only · S6-D9 sidebar label form ·
**S6-D10 sparse cross-references** (plain prose, no page-ID litter; frontmatter and Further
reading keep required IDs/links).

### Part 07 (S7-D1 … S7-D13) — all resolved

S7-D1 snippet-based · S7-D2 `impl Trait for Type` opened 07.02.01 · S7-D3 associated-type
split · S7-D4 generics formalized 07.01.01 · S7-D5 standard-trait contracts 07.04.01 ·
S7-D6 `&dyn` only in Part 07 · S7-D7 P5 borrowed registry · S7-D8 no `Deref` impls in
Part 07 · S7-D9 writing-time checks · S7-D10 `cargo test` on 07.11.01 only · S7-D11 GATs
and HRTBs are bounded intros · **S7-D12 `Send`/`Sync` named only** ·

**S7-D13 (author instruction, overrides `writing_rules.md` §6).** "Worked examples" means
**spread examples through the page inside the section that explains them** — never an
isolated `## Worked examples` section. Shape: numbered H2 **topic** sections (why → mental
model → topic sections carrying their own programs → engineering notes → common
misconceptions → summary + `### Self-check` → `## N. 📚 Further reading`). 10–12 numbered
H2 topic sections. The author removed the two isolated sections from 07.01.01 and 07.02.01
personally — do not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

S8-D1 snippet-based · S8-D2 `mem::drop` allowed from 08.01.01 · S8-D3 08.01.01 discharged
the owned registry and `Box<dyn Error>` · S8-D4 deref coercion opened 08.02.01 (house
policy: smart pointers coerce; domain newtypes keep explicit accessors; prefer
`as_slice()`/`as_str()` and `&*x`) · S8-D5 drop scope, order, `Copy`+`Drop` E0184,
move-out-of-`Drop` E0509, drop flags as implementation, `take`/`replace`/`swap`, RAII
guards; `Box::take` reading shape only · S8-D6 explicit `Rc::clone(&x)` house form, counts
as inspection aids, `downgrade`/`upgrade`, `Weak::new`, cycles leak safely, `make_mut`
strong-only demo, `Rc` not `Send`/`Sync`; `Rc::new_cyclic` reading shape; `Rc::map`/
`Arc::map` omitted · S8-D7 `Cell` whole-value ops, `RefCell` guards, `try_borrow` doors,
conflict panic, `Rc<RefCell<T>>`; `UnsafeCell` named never used; `refcell_try_map`
excluded · S8-D8 `Cow`, `ToOwned`, `to_mut`, `into_owned`, `from_utf8_lossy`; P4 `Entry<'a>`
upgraded to `Cow` fields with `into_owned` · S8-D9 08.07.01 list with `take`-based
push/pop, three iterators, recursive-drop overflow and iterative `Drop`; first adapted
source (Too Many Linked Lists) with register row + visible attribution · S8-D10 08.07.02
is P6: index arena, `Handle<T>`, adjacency lists, stale handles, generation counters +
free list · S8-D11 `cargo test` on 08.07.02 lesson only; its exercises file carries one
`cargo run` · **S8-D12 `Send`/`Sync` named with reasons; `Arc` named as the thread-safe
sibling; no thread examples** · S8-D13 closed list with owners · S8-D14 writing-time
checks became V8 ·

**S8-D15 (author instruction).** Glossary append rows are emitted as raw markdown inside a
fenced code block (copyable), never as a rendered table in the review note. Manifest rows
get the same treatment.

### Part 09 (S9-D1 … S9-D16) — all resolved

Resolved in `planning/structure-09.md`. S9-D1/D3/D11 were flagged; the author confirmed by
proceeding (the S6-D1/S7-D1/S8-D1 precedent).

- **S9-D1** — snippet-based continues. No `exercise/` or `solution/` folders. Capstone 1 is
  a multi-crate workspace printed entirely as inline files with a file tree.
- **S9-D2** — concept lifts: files/I/O at 09.05.01; logging at 09.03.01; serde at 09.04.01;
  clap at 09.07.01. Pages 09.01–09.04 stayed in-memory (stdout or Strings). The `fmt`
  subscriber's own stdout writing is the crate's behaviour, not our I/O code.
  `serde_json` `from_reader`/`to_writer` named until 09.05.01.
- **S9-D3** — `cargo test` is the single reminder on **09.02.01** and **09.09.01** only
  (both lesson and exercises, since doc tests / the capstone are the topic). All other
  pages: one plain `cargo run`. `cargo tree`, `audit`, `deny`, `bench`, `build --release`,
  `run --release`, `doc`, `vendor`, `run -p`, `RUST_LOG=…` appear in **reference tables
  only**, never as steps.
- **S9-D4** — used in programs: `tracing`, `tracing-subscriber`, `serde`, `serde_json`,
  `clap`, `thiserror`, `anyhow`, `rand`. Named as reading shapes: `time`, `criterion`,
  `cargo-audit`, `cargo-deny`. **`chrono` not used** (deprecated, fact 35); `jiff` named
  only as chrono's own migration target. Manifests are snippets with caret requirements on
  verified majors; never `cargo add`.
- **S9-D5** — API Guidelines **reference-only**: checklist item names cited, all prose
  original, nothing adapted. No `source_register` row.
- **S9-D6** — rustdoc scope: `///`/`//!`, Markdown, `# Examples`/`# Errors`/`# Panics`,
  hidden `#` lines, fence attributes, intra-doc links, `#[doc(hidden)]`, `cargo doc`.
  `# Safety` named; its rules deferred to 13.04.01.
- **S9-D7** — tracing: events, fields (`=`, shorthand, `?`, `%`, dotted, `field::Empty` +
  `record`), spans (`info_span!`, named `enter` guard, `in_scope`), levels, `fmt`
  subscriber, `EnvFilter` demonstrated, `#[instrument]` as a **use**. JSON output and the
  `log` bridge are reading shapes.
- **S9-D8** — serde: derives, `to_string`/`from_str`/`Value`/`json!`, attributes `rename`,
  `rename_all`, `default`, `skip_serializing_if`, `skip`; internally tagged enums;
  `serde_json::Error`. Untagged named with pitfalls; manual impls deferred.
  **Deliberately not asserted:** whether an `Option` field tolerates absence without
  `#[serde(default)]` — the house form always pairs them (see D9-06).
- **S9-D9** — I/O: `File::open`/`create`, `read_to_string`, `Read`/`Write`,
  `BufReader`/`BufWriter`, `BufRead::lines`, `Path`/`PathBuf` components,
  `OsString`/`OsStr` full, `read_dir`/`create_dir_all`, `io::Error`/`ErrorKind`,
  stdin/stdout locking. `seek`, memory-mapped files and async I/O named-and-closed.
  **House form: programs create and overwrite their own fixtures under `target/io-demo`.**
- **S9-D10** — features, `dep:` syntax, workspace inheritance and cfg gating demonstrated;
  `cargo tree`/`audit`/`deny`/`vendor` as reference tables and output shapes; MSRV and
  resolver 3 named.
- **S9-D11** — Capstone 1 = two-crate workspace `c1-core` (lib) + `c1-cli` (bin) under a
  virtual root, upgrading P4's log analyzer. P3/P5/P6 named as pattern sources only.
  **Deviation:** the printed capstone owns its entry fields as `String` rather than the
  recommended `Cow`; §4 of the page states the reason (the serialized report outlives the
  input buffer). See D9-03.
- **S9-D12** — one printed CI workflow plus a gates table. `cargo deny check` named but not
  enabled (needs a `deny.toml`). Publishing to crates.io stays a reading shape until
  14.06.01.
- **S9-D13** — both planned visuals are Mermaid + tables. No asset requests.
- **S9-D14** — writing-time verification list; unresolved items became V9 (§10.7).

**S9-D15 (author instruction, 2026-12-19) — MDX escaping.** The author hit
`MDX compile error: Unexpected character '('`. Standing convention from 09.02.01 onward:
wrap **every lifetime, generic, attribute, and any token containing `< > { }`** in
backticks in prose; show intra-doc-link, attribute and fence syntax **only inside fenced
blocks**, never inline; close every inline code span; never leave a stray single backtick.
Bare parentheses in ordinary prose are fine — the failure comes from unbacked `<` or `{`.

**S9-D16 (author correction, 2026-12-19) — chapter meta shape.** A page folder is a
**directory**, so its chapter `_meta.json` entry is:

```json
{
	"type": "dir",
	"name": "PP-CC-NN-slug",
	"label": "Plain Page Title",
	"collapsible": true,
	"collapsed": true
}
```

Never `type: "file"` for a page folder. And a chapter lists **only its own** pages. The
author corrected `ch-02-docs/_meta.json` personally after two errors of mine (wrong type,
and listing `09-01-01-api-design` under `ch-02-docs`). Do not re-emit that file.
`ch-01-api-design/_meta.json` still has the `file` form — see D9-01.

## 6. What Part 09 discharged (do not redo)

| #   | Promise                                                                                         | Discharged at |
| --- | ----------------------------------------------------------------------------------------------- | ------------- |
| 1   | Semver full treatment (05.07.01 pointer)                                                        | 09.01.01      |
| 2   | API Guidelines, naming, ergonomics, error design                                                | 09.01.01      |
| 3   | Doc comments full (02.07.01 pointer); doc tests full (05.05.01 pointer); intra-doc links        | 09.02.01      |
| 4   | Logging and tracing                                                                             | 09.03.01      |
| 5   | Serialization fundamentals                                                                      | 09.04.01      |
| 6   | `OsString`/`OsStr` and `PathBuf`/`Path` full (06.02.01 pointers); files, buffering, directories | 09.05.01      |
| 7   | Features full (05.07.01 pointer); workspaces; supply-chain security                             | 09.06.01      |
| 8   | Time, randomness, environment, clap                                                             | 09.07.01      |
| 9   | Release profiles, benchmarking, profiling intro                                                 | 09.08.01      |
| 10  | Capstone 1 — multi-crate CLI with tests, docs, CI                                               | 09.09.01      |

Glossary `(full: X)` pointers now satisfied: Semver → 09.01.01; Doc comment → 09.02.01;
Doc test → 09.02.01; OsString/OsStr and PathBuf/Path → 09.05.01; Feature (Cargo) →
09.06.01. Earlier discharges (Drop, Deref coercion, Borrowed-or-owned API, Lossy
conversion, Owned registry, Clone-on-write) remain satisfied.

## 7. Running examples — reuse, never replace

### Canonical data

- Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
  Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`. Sum after `push(12.0)` = `37.5`.
- Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
  `68 C3 A9 6C 6C 6F`. (Deliberate UTF-8 test string; the English-only rule targets stray
  non-English words, not this datum.)
- P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
  `5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
  `" reorder"` when `needs_restock`. `LOW_STOCK = 5`.
- P4 fixture: 9 lines (6 valid, 1 blank, 1 unknown level, 1 valid) → 7 entries; levels
  TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2; one
  failure at line 8.
- P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
  `DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
- P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
  `subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`:
  reachable from `a` all true; from `d` only `d`.
- **Capstone 1 fixture (new, canonical):** the nine lines printed in 09.09.01 §4 — TRACE
  auth, DEBUG cache, INFO auth, WARN disk, ERROR cache, INFO db, blank, BOGUS db, WARN
  disk. Blank line 7 is **skipped silently**; line 8 is the only failure. Text report is
  12 lines; JSON summary is `{"entries":7,"failures":1}`.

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
//     08.06.01 upgrade: Entry<'a> fields become Cow<'a, str>; into_owned -> Entry<'static>
// P5: p5-plugin-engine (lib); Named, Plugin, PluginError, StageError, Batch, Engine<'a>,
//     Scale, DropNegatives, RejectAbove; registry &'a [&'a dyn Plugin]
//     08.01.01 upgrade: Engine (no lifetime) with registry Vec<Box<dyn Stage>> + register
// P6: p6-arena (lib); Handle<T> (index + PhantomData<T>, manual Clone/Copy/PartialEq/Eq/Debug),
//     Arena<T>, Graph; Node<T> private
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`,
`Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder, `Pair<T>`,
`Slot<T>`, `Window<'a, T>`, `Handle<T>`, `Table<T>`, `Batch`, `Engine<'a>`,
`Summarize`/`Named` traits; Part 08's `Heap<T>`, `Tag`/`Stage`, `Session`, `Holder`,
`Buffer`, `Restore<'a>`, `Counter`/`Tally`/`Hits`, `SharedReadings`, `SharedLog`, `Memo`,
`Lease`, `Message<'a>`, `List<T>`/`Node<T>`/`Link<T>`/`Iter`/`IterMut`/`IntoIter`,
`GenId`/`GenSlot<T>`/`GenArena<T>`, `Graph`.

**New in Part 09 and reusable:**

- 09.01.01: `Label` (`as_str`/`into_inner`), `sku::Sku`, `total(&[f64])`,
  `byte_len(impl AsRef<str>)`, `Port` via `TryFrom<u32>`, the `ReadingError`/`ReportError`
  source-chain demo, sealed `Stage` with `private::Sealed`.
- 09.02.01: library crate **`docdemo`**; `add`, `parse_reading`, `mean`, `divide`, `Sku`
  with doc tests; `math::multiply` for intra-doc links; `visible`/`hidden_helper`.
- 09.03.01: binary package **`demo`** (transcript targets assume that name); `Entry`
  `{level, service}`, `parse_tag`, `analyze` with `#[instrument(skip(text), fields(...))]`,
  `library_work` + `with_default`, `parse_level`.
- 09.04.01: `Reading{service,value}`, `Level`, `Entry{level,service,tags,line}`,
  `Report{total_entries,failed_lines,max_level}`, `Config{service,retries,note}`,
  `External`/`Internal` tagged enums, `Summary`, `Outcome{Parsed,Failed}`.
- 09.05.01: scratch area **`target/io-demo`**; `write_readings<W: Write>`,
  `total<R: BufRead>`, `parse_entry`, `growth_events`.
- 09.06.01: package `feature-demo` (feature `serde`), workspace `dep-workspace`
  (`dep-core` + `dep-cli`), the hypothetical `widget` crate for unification tables.
- 09.07.01: `Args{name,count}`, `Cli`/`Command{Analyze,Report}`, the `--path` analyzer CLI.
- 09.08.01: `work(n)`, `measure<F: FnMut>`, `growth_events(n, reserved)`, package
  `bench-demo` with `harness = false`, borrowed-field `Entry<'a>` analyzer.
- **09.09.01 Capstone 1 workspace `c1-log-tool`:** root virtual manifest (resolver 3,
  `workspace.package` version/edition/rust-version, `workspace.dependencies`),
  `rust-toolchain.toml` (channel 1.100.1, components rustfmt/clippy),
  `c1-core` (`Level`, `Entry`, `ParseError{EmptyLine,Shape,UnknownLevel}`, `parse_entry`,
  `Failure`, `Report`, `Summary`, `FIXTURE`, `level_counts`, `service_counts`,
  `render_text`, `summary`, `render_json`; feature `serde = ["dep:serde","dep:serde_json"]`,
  `default = ["serde"]`; `#[tracing::instrument(skip(text))]` on `Report::analyze`),
  `c1-cli` (`Args{path,json}`, `EnvFilter::try_from_default_env` falling back to `info`,
  `.with_writer(std::io::stderr)`, `Box<dyn Error>` seam, three `try_parse_from` tests),
  `c1-core/tests/report.rs` (2 tests), `.github/workflows/ci.yml`.
  Ex 8 adds `Report::filter_min_level` and `--min-level`.

**Reconciliation flag (extends D7-05/D8-06):** every Part-08 and Part-09 type above was
defined self-contained from documented behaviour, not quoted from the repo. Reconcile
against the author's carried definitions.

**Not carried into P3 (deliberate):** `Damaged(u32)` / `Event::Damage` /
`"damaged is final"`; `Store::counts`; `Script`/`run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                   | Owner / status                                                            |
| --- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | empty input                                                                                              | `ReadingError::Empty`; preserved through Part 09                          |
| 2   | not a number                                                                                             | `ReadingError::NotANumber`; preserved through Part 09                     |
| 3   | could not read a value                                                                                   | retired at 05.02.01; old/new table shown                                  |
| 4   | no readings                                                                                              | `ReportError::NoReadings`; reused by `PluginError::NoReadings`            |
| 5   | sku is blank                                                                                             | `InventoryError::BlankSku` / `SkuError::Blank`; reused 09.01.01, 09.02.01 |
| 6   | unknown sku                                                                                              | `InventoryError::UnknownSku`                                              |
| 7   | nothing to reserve                                                                                       | `InventoryError::NothingToReserve`                                        |
| 8   | restock must be positive                                                                                 | `InventoryError::RestockMustBePositive`                                   |
| 9   | restock overflows the count                                                                              | `InventoryError::RestockOverflows`                                        |
| 10  | sold is final                                                                                            | `InventoryError::SoldIsFinal`                                             |
| 11  | transition not allowed                                                                                   | `InventoryError::TransitionNotAllowed`                                    |
| 12  | damaged is final                                                                                         | not migrated                                                              |
| 13  | privileged port                                                                                          | `PortError::PrivilegedPort`; reused 09.01.01                              |
| 14  | out of range                                                                                             | `PortError::OutOfRange`; reused by `PluginError::OutOfRange`, 09.01.01    |
| 15  | need exactly three readings                                                                              | Part 05                                                                   |
| 16  | unknown command, not a count, expected: `<command> <sku> [count]`                                        | P3 `CommandError`                                                         |
| 17  | duplicate sku                                                                                            | Part 05; reused unchanged in Part 06                                      |
| 18  | negative reading, not finite                                                                             | Part 05/06 pipelines; `not finite` reused by `PluginError::NotFinite`     |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                     | P4 `ParseError`; reused 09.05.01, 09.09.01                                |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                               | `Summarize` for `Stock`; `Display` for `Stock`                            |
| 21  | stage {name}: {cause}                                                                                    | `StageError`                                                              |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                               | `Plugin::banner` default method                                           |
| 23  | {name}: {summary}                                                                                        | `Summarize::headline`                                                     |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`         | asserted as whole text in 07.11.01                                        |
| 25  | [scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57                             | 08.01.01 owned-registry demo                                              |
| 26  | drop {name} / dropping {name} / session end / holder end / buffer closed / reclaim {name} / {label}: {n} | Part 08 guard and destructor traces                                       |
| 27  | already borrowed: BorrowMutError                                                                         | 08.05.01 conflict panic — paraphrased and flagged                         |
| 28  | child sees parent {bool} / parent strong {n} / root strong {n}                                           | 08.04.01 / 08.05.01 / 08.07.02 traces                                     |
| 29  | bad reading                                                                                              | 09.01.01 source-chain demo wrapper wording (new surface, flagged in page) |
| 30  | blank host                                                                                               | 09.01.01 Ex 8 `ConfigError::BlankHost` (demo wording)                     |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                      | 09.09.01 `Report::render_text` — the deterministic report contract        |

## 9. Facts already stated — do not contradict

### Parts 01–06 (condensed)

Two failure channels: `Result`/`Option` normal, panic emergency; the axis is
recoverability. `panic!` diverges, prints to stderr, unwinds the thread. `unwrap`/`expect`
consume and panic; `Result`'s versions require `E: Debug`. `?` yields or returns; `Result`
errors convert via `From::from`; `Option` has nothing to convert. `main` may return
`Result<(), E>` when `E: Debug`. An error enum's variants are the API; `Display` user,
`Debug` developer; `std::error::Error` requires both and defaults every method. `#[from]`
generates `From` + `source()`; `#[source]` only the override. Features are additive and
unify. Privacy is module-based; struct fields private by default; enum variants inherit
visibility. A package holds at most one library and any number of binaries; integration
tests link a library. Tests are independent and parallel; `cargo test` does not run `main`.
`debug_assert!` is compiled out when debug assertions are off; `dbg!` is not. A backtrace
is a stack snapshot.

`Vec` guarantees: contiguous heap buffer, no small-buffer optimization, `new()` does not
allocate, `push`/`insert` never reallocate below capacity and always do at
`len == capacity`, amortized O(1) push, never shrinks on its own; growth factor, header
field order and element drop order are not guaranteed. `String`/`&str` are always valid
UTF-8; `len` counts bytes; slicing is boundary-checked. `HashMap`/`HashSet` promise no
iteration order; `BTreeMap`/`BTreeSet` iterate in key order; `BinaryHeap` iteration is
unordered; `VecDeque` is a ring buffer. Closures capture the places they use; `move`
changes ownership, not the `Fn` family; non-capturing closures coerce to `fn`. `Iterator`
has one required method `next`; `for` desugars through `IntoIterator`; adaptors are lazy;
permanent exhaustion is not a trait promise. `sort` is stable; `sort_unstable` in place;
derived `Ord` compares in declaration order; `binary_search` on unsorted input is
unspecified; `dedup` removes consecutive only.

### Part 07 additions

Monomorphization is rustc's strategy, not a language guarantee; the guarantee is static
per-type checking. A generic body is checked once against its signature; bounds are
assumed in the body and proved at each call site; adding a bound to a public generic is
breaking. Inherent methods before trait methods; trait methods need the trait in scope.
Coherence: at most one impl per trait per type; orphan rule; no specialization on stable.
Derives add matching bounds on generic parameters. Trait ladder: `Copy: Clone`;
`Eq: PartialEq`; `Ord: Eq + PartialOrd`; `Error: Debug + Display`. `f64` is `PartialEq`/
`PartialOrd`/`Hash`/`Copy`/`Default` — not `Eq`, not `Ord`; sort floats with `total_cmp`.
`Hash`/`Eq` agreement is one-directional. `Display` is never derivable; never implement
`ToString`. `From` → `Into` blanket; `TryFrom` → `TryInto` blanket; `From` → `TryFrom`
with `Error = Infallible`. `AsRef` cheap explicit view, no reflexive impl; `Borrow` adds
`Hash`/`Eq`/`Ord` agreement, reflexive impl exists. Associated types are outputs;
parameters are inputs. Associated consts and GATs make a trait not dyn compatible.
`where Self: Sized` is the escape hatch. Trait objects are DSTs behind a fat pointer;
vtable layout is an implementation detail. Supertraits require both impls. Blanket impls
exclude overlapping concrete impls. Marker traits carry no methods; **auto traits are
derived structurally; manual impls are `unsafe`**. Every generic parameter has an implicit
`Sized` bound; `?Sized` opts out. Single-field tuple struct adds no tag;
`repr(transparent)` makes layout equivalence a guarantee; a type alias introduces no new
type. ZSTs occupy no storage; `PhantomData` is zero-sized and affects variance, dropck and
auto traits. `!` is stable in general position, uninhabited, coerces to any type;
`Infallible` is an alias. HRTB: `for<'a>` late-binds; `Fn(&str)` elides to
`for<'a> Fn(&'a str)`; `'a: 'b` region covers; `T: 'a` holds no shorter borrows.

### Part 08 additions

`Box<T>` uniquely owns one heap allocation; moving a box copies the pointer, the heap
address is unchanged. `*b` names a place; move-out-of-deref is a `Box`-only compiler
special case (a user `Deref` type gets E0507). Recursive types need indirection (E0072).
`Box<dyn Trait>` owns trait objects. `Box<dyn Error>` is the std application error seam.
`Box::leak` yields an unbounded-lifetime reference; leaking is safe and wasteful, never UB.

`Deref` is the pointer protocol; three mechanisms consult it (the `*` operator, coercion
sites, the method-candidate ladder). `DerefMut: Deref`. Array-to-slice is **unsizing**,
not deref coercion. Nearer deref levels win; inherent before trait. Implement `Deref`
only for pointer-like types.

Destructors are two phases. Locals reverse declaration; struct and active-variant fields
declaration order; tuples, arrays and owned slices first-to-last; parameters last, reverse
order; closure captures and `Vec` element order unspecified. `Copy` + `Drop` is E0184;
moving a field out of a `Drop` type is E0509; explicit `.drop()` calls are E0040.
`drop(x)` is `std::mem::drop`. `let _ = guard` drops at statement end; `let _guard` lives
to scope end. `take`/`replace`/`swap` move out from behind `&mut`. **RAII guards restore
state on every scope exit including unwinding, but not on non-unwinding termination.**
Soundness must never depend on a destructor running.

`Rc::clone` bumps a count, never clones `T`. Value drops at strong zero; the allocation
frees at weak zero. `Weak::upgrade` returns `Option<Rc<T>>`; `Weak::new` is a dangling
observer. Counts are inspection aids — branch on `get_mut`/`make_mut`, not on a count.
`Rc` cycles leak safely. Own downward with `Rc`, point upward with `Weak`.
**`Rc`/`RefCell`/`Cell` are never `Sync`; `Send` when `T` is.**

Interior mutability enforces the same aliasing rule at a different time. `Cell` never
lends references. `RefCell` lends `Ref`/`RefMut` guards; conflict panics or returns `Err`
through the `try` doors. A borrow ends at guard drop, not at last use. `Rc<RefCell<T>>`
gives shared ownership plus shared mutation.

`Cow<'a, B>` is `Borrowed(&'a B)` or `Owned(B::Owned)`; `to_mut` clones if borrowed;
`into_owned` severs the lifetime. `String::from_utf8_lossy` borrows valid UTF-8 and owns
the repair, three bytes per maximal invalid subpart.

`Option<Box<Node<T>>>` is the list link that works; `take` unlinks. Default drop glue
recurses one frame per node — a stack hazard, not UB. An iterative `Drop` gives O(n) time,
O(1) stack. An arena owns every node; edges are indices; cycles are data, not leaks;
traversal needs a visited set. Handles are `Copy` and survive growth; references from
`get` do not. A stale in-range index is memory-safe and silently wrong; generation
counters plus a free list restore an honest `None`. `Handle<T>`'s trait impls are
hand-written so no bound lands on `T`.

### Part 09 additions (new — do not contradict)

**API design.** An API's promises split into compiler-checked and documentation-checked.
`as_` free borrowed, `to_` expensive, `into_` consuming; getters drop `get_`; `iter`/
`iter_mut`/`into_iter` and `Iter`/`IterMut`/`IntoIter`; error types use verb-object-error
word order. The orphan rule makes eager common-trait implementation an obligation;
`Debug` on every public type. Implement `From`/`TryFrom`, never `Into`/`TryInto`.
Newtypes with private fields and validating constructors; enums instead of `bool` flags.
Borrowed-view parameters (`&[T]`, `&str`, `impl AsRef<str>`). Error types implement
`Error` + `Send` + `Sync`; `Display` lowercase without trailing punctuation; `()` is never
an error type. Libraries expose typed enums, applications erase at one seam. Semver:
removing items, adding variants, tightening bounds are major; adding items and loosening
bounds are minor; defaulted trait methods and MSRV bumps are possibly-breaking.
`#[non_exhaustive]`, private fields, sealed traits and unduplicated derived bounds keep
room to change; adding `#[non_exhaustive]` later is itself breaking.

**rustdoc.** `///` documents the following item, `//!` the enclosing one. `cargo doc`
renders, `cargo test` runs the examples — separate jobs. A doc test is a separate crate
seeing only the public API, and runs for library targets. Hidden `#` lines execute but are
not rendered; a hidden `# Ok::<(), E>(())` tail lets examples use `?`. Fence attributes:
none = compiles and runs; `compile_fail` passes on a compile error; `should_panic` on a
runtime panic; `no_run` on a successful compile; `ignore` skips entirely. Intra-doc links
resolve Rust paths and warn when broken; disambiguators `fn@`, `struct@`, `enum@`, `mod@`.
`#[doc(hidden)]` suppresses rendering, not visibility.

**tracing.** Events are moments, spans are periods, subscribers collect. **With no
subscriber installed nothing is recorded.** Fields: `name = value`, shorthand, `?` for
`Debug`, `%` for `Display`, dotted names, `field::Empty` + `record(&value)`; the format
string becomes a field named `message`. `enter()` returns an RAII guard that must be bound
to a name; `in_scope` returns the closure's value. `#[instrument]` creates a span per call
recording arguments with `Debug`; `skip`/`skip_all`/`fields`/`level`/`name`. Max level is
one ceiling; `EnvFilter` directives are comma-separated with per-target overrides.
**Libraries instrument; applications install the subscriber.** `with_default` is
thread-local and scoped. Formatting (timestamp, padding, span joining, colour) is the
subscriber's choice, not a contract.

**serde.** Three roles: data structure, format, the trait pair; no runtime reflection.
`to_string` borrows, `from_str` needs the target type; both return `Result` whose error
implements `std::error::Error`. Structs → objects, unit variants → strings, `Some` → the
value, `None` → `null`, sequences → arrays. **Non-finite floats become `null` and do not
round-trip.** `rename`/`rename_all` change the key in both directions; `default` governs
absence on input; `skip_serializing_if` governs omission on output — pair them. Unknown
keys are ignored unless `deny_unknown_fields`. Tagging: external (default), internal
(`tag`), adjacent (`tag` + `content`), untagged (declaration-order matching, poor errors).
`Value` indexing yields `&Value`, `Null` for absent keys; `as_*` return `Option`; `json!`
is untyped; map key order is an implementation choice. Errors divide into syntax, data and
truncated input, and name the field or type at fault.

**I/O.** Four layers: path, handle, byte stream, buffered text. `PathBuf::join` replaces
the whole path when the argument is absolute. `OsStr` may not be UTF-8;
`to_string_lossy` returns a `Cow`, `to_str` an `Option`. `fs::write` creates or truncates;
`read_to_string` requires valid UTF-8 and fails with `InvalidData` otherwise; `fs::read`
returns bytes. `Read`/`Write` are taken by value; `&mut R`/`&mut W` impls exist.
`BufReader` reads ahead; `BufWriter` batches, `flush` returns `Result`, drop flushes
best-effort. `BufRead::lines` yields owned newline-stripped `String`s as `io::Result`.
`create_dir_all` is idempotent; `read_dir` order is unspecified. `ErrorKind` is coarse and
non-exhaustive. `StdoutLock` implements `Write`, `StdinLock` implements `BufRead`; locks
are RAII guards, not durability or cross-process atomicity.

**Cargo.** Manifest = ranges, lockfile = exact resolution, feature graph = enabled code.
Features are additive; negative feature names are wrong. An optional dependency creates
an implicit feature unless `dep:` suppresses it. Unification enables the union — one
member cannot disable what another enables. Resolver 3 is MSRV-aware. Profile tables
apply only from the workspace root. A workspace shares one lockfile and one target
directory; inheritance shares fields and dependency declarations, not code. Applications
commit the lockfile and use `--locked` in CI. `cargo audit` checks the lockfile against
the advisory database; `cargo deny` checks policy (advisories, licenses, bans, sources).
Vendoring supports offline builds and does not replace auditing. `chrono` is deprecated.

**Everyday crates.** `Duration` is a span with checked arithmetic; `Instant` is monotonic;
`SystemTime` is the wall clock and can move backwards, so `duration_since` returns
`Result`. Civil time needs a maintained crate. `rand::random_range` samples a range;
degenerate ranges are the reproducible check; an empty range panics. `args`/`var` yield
`String` and panic on invalid UTF-8; `args_os`/`var_os` yield `OsString`. Environment
mutation is `unsafe` in edition 2024. `clap` derive declares the grammar; `parse` is for
`main`, `try_parse_from` returns `Result` for tests; subcommand names come from enum
variants; a `PathBuf` field is parsed as a path.

**Performance.** Dev and release differ in optimization and in two behavioural switches
(overflow checks, debug assertions). The optimizer may delete unobserved work;
`black_box` keeps inputs opaque and results required, and is a hint, not a fence. An
honest harness builds fixtures outside the timer, warms up, repeats, and reports min and
median. `with_capacity(n)` plus `n` pushes performs **zero reallocations — a guarantee**;
the growing build's event count is an implementation detail. `#[bench]` is nightly-only;
on stable use `harness = false` with your own `main`, an `Instant` harness, or Criterion.
Sampling profilers perturb least; keep `debug = true` in a profiled release build.
`panic = "abort"` removes unwinding, so RAII guards do not run on panic.

**Capstone 1.** The core computes; the CLI orchestrates; the dependency direction is
one-way. The core's `serde` feature is additive and default-on. Blank lines are skipped;
malformed non-blank lines are reported with 1-based line numbers. The text report is
deterministic (levels in severity order, services sorted); the JSON summary is an
additional surface. Four test layers: core unit, core integration, core doc, CLI parse.
CI gates: fmt, clippy, test, doc, audit; deny named pending a policy file.

## 10. Verification debt

**Nothing in Parts 03–09 was compiled.** Compiler, Clippy, libtest and panic output shown
in pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not.
Never invent an error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried
forward. Author action: paste it here when available. Known shape: several
compiler-behaviour claims plus hand-derived numeric output.

### 10.2 Part 04 — V4 (still open)

V4-01 `Option<f64>`/`Result<f64,&str>` are `Copy` · V4-02 range exhaustiveness with
associated-const endpoints · V4-03 floats rejected in patterns · V4-04
`unreachable_patterns` is a warning · V4-05 default binding modes under `match self` ·
V4-06 `if let` temporaries dropped before `else` (2024) · V4-07 `irrefutable_let_patterns`
level · V4-08 `derive(Default)` bypasses a validating constructor · V4-09 newtype adds no
tag · V4-10 `for item in &mut self.items` yields `&mut Item` · V4-11 `assert_eq!` bounds ·
V4-12 `Option<&str>` niche.

### 10.3 Part 05 — V5 (still open)

V5-01…03 panic transcript shape, column at method-name start, exit status "commonly 101" ·
V5-04 `Result::unwrap/expect` need `E: Debug` · V5-05…07 reflexive `From`, `Termination`,
`Try`/`FromResidual` nightly · V5-08…11 `Error` supertraits, `source()` signature, `write!`
returns `fmt::Result`, `to_string()` blanket · V5-12 `ParseFloatError`/`ParseIntError`
Debug and Display text · V5-13…14 thiserror attribute→impl mapping, anyhow `chain()` order ·
V5-15…20 libtest behaviours, `assert_eq!` wording, `should_panic` substring, `expect_err`
bound · V5-21…23 doc tests library-only, names embed line numbers, crate-name
normalisation · V5-24…29 privacy rules, `#[cfg(test)]`, file resolution, `pub use`,
duplicate `mod` · V5-30…34 version requirements, `default-run`, resolver 3, `dep:` syntax,
lockfile practice · V5-35…42 `dbg!` format, `#[track_caller]`, eight panic wordings,
`RUST_BACKTRACE` filtering, `debug_assert!` gating, `clippy::dbg_macro`, debugger wrappers.

### 10.4 Part 06 — V6 (still open)

V6-01 capacity trace 0→4→8→16 · V6-02 E0502 wording · V6-03 index panic wording · V6-04
`String` as `Vec<u8>` wrapper · V6-05 boundary checks · V6-06 case-mapping length changes ·
V6-07 OsString/Path output · V6-08 `HashMap::new()` no allocation · V6-09 map/set Debug ·
V6-10 BTree ordering · V6-11 VecDeque slices · V6-12 BinaryHeap costs · V6-13 capture
modes · V6-14 closure→fn coercion · V6-15…17 combinator parameter types,
`map_err(Constructor)`, `with_context` laziness · V6-18…24 Iterator declaration,
`#[must_use]`, `FusedIterator`, zip/filter types, collect short-circuit, zero-cost model ·
V6-25…29 sort scratch, call counts, `binary_search` duplicates, windows/chunks panics ·
V6-30 `thiserror = "2"` (now verified: 2.0.21) · V6-31 doc-test `Ok::<(), E>(())` tail
convention · V6-32 BTreeMap `Index`, elision, `read_to_string` on Stdin · V6-33 P4 test
counts 7/3/2 = 12.

### 10.5 Part 07 — V7 (still open)

V7-01 monomorphization cost split · V7-02 `Vec<T, A = Global>` (verified) · V7-03…05
resolution order, orphanck wording, `Fn` receiver table · V7-06…09 `use<>` capture cases,
APIT turbofish, two-hidden-types rejection · V7-10…11 `f64: Hash` not `Eq`, derived `Ord`
field order · V7-12…15 `AsRef`/`Borrow` reflexivity, `String` Hash forwarding, `TryFrom`
blanket conflict, `ParseIntError` kinds · V7-16…18 GAT `where Self: 'a`, associated-const
resolution, `IntoIterator` linking bound · V7-19…21 `&mut dyn Iterator`,
`where Self: Sized` default method, fat-pointer widths · V7-22…23 supertrait reachability,
`size_of_val` · V7-24…27 `Result<f64, !>`, `Celsius::try_from` via blanket, ZST sizes,
manual `Clone`/`Copy` for `Handle<T>` · V7-28…30 `Fn` elision regions, `where 'a: 'b`,
`Window::first` · V7-31…33 unsize coercion at `Engine::new`, well-formedness, P5 test
counts 4/3/1 = 8.

### 10.6 Part 08 — V8 (still open)

V8-01 Deref-move in `let … else` · V8-02 `addr_of!` print/compare; address equality across
moves · V8-03 size observations, `Message` 8200 → `SmallMessage` 16 · V8-04 `Box::leak`
exact signature · V8-05 `into_boxed_str`/`into_boxed_slice` shrink wording · V8-06 blanket
`From` bound set for `Box<dyn Error>` · V8-07 E0072 wording · V8-08 E0507 for `Heap`
move-out; return-site coercion · V8-09 ladder order `Vec::len` before slice `len` ·
V8-10 `Head::new(&[])` inference; deref_mut borrow sequencing · V8-11 E0040/E0184/E0509
wording · V8-12 `unused_assignments` for a conditionally initialized guard · V8-13 Clippy
no-destructor-drop warning name · V8-14 `Box::take` semantics (named only) · V8-15
`weak_count` shared-weak +1 · V8-16 `make_mut` with live `Weak` (not asserted) · V8-17
`get_mut` no-weak, `try_unwrap` strong-only · V8-18 `Rc::from(&str)`; `&**handle == *label` ·
V8-19 E0596-family rejection for `Rc` · V8-20 `BorrowMutError` panic wording · V8-21
`Cell::get` `Copy` rejection; `Ref` Debug forwarding · V8-22 guard-drop timing in
`if let Ok(mut edit)` · V8-23 Weak-fixed drop order; `Vec`-element-order caveat · V8-24
`Cow` Display/Debug forwarding; Clone staying Borrowed · V8-25 `ToOwned` blanket;
E0515/E0506 wording · V8-26 `str::replace` through Deref; `split_once`; `is_lowercase` ·
V8-27 U+FFFD under `{:?}`; `[0xFF, 0xFE]` → two replacements · V8-28 partial moves out of
`Box`; `IterMut` field-split reborrow · V8-29 `while let Some(node) = cursor`;
`as_deref`/`as_deref_mut` · V8-30 stack-overflow transcript non-guarantee · V8-31 manual
trait impls for `Handle<T>` · V8-32 `PhantomData` dropck with `Arena<&str>` · V8-33 E0502
on get-across-add; doc-test crate name `p6_arena`.

### 10.7 Part 09 — V9 (new, all open)

| ID    | Claim                                                                                                                                                                                                                                                                                                                                                                                                                                           | Page     |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V9-01 | `as_`/`to_`/`into_` cost semantics; C-GETTER; sealed-trait program prints `scale`; `Port::try_from` outputs; source-chain `bad reading` / `caused by: not a number`; E0308-family `&String` over-narrow wording                                                                                                                                                                                                                                 | 09.01.01 |
| V9-02 | Doc tests see only the public API and run for library targets; hidden `# Ok::<(), E>(())` wrapper mechanism; fence-attribute pass conditions; disambiguators `fn@`/`struct@`/`enum@`/`mod@`; broken-link lint name and flag **not asserted**; deep rustdoc chapter URLs **not cited**                                                                                                                                                           | 09.02.01 |
| V9-03 | Builder names `without_time`, `with_max_level`, `with_env_filter`, `finish`, `init`; `EnvFilter::new`/`from_default_env` and directive precedence; `fmt::init()` reading `RUST_LOG`; `span.record` taking the value by reference; `#[instrument]` `skip`/`fields`/`level`/`name`; `compact`/`pretty`/`with_ansi`/`with_target`/`json`/`with_writer`; transcript layout (level padding, span joining, field rendering)                           | 09.03.01 |
| V9-04 | Attribute names and semantics `rename`, `rename_all` values, `default`, `skip_serializing_if` predicate signature, `skip`, `deny_unknown_fields`, `tag`, `content`, `untagged`; `to_string_pretty`; `Error::line`/`column`/`classify`; non-finite floats → `null`; serde_json default map ordering and `preserve_order`; `Cow` deserializing to owned; borrowed-field bounds. **Option-without-`default` deliberately not asserted**            | 09.04.01 |
| V9-05 | `BufRead::lines` newline stripping and final-line behaviour; `read_to_string` → `InvalidData`; `ErrorKind` Debug names and non-exhaustiveness; `PathBuf::join` absolute replacement; `read_dir` unspecified order; `BufWriter` flush/drop and `with_capacity` visibility; `StdoutLock`/`StdinLock` contracts; `File::create` truncation; std doc URLs not re-verified                                                                           | 09.05.01 |
| V9-06 | Explicit feature named `serde` with `dep:serde`; `cfg_attr` derive gating; workspace inheritance dotted syntax; `resolver = "3"`; `cargo tree -e features`/`-d`, `cargo update -p`, `--locked`, `--offline`, `cargo vendor`, `cargo run -p`; default-feature unification details                                                                                                                                                                | 09.06.01 |
| V9-07 | `Duration::checked_add` overflow at `u64::MAX` seconds; `Instant::elapsed` advancing across the loop; `SystemTime::duration_since(UNIX_EPOCH)`; rand default features enabling the thread-local free functions; empty-range panic; clap `default_value_t`/`short`/`long`/`command`/`subcommand`; `try_parse_from` argv shape; subcommand name derivation; `PathBuf` value parser; edition-2024 `unsafe` env-mutation doors; `PATH` presence     | 09.07.01 |
| V9-08 | `opt-level`/`lto`/`codegen-units`/`strip`/`debug` accepted values and defaults; profiles ignored in non-root members; `panic = "abort"` ignored for test builds; `cfg!(debug_assertions)`; `black_box` semantics; `Duration` ordering and `as_nanos`/`as_millis`; Cargo profiles-reference and `std::time`/`std::hint` URLs not re-verified                                                                                                     | 09.08.01 |
| V9-09 | `cfg_attr` derive with fully qualified `serde::Serialize`/`Deserialize` paths; optional `serde` feature with `dep:` and default-on; `#[tracing::instrument]` on an associated function; `EnvFilter::try_from_default_env` fallback; `.with_writer(std::io::stderr)`; CI action versions and `rustup toolchain install` flags; `cargo clippy --workspace --all-targets`; `cargo doc --workspace --no-deps`; `cargo install cargo-audit --locked` | 09.09.01 |

### 10.8 Numeric spot-checks — Parts 04–08 (carried, hand-derived)

Part 04: 04.01.01 §5 `true 21.5` / `false -999` / `21.5`; §7 `"héllo"` len 6; Ex 2 36.6 °C →
97.88 → 97.9. 04.01.02 Sensor 21.500 / Report 21.50. 04.02.01 write 6 bytes; circle 3.14
6.28, rect 12.00 14.00. 04.03.01 21.5 / -999 / not a number; 25.5/3 = 8.5. 04.04.01
7/42/500. 04.04.02 cursor total 25.5. 04.05.01 97.9; 7→44.6, 21.5→70.7, −3→26.6; 80,1023
rejected. 04.06.01 totals 5→12; (5,0,1)→(2,3,1). All `checked_add(u32::MAX, 1)` → `None`.

Part 05: 05.01.01 panic at `12:37`; Ex 2 `13:41`. 05.02.01 8.5,
`Error: BadReading(NotANumber)`. 05.04.01 2-test/9-test summaries,
`left: Ok(Available(12))`. 05.05.01 A 2/2/1, B +5 doc, C +1 integration. 05.06.01 seven
lines, 3 tests. 05.06.02 8.5, 3 unit + 2 integration. 05.07.01 A-1, 1 unit. 05.08.01 panic
14:29. 05.09.01 nine-row session, totals 5→12, 7 + 2 + 3 + 2 = 14 tests.

Part 06: 06.01.01 capacity 0,4,4,4,4,8,8,8,8,16; Store total 5 / found B-2 / total 9 /
items 5; totals 25.5 ×3; `[14.0, 43.0, -6.0]`. 06.02.01 6/5 → 13/12; boundaries
0,1,3,4,5. 06.03.01 tally 9/Some(3)/Some(1)/None/11. 06.04.01 eager 1 / lazy 0. 06.05.02
sum 37, product -5292. 06.06.01 Ok(2)/Err(4)/Err(0); partition 1 4; means 14.25/9.25/4.5.
06.07.01 7 entries, 5 levels, 4 services, `line 8: unknown level`; 12 tests.

Part 07: 07.01.01 A `7/3`; C `[14.0, 43.0, -6.0]`; Window 3. 07.03.01 E 28/10/2; F 51.
07.04.01 G `0 0 / 0 / "" / 0`. 07.05.01 Fahrenheit(70.7) ×2, (44.6), (26.6). 07.06.01 D
`false true / 1024 65535 / 65535`; F 25.5. 07.07.01 E 25.5/51; F thin 8 / fat 16 / words 2.
07.08.01 F 8/8/5/24. 07.09.01 C six size lines; D `0 1` / `4 4`. 07.10.01 C 5. 07.11.01 C
stages 2 / `[14.0, 43.0]`; report five lines; 8 tests (4/3/1).

Part 08: see the per-page table in `PROJECT-STATE-09.md` §10.8 if needed; the load-bearing
values are A `7/7/21.5/22.5`, C `25.5/25.5/true`, F count 2 / total 57, H
`true/true/true/8200 16`; 08.02.01 A `3/[7.0,21.5,-3.0]/25.5`; 08.03.01 drop traces (7, 6,
2, 6, 5, 3, 7, 2 lines); 08.04.01 counts 1/2/3 and cycle 2,2→1,2→1,1; 08.05.01 hits 3/4,
`37.5`, memo `12586269025` / computes 49; 08.06.01 lossy len 6, upper len 6; 08.07.01
built 100000 / dropped; 08.07.02 P6 summary 3/2/1, Ex 7 `Some(2)/None/Some(0)`.

### 10.9 Numeric spot-checks — Part 09 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                   |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 09.01.01 | A `A-1` ×3; B `ok A-1` / `err sku is blank`; C `25.5` ×3; D `6` ×3; E `Err("privileged port")` / `Err("out of range")` / `Ok(Port(8080))`; F `bad reading` / `caused by: not a number`; sealed `scale`; Ex 2 `A-1` ×2; Ex 3 as B; Ex 5 `hello`; Ex 6 `25.5` / `28.5`; Ex 7 four lines ending `privileged port`; Ex 8 `host example.com` / `Err(BlankHost)`                    |
| 09.02.01 | doc-test counts A 1, B 1, C 1, D 3, E 1, F 0, G 2; Ex 2 one; Ex 3 `Some(7)`; Ex 5 one; Ex 6 one; Ex 7 two; Ex 8 four                                                                                                                                                                                                                                                          |
| 09.03.01 | A 3 lines; B 4; C 3 then 2; D 3; E 2; F 1; G 6; Ex 2 three; Ex 3 three; Ex 5 one; Ex 6 one; Ex 7 three; Ex 8 six                                                                                                                                                                                                                                                              |
| 09.04.01 | A 2 lines; B 3 ending `null`; C 2; D 3; E 4; F 5 (json! key order flagged); G 3 failures; H 4; Ex 2 two; Ex 3 three; Ex 5 `Config { service: "auth", retries: 0 }`; Ex 6 two; Ex 7 three; Ex 8 two                                                                                                                                                                            |
| 09.05.01 | A 4 lines; B 4 ending 14; C `25.5`; D 3 readings; E `["a.txt", "b.txt"]`; F 3 lines; G `NotFound` / `InvalidData`; H 6 lines; Ex 2 four ending 14; Ex 3 three; Ex 4 `before 0` / `after 14`; Ex 5 `bytes 2` / `chars 2`; Ex 6 sorted three; Ex 7 six; Ex 8 two                                                                                                                |
| 09.06.01 | A default `entries 7`; A with serde `entries 7` + `{"entries":7}`; B `25.5`; Ex 2 `LOUD` / `quiet`                                                                                                                                                                                                                                                                            |
| 09.07.01 | A `1 500` / `3000` / `None`; B `499500` / `true`; C `true`; rand `true` / `7` / `true`; env five booleans; clap `Hello world!`; try-parse `Ok(3)` / `true`; subcommand `no subcommand`; H `entries 2` / `failures 1`; Ex 2 three; Ex 3 `0 7 true`; Ex 5 `Hello world!` / `no name supplied`; Ex 6 `absent`; Ex 7 `tick` / `Ok(3)`; Ex 8 three                                 |
| 09.08.01 | A dev `true`/`4`/`None`, release `false`/`4`/`None`; overflow dev panic, release `4`; B checksum `19999900000`; C `25.5` / `true`; D `true` / `true`; E `runs 1000` / `total 25.5`; F `entries 2` / `failures 2` / `first INFO auth`; Ex 3 checksum `4999950000`; Ex 6 `25.5` / `true`; Ex 7 three ending `reallocations 0`; Ex 8 `entries 90000` / `failures 10000` / `true` |
| 09.09.01 | fixture 7 entries / 1 failure at line 8; levels TRACE 1 / DEBUG 1 / INFO 2 / WARN 2 / ERROR 1; services auth 2 / cache 2 / db 1 / disk 2; text report 12 lines; JSON `{"entries":7,"failures":1}`; Ex 8 filtered WARN count 3; test counts core unit 3 (4 after Ex 3, 5 after Ex 8), integration 2, doc 1, CLI parse 3                                                        |

All nanosecond/millisecond figures and all `tracing`/`fmt` transcript layouts in Part 09
are **illustrative observations**, explicitly labelled in the pages.

## 11. Glossary

`GLOSSARY.md` is extended per page; emit append-only rows inside a fenced markdown block
(S8-D15), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` now ends at `Cross-arena handle confusion`
(08.07.02) — **Part 08's 63 rows are merged**. The gap flagged in `PROJECT-STATE-09.md`
§11 is closed. **Part 09's 88 rows are NOT merged.** Append only genuinely new Part 10
terms; do not re-emit Part 09 rows blindly.

### Part 09 rows emitted, by page (term names only, for the author's merge)

| Page     | Rows | Terms                                                                                                                                                                                                  |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 09.01.01 | 7    | API surface; Breaking change; #[non_exhaustive]; Sealed trait; Conversion naming convention; Common-trait eagerness; Panic contract                                                                    |
| 09.02.01 | 5    | Intra-doc link; Crate-level documentation; #[doc(hidden)]; Broken-link warning; Disambiguator (intra-doc)                                                                                              |
| 09.03.01 | 10   | Event (tracing); Span (tracing); Subscriber; Field (tracing); Target (tracing); Level (tracing); Span guard; EnvFilter; Instrumentation; Scoped subscriber                                             |
| 09.04.01 | 11   | Serialization; Deserialization; Data model (serde); Format crate; Round trip; Wire key; Field attribute direction; Enum tagging; Untagged enum; Value (serde_json); Syntax vs data error               |
| 09.05.01 | 12   | File handle; Read (trait); Write (trait); BufReader; BufWriter; BufRead; Path component; ErrorKind; Standard stream lock; Whole-file convenience; Streaming I/O; Flush contract                        |
| 09.06.01 | 10   | dep: syntax; Implicit feature; Explicit feature; Additive feature; Feature graph; Lockfile policy; Advisory database; cargo-deny policy; Vendoring; MSRV-aware resolver                                |
| 09.07.01 | 12   | Monotonic clock; Wall clock; Duration; Instant; SystemTime; UNIX_EPOCH; Civil time; Degenerate range; Os door; Derive parser; Subcommand; try_parse_from                                               |
| 09.08.01 | 11   | opt-level; Link-time optimization (LTO); Codegen unit; Panic strategy; black_box; Optimizer elimination; Warm-up; Measurement noise; Sampling profiler; Instrumentation profiler; Custom bench harness |
| 09.09.01 | 10   | Capstone; Core library; CLI shell; Workspace root; Feature gate; Acceptance trace; Report contract; Subscriber installation; Blank-line policy; Level filter                                           |

**Naming caution for Part 10.** `Span`, `Event`, `Target` and `Level` already exist with
non-tracing meanings, and Part 09 added the `(tracing)`-qualified rows. Part 10 must
qualify similarly where a term collides — e.g. `Thread` vs `Task` (Part 11), `Channel`
vs `mpmc`, `Guard` vs the Part-08 `RAII guard` / `Borrow guard` / `Span guard`.

### Rows with a `(full: X)` pointer still open

- `#[track_caller]` (05.08.01 → 12.03.01) — stays closed.
- `Self-referential struct` (03.09.01 → 08.07 ✔, 11.04) — 11.04.01 remains.
- `Default type parameter` (07.01.01 → 13.07.01).
- `Const generic parameter` (07.01.01 → 12.04.01).
- `Fat pointer` (03.07.01 → 13.03).
- `Transparent representation` (07.09.01 → 13.03.01).
- `UnsafeCell` (08.05.01 → 13.04.01).

Part 10 owns no `(full: X)` discharge, but it **lifts** the long-standing "named only"
restriction on `Send`/`Sync` (S7-D12, S8-D12) at 10.03.01, and `Arc`/`Mutex`/`RwLock` at
10.02.01.

## 12. Manifests and assets

`manifest/source_register.md` — **one row**, added at 08.07.01:

| #   | Source                                         | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | ---------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |

Part 09 added none (API Guidelines used reference-only, S9-D5).

`manifest/asset_manifest.md` — pending, **six rows**:

| ID         | Page     | Suggested path                           |
| ---------- | -------- | ---------------------------------------- |
| BUGS-001   | 03.01.01 | (Part 03 request)                        |
| MOVES-001  | 03.03.01 | (Part 03 request)                        |
| BORROW-001 | 03.05.01 | (Part 03 request)                        |
| VEC-001    | 06.01.01 | public/img/part-06/vec-001-growth.svg    |
| RC-001     | 08.04.01 | public/img/part-08/rc-001-refcounts.svg  |
| LIST-001   | 08.07.01 | public/img/part-08/list-001-push-pop.svg |

Parts 04, 05, 07 and 09 added none. **Part 10 plans 7 visuals** — decide the split at
structure time (S10-D13). Never create or claim to create image files.

## 13. Known defects awaiting author decision

Carried (unchanged):

| ID       | Page                                   | Issue                                                                                            | Suggested fix                                                                     |
| -------- | -------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| D4-01…05 | Part 04                                | see the Part 04 review notes                                                                     | author decides                                                                    |
| D5-01    | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                       | delete it; English-only violation. Reported seven times                           |
| D5-02    | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                   | reconcile against 04.06.01                                                        |
| D5-04    | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                    | log the scope note in `BASELINE-v1.0.md`                                          |
| D5-05    | 05.01.01                               | four crate files emitted then withdrawn                                                          | confirm deleted from the repo                                                     |
| D5-06    | Part 05 / 07 / 08 / 09 roots           | folder names may have been shortened                                                             | confirm root `_meta.json` matches each part folder                                |
| D5-08    | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                      | reconcile with the author's P2                                                    |
| D6-01    | 06.03.02 §3                            | `BTreeSet` example printed twice                                                                 | delete the first block and the sentence                                           |
| D6-02    | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                            | confirm this reading of S5-D8                                                     |
| D6-03    | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                           | reconcile; 06.06.01 states the contract                                           |
| D7-01    | 07.08.01 Ex 7                          | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                | make `Audited` a supertrait of `Publish`, or drop the marker                      |
| D7-02    | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                             | correct the block, or switch to `{}`                                              |
| D7-03    | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}`                                      | pick one form                                                                     |
| D7-04    | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                               | use a data set that does                                                          |
| D7-05    | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                           | reconcile against the repo                                                        |
| D7-06    | 07.11.01 doc test                      | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                | confirm, or revisit                                                               |
| D7-07    | 07.01.01, 07.02.01                     | isolated `## Worked examples` section                                                            | **author removed these personally; do not re-emit**                               |
| D8-01    | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer                                         | compute the sum from the returned box                                             |
| D8-02    | 08.01.01 Ex 6 note 3                   | muddled self-correcting sentence about `Box::leak`                                               | rewrite                                                                           |
| D8-03    | 08.07.01 Further reading               | mandated opener literally untrue on an adapted page; kept plus a `:::note Attribution`           | author confirms wording or supplies a rule                                        |
| D8-04    | 08.07.01 Ex 7 note 2                   | awkward tail-pointer phrasing                                                                    | trim                                                                              |
| D8-05    | 08.07.02 §7 `tests/tree.rs`            | `assert_eq!(g.neighbors(0).len(), 0)` on an **empty** `Graph` panics — the test as written fails | delete those lines or build a node first. **Outright error; fix before shipping** |
| D8-06    | 08.07.02                               | `Handle<T>` marker parameter is the value type                                                   | reconcile with 07.09.01                                                           |

New from Part 09:

| ID    | Page                                   | Issue                                                                                                | Suggested fix                                                                                                                    |
| ----- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D9-01 | `ch-01-api-design/_meta.json`          | still `type: "file"` for the page folder                                                             | apply S9-D16: one `dir` entry named `09-01-01-api-design`, label `API Design`, collapsible and collapsed true. **Author action** |
| D9-02 | `ch-02-docs/_meta.json`                | I emitted `type: "file"` and listed `09-01-01-api-design` under the wrong chapter                    | **author corrected personally; do not re-emit**                                                                                  |
| D9-03 | 09.09.01 §4                            | capstone owns entry fields as `String`, not the `Cow` shape S9-D11 recommended                       | author confirms the storage decision, or requests the `Cow` upgrade with `into_owned` at the serialization boundary              |
| D9-04 | 09.09.01 §9                            | CI action versions and `rustup toolchain install` flags unverified; deny gate named but not enabled  | verify at `UPDATE REFERENCES`; add a `deny.toml` when the policy is decided                                                      |
| D9-05 | 09.02.01 Further reading               | only the rustdoc Book root cited; deep chapter URLs deliberately omitted as unverified               | add the documentation-tests and intra-doc-links links once verified                                                              |
| D9-06 | 09.04.01 §6                            | whether an `Option` field tolerates absence without `#[serde(default)]` is deliberately not asserted | verify and state, or keep the always-pair house form                                                                             |
| D9-07 | 09.07.01                               | clap MSRV discrepancy: crate metadata 1.85 vs docs prose 1.74                                        | page asserts neither; resolve at `UPDATE REFERENCES`                                                                             |
| D9-08 | 09.03.01, 09.05.01, 09.07.01, 09.08.01 | transcripts contain illustrative timing/formatting values, flagged in-page                           | verify by running; adjust the observation columns, never the guaranteed ones                                                     |
| D9-09 | GLOSSARY                               | Part 09's 88 rows unmerged                                                                           | author merges (§11)                                                                                                              |

## 14. Part 10 plan

**Part 10 — Concurrency [I]. 10 pages, 75 exercises, 7 planned visuals.**

Chapters (labels verbatim from `page_index.md`): 10.01 Threads · 10.02 Shared state ·
10.03 Send/Sync · 10.04 Channels · 10.05 Hazards · 10.06 Rayon · 10.07 Atomics I ·
10.08 Capstone 2.

| ID       | Title                   | Scope                                                     | Tier | Ex  | Vis                       | XPrereq            |
| -------- | ----------------------- | --------------------------------------------------------- | ---- | --- | ------------------------- | ------------------ |
| 10.01.01 | Threads                 | Concurrency vs parallelism; spawn/join; move closures     | I    | 7   | 1 (thread timeline)       | —                  |
| 10.01.02 | Scoped Threads          | Borrowing across threads; scope API                       | I    | 6   | 0                         | —                  |
| 10.02.01 | Arc, Mutex, RwLock      | Shared state; poisoning; lock guards                      | I    | 8   | 1 (lock timeline)         | —                  |
| 10.02.02 | Coordination Primitives | Condvar; Once/OnceLock                                    | I    | 6   | 0                         | —                  |
| 10.03.01 | Send and Sync           | Auto traits; how data-race freedom is enforced            | I    | 8   | 1 (Send/Sync matrix)      | 08.04.01, 08.05.01 |
| 10.04.01 | Channels                | mpsc; crossbeam concepts; pipelines                       | I    | 8   | 1 (channel flow)          | —                  |
| 10.05.01 | Lock Hazards            | Deadlock/livelock; lock ordering; testing concurrent code | I    | 8   | 1 (deadlock cycle)        | —                  |
| 10.06.01 | Data Parallelism        | rayon; par_iter; work stealing                            | I    | 8   | 0                         | —                  |
| 10.07.01 | Atomics I               | Atomic types; compare-exchange; fences (intro)            | I    | 8   | 1 (CAS loop)              | —                  |
| 10.08.01 | Capstone 2              | Concurrent pipeline / web crawler                         | I    | 8   | 1 (pipeline architecture) | —                  |

**Proposed slugs** (derive at structure time from the approved titles, never invent):
part `part-10-concurrency`; chapters `ch-01-threads`, `ch-02-shared-state`,
`ch-03-send-sync`, `ch-04-channels`, `ch-05-hazards`, `ch-06-rayon`, `ch-07-atomics-i`,
`ch-08-capstone-2`; pages `10-01-01-threads`, `10-01-02-scoped-threads`,
`10-02-01-arc-mutex-rwlock`, `10-02-02-coordination-primitives`,
`10-03-01-send-and-sync`, `10-04-01-channels`, `10-05-01-lock-hazards`,
`10-06-01-data-parallelism`, `10-07-01-atomics-i`, `10-08-01-capstone-2`.
Display labels `1 · Threads` … `8 · Capstone 2`; part label `Part 10 · Concurrency`.
The author may shorten the part folder (D5-06); confirm against the root `_meta.json`.

### Open tensions — resolve as S10-D1 … S10-D15 in `planning/structure-10.md`

**S10-D1 — crate policy.** Continue S5-D7/S5-D8 snippet-based (recommended) or return to
crates. Capstone 2 is multi-crate; under snippet policy every file prints inline with a
file tree. **Author confirmation required.**

**S10-D2 — concept lifts.** Threads, `spawn`, `JoinHandle`, `move` closures lift at
10.01.01; scoped threads at 10.01.02; `Arc`/`Mutex`/`RwLock` and lock guards at 10.02.01;
`Condvar`/`Once`/`OnceLock` at 10.02.02; `Send`/`Sync` full at 10.03.01; channels at
10.04.01; rayon at 10.06.01; atomics at 10.07.01. Decide whether `Send`/`Sync` may appear
as _bounds_ before 10.03.01 (spawn requires them). Recommendation: name the bound where
the compiler demands it, defer the model to 10.03.01.

**S10-D3 — command allowance.** `cargo test` as the single reminder on which pages?
Recommendation: **10.05.01** (testing concurrent code is the topic) and **10.08.01**
(capstone). All others: one plain `cargo run`. Decide how `cargo tree`, `cargo bench` and
thread-count flags are presented — reference tables, never steps.
**Author confirmation required.**

**S10-D4 — determinism policy (the defining hazard of this Part).** Concurrent output is
not reproducible by default. Recommendation: every transcript is either (1) deterministic
by construction — join order, a single producer, a sorted collection, a barrier — or
(2) explicitly labelled as _one possible interleaving_, with the guaranteed invariants
stated beside it. Never assert an interleaving as expected output. Pair this with the
09.08.01 rule: assert guarantees in tests, track timings separately. Also decide the
house form for multi-line output from several threads (lock stdout, per 09.05.01).

**S10-D5 — ecosystem dependency policy.** Recommendation: **rayon used in programs**
(10.06.01); **crossbeam named as a reading shape** (10.04.01, MPMC and select concepts);
`parking_lot` named; **Tokio not used** (Part 11). Neither rayon nor crossbeam was verified
in this session — verify version, feature names and API shape at writing time. Manifests
are snippets; never `cargo add`.

**S10-D6 — atomics depth (10.07.01).** In scope: atomic types, `load`/`store`,
`fetch_add` and friends, `compare_exchange` vs `compare_exchange_weak`, the CAS loop,
`fence` as an intro. Decide the memory-ordering depth. Recommendation: demonstrate
`SeqCst`; explain `Relaxed`/`Acquire`/`Release` conceptually with one paired demo; the full
model, reordering proofs and lock-free structures stay at 13.08.01.

**S10-D7 — Send/Sync scope (10.03.01).** Auto traits, structural derivation, why `Rc` is
neither, `RefCell`/`Cell` not `Sync`, `MutexGuard` not `Send`, `Arc<T>` requiring
`T: Send + Sync`, the `assert_send`/`assert_sync` test pattern (fact 29). Decide whether
`unsafe impl Send` is written. Recommendation: **named only, never written** — Part 13
owns `unsafe`.

**S10-D8 — poisoning depth (10.02.01).** `Mutex`/`RwLock` poisoning, `PoisonError`,
`into_inner`, `get_mut`, and whether `clear_poison` is in scope (verify stability).
Recommendation: demonstrate a poison and recovery via `into_inner`; name the recovery
patterns; do not build a policy framework.

**S10-D9 — channels scope (10.04.01).** std `mpsc`: `channel`, `sync_channel`, `Sender`
cloning, `send`/`recv`/`try_recv`/`iter`, disconnect on drop, the single-consumer rule.
**`mpmc_channel` is still in FCP — excluded** (fact 21). Decide whether `recv_timeout` and
`RecvTimeoutError` are shown. crossbeam concepts named, not used.

**S10-D10 — hazards scope (10.05.01).** Deadlock via lock ordering, livelock, starvation,
lost wakeup, and testing concurrent code (deterministic harnesses, barriers, repeated
runs). Decide whether a real deadlock is _run_. Recommendation: **never ship a program
that hangs** — demonstrate with `try_lock` or timeouts, and show a hanging variant only
as code to read, clearly labelled. `loom` and `Miri` named for 14.02.01.

**S10-D11 — Capstone 2 shape.** `page_index.md` says "concurrent pipeline / web crawler".
A real crawler needs HTTP and networking, which belong to Part 11 (async) and Part 15 T4.
Recommendation: a **concurrent worker pipeline** over in-memory or file work items —
upgrading P4's analyzer or P5's stage pipeline — with the "crawler" realised as a bounded
fetch trait over a local fixture, **no network**. Decide the crate split (recommend a
two-crate workspace mirroring Capstone 1) and how much of P4/P5/P6/Capstone 1 it reuses.
Mapping tables + before/after + standalone demo, never a replacement (S5-D8).
**Author confirmation required — touches the project roadmap.**

**S10-D12 — rayon depth (10.06.01).** `par_iter`, `par_iter_mut`, `join`, ordering
guarantees (ordered `collect` vs unordered `for_each`), work stealing as the scheduling
model, and when parallelism loses. Verify every API name at writing time. Decide whether
`par_bridge` and `scope` are in scope or named.

**S10-D13 — visuals.** Seven planned. Recommendation: 10.01.01 thread timeline as a
Mermaid flowchart plus a table (a true temporal animation may justify one asset request,
`THREAD-001`); 10.02.01 lock timeline as a table; 10.03.01 Send/Sync matrix as a table;
10.04.01 channel flow, 10.05.01 deadlock cycle, 10.07.01 CAS loop and 10.08.01 pipeline
architecture as Mermaid flowcharts. Flowchart is the proven form — decide whether any
`sequenceDiagram` is safe, or keep every diagram a flowchart. No asset requests unless a
temporal animation genuinely helps.

**S10-D14 — writing-time verification list.** Verify before citing: current stable;
`std::thread` (`spawn`, `JoinHandle`, `Builder`, `scope`, `available_parallelism`,
`park`/`unpark`, `ThreadId`, `panicking`); `Arc`/`Mutex`/`RwLock` guard types and
`PoisonError` doors incl. `clear_poison` stability; `Condvar` (`wait`, `wait_while`,
`notify_one`/`notify_all`); `Once`/`OnceLock`/`OnceCell` — **`once_cell_get_mut` is still in
FCP, so `OnceCell::get_mut` is excluded** (fact 21); `mpsc` API surface; atomic types,
`compare_exchange` signatures and `fence`; the Reference's auto-trait and `Send`/`Sync`
rules; rayon and crossbeam versions and APIs; every doc URL. If browsing is unavailable,
say so and mark every one of these a spot-check.

**S10-D15 — thread-count and output house forms.** Do not hardcode a machine's core count.
Recommendation: fixed small thread counts (2–4) for deterministic examples;
`available_parallelism` named for real sizing (verify); rayon's default pool size named,
not asserted. Multi-line output from several threads goes through a locked stdout handle
(09.05.01) or is collected and printed after joining.

### What Part 10 must discharge

| #   | Promise                                                                                              | Owning page |
| --- | ---------------------------------------------------------------------------------------------------- | ----------- |
| 1   | Threads, spawn/join, move closures; concurrency vs parallelism                                       | 10.01.01    |
| 2   | Borrowing across threads; the scope API                                                              | 10.01.02    |
| 3   | `Arc` as `Rc`'s thread-safe sibling (named since 08.04.01); `Mutex`/`RwLock`; poisoning; lock guards | 10.02.01    |
| 4   | `Condvar`; `Once`/`OnceLock`                                                                         | 10.02.02    |
| 5   | `Send`/`Sync` full — lifts S7-D12 and S8-D12; how data-race freedom is enforced (03.01.01's promise) | 10.03.01    |
| 6   | Message passing; mpsc; crossbeam concepts; pipelines                                                 | 10.04.01    |
| 7   | Deadlock/livelock; lock ordering; testing concurrent code                                            | 10.05.01    |
| 8   | Data parallelism; rayon; work stealing                                                               | 10.06.01    |
| 9   | Atomics I; compare-exchange; fences intro                                                            | 10.07.01    |
| 10  | Capstone 2 — concurrent pipeline                                                                     | 10.08.01    |

### Still closed during Part 10 (owners)

Async, Tokio, `Pin`/`Unpin`, holding a lock across `await` [Part 11]; proc-macro authoring
[Part 12 — using `#[derive]` and `#[instrument]` is fine]; `unsafe`, raw pointers,
`MaybeUninit`, `NonNull`, `ManuallyDrop`, `unsafe impl Send`/`Sync` [Part 13]; the full
memory-ordering model, spinlocks and lock-free structures [13.08.01]; custom allocators
[13.07.01]; `no_std` [13.09.01]; advanced testing — property-based, fuzzing, Miri, loom
[14.02.01]; performance engineering at depth [14.01.01]; security at depth [14.05.01];
release engineering at depth [14.06.01]; networking and sockets [15.04.01].
Unstable and therefore excluded: `mpmc_channel`, std `Rng`/`SystemRng`,
`once_cell_get_mut`, `Vec::repeat`, `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`.

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, S8-D15), next page ID. Then stop
and wait for review. Ask at most one precise question, only if it would materially change
the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead →
"Learning objectives. After this page and its exercises you can:" (numbered) →
`:::note What you will run` → 10–12 numbered H2 topic sections carrying their own programs
→ engineering notes → common misconceptions (`:::warning`, false belief as the title) →
summary with `### Self-check` (6 questions, each with its own `:::details Solution`) →
`## N. 📚 Further reading` (mandated opener, ~5 official links).

**Exercises:** heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution`
(reasoning → code → numbered notes), closing `## Done? Check yourself` GFM task list.

## 16. Next actions

1. Author reviews Part 09 (9 pages) and decides D9-01 … D9-09.
2. **Author fixes `ch-01-api-design/_meta.json` to the `dir` form** (D9-01, S9-D16).
3. Author merges Part 09's 88 glossary rows (§11) and marks the discharged `(full: X)`
   pointers in §6 as satisfied.
4. Author confirms the Part 09 folder name against the root `_meta.json`.
5. Author resolves the older outright errors D8-05, D7-01, D7-02, D5-01, D6-01 before
   those Parts ship.
6. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
7. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24; the next session may be
   past it. If it shipped, run `UPDATE REFERENCES` and record the new pin here.
8. `STRUCTURE: 10` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-10.md` resolving S10-D1 … S10-D15.
   Flag **S10-D1, S10-D3 and S10-D11** for explicit author confirmation.
9. `WRITE NEXT PAGE` → 10.01.01 Threads (7 exercises, Vis = 1).
