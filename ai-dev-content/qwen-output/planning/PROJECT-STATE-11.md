# PROJECT-STATE-11 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-10.md`. **Self-contained**: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.

Status date: **2026-12-19** (close of Part 10).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

## 1. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.
4. `writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
   naming, crate policy, section list, numbering, solution placement, meta emission).
5. `STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.
6. **S7-D13** overrides `writing_rules.md` §6's section list (topic sections, no isolated
   worked-examples section). **S8-D15** overrides the review-note output form for glossary
   rows. **S9-D15**, **S9-D16**, **S10-D16**, **S10-D17** (§5) are author corrections and
   override any conflicting reading of `writing_rules.md` §3, §11, §14 and §15.

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

**Pin: 1.100.1 / edition 2024.**

Verified live **2026-12-19** at `STRUCTURE: 10` and again before 10.01.01:
releases.rs (snapshot generated 2026-12-18 23:54) reported Stable **1.100.1**, Beta
**1.101.0 due 2026-12-24** ("5 days left"), Nightly **1.102.0 due 2027-02-04**. The
release-blog index's newest announcement was 1.100.1 (2026-11-27).

**Date correction (D10-01).** Review notes for 10.04.01–10.08.01 said "today 2026-12-20".
That was wrong: the session date is **2026-12-19**, before the 1.101.0 due date. The pin did
not change during Part 10. The pages themselves assert no date; only the notes slipped.

**Browsing availability in Part 10.** Live at `STRUCTURE: 10` and before 10.01.01 (releases.rs,
blog index, std `thread`/`spawn`/`JoinHandle`/`Builder`/`io::stdout`, Book ch16-01, docs.rs
rayon and crossbeam front pages). **Absent from 10.01.02 onward** — extractor and interpreter
left the toolset mid-session. Pages 10.01.02–10.08.01 state the assumption in their review
notes and assert no verbatim signature they could not re-verify.

**No `rustc`/`cargo`/`rustup` in the authoring sandbox** (re-checked 2026-12-19: all absent).
**Nothing in Parts 03–10 has ever been compiled.**

**Next session may be past 2026-12-24.** Re-verify before writing anything. If 1.101.0 or
later shipped, run `UPDATE REFERENCES`, record the new pin here, and re-check every
version-sensitive claim touching async, `Future`, `Wake`, `Pin`, AFIT, async closures and
Tokio. If browsing is unavailable, say so in the review note and state the assumption.

### 3.1 Facts verified by actual fetch — do not re-litigate

Carried from earlier Parts:

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Source                                |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | releases.rs; blog release index       |
| 2   | Never type `!` stabilized in 1.100.0, general type position                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | releases.rs/docs/1.100.0/             |
| 3   | `Infallible` is now a type alias of `!`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 1.100.0 changelog                     |
| 4   | Never-type fallback changed to `!` on all editions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 1.100.0 changelog                     |
| 5   | Custom allocators stabilized: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 1.100.0 changelog                     |
| 6   | Also new in 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, `mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 1.100.0 changelog                     |
| 7   | Next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 1.100.0 compatibility notes           |
| 8   | Current term is **dyn compatibility** (formerly "object safety")                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Reference items/traits.html           |
| 9   | Trait-object page is `types/trait-object.html` (**singular**); plural 404s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Reference                             |
| 10  | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable since 1.82; `impl_trait_overcaptures` lint                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Edition Guide RPIT page               |
| 11  | `pub struct Vec<T, A = Global> where A: Allocator`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | std Vec page                          |
| 12  | `Vec` of ZSTs never allocates; capacity reported as `usize::MAX`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | std Vec page                          |
| 13  | Const params: integers, `char`, `bool`; lifetimes first, then type/const intermixed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Reference items/generics.html         |
| 14  | `for` in a where clause introduces higher-ranked **lifetime** params only                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Reference items/generics.html         |
| 15  | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Rspress auto-nav-sidebar docs         |
| 16  | Reference **Destructors**: two-phase destructor; locals reverse declaration; struct and active-variant fields declaration order; tuple/array/owned-slice first-to-last; closure captures unspecified; params drop last, reverse order; `mem::forget` safe; non-unwinding exit skips destructors; types may not rely on `Drop` for soundness                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Reference destructors.html            |
| 17  | Reference **Trait objects**: DSTs behind a pointer; fat pointer = data + vtable; vtable per type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Reference types/trait-object.html     |
| 18  | std `Box<T, A = Global>` uniquely owns a heap allocation; `downcast` on `Box<dyn Any>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | std Box page                          |
| 19  | Book 15.1 E0072 transcript: "recursive type has infinite size"; help suggests `Box`, `Rc`, or `&`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Book ch15-01                          |
| 20  | Book 9.2: `main` may return `Result<(), Box<dyn Error>>`; exit 0 on `Ok(())`, nonzero on `Err`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Book ch09-02                          |
| 21  | **Still in stabilization FCP, therefore excluded**: `mpmc_channel`, std `Rng`/`SystemRng`, `once_cell_get_mut`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`, `core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`, `doc_cfg`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | releases.rs (re-confirmed 2026-12-19) |
| 22  | `std::error::Error::source` is `fn source(&self) -> Option<&(dyn Error + 'static)>`; `description` deprecated 1.42, `cause` deprecated 1.33; `provide`/`sources` nightly; `impl Error for !` and for `AllocError` landed 1.100.0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | std Error page                        |
| 23  | `Box<dyn Error>` blanket `From<E: Error + 'a>`, plus `From<&str>`, `From<String>`, `From<Cow<str>>`; `Send`/`Sync` variants exist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | std Error page                        |
| 24  | API Guidelines checklist IDs (full list): naming C-CASE, C-CONV, C-GETTER, C-ITER, C-ITER-TY, C-FEATURE, C-WORD-ORDER; interoperability C-COMMON-TRAITS, C-CONV-TRAITS, C-COLLECT, C-SERDE, C-SEND-SYNC, C-GOOD-ERR, C-NUM-FMT, C-RW-VALUE; documentation C-CRATE-DOC, C-EXAMPLE, C-QUESTION-MARK, C-FAILURE, C-LINK, C-METADATA, C-RELNOTES, C-HIDDEN; predictability C-SMART-PTR, C-CONV-SPECIFIC, C-METHOD, C-NO-OUT, C-OVERLOAD, C-DEREF, C-CTOR; flexibility C-INTERMEDIATE, C-CALLER-CONTROL, C-GENERIC, C-OBJECT; type safety C-NEWTYPE, C-CUSTOM-TYPE, C-BITFLAG, C-BUILDER; dependability C-VALIDATE, C-DTOR-FAIL, C-DTOR-BLOCK; debuggability C-DEBUG, C-DEBUG-NONEMPTY; future proofing C-SEALED, C-STRUCT-PRIVATE, C-NEWTYPE-HIDE, C-STRUCT-BOUNDS; necessities C-STABLE, C-PERMISSIVE | api-guidelines/checklist.html         |
| 25  | C-CONV cost table: `as_` free borrowed→borrowed; `to_` expensive; `into_` variable, consumes. `into_inner` for wrappers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | api-guidelines/naming.html            |
| 26  | C-COMMON-TRAITS list: `Copy`, `Clone`, `Eq`, `PartialEq`, `Ord`, `PartialOrd`, `Hash`, `Debug`, `Display`, `Default`; orphan rule is the reason                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | api-guidelines/interoperability.html  |
| 27  | C-CONV-TRAITS: implement `From`/`TryFrom`/`AsRef`/`AsMut`; never `Into`/`TryInto` (blanket impls)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | api-guidelines/interoperability.html  |
| 28  | C-GOOD-ERR: error types implement `Error + Send + Sync`; `Display` lowercase without trailing punctuation; never `()` as an error type; unit struct is the minimum; do not implement `description()`; `Error + Send + Sync + 'static` for trait objects                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | api-guidelines/interoperability.html  |
| 29  | C-SEND-SYNC: `Send`/`Sync` auto-implemented; `assert_send::<T>()`/`assert_sync::<T>()` test pattern                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | api-guidelines/interoperability.html  |
| 30  | C-RW-VALUE: take `R: Read`/`W: Write` **by value**; `impl Read for &mut R` and `impl Write for &mut W` exist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | api-guidelines/interoperability.html  |
| 31  | Cargo SemVer catalog: removing/renaming/moving public items major; adding public items minor; adding a public field to an all-public struct major; adding a private field when one exists minor; adding an enum variant without `non_exhaustive` major; non-defaulted trait item major; defaulted trait item possibly-breaking; tightening bounds major, loosening minor; adding/removing fn params major; `unsafe`→safe minor; adding a Cargo feature minor, removing major; raising MSRV possibly-breaking; `0.y.z` treats `y` as major                                                                                                                                                                                                                                                          | cargo/reference/semver.html           |
| 32  | Sealed-trait pattern (private `Sealed` supertrait); adding `non_exhaustive` to an existing enum is itself breaking; C-STRUCT-BOUNDS (deriving more std traits non-breaking; adding a struct bound breaking)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | api-guidelines/future-proofing.html   |
| 33  | `cargo bench`: `#[bench]` unstable and nightly-only; Criterion named as the stable alternative; `harness = false` disables the libtest harness; the bench profile enables optimizations and disables debug info; libtest runs benches serially in one thread                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | cargo/commands/cargo-bench.html       |
| 34  | `cargo-audit`, `cargo-deny`, `cargo-auditable` exist; audit reads `Cargo.lock` against the RustSec advisory DB; deny checks advisories, licenses, bans, sources                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | rustsec.org; cargo-deny book          |
| 35  | `chrono` is **deprecated and no longer maintained** per its own docs; recommends `jiff` or `time`; advisory RUSTSEC-2026-0543; `chrono-tz` also stops receiving tz updates                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | docs.rs/chrono/latest                 |

New at 2026-12-19 (Part 10 research, fetched live):

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                             | Source fetched                  |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| 36  | `std::thread` uses **native OS threads**, each with its own stack and local state; **when the main thread terminates the entire program shuts down**, even if other threads run, and destructors on remaining threads' stacks may not execute; no parent/child relationship — a spawned thread may outlive its spawner unless the spawner is main                                                                                | std thread module               |
| 37  | Thread panic unwinds that thread, running destructors; if uncaught the thread exits and the panic may be detected via `join`; a panic in **main** exits non-zero. `catch_unwind`/`resume_unwind` exist (still closed in this book)                                                                                                                                                                                               | std thread module               |
| 38  | Default stack size platform-dependent and subject to change; **currently 2 MiB on Tier-1 platforms**; `Builder::stack_size` and `RUST_MIN_STACK` override; main thread's stack not sized by Rust                                                                                                                                                                                                                                 | std thread module               |
| 39  | Spawned threads are **unnamed by default**; `Builder::name` sets a name used in panic messages and passed to the OS; name must not contain null bytes                                                                                                                                                                                                                                                                            | std thread module; Builder page |
| 40  | `available_parallelism` returns an estimate of the default parallelism a program should use; `park`, `park_timeout`, `yield_now`, `panicking`, `current`, `scope` exist; `sleep_ms`/`park_timeout_ms` deprecated                                                                                                                                                                                                                 | std thread module               |
| 41  | `pub fn spawn<F, T>(f: F) -> JoinHandle<T> where F: FnOnce() -> T + Send + 'static, T: Send + 'static`; docs explain `'static` (thread may outlive its creator) and `Send` (closure passed by value, result passed back); **panics if the OS fails to create a thread** — use `Builder::spawn` to recover                                                                                                                        | std thread::spawn page          |
| 42  | Dropping a `JoinHandle` **detaches** the thread; it can no longer be joined; the docs say it is the program's responsibility to eventually join or detach threads or leak resources                                                                                                                                                                                                                                              | std thread::spawn page          |
| 43  | `JoinHandle` is an owned permission to join; **cannot be `Clone`** (uniquely-owned permission); `join(self) -> Result<T>` returns immediately if already finished, otherwise waits including thread-local destructors; **completion synchronizes-with `join` returning** (happens-before); `Err` carries the `panic!` argument; may panic on self-join; foreign unwinding may abort                                              | std JoinHandle page             |
| 44  | `is_finished(&self) -> bool` is non-blocking; may be true briefly before the thread fully stops, but then `join` returns quickly                                                                                                                                                                                                                                                                                                 | std JoinHandle page             |
| 45  | `Builder::spawn` returns **`io::Result<JoinHandle<T>>`** to capture OS-level failure; `name(String)` and `stack_size(usize)` are the two configurations; actual stack may exceed the request if the platform has a minimum                                                                                                                                                                                                       | std Builder page                |
| 46  | `io::stdout()` returns a handle to a **shared global buffer synchronized via a mutex**; line-buffered on a terminal; `Stdout::lock` for explicit control                                                                                                                                                                                                                                                                         | std io::stdout page             |
| 47  | Book ch16-01: std uses a **1:1** threading model; E0373 transcript "closure may outlive the current function, but it borrows `v`…", help suggests `move`; E0382 for use-after-move with the clone-before-move help                                                                                                                                                                                                               | Book ch16-01                    |
| 48  | `Scope` and `ScopedJoinHandle` exist in `std::thread`; `scope` "creates a scope for spawning scoped threads"                                                                                                                                                                                                                                                                                                                     | std thread module               |
| 49  | **rayon 1.12.0** (2026-04-14), MSRV **1.80.0**; `use rayon::prelude::*;`; front-page example `input.par_iter().map(\|&i\| i * i).sum()`; `join` and `scope` exist; custom thread pools vs the default global pool; **guarantees data-race freedom**; parallel iterators produce the same results as sequential ones, **side effects may occur in a different order**; recommended manifest `rayon = "1.12"`; dual MIT/Apache-2.0 | docs.rs/crate/rayon/latest      |
| 50  | **crossbeam 0.8.5** (2026-09-05), MSRV **1.61**; subcrates channel (MPMC), deque, epoch, queue, utils; `scope`, `Parker`, `WaitGroup`, `Backoff`, `CachePadded`, `AtomicCell`; recommended manifest `crossbeam = "0.8"`; dual MIT/Apache-2.0                                                                                                                                                                                     | docs.rs/crate/crossbeam/latest  |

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
| clap               | 4.6.10   | `derive = ["dep:clap_derive"]`; crate metadata `rust_version` 1.85, edition 2024. docs.rs front-page prose says MSRV 1.74 — stale; use crate metadata                                                          |
| rand               | 0.10.5   | `rand::random()`, `random_range()`, `rng()` (`thread_rng` feature); traits `TryRng`, `Rng`, `RngExt`, `Fill`, `SeedableRng`, `CryptoRng`, `TryCryptoRng`                                                       |
| time               | 0.3.55   | `Date`, `OffsetDateTime`, `PlainDateTime`, `SignedDuration`, `Time`, `Timestamp`, `UtcDateTime`, `UtcOffset`; features `macros`, `formatting`, `parsing`, `local-offset`, `serde`, `rand08`/`rand09`/`rand010` |
| rayon              | 1.12.0   | MSRV 1.80; prelude, `par_iter`/`map`/`sum`, `join`/`scope`, global pool, result-equivalence guarantee (fact 49)                                                                                                |
| crossbeam          | 0.8.5    | MSRV 1.61; MPMC channel, `scope`, subcrate layout (fact 50)                                                                                                                                                    |
| chrono             | not used | deprecated — fact 35                                                                                                                                                                                           |

**Tokio, `tokio-stream`, `futures`, `async-stream`, `reqwest`, `hyper`, `axum` were NOT
verified.** Part 11 needs Tokio; verify version, feature names and API shape at writing time.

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
| 10   | 10    | 75        | 5 Mermaid + 2 tables + 1 asset request  | complete; awaiting author review |

**Total: 92 of 160 pages written. Next unfinished page: 11.01.01 Why Async.**

### Part 10 per-page record

| ID       | Title                   | Tier         | Ex  | Visual discharge                                                            |
| -------- | ----------------------- | ------------ | --- | --------------------------------------------------------------------------- |
| 10.01.01 | Threads                 | Intermediate | 7   | Mermaid spawn/join flow + interleaving table + **THREAD-001 asset request** |
| 10.01.02 | Scoped Threads          | Intermediate | 6   | Tables only (Vis = 0)                                                       |
| 10.02.01 | Arc, Mutex, RwLock      | Intermediate | 8   | Lock-timeline table (Vis = 1)                                               |
| 10.02.02 | Coordination Primitives | Intermediate | 6   | Tables only (Vis = 0)                                                       |
| 10.03.01 | Send and Sync           | Intermediate | 8   | Send/Sync matrix table (Vis = 1)                                            |
| 10.04.01 | Channels                | Intermediate | 8   | Mermaid channel flow                                                        |
| 10.05.01 | Lock Hazards            | Intermediate | 8   | Mermaid wait-for cycle                                                      |
| 10.06.01 | Data Parallelism        | Intermediate | 8   | Tables only (Vis = 0)                                                       |
| 10.07.01 | Atomics I               | Intermediate | 8   | Mermaid CAS loop                                                            |
| 10.08.01 | Capstone 2              | Intermediate | 8   | Mermaid pipeline architecture                                               |

Totals: 75 exercises; 7 planned visuals discharged as 5 Mermaid + 2 tables, plus one asset
request (THREAD-001); no `source_register` rows (all sources reference-only).

### Part 10 tree as built

```text
docs/en/part-10-concurrency/            "Part 10 · Concurrency"
├── ch-01-threads/                      "1 · Threads"
│   ├── 10-01-01-threads/
│   └── 10-01-02-scoped-threads/
├── ch-02-shared-state/                 "2 · Shared state"
│   ├── 10-02-01-arc-mutex-rwlock/
│   └── 10-02-02-coordination-primitives/
├── ch-03-send-sync/                    "3 · Send/Sync"
│   └── 10-03-01-send-and-sync/
├── ch-04-channels/                     "4 · Channels"
│   └── 10-04-01-channels/
├── ch-05-hazards/                      "5 · Hazards"
│   └── 10-05-01-lock-hazards/
├── ch-06-rayon/                        "6 · Rayon"
│   └── 10-06-01-data-parallelism/
├── ch-07-atomics-i/                    "7 · Atomics I"
│   └── 10-07-01-atomics-i/
└── ch-08-capstone-2/                   "8 · Capstone 2"
    └── 10-08-01-capstone-2/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name `part-10-concurrency`, label
`Part 10 · Concurrency`, `collapsible: true`, `collapsed: true`. Confirm the repo's Part 10
folder name against the root `_meta.json` (the D5-06 lesson).

### Earlier trees (unchanged, compact)

```text
part-09-professional-rust-practice/
   ch-01-api-design/09-01-01-api-design · ch-02-docs/09-02-01-documentation
   ch-03-tracing/09-03-01-logging-and-tracing · ch-04-serde/09-04-01-serialization
   ch-05-io/09-05-01-files-and-io · ch-06-dependencies/09-06-01-dependency-management
   ch-07-everyday-crates/09-07-01-everyday-crates · ch-08-performance/09-08-01-performance-basics
   ch-09-capstone-1/09-09-01-capstone-1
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
   ch-01-philosophy/05-01-01-panic-vs-result · ch-02-question-mark-operator/05-02-01-the-question-mark-operator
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

Chapter `_meta.json` page entries are `type: "dir"` with `collapsible: true`,
`collapsed: true`, and `label` = the plain page title (S9-D16). A chapter lists only its
own pages.

## 5. Standing author decisions

### Carried from Parts 03–04

- **S3-D1** (named-field-only struct stopgap) — lifted at 04.01.01.
- **S3-D3** (single sanctioned minimal `impl`) — lifted at 04.01.01.
- **S3-D4** (no `Drop` impls) — lifted at 08.03.01. `Drop` impls, `Option::take/replace`,
  `mem::take/replace/swap` open from that page. `mem::drop` opened at 08.01.01.
- **S4-D1** — combinators-first at 04.03.01; closure-taking half lifted at 06.04.01.
- **S4-D2** — builders before `Option`; the `Option`-field upgrade was 04.03.01 Ex 7.
- **S4-D3** — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
- **S4-D4** — Part-04 closed list with owners; P2's fixed arrays lifted at 06.01.01.

### Part 05 (S5-D1 … S5-D8)

S5-D1 narrow staged trait-impl lift (discharged 07.02.01) · S5-D2 superseded by S5-D7 ·
**S5-D3** command allowance: `cargo test` only on test-heavy pages; never `--bin`; never
`cargo add` as a step · S5-D4 concrete error enums in Parts 05–06, superseded for `dyn` by
S7-D6 and for `Box<dyn Error>` by S8-D3 (scope note still to log in `BASELINE-v1.0.md`) ·
S5-D5 testing before modules · **S5-D6** framing, not condemnation — never "those pages
were wrong", always "here is when that was acceptable" · **S5-D7** snippet-based: code in
`lesson.mdx`, solutions in `exercises.mdx`, no `exercise/` or `solution/` folders ·
**S5-D8** self-contained examples: complete programs or complete items plus `main`;
multi-file topics print every file inline plus a file tree; within-page reuse allowed,
cross-page project memory not; upgrades are mapping tables + method-level before/after +
standalone demo.

### Part 06 (S6-D1 … S6-D10) — all resolved

S6-D1 snippet-based · S6-D2 closure ban held to 06.03.02, payoff 06.04.01 · S6-D3 first
`impl Iterator` at 07.02.01, formalized 07.06.01 · S6-D4 deref coercion reading shape,
discharged 08.02.01 · S6-D5 owned closure combinators and `map_err`/`with_context` retrofits ·
S6-D6 iterator invalidation shown 06.01.01 and 06.05.01 · S6-D7 P4 reads stdin or its bundled
`FIXTURE` · S6-D8 `cargo test` on 06.07.01 only · S6-D9 sidebar label form ·
**S6-D10 sparse cross-references** (plain prose, no page-ID litter; frontmatter and Further
reading keep required IDs/links).

### Part 07 (S7-D1 … S7-D13) — all resolved

S7-D1 snippet-based · S7-D2 `impl Trait for Type` opened 07.02.01 · S7-D3 associated-type
split · S7-D4 generics formalized 07.01.01 · S7-D5 standard-trait contracts 07.04.01 ·
S7-D6 `&dyn` only in Part 07 · S7-D7 P5 borrowed registry · S7-D8 no `Deref` impls in Part 07 ·
S7-D9 writing-time checks · S7-D10 `cargo test` on 07.11.01 only · S7-D11 GATs and HRTBs are
bounded intros · **S7-D12 `Send`/`Sync` named only — LIFTED at 10.03.01** ·
**S7-D13 (author instruction)**: "Worked examples" means spread examples through the page
inside the section that explains them — never an isolated `## Worked examples` section.
Shape: numbered H2 **topic** sections (why → mental model → topic sections carrying their own
programs → engineering notes → common misconceptions → summary + `### Self-check` →
`## N. 📚 Further reading`). 10–12 numbered H2 sections. The author removed the two isolated
sections from 07.01.01 and 07.02.01 personally — do not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

S8-D1 snippet-based · S8-D2 `mem::drop` from 08.01.01 · S8-D3 owned registry and
`Box<dyn Error>` discharged 08.01.01 · S8-D4 deref coercion opened 08.02.01 (house policy:
smart pointers coerce; domain newtypes keep explicit accessors; prefer `as_slice`/`as_str`
and `&*x`) · S8-D5 drop scope/order, `Copy`+`Drop` E0184, move-out-of-`Drop` E0509, drop flags
as implementation, `take`/`replace`/`swap`, RAII guards · S8-D6 explicit `Rc::clone(&x)` house
form, counts as inspection aids, `downgrade`/`upgrade`, `Weak::new`, cycles leak safely,
`make_mut` strong-only demo · S8-D7 `Cell` whole-value ops, `RefCell` guards, `try_borrow`
doors, conflict panic, `Rc<RefCell<T>>`; `UnsafeCell` named never used · S8-D8 `Cow`,
`ToOwned`, `to_mut`, `into_owned`, `from_utf8_lossy` · S8-D9 list with `take`-based push/pop,
three iterators, recursive-drop overflow and iterative `Drop`; first adapted source with
register row + visible attribution · S8-D10 P6 index arena, `Handle<T>`, adjacency lists,
stale handles, generation counters + free list · S8-D11 `cargo test` on 08.07.02 lesson only ·
**S8-D12 `Send`/`Sync` named with reasons — LIFTED at 10.03.01** · S8-D13 closed list with
owners · S8-D14 writing-time checks became V8 ·
**S8-D15 (author instruction)**: glossary append rows are raw markdown inside a fenced code
block (copyable), never a rendered table in the review note. Manifest rows likewise.

### Part 09 (S9-D1 … S9-D16) — all resolved

S9-D1 snippet-based; Capstone 1 printed entirely inline · S9-D2 concept lifts (I/O 09.05.01,
logging 09.03.01, serde 09.04.01, clap 09.07.01) · **S9-D3** `cargo test` single reminder on
09.02.01 and 09.09.01 only; other commands in reference tables · S9-D4 ecosystem policy ·
S9-D5 API Guidelines reference-only · S9-D6 rustdoc scope · S9-D7 tracing scope · S9-D8 serde
scope · S9-D9 I/O scope, house form `target/io-demo` · S9-D10 features/workspaces ·
S9-D11 Capstone 1 = `c1-core` + `c1-cli` under a virtual root · S9-D12 one CI workflow + gates
table · S9-D13 both visuals Mermaid + tables · S9-D14 verification list → V9 ·
**S9-D15 (author instruction) MDX escaping**: wrap every lifetime, generic, attribute and any
token containing `< > { }` in backticks in prose; show intra-doc-link, attribute and fence
syntax only inside fenced blocks; close every inline code span; never a stray backtick ·
**S9-D16 (author correction) chapter meta shape**: a page folder is a directory, so its
chapter entry is `type: "dir"`, `name: "PP-CC-NN-slug"`, `label: "Plain Page Title"`,
`collapsible: true`, `collapsed: true`. Never `type: "file"` for a page folder. A chapter
lists only its own pages.

### Part 10 (S10-D1 … S10-D17) — all resolved

Resolved in `planning/structure-10.md`. **S10-D1, S10-D3 and S10-D11 were flagged; the author
confirmed by proceeding** (the S6-D1/S7-D1/S8-D1/S9-D1 precedent).

- **S10-D1 — snippet-based continues.** No `exercise/` or `solution/` folders. Capstone 2 is a
  multi-crate workspace printed entirely inline with a file tree.
- **S10-D2 — concept lifts.** Threads/`spawn`/`JoinHandle`/cross-thread `move` at 10.01.01;
  scoped threads at 10.01.02; `Arc`/`Mutex`/`RwLock`/guards/poisoning at 10.02.01;
  `Condvar`/`Once`/`OnceLock` at 10.02.02; **`Send`/`Sync` full at 10.03.01 (lifts S7-D12 and
  S8-D12)**; `mpsc` at 10.04.01; `Barrier` + concurrent testing at 10.05.01; rayon at 10.06.01;
  atomics/CAS/`fence` intro at 10.07.01; Capstone 2 at 10.08.01. Before 10.03.01, `Send`/`Sync`
  appear only as named bounds where the compiler demands them.
- **S10-D3 — command allowance.** `cargo test` is the single reminder on **10.05.01 and
  10.08.01 only** (both files). All other pages: one plain `cargo run`. Thread-count settings,
  `cargo tree`, `cargo bench`, `RUST_BACKTRACE`, rayon pool configuration in reference tables
  only. (Drift observed: D10-04.)
- **S10-D4 — determinism policy.** Every transcript is either deterministic by construction
  (collect through `join`, single producer, sorted aggregation, barrier) or explicitly labelled
  **one possible interleaving** with its guaranteed invariants beside it. Never assert an
  interleaving. Tests assert invariants — counts, sums, membership, per-thread order — never
  interleavings or timings. **No runnable program may hang.**
- **S10-D5 — ecosystem.** rayon used in programs at 10.06.01; crossbeam a reading shape at
  10.04.01 (MPMC, `scope`, `select` concepts); `parking_lot` named; Tokio not used. Manifests
  are snippets with caret requirements on verified majors; never `cargo add`.
- **S10-D6 — atomics depth.** Atomic types, `load`/`store`/`swap`, the `fetch_*` family,
  `compare_exchange` vs `compare_exchange_weak`, the CAS loop, `fence` named with one small
  demo. `SeqCst` demonstrated; `Relaxed`/`Acquire`/`Release` explained conceptually with one
  paired demo. Full model, proofs, spinlocks, lock-free structures stay at 13.08.01.
- **S10-D7 — Send/Sync scope.** Auto traits, structural derivation, `Rc` neither,
  `Cell`/`RefCell` not `Sync`, `MutexGuard` not `Send`, `Arc<T>` iff `T: Send + Sync`, the
  `assert_send`/`assert_sync` pattern. **`unsafe impl Send`/`Sync` named and never written.**
- **S10-D8 — poisoning.** One deterministic poison (worker panics holding the lock; `join`
  returns `Err`) and recovery via `PoisonError::into_inner`; `is_poisoned`, `get_mut`,
  `into_inner` named; `clear_poison` named as a reading shape with stability unasserted.
  `catch_unwind` stays closed — the demo uses `join`.
- **S10-D9 — channels.** `channel`, `sync_channel`, `Sender` cloning, `send`/`recv`/`try_recv`/
  `iter`, `recv_timeout`, disconnect-on-drop, single-consumer rule. `mpmc_channel` excluded.
- **S10-D10 — hazards.** Deadlock by lock-order inversion, livelock, starvation, lost wakeup;
  lock ordering as the repair; `Barrier`, repeated runs, invariant assertions. **No real
  deadlock is ever run** — detection via `try_lock`/timeouts; hanging variants only as
  code-to-read inside a clearly labelled container or paragraph. `loom`/`Miri` named for
  14.02.01.
- **S10-D11 — Capstone 2 shape.** A concurrent worker pipeline upgrading Capstone 1's
  analyzer; the "web crawler" realised as a bounded `Fetch` trait over a local fixture — **no
  network**. Two-crate workspace `c2-pipeline` = `c2-core` (lib) + `c2-cli` (bin) under a
  virtual root. C1's fixture, parse/report contract and every printed message preserved
  byte-for-byte; P5's stage idea informs the worker design; P6 not reused.
- **S10-D12 — rayon depth.** `par_iter`, `par_iter_mut`, `join`, ordered `collect` vs unordered
  `for_each`, work stealing, when parallelism loses. `par_bridge`, `scope`,
  `ThreadPoolBuilder`, `current_num_threads` named as reading shapes.
- **S10-D13 — visuals.** 5 Mermaid flowcharts + 2 tables; **THREAD-001** requested at 10.01.01
  because temporal overlap is the one thing a static flowchart cannot show. Every diagram a
  flowchart — no `sequenceDiagram`.
- **S10-D14 — writing-time verification.** Verified: pin, FCP list, rayon/crossbeam front
  pages, std thread surface (facts 36–48). Everything else became V10 (§10.8).
- **S10-D15 — thread-count and output house forms.** Fixed small crews (2–4); never hardcode a
  core count; `available_parallelism` named for real sizing and demonstrated once at 10.06.01
  as an observation. Asserted multi-thread output is collected and printed after joining;
  live multi-thread printing is labelled as one possible interleaving.
- **S10-D16 (author correction, after 10.01.01) — glossary/manifest row form.** Append rows
  are **single-line GFM rows** inside the fenced markdown block. The uploaded `GLOSSARY.md`
  renders each cell on its own line with a bare `|` line between rows; that is an **extraction
  artifact**, not the file's format. Never reproduce it — it pastes as broken/empty rows.
- **S10-D17 (author correction, after 10.08.01) — path labels on every code block.** Every
  file block gets its **exact path on the line above it**, outside the fence. Multi-file
  topics: each manifest and source file labelled with its workspace-relative path; a file
  printed in appended parts numbers them ("part 1 of 4", …); excerpts and fragments are
  labelled with the file and the item they belong to; output traces, file trees and diagrams
  are labelled as such, not as files. The capstone's §3–§8 blocks and several exercise
  fragments were emitted without labels (D10-03); the ordered path list was supplied in
  session and is reproduced in §13.1.

## 6. What Part 10 discharged (do not redo)

| #   | Promise                                                                                     | Discharged at |
| --- | ------------------------------------------------------------------------------------------- | ------------- |
| 1   | Threads, spawn/join, move closures; concurrency vs parallelism                              | 10.01.01      |
| 2   | Borrowing across threads; the scope API                                                     | 10.01.02      |
| 3   | `Arc` as `Rc`'s thread-safe sibling; `Mutex`/`RwLock`; poisoning; lock guards               | 10.02.01      |
| 4   | `Condvar`; `Once`/`OnceLock`                                                                | 10.02.02      |
| 5   | `Send`/`Sync` full — lifts S7-D12/S8-D12; data-race freedom (03.01.01's promise)            | 10.03.01      |
| 6   | Message passing; `mpsc`; crossbeam concepts; pipelines                                      | 10.04.01      |
| 7   | Deadlock/livelock/starvation/lost wakeup; lock ordering; testing concurrent code; `Barrier` | 10.05.01      |
| 8   | Data parallelism; rayon; work stealing                                                      | 10.06.01      |
| 9   | Atomics I; compare-exchange; fences intro                                                   | 10.07.01      |
| 10  | Capstone 2 — concurrent pipeline with a local `Fetch` seam                                  | 10.08.01      |

Glossary `(full: X)` pointers satisfied earlier remain satisfied. **Part 10 owns no
`(full: X)` discharge**, but it lifted the long-standing "named only" restriction on
`Send`/`Sync` and opened `Arc`/`Mutex`/`RwLock`.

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
  `subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`: reachable
  from `a` all true; from `d` only `d`.
- Capstone 1 / Capstone 2 fixture (shared, canonical): nine lines — TRACE auth, DEBUG cache,
  INFO auth, WARN disk, ERROR cache, INFO db, blank, BOGUS db, WARN disk. Blank line 7 skipped
  silently; line 8 the only failure (`unknown level`). Text report 12 lines; JSON summary
  `{"entries":7,"failures":1}`.
- Integer fan-out datum `1..=100`: quarters sum 325 / 950 / 1575 / 2200, total 5050;
  sum of squares 338350. Three-worker five-increment counter total 15.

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
`Slot<T>`, `Window<'a, T>`, `Handle<T>`, `Table<T>`, `Batch`, `Engine<'a>`, `Summarize`/`Named`
traits; Part 08's `Heap<T>`, `Tag`/`Stage`, `Session`, `Holder`, `Buffer`, `Restore<'a>`,
`Counter`/`Tally`/`Hits`, `SharedReadings`, `SharedLog`, `Memo`, `Lease`, `Message<'a>`,
`List<T>`/`Node<T>`/`Link<T>`/`Iter`/`IterMut`/`IntoIter`, `GenId`/`GenSlot<T>`/`GenArena<T>`,
`Graph`.

Part 09 additions: `Label` (`as_str`/`into_inner`), `sku::Sku`, `total(&[f64])`,
`byte_len(impl AsRef<str>)`, `Port` via `TryFrom<u32>`, the `ReadingError`/`ReportError`
source-chain demo, sealed `Stage` with `private::Sealed`; `docdemo` library (`add`,
`parse_reading`, `mean`, `divide`, `Sku`, `math::multiply`, `visible`/`hidden_helper`);
`demo` binary (`Entry{level,service}`, `parse_tag`, `analyze` with `#[instrument]`,
`library_work` + `with_default`, `parse_level`); serde shapes (`Reading{service,value}`,
`Level`, `Entry{level,service,tags,line}`, `Report{total_entries,failed_lines,max_level}`,
`Config{service,retries,note}`, `External`/`Internal`, `Summary`, `Outcome{Parsed,Failed}`);
I/O scratch area `target/io-demo` (`write_readings<W: Write>`, `total<R: BufRead>`,
`parse_entry`, `growth_events`); `feature-demo`, `dep-workspace` (`dep-core` + `dep-cli`),
`widget`; `Args{name,count}`, `Cli`/`Command{Analyze,Report}`, the `--path` analyzer CLI;
`work(n)`, `measure<F: FnMut>`, `growth_events(n, reserved)`, `bench-demo` with
`harness = false`.

**Capstone 1 workspace `c1-log-tool`**: root virtual manifest (resolver 3,
`workspace.package` version/edition/rust-version, `workspace.dependencies`),
`rust-toolchain.toml` (channel 1.100.1, components rustfmt/clippy), `c1-core` (`Level`,
`Entry`, `ParseError{EmptyLine,Shape,UnknownLevel}`, `parse_entry`, `Failure`, `Report`,
`Summary`, `FIXTURE`, `level_counts`, `service_counts`, `render_text`, `summary`,
`render_json`; feature `serde = ["dep:serde","dep:serde_json"]`, `default = ["serde"]`;
`#[tracing::instrument(skip(text))]` on `Report::analyze`), `c1-cli` (`Args{path,json}`,
`EnvFilter::try_from_default_env` falling back to `info`, `.with_writer(std::io::stderr)`,
`Box<dyn Error>` seam, three `try_parse_from` tests), `c1-core/tests/report.rs` (2 tests),
`.github/workflows/ci.yml`. Ex 8 adds `Report::filter_min_level` and `--min-level`.

### New in Part 10 and reusable

- **10.01.01**: the fan-out/fan-in crew over `1..=100` (`chunks(25)` + `to_vec()` +
  `Vec<JoinHandle<i32>>` + join-order fold); the detach observation; the worker-panic
  `match handle.join()` shape.
- **10.01.02**: `thread::scope` + `s.spawn` borrowing `&readings`; the borrowed fan-out
  (`chunks(25)` with no `to_vec`); three readers over one slice; `split_at_mut(2)` disjoint
  writers; `fn parallel_sum(data: &[i32], workers: usize) -> i64`.
- **10.02.01**: `Arc<Mutex<i32>>` counter (3×5 → 15); `try_lock` guard-lifetime demo;
  `RwLock` two-readers/one-writer demo; the poison-and-recover demo; `SharedTotal`
  (`Arc<Mutex<f64>>`, `add`, `total`).
- **10.02.02**: `Arc<(Mutex<bool>, Condvar)>` ready flag (`wait` loop and `wait_while`
  forms); `wait_timeout` bounded wait; `notify_all` shutdown broadcast; `Once` +
  `Arc<Mutex<i32>>` run counter; `OnceLock` `get_or_init`/`set`/`get`; `LazyTotal`
  (`OnceLock<f64>`).
- **10.03.01**: `assert_send::<T>()`/`assert_sync::<T>()`; `Readings{values,label}`;
  `Mutex<Cell<i32>>` shared through a scope; the `MutexGuard`-cannot-escape rejection and
  its drop-then-send repair; `Box<dyn Error + Send + Sync>` cross-thread seam;
  `Cache<T>` pinning exercise.
- **10.04.01**: `mpsc::channel` send/recv; `try_recv` lifecycle; cloned-`Sender` fan-in with
  `drop(tx)` and `total_cmp` sort; `recv_timeout`; `sync_channel(1)`; the three-stage
  pipeline (producer → doubler → filter → collect) giving `[14.0, 43.0]`, total 57;
  `fn parallel_sum(data: Vec<i32>, workers: usize) -> i64` via a channel per worker.
- **10.05.01**: `Barrier::new(2)` + inverted lock order + `try_lock` detection; the
  `transfer(from, to, amount)` global-order repair; the barrier-synchronized repeated
  invariant test (`concurrent_increments_are_exact`); `lock_three`.
- **10.06.01**: `sum_of_squares(&[i32])` with `par_iter`; ordered `collect` vs unordered
  `for_each`; `par_iter_mut` doubling; `rayon::join` over `split_at(50)`;
  `available_parallelism` observation; `fn parallel_map<T, U, F>(data: &[T], f: F) -> Vec<U>`.
- **10.07.01**: `Arc<AtomicUsize>` counter; `fetch_*` previous-value demo; the
  Release/Acquire payload+flag pairing; the CAS loop and the `compare_exchange_weak` loop;
  `fence` calls; `SharedCounter` (`Arc<AtomicUsize>`); the `Arc<AtomicI64>` CAS accumulator
  over `[7, 21, -3]` → 25.
- **10.08.01 Capstone 2 workspace `c2-pipeline`**: root virtual manifest (resolver 3,
  `workspace.package`, `workspace.dependencies` serde/serde_json/clap),
  `rust-toolchain.toml`, `c2-core` (`Level` with derived `Ord` + `parse`/`tag`,
  `ParseError{EmptyLine,Shape,UnknownLevel}`, `Entry{line,level,service,message}`,
  `Failure{line,message}`, `parse_entry(line, number)`, `FIXTURE`, `Report{entries,failures}`
  with `analyze`, `from_partials`, `level_counts`, `service_counts`, `render_text`,
  `summary`, `render_json`; `Summary`; `WorkItem{number,text}`, `Partial`,
  `analyze_concurrent(text, workers)`; `Fetch` trait, `LocalFetch`,
  `fetch_targets<F: Fetch + Sync>(fetcher, targets, workers)`), `c2-cli`
  (`Args{path,json,workers}` with `default_value_t = 4`, `Box<dyn Error>` seam, two
  `try_parse_from` tests), `c2-core/tests/pipeline.rs`
  (`concurrent_matches_sequential`, `local_fetch_is_sorted`). Ex 7 adds
  `Report::filter_min_level`; Ex 8 crawls with a missing target.
  **The `line` field on `Entry` is the one addition to C1's shape** — it is the sort key
  that makes concurrent aggregation deterministic.

**Reconciliation flag (extends D7-05/D8-06/D9-03):** every Part-08, Part-09 and Part-10 type
above was defined self-contained from documented behaviour, not quoted from the repo.
Reconcile against the author's carried definitions — especially C2's `Entry.line`, the
fixture timestamps, and the `String`-vs-`Cow` storage decision.

**Not carried into P3 (deliberate):** `Damaged(u32)`/`Event::Damage`/`"damaged is final"`;
`Store::counts`; `Script`/`run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                   | Owner / status                                                            |
| --- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1   | empty input                                                                                              | `ReadingError::Empty`; preserved through Part 10                          |
| 2   | not a number                                                                                             | `ReadingError::NotANumber`; reused 10.03.01 Ex 8                          |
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
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                     | P4 `ParseError`; reused 09.05.01, 09.09.01, **10.08.01**                  |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                               | `Summarize` for `Stock`; `Display` for `Stock`                            |
| 21  | stage {name}: {cause}                                                                                    | `StageError`                                                              |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                               | `Plugin::banner` default method                                           |
| 23  | {name}: {summary}                                                                                        | `Summarize::headline`                                                     |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`         | asserted as whole text in 07.11.01                                        |
| 25  | [scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57                             | 08.01.01 owned-registry demo                                              |
| 26  | drop {name} / dropping {name} / session end / holder end / buffer closed / reclaim {name} / {label}: {n} | Part 08 guard and destructor traces                                       |
| 27  | already borrowed: BorrowMutError                                                                         | 08.05.01 conflict panic — paraphrased and flagged                         |
| 28  | child sees parent {bool} / parent strong {n} / root strong {n}                                           | 08.04.01 / 08.05.01 / 08.07.02 traces                                     |
| 29  | bad reading                                                                                              | 09.01.01 source-chain demo wrapper wording                                |
| 30  | blank host                                                                                               | 09.01.01 Ex 8 `ConfigError::BlankHost`                                    |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                      | 09.09.01 `Report::render_text`; **reused byte-for-byte in 10.08.01**      |

**New in Part 10 (demo surfaces, flagged in their pages — not domain error messages):**

| #   | String                                                                                                                                                                                                                  | Owner                                                                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 32  | worker panicked / worker failed / A panicked / B panicked / worker gone / receiver gone / sender gone / stage gone / workers gone / receiver lock poisoned / lock poisoned / poisoned                                   | `expect` messages on `join`, `send`, `recv`, `lock` across Part 10            |
| 33  | worker failed mid-update / scoped worker failed / negative reading                                                                                                                                                      | deliberate panic messages in 10.02.01, 10.02.02, 10.01.01 Ex 7, 10.02.01 Ex 8 |
| 34  | String writes are infallible / summary cannot fail to serialize                                                                                                                                                         | 10.08.01 `render_text` / `render_json` `expect` messages                      |
| 35  | total {n} / successes {n} total {v} / worker {i}: ok / worker {i}: panicked / poisoned: {bool} / recovered value {n} / recovered total {v} / timed out / flag is {bool} / init runs {n} / owners {n} / owners after {n} | Part 10 observation and acceptance lines                                      |

## 9. Facts already stated — do not contradict

### Parts 01–06 (condensed)

Two failure channels: `Result`/`Option` normal, panic emergency; the axis is recoverability.
`panic!` diverges, prints to stderr, unwinds the thread. `unwrap`/`expect` consume and panic;
`Result`'s versions require `E: Debug`. `?` yields or returns; `Result` errors convert via
`From::from`; `Option` has nothing to convert. `main` may return `Result<(), E>` when
`E: Debug`. An error enum's variants are the API; `Display` user, `Debug` developer;
`std::error::Error` requires both and defaults every method. `#[from]` generates `From` +
`source()`; `#[source]` only the override. Features are additive and unify. Privacy is
module-based; struct fields private by default; enum variants inherit visibility. A package
holds at most one library and any number of binaries; integration tests link a library. Tests
are independent and parallel; `cargo test` does not run `main`. `debug_assert!` is compiled
out when debug assertions are off; `dbg!` is not. A backtrace is a stack snapshot.

`Vec` guarantees: contiguous heap buffer, no small-buffer optimization, `new()` does not
allocate, `push`/`insert` never reallocate below capacity and always do at `len == capacity`,
amortized O(1) push, never shrinks on its own; growth factor, header field order and element
drop order are not guaranteed. `String`/`&str` are always valid UTF-8; `len` counts bytes;
slicing is boundary-checked. `HashMap`/`HashSet` promise no iteration order;
`BTreeMap`/`BTreeSet` iterate in key order; `BinaryHeap` iteration is unordered; `VecDeque` is
a ring buffer. Closures capture the places they use; `move` changes ownership, not the `Fn`
family; non-capturing closures coerce to `fn`. `Iterator` has one required method `next`;
`for` desugars through `IntoIterator`; adaptors are lazy; permanent exhaustion is not a trait
promise. `sort` is stable; `sort_unstable` in place; derived `Ord` compares in declaration
order; `binary_search` on unsorted input is unspecified; `dedup` removes consecutive only.

### Part 07 additions

Monomorphization is rustc's strategy, not a language guarantee; the guarantee is static
per-type checking. A generic body is checked once against its signature; bounds are assumed
in the body and proved at each call site; adding a bound to a public generic is breaking.
Inherent methods before trait methods; trait methods need the trait in scope. Coherence: at
most one impl per trait per type; orphan rule; no specialization on stable. Derives add
matching bounds on generic parameters. Trait ladder: `Copy: Clone`; `Eq: PartialEq`;
`Ord: Eq + PartialOrd`; `Error: Debug + Display`. `f64` is `PartialEq`/`PartialOrd`/`Hash`/
`Copy`/`Default` — not `Eq`, not `Ord`; sort floats with `total_cmp`. `Hash`/`Eq` agreement is
one-directional. `Display` is never derivable; never implement `ToString`. `From` → `Into`
blanket; `TryFrom` → `TryInto` blanket; `From` → `TryFrom` with `Error = Infallible`. `AsRef`
cheap explicit view, no reflexive impl; `Borrow` adds `Hash`/`Eq`/`Ord` agreement, reflexive
impl exists. Associated types are outputs; parameters are inputs. Associated consts and GATs
make a trait not dyn compatible; `where Self: Sized` is the escape hatch. Trait objects are
DSTs behind a fat pointer; vtable layout is an implementation detail. Supertraits require both
impls. Blanket impls exclude overlapping concrete impls. Marker traits carry no methods; auto
traits are derived structurally; manual impls are `unsafe`. Every generic parameter has an
implicit `Sized` bound; `?Sized` opts out. Single-field tuple struct adds no tag;
`repr(transparent)` makes layout equivalence a guarantee; a type alias introduces no new
type. ZSTs occupy no storage; `PhantomData` is zero-sized and affects variance, dropck and
auto traits. `!` is stable in general position, uninhabited, coerces to any type; `Infallible`
is an alias. HRTB: `for<'a>` late-binds; `Fn(&str)` elides to `for<'a> Fn(&'a str)`; `'a: 'b`
region covers; `T: 'a` holds no shorter borrows.

### Part 08 additions

`Box<T>` uniquely owns one heap allocation; moving a box copies the pointer, the heap address
is unchanged. `*b` names a place; move-out-of-deref is a `Box`-only compiler special case (a
user `Deref` type gets E0507). Recursive types need indirection (E0072). `Box<dyn Trait>` owns
trait objects. `Box<dyn Error>` is the std application error seam. `Box::leak` yields an
unbounded-lifetime reference; leaking is safe and wasteful, never UB.

`Deref` is the pointer protocol; three mechanisms consult it (the `*` operator, coercion
sites, the method-candidate ladder). `DerefMut: Deref`. Array-to-slice is unsizing, not deref
coercion. Nearer deref levels win; inherent before trait. Implement `Deref` only for
pointer-like types.

Destructors are two phases. Locals reverse declaration; struct and active-variant fields
declaration order; tuples, arrays and owned slices first-to-last; parameters last, reverse
order; closure captures and `Vec` element order unspecified. `Copy` + `Drop` is E0184; moving
a field out of a `Drop` type is E0509; explicit `.drop()` calls are E0040. `drop(x)` is
`std::mem::drop`. `let _ = guard` drops at statement end; `let _guard` lives to scope end.
`take`/`replace`/`swap` move out from behind `&mut`. RAII guards restore state on every scope
exit including unwinding, but not on non-unwinding termination. Soundness must never depend
on a destructor running.

`Rc::clone` bumps a count, never clones `T`. Value drops at strong zero; the allocation frees
at weak zero. `Weak::upgrade` returns `Option<Rc<T>>`; `Weak::new` is a dangling observer.
Counts are inspection aids. `Rc` cycles leak safely. Own downward with `Rc`, point upward with
`Weak`. `Rc`/`RefCell`/`Cell` are never `Sync`; `Send` when `T` is.

Interior mutability enforces the same aliasing rule at a different time. `Cell` never lends
references. `RefCell` lends `Ref`/`RefMut` guards; conflict panics or returns `Err` through the
`try` doors. A borrow ends at guard drop, not at last use. `Rc<RefCell<T>>` gives shared
ownership plus shared mutation.

`Cow<'a, B>` is `Borrowed(&'a B)` or `Owned(B::Owned)`; `to_mut` clones if borrowed;
`into_owned` severs the lifetime. `String::from_utf8_lossy` borrows valid UTF-8 and owns the
repair, three bytes per maximal invalid subpart.

`Option<Box<Node<T>>>` is the list link that works; `take` unlinks. Default drop glue recurses
one frame per node — a stack hazard, not UB. An iterative `Drop` gives O(n) time, O(1) stack.
An arena owns every node; edges are indices; cycles are data, not leaks; traversal needs a
visited set. Handles are `Copy` and survive growth; references from `get` do not. A stale
in-range index is memory-safe and silently wrong; generation counters plus a free list restore
an honest `None`. `Handle<T>`'s trait impls are hand-written so no bound lands on `T`.

### Part 09 additions

**API design.** Promises split into compiler-checked and documentation-checked. `as_` free
borrowed, `to_` expensive, `into_` consuming; getters drop `get_`; `iter`/`iter_mut`/`into_iter`
and `Iter`/`IterMut`/`IntoIter`; error types use verb-object-error word order. The orphan rule
makes eager common-trait implementation an obligation; `Debug` on every public type. Implement
`From`/`TryFrom`, never `Into`/`TryInto`. Newtypes with private fields and validating
constructors; enums instead of `bool` flags. Borrowed-view parameters. Error types implement
`Error + Send + Sync`; `Display` lowercase without trailing punctuation; `()` is never an error
type. Libraries expose typed enums, applications erase at one seam. Semver: removing items,
adding variants, tightening bounds are major; adding items and loosening bounds are minor;
defaulted trait methods and MSRV bumps are possibly-breaking. `#[non_exhaustive]`, private
fields, sealed traits and unduplicated derived bounds keep room to change; adding
`#[non_exhaustive]` later is itself breaking.

**rustdoc.** `///` documents the following item, `//!` the enclosing one. `cargo doc` renders,
`cargo test` runs the examples. A doc test is a separate crate seeing only the public API, and
runs for library targets. Hidden `#` lines execute but are not rendered; a hidden
`# Ok::<(), E>(())` tail lets examples use `?`. Fence attributes: none = compiles and runs;
`compile_fail`; `should_panic`; `no_run`; `ignore`. Intra-doc links resolve Rust paths and warn
when broken; disambiguators `fn@`, `struct@`, `enum@`, `mod@`. `#[doc(hidden)]` suppresses
rendering, not visibility.

**tracing.** Events are moments, spans are periods, subscribers collect. With no subscriber
installed nothing is recorded. Fields: `name = value`, shorthand, `?` for `Debug`, `%` for
`Display`, dotted names, `field::Empty` + `record(&value)`; the format string becomes a field
named `message`. `enter()` returns an RAII guard that must be bound to a name; `in_scope`
returns the closure's value. `#[instrument]` creates a span per call recording arguments with
`Debug`; `skip`/`skip_all`/`fields`/`level`/`name`. Max level is one ceiling; `EnvFilter`
directives are comma-separated with per-target overrides. Libraries instrument; applications
install the subscriber. `with_default` is thread-local and scoped. Formatting is the
subscriber's choice, not a contract.

**serde.** Three roles: data structure, format, the trait pair; no runtime reflection.
`to_string` borrows, `from_str` needs the target type; both return `Result` whose error
implements `std::error::Error`. Structs → objects, unit variants → strings, `Some` → the value,
`None` → `null`, sequences → arrays. Non-finite floats become `null` and do not round-trip.
`rename`/`rename_all` change the key in both directions; `default` governs absence on input;
`skip_serializing_if` governs omission on output — pair them. Unknown keys are ignored unless
`deny_unknown_fields`. Tagging: external (default), internal (`tag`), adjacent (`tag` +
`content`), untagged (declaration-order matching, poor errors). `Value` indexing yields
`&Value`, `Null` for absent keys; `as_*` return `Option`; `json!` is untyped; map key order is
an implementation choice. Errors divide into syntax, data and truncated input.

**I/O.** Four layers: path, handle, byte stream, buffered text. `PathBuf::join` replaces the
whole path when the argument is absolute. `OsStr` may not be UTF-8; `to_string_lossy` returns
a `Cow`, `to_str` an `Option`. `fs::write` creates or truncates; `read_to_string` requires valid
UTF-8 and fails with `InvalidData` otherwise; `fs::read` returns bytes. `Read`/`Write` are
taken by value; `&mut R`/`&mut W` impls exist. `BufReader` reads ahead; `BufWriter` batches,
`flush` returns `Result`, drop flushes best-effort. `BufRead::lines` yields owned
newline-stripped `String`s as `io::Result`. `create_dir_all` is idempotent; `read_dir` order is
unspecified. `ErrorKind` is coarse and non-exhaustive. `StdoutLock` implements `Write`,
`StdinLock` implements `BufRead`; locks are RAII guards, not durability or cross-process
atomicity.

**Cargo.** Manifest = ranges, lockfile = exact resolution, feature graph = enabled code.
Features are additive; negative feature names are wrong. An optional dependency creates an
implicit feature unless `dep:` suppresses it. Unification enables the union. Resolver 3 is
MSRV-aware. Profile tables apply only from the workspace root. A workspace shares one lockfile
and one target directory; inheritance shares fields and dependency declarations, not code.
Applications commit the lockfile and use `--locked` in CI. `cargo audit` checks the lockfile
against the advisory database; `cargo deny` checks policy. Vendoring supports offline builds
and does not replace auditing. `chrono` is deprecated.

**Everyday crates.** `Duration` is a span with checked arithmetic; `Instant` is monotonic;
`SystemTime` is the wall clock and can move backwards, so `duration_since` returns `Result`.
Civil time needs a maintained crate. `rand::random_range` samples a range; degenerate ranges
are the reproducible check; an empty range panics. `args`/`var` yield `String` and panic on
invalid UTF-8; `args_os`/`var_os` yield `OsString`. Environment mutation is `unsafe` in edition
2024. `clap` derive declares the grammar; `parse` is for `main`, `try_parse_from` returns
`Result` for tests; subcommand names come from enum variants; a `PathBuf` field is parsed as a
path.

**Performance.** Dev and release differ in optimization and in two behavioural switches
(overflow checks, debug assertions). The optimizer may delete unobserved work; `black_box`
keeps inputs opaque and results required, and is a hint, not a fence. An honest harness builds
fixtures outside the timer, warms up, repeats, and reports min and median. `with_capacity(n)`
plus `n` pushes performs zero reallocations — a guarantee; the growing build's event count is
an implementation detail. `#[bench]` is nightly-only; on stable use `harness = false` with
your own `main`, an `Instant` harness, or Criterion. Sampling profilers perturb least; keep
`debug = true` in a profiled release build. `panic = "abort"` removes unwinding, so RAII guards
do not run on panic.

**Capstone 1.** The core computes; the CLI orchestrates; the dependency direction is one-way.
The core's `serde` feature is additive and default-on. Blank lines are skipped; malformed
non-blank lines are reported with 1-based line numbers. The text report is deterministic
(levels in severity order, services sorted); the JSON summary is an additional surface. Four
test layers: core unit, core integration, core doc, CLI parse. CI gates: fmt, clippy, test,
doc, audit; deny named pending a policy file.

### Part 10 additions (new — do not contradict)

**Threads.** std provides **native OS threads**, 1:1; async tasks are a different shape. A
thread is its own stack and registers inside the process's shared address space; threads are
peers with no parent/child relation; **the main thread's return shuts the whole process down**,
possibly skipping other threads' destructors. The OS schedules — your program controls work
and synchronization points, not the timetable. Default stack size is platform-dependent
(currently 2 MiB on Tier-1 platforms — an observation, not a promise); the main thread's stack
is not sized by Rust. `spawn` requires `FnOnce() -> T + Send + 'static` and `T: Send + 'static`,
and **panics if the OS refuses**; `Builder::spawn` returns `io::Result` instead. `JoinHandle`
is an owned, non-`Clone` permission; `join(self)` blocks (returns immediately if already
finished), yields `Ok(value)` or `Err(panic payload)`, and carries a **happens-before
guarantee**: everything the worker did is visible after `join` returns. Dropping a handle
**detaches** — the thread runs on, unjoinable, results and failures unobservable. Spawned
threads are unnamed by default. Per-thread order and join order are guaranteed; cross-thread
interleavings are observations. A worker panic unwinds only that thread under the default
strategy; `panic = "abort"` aborts the process instead.

**Scoped threads.** `thread::scope` joins every scoped thread before returning, on every path
including unwinding; that guarantee lets workers borrow non-`'static` locals.
`Scope<'scope, 'env>`: `'scope` is the scope call's lifetime, `'env` the borrowed data's, with
`'env` outliving `'scope`. `ScopedJoinHandle` carries `'scope` and **cannot escape**; the joined
value can. Unhandled scoped panics propagate after the automatic join — never silently lost.
`Send` is still required; scoped threads are the same native OS threads. Disjoint writers use
`split_at_mut`/`chunks_mut`; two `&mut` to one location is E0499 regardless of the scope.

**Shared state.** `Arc<T>` is `Rc` with an atomic count; `Send`/`Sync` iff `T: Send + Sync`;
`Arc::clone` bumps the count, never clones `T`. `Rc` cannot cross threads because its plain
count would race. `Mutex<T>` provides runtime mutual exclusion: `lock()` blocks and returns
`LockResult<MutexGuard<T>>`; the guard derefs to the data and **releases on drop** — scope end
for a named binding, statement end for a temporary. `lock()` takes `&self` (interior
mutability). `Arc<Mutex<T>>` is the cross-thread `Rc<RefCell<T>>`. **std mutexes are not
reentrant** — re-locking on the same thread self-deadlocks. `try_lock` reports contention
without blocking. `RwLock` allows many concurrent readers or one exclusive writer; it wins only
when reads dominate, and writer starvation is possible (fairness is an implementation detail).
**Poisoning**: a panic while holding a guard marks the mutex poisoned; later `lock()` returns
`Err(PoisonError)`; `into_inner` recovers the guard, and trusting the data is a deliberate
decision. `get_mut` bypasses locking with `&mut self`.

**Coordination.** A `Condvar` is a waiting room attached to a mutex; the **predicate lives in
the mutex-protected state**, never in the condvar. `wait` atomically releases the mutex, blocks,
and re-acquires it on wakeup, returning the guard — that atomicity prevents the lost wakeup.
Signals are **not stored**; wakeups can be spurious or stolen, so every wait re-checks the
predicate in a loop (`wait_while` is the house form). `wait_timeout` bounds the wait.
`notify_one` when any one waiter can proceed; `notify_all` when every waiter must observe the
change; waking is not running. `Once::call_once` runs a closure exactly once across threads; a
panicked initializer **poisons** it so later calls panic too. `OnceLock` is written once and
read lock-free afterwards; `set` cannot overwrite (returns `Err(value)`), `get` returns `None`
when empty, `get_or_init` blocks until the value exists.

**Send/Sync.** `T: Send` = safe to move to another thread; `T: Sync` = safe to share `&T`
across threads. **`&T: Send` iff `T: Sync`; `&mut T: Send` iff `T: Send`.** Both are auto traits
derived structurally from fields; one non-`Send` field removes `Send` from the whole type.
Negative impls opt out (`Rc` is neither); manual impls are `unsafe` and belong to Part 13.
`Cell`/`RefCell` are `Send` when `T: Send` but never `Sync`. **`Mutex<T>: Sync` when `T: Send`**
(not `T: Sync`) — the lock serializes access, so `Mutex<Cell<i32>>` is shareable. `MutexGuard`
is **not `Send`** (unlock on the locking thread), `Sync` when `T: Sync`. A bare `dyn Trait`
carries no auto traits: `Box<dyn Error>` is not `Send` unless written `Box<dyn Error + Send>`.
The `assert_send`/`assert_sync` pattern pins thread-safety at compile time. **The guarantee is
data-race freedom, not race freedom** — logic races remain possible.

**Channels.** `mpsc` is multi-producer, single-consumer. `send` **moves** a value in, `recv`
moves it out; `SendError` hands the value back. `Sender` is cloneable; `Receiver` is neither
`Clone` nor `Sync`. The channel disconnects when **every** sender drops; the receiver drains
buffered values then reports `Disconnected`/`RecvError`. `recv` blocks; `try_recv` reports
`Empty` (temporary) vs `Disconnected` (permanent); `recv_timeout` bounds the wait; `iter`
drains until disconnect. `channel()` is unbounded — `send` never blocks and the buffer can
grow without limit; `sync_channel(n)` applies **backpressure**; `sync_channel(0)` is a
rendezvous handoff. A single sender's values arrive in send order; the interleaving between
senders is unspecified. Forgetting to drop the original sender is the classic hang. Pipelines
compose channels; the disconnect cascade terminates every stage.

**Hazards.** Safe Rust prevents data races, **not** deadlock, livelock, starvation, lost
wakeups or lost updates. Deadlock needs mutual exclusion, hold-and-wait, no preemption and
circular wait; a **global lock order** breaks circular wait and is the cheapest prevention.
`try_lock` plus a barrier can expose the cycle deterministically without hanging. Livelock is
active retrying in step — break the symmetry with lock order, randomized backoff or bounded
retries. Starvation is a fairness property. `Barrier::new(n)` blocks each thread at `wait`
until all `n` arrive, then releases them together; it is reusable across generations.
Concurrent tests assert **invariants** (totals, counts, membership, per-thread order), force
overlap with a barrier, and **repeat**; `loom` and `Miri` are the exhaustive next step.

**rayon.** Data parallelism on a **work-stealing** pool: idle workers steal tasks from busier
ones. `par_iter`/`par_iter_mut` are the parallel counterparts of `iter`/`iter_mut`; the prelude
glob import brings the traits into scope. **`collect` preserves input order; `for_each` does
not.** Parallel iterators produce the same results as sequential ones; **side-effect order is
not preserved**. `rayon::join` offers two closures to the existing pool — a hint, not a thread
spawn — and blocks until both complete. Closures are gated by `Send`/`Sync` exactly as
`spawn`'s. Parallelism loses on tiny workloads, cheap per-element work and large serial
fractions. `available_parallelism` and `current_num_threads` are sizing doors, never asserted
values.

**Atomics I.** An atomic operation is indivisible **per location**, takes `&self`, and is
`Send`/`Sync`. It does not give joint atomicity across two atomics and cannot span a multi-step
section. `load`/`store`/`swap`; the `fetch_*` family returns the **previous** value;
`fetch_add`/`fetch_sub` **wrap on overflow, never panic**. Ordering is separate from atomicity:
`Relaxed` is atomic-but-unordered; `Acquire`/`Release` pair to publish data (an Acquire load
reading a Release store sees everything written before it); `SeqCst` gives one global order and
is the safe default. `compare_exchange` conditionally writes and reports the actual value on
failure; the **CAS loop** retries on contention. `compare_exchange_weak` may fail spuriously
and **must** be looped. `fence` is the standalone ordering primitive — introduced, model
deferred. A CAS loop never blocks but can retry heavily; "lock-free" is a progress guarantee,
not a speed guarantee.

**Capstone 2.** The concurrent report **equals the sequential baseline** for any worker count:
entries and failures carry 1-based line numbers and are sorted after the merge; counts iterate
ordered maps. The work queue is a bounded `sync_channel(workers * 2)`; the single-consumer
receiver is shared behind a `Mutex` whose lock covers **only the `recv`**; workers are scoped
and return private partials through `join`; the producer **drops the sender** to terminate the
cascade. The crawler is a `Fetch` trait over `LocalFetch`, document-level work items, `None` for
absence, results sorted by target. The contract test repeats across worker counts and asserts
the whole rendered text.

## 10. Verification debt

Nothing in Parts 03–10 was compiled. Compiler, Clippy, libtest and panic output shown in pages
is trimmed, paraphrased and flagged. Error codes are stable; wording is not. Never invent an
error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
Author action: paste it here when available. Known shape: several compiler-behaviour claims
plus hand-derived numeric output.

### 10.2 Part 04 — V4 (still open)

V4-01 `Option<f64>`/`Result<f64,&str>` are `Copy` · V4-02 range exhaustiveness with
associated-const endpoints · V4-03 floats rejected in patterns · V4-04 `unreachable_patterns`
is a warning · V4-05 default binding modes under `match self` · V4-06 `if let` temporaries
dropped before `else` (2024) · V4-07 `irrefutable_let_patterns` level · V4-08 `derive(Default)`
bypasses a validating constructor · V4-09 newtype adds no tag · V4-10 `for item in &mut
self.items` yields `&mut Item` · V4-11 `assert_eq!` bounds · V4-12 `Option<&str>` niche.

### 10.3 Part 05 — V5 (still open)

V5-01…03 panic transcript shape, column at method-name start, exit status "commonly 101" ·
V5-04 `Result::unwrap/expect` need `E: Debug` · V5-05…07 reflexive `From`, `Termination`,
`Try`/`FromResidual` nightly · V5-08…11 `Error` supertraits, `source()` signature, `write!`
returns `fmt::Result`, `to_string()` blanket · V5-12…14 `ParseFloatError`/`ParseIntError` Debug
and Display text, thiserror attribute→impl mapping, anyhow `chain()` order · V5-15…20 libtest
behaviours, `assert_eq!` wording, `should_panic` substring, `expect_err` bound · V5-21…23 doc
tests library-only, names embed line numbers, crate-name normalisation · V5-24…29 privacy
rules, `#[cfg(test)]`, file resolution, `pub use`, duplicate `mod` · V5-30…34 version
requirements, `default-run`, resolver 3, `dep:` syntax, lockfile practice · V5-35…42 `dbg!`
format, `#[track_caller]`, eight panic wordings, `RUST_BACKTRACE` filtering, `debug_assert!`
gating, `clippy::dbg_macro`, debugger wrappers.

### 10.4 Part 06 — V6 (still open)

V6-01 capacity trace 0→4→8→16 · V6-02 E0502 wording · V6-03 index panic wording · V6-04
`String` as `Vec<u8>` wrapper · V6-05 boundary checks · V6-06 case-mapping length changes ·
V6-07 OsString/Path output · V6-08 `HashMap::new()` no allocation · V6-09 map/set Debug ·
V6-10 BTree ordering · V6-11 VecDeque slices · V6-12 BinaryHeap costs · V6-13 capture modes ·
V6-14 closure→fn coercion · V6-15…17 combinator parameter types, `map_err(Constructor)`,
`with_context` laziness · V6-18…24 Iterator declaration, `#[must_use]`, `FusedIterator`,
zip/filter types, collect short-circuit, zero-cost model · V6-25…29 sort scratch, call counts,
`binary_search` duplicates, windows/chunks panics · V6-30 `thiserror = "2"` (verified 2.0.21) ·
V6-31 doc-test `Ok::<(), E>(())` tail convention · V6-32 BTreeMap `Index`, elision,
`read_to_string` on Stdin · V6-33 P4 test counts 7/3/2 = 12.

### 10.5 Part 07 — V7 (still open)

V7-01 monomorphization cost split · V7-02 `Vec<T, A = Global>` (verified) · V7-03…05 resolution
order, orphanck wording, `Fn` receiver table · V7-06…09 `use<>` capture cases, APIT turbofish,
two-hidden-types rejection · V7-10…11 `f64: Hash` not `Eq`, derived `Ord` field order ·
V7-12…15 `AsRef`/`Borrow` reflexivity, `String` Hash forwarding, `TryFrom` blanket conflict,
`ParseIntError` kinds · V7-16…18 GAT `where Self: 'a`, associated-const resolution,
`IntoIterator` linking bound · V7-19…21 `&mut dyn Iterator`, `where Self: Sized` default method,
fat-pointer widths · V7-22…23 supertrait reachability, `size_of_val` · V7-24…27 `Result<f64, !>`,
`Celsius::try_from` via blanket, ZST sizes, manual `Clone`/`Copy` for `Handle<T>` · V7-28…30
`Fn` elision regions, `where 'a: 'b`, `Window::first` · V7-31…33 unsize coercion at
`Engine::new`, well-formedness, P5 test counts 4/3/1 = 8.

### 10.6 Part 08 — V8 (still open)

V8-01 Deref-move in `let … else` · V8-02 `addr_of!` print/compare · V8-03 size observations
(`Message` 8200 → `SmallMessage` 16) · V8-04 `Box::leak` signature · V8-05 `into_boxed_str`/
`into_boxed_slice` shrink wording · V8-06 blanket `From` bound set for `Box<dyn Error>` ·
V8-07 E0072 wording · V8-08 E0507 for `Heap` move-out · V8-09 ladder order `Vec::len` before
slice `len` · V8-10 `Head::new(&[])` inference · V8-11 E0040/E0184/E0509 wording · V8-12
`unused_assignments` for a conditionally initialized guard · V8-13 Clippy no-destructor-drop
warning name · V8-14 `Box::take` semantics · V8-15 `weak_count` shared-weak +1 · V8-16
`make_mut` with live `Weak` · V8-17 `get_mut` no-weak, `try_unwrap` strong-only · V8-18
`Rc::from(&str)` · V8-19 E0596-family rejection for `Rc` · V8-20 `BorrowMutError` panic wording ·
V8-21 `Cell::get` `Copy` rejection; `Ref` Debug forwarding · V8-22 guard-drop timing in
`if let Ok(mut edit)` · V8-23 Weak-fixed drop order · V8-24 `Cow` Display/Debug forwarding ·
V8-25 `ToOwned` blanket; E0515/E0506 wording · V8-26 `str::replace` through Deref · V8-27
U+FFFD under `{:?}` · V8-28 partial moves out of `Box`; `IterMut` field-split reborrow ·
V8-29 `while let Some(node) = cursor` · V8-30 stack-overflow transcript non-guarantee ·
V8-31 manual trait impls for `Handle<T>` · V8-32 `PhantomData` dropck with `Arena<&str>` ·
V8-33 E0502 on get-across-add; doc-test crate name `p6_arena`.

### 10.7 Part 09 — V9 (still open)

| ID    | Claim                                                                                                                                                                                                                                                                                                                                                                                                                | Page     |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V9-01 | `as_`/`to_`/`into_` cost semantics; C-GETTER; sealed-trait program prints `scale`; `Port::try_from` outputs; source-chain `bad reading` / `caused by: not a number`; E0308-family `&String` over-narrow wording                                                                                                                                                                                                      | 09.01.01 |
| V9-02 | Doc tests see only the public API and run for library targets; hidden `# Ok::<(), E>(())` wrapper mechanism; fence-attribute pass conditions; disambiguators; broken-link lint name **not asserted**; deep rustdoc chapter URLs **not cited**                                                                                                                                                                        | 09.02.01 |
| V9-03 | Builder names `without_time`, `with_max_level`, `with_env_filter`, `finish`, `init`; `EnvFilter::new`/`from_default_env` and directive precedence; `fmt::init()` reading `RUST_LOG`; `span.record` taking the value by reference; `#[instrument]` `skip`/`fields`/`level`/`name`; `compact`/`pretty`/`with_ansi`/`with_target`/`json`/`with_writer`; transcript layout                                               | 09.03.01 |
| V9-04 | Attribute names and semantics `rename`, `rename_all` values, `default`, `skip_serializing_if` predicate signature, `skip`, `deny_unknown_fields`, `tag`, `content`, `untagged`; `to_string_pretty`; `Error::line`/`column`/`classify`; non-finite floats → `null`; serde_json map ordering and `preserve_order`; `Cow` deserializing to owned. **Option-without-default deliberately not asserted**                  | 09.04.01 |
| V9-05 | `BufRead::lines` newline stripping and final-line behaviour; `read_to_string` → `InvalidData`; `ErrorKind` Debug names and non-exhaustiveness; `PathBuf::join` absolute replacement; `read_dir` unspecified order; `BufWriter` flush/drop; `StdoutLock`/`StdinLock` contracts; `File::create` truncation                                                                                                             | 09.05.01 |
| V9-06 | Explicit feature named `serde` with `dep:serde`; `cfg_attr` derive gating; workspace inheritance dotted syntax; `resolver = "3"`; `cargo tree -e features`/`-d`, `cargo update -p`, `--locked`, `--offline`, `cargo vendor`, `cargo run -p`; default-feature unification details                                                                                                                                     | 09.06.01 |
| V9-07 | `Duration::checked_add` overflow at `u64::MAX` seconds; `Instant::elapsed`; `SystemTime::duration_since(UNIX_EPOCH)`; rand default features; empty-range panic; clap `default_value_t`/`short`/`long`/`command`/`subcommand`; `try_parse_from` argv shape; subcommand name derivation; `PathBuf` value parser; edition-2024 `unsafe` env-mutation doors                                                              | 09.07.01 |
| V9-08 | `opt-level`/`lto`/`codegen-units`/`strip`/`debug` accepted values and defaults; profiles ignored in non-root members; `panic = "abort"` ignored for test builds; `cfg!(debug_assertions)`; `black_box` semantics; `Duration` ordering and `as_nanos`/`as_millis`                                                                                                                                                     | 09.08.01 |
| V9-09 | `cfg_attr` derive with fully qualified serde paths; optional `serde` feature with `dep:` and default-on; `#[tracing::instrument]` on an associated function; `EnvFilter::try_from_default_env` fallback; `.with_writer(std::io::stderr)`; CI action versions and `rustup toolchain install` flags; `cargo clippy --workspace --all-targets`; `cargo doc --workspace --no-deps`; `cargo install cargo-audit --locked` | 09.09.01 |

### 10.8 Part 10 — V10 (new, all open)

Pages 10.01.02 onward were written **without browsing**. Everything below is taught from
established stable behaviour and must be re-verified when tools return.

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Page     |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V10-01 | Exact `thread::scope` / `Scope::spawn` generic signatures and bound ordering (**no verbatim signature asserted in the page**); `Scope<'scope, 'env>` two-lifetime shape; auto-join on every path incl. unwinding; unhandled scoped panic propagation; `ScopedJoinHandle` cannot escape; `Send` unchanged; `split_at_mut`/`chunks_mut` disjointness; E0499 for two `&mut` captures; escaping-handle rejection described in prose with **no error code asserted** | 10.01.02 |
| V10-02 | `Arc`/`Mutex`/`RwLock` surfaces: `lock`/`try_lock`/`read`/`write`/`try_read`/`try_write` return types; `LockResult`/`TryLockError::WouldBlock`; guard deref and drop-release; `MutexGuard: !Send`; `Arc: Send/Sync` iff `T: Send+Sync`; `Rc: !Send`; poisoning semantics and `PoisonError::into_inner`; `is_poisoned`/`get_mut`/`into_inner`; **`clear_poison` stability deliberately unasserted**                                                              | 10.02.01 |
| V10-03 | `Condvar` `wait`/`wait_while`/`wait_timeout`/`wait_timeout_while` return shapes; `WaitTimeoutResult::timed_out`; `notify_one`/`notify_all`; atomic release-and-wait; spurious wakeups; `Once::call_once` exactly-once and panic-poisoning; `OnceLock` `new`/`get`/`set`/`get_or_init`/`get_mut`; `set` returning `Err(value)`; `Sync` vs `OnceCell`; `LazyLock` named only                                                                                      | 10.02.02 |
| V10-04 | `Send`/`Sync` definitions and the `&T: Send` iff `T: Sync` / `&mut T: Send` iff `T: Send` rules; auto-trait structural derivation and negative impls; the standard-type matrix; `Mutex<T>: Sync` iff `T: Send`; `MutexGuard` `!Send` / `Sync` iff `T: Sync`; bare `dyn Trait` carries no auto traits; C-SEND-SYNC pattern. **`RwLock` guard auto-trait bounds deliberately not asserted precisely**                                                             | 10.03.01 |
| V10-05 | `mpsc` surface: `channel`/`sync_channel`; `Sender`/`SyncSender`/`Receiver` methods; `SendError`/`RecvError`/`TryRecvError`/`RecvTimeoutError` variants and their `Debug` renderings; `Sender: Clone + Sync`; `Receiver: !Clone + !Sync`; disconnect-on-last-sender-drop; per-sender FIFO; `sync_channel(0)` rendezvous. **crossbeam `select` shape not asserted**                                                                                               | 10.04.01 |
| V10-06 | `Barrier::new`/`wait` semantics and reusable generations; `try_lock`; `thread::yield_now`/`panicking`; `Condvar::wait_while` atomicity; the four deadlock conditions and lock-order reasoning                                                                                                                                                                                                                                                                   | 10.05.01 |
| V10-07 | rayon **method-level** APIs: `par_iter_mut`, `into_par_iter`, `collect` ordering, `for_each` unordered, `rayon::join` closure-pair/tuple return, `current_num_threads`, `par_chunks`, `reduce`/`fold`, and the `Sync + Send` bounds on parallel closures; `available_parallelism` return shape (`NonZeroUsize::get`). Front page verified (fact 49); manifest `rayon = "1.12"` on the verified major                                                            | 10.06.01 |
| V10-08 | Atomic surfaces: constructors, `load`/`store`/`swap`/`fetch_add`/`fetch_sub`/`fetch_max`/`fetch_min`, previous-value returns; two-ordering `compare_exchange`; weak spurious failure; `fetch_add` wrapping; `Ordering` variants and Release/Acquire visibility; `fence`; atomic types `Send`/`Sync` and `&self` interior mutability                                                                                                                             | 10.07.01 |
| V10-09 | `sync_channel` blocking/disconnect contracts; the `Mutex<Receiver>` scoped-borrow pattern (`Receiver: Send`, `Mutex<T>: Sync` iff `T: Send`); `sort_by_key`/`retain`/`extend`; `BTreeMap` ordering; `splitn(4, char::is_whitespace)` pattern impl; clap `default_value_t`/`try_parse_from`; **serde struct-field serialization order**; `fs::read_to_string`; `cargo test` at a virtual root testing all members; `cargo run` from the `c2-cli` directory       | 10.08.01 |
| V10-10 | Every doc URL cited in Part 10 (std thread/sync/atomic pages, Book ch16-01…16-04, Reference special-types-and-traits, API Guidelines interoperability, docs.rs rayon, rayon repo, Cargo workspaces, docs.rs clap) — the std thread pages and Book ch16-01 were fetched; the rest were not re-verified                                                                                                                                                           | all      |

### 10.9 Numeric spot-checks — Parts 04–08 (carried, hand-derived)

Part 04: 04.01.01 §5 `true 21.5` / `false -999` / `21.5`; §7 `"héllo"` len 6; Ex 2 36.6 °C →
97.88 → 97.9. 04.01.02 Sensor 21.500 / Report 21.50. 04.02.01 write 6 bytes; circle 3.14
6.28, rect 12.00 14.00. 04.03.01 21.5 / -999 / not a number; 25.5/3 = 8.5. 04.04.01
7/42/500. 04.04.02 cursor total 25.5. 04.05.01 97.9; 7→44.6, 21.5→70.7, −3→26.6; 80,1023
rejected. 04.06.01 totals 5→12; (5,0,1)→(2,3,1). All `checked_add(u32::MAX, 1)` → `None`.

Part 05: 05.01.01 panic at `12:37`; Ex 2 `13:41`. 05.02.01 8.5, `Error: BadReading(NotANumber)`.
05.04.01 2-test/9-test summaries, `left: Ok(Available(12))`. 05.05.01 A 2/2/1, B +5 doc,
C +1 integration. 05.06.01 seven lines, 3 tests. 05.06.02 8.5, 3 unit + 2 integration.
05.07.01 A-1, 1 unit. 05.08.01 panic 14:29. 05.09.01 nine-row session, totals 5→12,
7 + 2 + 3 + 2 = 14 tests.

Part 06: 06.01.01 capacity 0,4,4,4,4,8,8,8,8,16; Store total 5 / found B-2 / total 9 / items 5;
totals 25.5 ×3; `[14.0, 43.0, -6.0]`. 06.02.01 6/5 → 13/12; boundaries 0,1,3,4,5. 06.03.01
tally 9/Some(3)/Some(1)/None/11. 06.04.01 eager 1 / lazy 0. 06.05.02 sum 37, product -5292.
06.06.01 Ok(2)/Err(4)/Err(0); partition 1 4; means 14.25/9.25/4.5. 06.07.01 7 entries,
5 levels, 4 services, `line 8: unknown level`; 12 tests.

Part 07: 07.01.01 A `7/3`; C `[14.0, 43.0, -6.0]`; Window 3. 07.03.01 E 28/10/2; F 51.
07.04.01 G `0 0 / 0 / "" / 0`. 07.05.01 Fahrenheit(70.7) ×2, (44.6), (26.6). 07.06.01 D
`false true / 1024 65535 / 65535`; F 25.5. 07.07.01 E 25.5/51; F thin 8 / fat 16 / words 2.
07.08.01 F 8/8/5/24. 07.09.01 C six size lines; D `0 1` / `4 4`. 07.10.01 C 5. 07.11.01 C
stages 2 / `[14.0, 43.0]`; report five lines; 8 tests (4/3/1).

Part 08: load-bearing values are A `7/7/21.5/22.5`, C `25.5/25.5/true`, F count 2 / total 57,
H `true/true/true/8200 16`; 08.02.01 A `3/[7.0,21.5,-3.0]/25.5`; 08.03.01 drop traces (7, 6, 2,
6, 5, 3, 7, 2 lines); 08.04.01 counts 1/2/3 and cycle 2,2→1,2→1,1; 08.05.01 hits 3/4, `37.5`,
memo `12586269025` / computes 49; 08.06.01 lossy len 6, upper len 6; 08.07.01 built 100000 /
dropped; 08.07.02 P6 summary 3/2/1, Ex 7 `Some(2)/None/Some(0)`.

### 10.10 Numeric spot-checks — Part 09 (hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 09.01.01 | A `A-1` ×3; B `ok A-1` / `err sku is blank`; C `25.5` ×3; D `6` ×3; E `Err("privileged port")` / `Err("out of range")` / `Ok(Port(8080))`; F `bad reading` / `caused by: not a number`; sealed `scale`; Ex 2 `A-1` ×2; Ex 3 as B; Ex 5 `hello`; Ex 6 `25.5` / `28.5`; Ex 7 four lines ending `privileged port`; Ex 8 `host example.com` / `Err(BlankHost)`          |
| 09.02.01 | doc-test counts A 1, B 1, C 1, D 3, E 1, F 0, G 2; Ex 2 one; Ex 3 `Some(7)`; Ex 5 one; Ex 6 one; Ex 7 two; Ex 8 four                                                                                                                                                                                                                                                |
| 09.03.01 | A 3 lines; B 4; C 3 then 2; D 3; E 2; F 1; G 6; Ex 2 three; Ex 3 three; Ex 5 one; Ex 6 one; Ex 7 three; Ex 8 six                                                                                                                                                                                                                                                    |
| 09.04.01 | A 2 lines; B 3 ending `null`; C 2; D 3; E 4; F 5 (json! key order flagged); G 3 failures; H 4; Ex 2 two; Ex 3 three; Ex 5 `Config { service: "auth", retries: 0 }`; Ex 6 two; Ex 7 three; Ex 8 two                                                                                                                                                                  |
| 09.05.01 | A 4 lines; B 4 ending 14; C `25.5`; D 3 readings; E `["a.txt", "b.txt"]`; F 3 lines; G `NotFound` / `InvalidData`; H 6 lines; Ex 2 four ending 14; Ex 3 three; Ex 4 `before 0` / `after 14`; Ex 5 `bytes 2` / `chars 2`; Ex 6 sorted three; Ex 7 six; Ex 8 two                                                                                                      |
| 09.06.01 | A default `entries 7`; A with serde `entries 7` + `{"entries":7}`; B `25.5`; Ex 2 `LOUD` / `quiet`                                                                                                                                                                                                                                                                  |
| 09.07.01 | A `1 500` / `3000` / `None`; B `499500` / `true`; C `true`; rand `true` / `7` / `true`; env five booleans; clap `Hello world!`; try-parse `Ok(3)` / `true`; subcommand `no subcommand`; H `entries 2` / `failures 1`; Ex 2 three; Ex 3 `0 7 true`; Ex 5 `Hello world!` / `no name supplied`; Ex 6 `absent`; Ex 7 `tick` / `Ok(3)`; Ex 8 three                       |
| 09.08.01 | A dev `true / 4 / None`, release `false / 4 / None`; overflow dev panic, release `4`; B checksum `19999900000`; C `25.5` / `true`; D `true` / `true`; E runs 1000 / total 25.5; F entries 2 / failures 2 / first INFO auth; Ex 3 checksum `4999950000`; Ex 6 `25.5` / `true`; Ex 7 three ending `reallocations 0`; Ex 8 `entries 90000` / `failures 10000` / `true` |
| 09.09.01 | fixture 7 entries / 1 failure at line 8; levels TRACE 1 / DEBUG 1 / INFO 2 / WARN 2 / ERROR 1; services auth 2 / cache 2 / db 1 / disk 2; text report 12 lines; JSON `{"entries":7,"failures":1}`; Ex 8 filtered WARN count 3; test counts core unit 3 (4 after Ex 3, 5 after Ex 8), integration 2, doc 1, CLI parse 3                                              |

All nanosecond/millisecond figures and all tracing/fmt transcript layouts in Part 09 are
illustrative observations, explicitly labelled in the pages.

### 10.11 Numeric spot-checks — Part 10 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10.01.01 | A `main: before spawn` / `main: after spawn` / `worker returned 42`; §4 A/B demo labelled one possible interleaving (7 lines, `main: both joined` last, **20** possible worker-line orders); §5 `25.5`, then `[7.0, 21.5, -3.0]` / `25.5`; §6 `325 / 950 / 1575 / 2200 / total 5050`; §7 `worker panicked; main continues` / `main still running`, exit 0; §8 detach labelled observation; Ex 3 **6** interleavings; Ex 4 `25.5` + `[7.0, 21.5, -3.0]`; Ex 5 bug `total 4725`, fix `total 5050`; Ex 6 `5050 / 5050 / 0 / 7 / 5050`; Ex 7 `worker 0: ok / worker 1: ok / worker 2: panicked / successes 2 total 28.5`, exit 0 |
| 10.01.02 | A `25.5` + `[7.0, 21.5, -3.0]`; B `325 / 950 / 1575 / 2200 / total 5050`; C `sum 25.5 / negatives 1 / above 10 1`; D `[14.0, 43.0, -6.0]`; E fix `25.5`; F `worker panicked; scope continues` / `main still running`, exit 0; Ex 6 `5050 / 5050 / 0 / 7 / 5050`; Ex 7 `before: sum 25.5 negatives 1 above 10 1` / `doubled [14.0, 43.0, -6.0]` / `after: sum 57`                                                                                                                                                                                                                                                             |
| 10.02.01 | A `owners 1` / `25.5` ×3 / `owners after 1`; B `total 15`; §6 `false / true / false / value 2`; C `readers 7 7` / `writer can enter: false` / `after write 42`; D `poisoned: true` / `recovered value 7`, exit 0; Ex 2 `total 15`; Ex 3 `false / true / false / 2`; Ex 4 as C; Ex 5 `25.5`; Ex 6 fix `total 10`; Ex 7 `total 25.5`; Ex 8 `poisoned: true` / `recovered total 25.5`, exit 0                                                                                                                                                                                                                                   |
| 10.02.02 | A and `wait_while` variant `worker: ready` / `main: joined`; B `timed out: true` / `flag is false`; C `worker 0: shutdown` / `worker 1: shutdown` / `main: joined 0` / `main: joined 1`; D `init runs 1` ×3; E `total 25.5` ×3 and `before None` / `first set Ok(())` / `second set Err(42)` / `value Some(7)`; Ex 3 `worker: count 1` / `main: joined`; Ex 5 fix `worker: ready` / `main: joined`; Ex 6 `total 25.5` ×3                                                                                                                                                                                                     |
| 10.03.01 | A `25.5`; B `7 / 7`; C `8`; D `3`; E fix `7`; F `3`; §9 `Config is Send + Sync`; §10 `bounded error is Send + Sync`; Ex 2 `Readings is Send + Sync`; Ex 4 `3`; Ex 5 `7`; Ex 6 fix `3`; Ex 7 `Cache<String> is Send + Sync`; Ex 8 `ok 21.5` / `err not a number`                                                                                                                                                                                                                                                                                                                                                              |
| 10.04.01 | A `7 / 21.5 / -3`; B `Err(Empty)` / `Ok(7)` / `Err(Disconnected)` / `Err(RecvError)`; C `[-3.0, 7.0, 21.5]`; D `timed out`; E `[7.0, 21.5, -3.0]`; F `[14.0, 43.0]` / `total 57`; Ex 5 fix `7 / 21.5 / -3`; Ex 6 fix `got 7`; Ex 7 `5050 / 0 / 7 / 5050`; Ex 8 `[14.0, 43.0]` / `total 57`                                                                                                                                                                                                                                                                                                                                   |
| 10.05.01 | A `thread 0: second lock blocked = true` / `thread 1: second lock blocked = true`; B `a 100 b 100`; C `total 15`; Ex 2 `a 100 b 100`; Ex 3 `b blocked: false` / `a blocked: true` / `a blocked after drop: false`; Ex 5 fix `a 100 b 100`; Ex 6 fix `worker: ready` / `main: joined`; Ex 7 `sum 6` ×2; Ex 8 asserts 15 across 100 runs                                                                                                                                                                                                                                                                                       |
| 10.06.01 | `25.5`; sum of squares `338350`; collect `[14.0, 43.0, -6.0]`; `for_each` labelled observation; `par_iter_mut` `[14.0, 43.0, -6.0]`; `join` `5050`; C `25.5 25.5`; D parallelism estimate labelled observation; Ex 6 fix1 `14 / 43 / -6`, fix2 `-6 / 14 / 43`; Ex 8 `[14.0, 43.0, -6.0]` / `57`                                                                                                                                                                                                                                                                                                                              |
| 10.07.01 | A `total 15`; load/store/swap `7 / 21 / old 21 / now 42`; fetch family `7 / 10 / 8 / 20 / 5`; `AtomicBool` `false / true / old true`; B `payload 42` / `ready true`; CAS loop `total 15`; weak CAS `total 15`; fence `42`; Ex 6 fix `total 1`; Ex 8 `total 25`                                                                                                                                                                                                                                                                                                                                                               |
| 10.08.01 | baseline 12-line report + `{"entries":7,"failures":1}`; skeleton demo `25.5`; Ex 2 `total 55`; Ex 3 nine-line report (entries 3, failure line 4, message `expected: TIMESTAMP LEVEL SERVICE MESSAGE`); Ex 5 fix `total 55`; Ex 6 sorted a.log/b.log; Ex 7 eight-line filtered report (entries 3, WARN 2 / ERROR 1, cache 1 / disk 2); Ex 8 three sorted lines; test counts 2 integration + 1 doc + 2 CLI = 5                                                                                                                                                                                                                 |

## 11. Glossary

`GLOSSARY.md` is extended per page; emit append-only rows inside a fenced markdown block
(S8-D15), as **single-line GFM rows** (S10-D16), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` now ends at `Level filter` (09.09.01) —
**Part 09's 88 rows are merged**; the gap flagged in `PROJECT-STATE-10.md` §11 is closed.
**Part 10's 104 rows are NOT merged.** Append only genuinely new Part 11 terms; do not re-emit
Part 10 rows blindly.

### Part 10 rows emitted, by page (term names only, for the author's merge)

| Page     | Rows | Terms                                                                                                                                                                                                       |
| -------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10.01.01 | 12   | Concurrency; Parallelism; Thread; Main thread; spawn; JoinHandle; join; Detached thread; Interleaving; Interleaving invariant; Fan-out / fan-in; Thread panic isolation                                     |
| 10.01.02 | 7    | Scoped thread; Thread scope; Scope lifetime ('scope); Environment lifetime ('env); ScopedJoinHandle; Automatic join; Disjoint mutable borrow                                                                |
| 10.02.01 | 11   | Arc; Mutex; Lock guard; Critical section; Contention; try_lock; Poisoning; RwLock; Reader-writer semantics; Reentrant lock; Arc<Mutex<T>>                                                                   |
| 10.02.02 | 8    | Condition variable (Condvar); Predicate (condition); Lost wakeup; Spurious wakeup; notify_one / notify_all; One-time initialization (Once); OnceLock; wait_while                                            |
| 10.03.01 | 7    | Send; Sync; Auto-trait derivation; Negative impl; assert_send / assert_sync; Send + Sync trait object; Data-race freedom                                                                                    |
| 10.04.01 | 12   | Channel (mpsc); Sender; Receiver; Unbounded channel; Bounded channel (sync_channel); Rendezvous channel; Backpressure; Disconnect (channel); try_recv; recv_timeout; Fan-in (channels); Pipeline (channels) |
| 10.05.01 | 10   | Logic hazard; Wait-for graph; Deadlock; Lock order; Livelock; Starvation; Barrier; Invariant test; Hold-and-wait; Circular wait                                                                             |
| 10.06.01 | 8    | Data parallelism; Work stealing; Parallel iterator (rayon); Ordered collect; Unordered for_each; join (rayon); Global thread pool (rayon); Parallelism overhead                                             |
| 10.07.01 | 13   | Atomic operation; Atomic type; Read-modify-write (RMW); fetch_add; compare_exchange; compare_exchange_weak; CAS loop; Memory ordering; SeqCst; Relaxed ordering; Acquire / Release; fence; ABA problem      |
| 10.08.01 | 10   | Work item; Partial report; Deterministic aggregation; Shared receiver; Fetch boundary; Local fixture fetcher; Queue capacity policy; Granularity choice; Contract test; Termination signal                  |

**Naming caution for Part 11.** Collisions already in the glossary that Part 11 must qualify:
`Task` vs `Thread` (10.01.01); `Channel (mpsc)` (10.04.01) vs async channels; `join` (10.01.01)
and `join (rayon)` (10.06.01) vs `JoinHandle`/`tokio::join!`; `spawn` (10.01.01) vs task spawn;
`Scope` (02.01.01) / `Thread scope` (10.01.02) vs async scope; `Barrier` (10.05.01);
`Ordering` (07.04.01) vs `Memory ordering` (10.07.01); `Event`/`Span`/`Target`/`Level` already
carry `(tracing)`-qualified rows; `Backpressure` (10.04.01) applies to async streams too —
reuse, do not redefine; `Send`/`Sync` (10.03.01) are now full — reuse, do not re-derive.

### Rows with a `(full: X)` pointer still open

- `#[track_caller]` (05.08.01 → 12.03.01) — stays closed.
- **`Self-referential struct` (03.09.01 → 08.07 ✔, 11.04) — 11.04.01 discharges the second half.**
- `Default type parameter` (07.01.01 → 13.07.01).
- `Const generic parameter` (07.01.01 → 12.04.01).
- `Fat pointer` (03.07.01 → 13.03).
- `Transparent representation` (07.09.01 → 13.03.01).
- `UnsafeCell` (08.05.01 → 13.04.01).

Part 11 **lifts** async, Tokio, `Pin`/`Unpin` and locks-across-`await` from the closed list, and
discharges the `Self-referential struct` pointer at 11.04.01.

## 12. Manifests and assets

`manifest/source_register.md` — **one row**, added at 08.07.01:

| #   | Source                                         | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | ---------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |

Parts 09 and 10 added none (all sources reference-only). **Part 11 recommendation:
reference-only throughout** — the Async Book and Tokio docs are references, not adapted text.

`manifest/asset_manifest.md` — pending, **seven rows**:

| ID         | Page     | Suggested path                               |
| ---------- | -------- | -------------------------------------------- |
| BUGS-001   | 03.01.01 | (Part 03 request)                            |
| MOVES-001  | 03.03.01 | (Part 03 request)                            |
| BORROW-001 | 03.05.01 | (Part 03 request)                            |
| VEC-001    | 06.01.01 | public/img/part-06/vec-001-growth.svg        |
| RC-001     | 08.04.01 | public/img/part-08/rc-001-refcounts.svg      |
| LIST-001   | 08.07.01 | public/img/part-08/list-001-push-pop.svg     |
| THREAD-001 | 10.01.01 | public/img/part-10/thread-001-spawn-join.svg |

THREAD-001 row as emitted (append-only, single-line):

```markdown
| THREAD-001 | Animated diagram | 10.01.01 | Spawn/join timeline: two stacks, OS-scheduled overlap, join wait, result handback | public/img/part-10/thread-001-spawn-join.svg | Pending |
```

Parts 04, 05, 07 and 09 added none. **Part 11 plans 11 visuals** — decide the split at
structure time (S11-D14). Never create or claim to create image files.

## 13. Known defects awaiting author decision

### Carried (unchanged)

| ID       | Page                                   | Issue                                                                                               | Suggested fix                                                                                                                    |
| -------- | -------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D4-01…05 | Part 04                                | see the Part 04 review notes                                                                        | author decides                                                                                                                   |
| D5-01    | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                          | delete it; English-only violation. Reported seven times                                                                          |
| D5-02    | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                      | reconcile against 04.06.01                                                                                                       |
| D5-04    | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                       | log the scope note in `BASELINE-v1.0.md`                                                                                         |
| D5-05    | 05.01.01                               | four crate files emitted then withdrawn                                                             | confirm deleted from the repo                                                                                                    |
| D5-06    | Part 05/07/08/09/10 roots              | folder names may have been shortened                                                                | confirm root `_meta.json` matches each part folder                                                                               |
| D5-08    | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                         | reconcile with the author's P2                                                                                                   |
| D6-01    | 06.03.02 §3                            | `BTreeSet` example printed twice                                                                    | delete the first block and the sentence                                                                                          |
| D6-02    | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                               | confirm this reading of S5-D8 (within-page reuse is legal)                                                                       |
| D6-03    | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                              | reconcile; 06.06.01 states the contract                                                                                          |
| D7-01    | 07.08.01 Ex 7                          | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                   | make `Audited` a supertrait of `Publish`, or drop the marker                                                                     |
| D7-02    | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                                | correct the block, or switch to `{}`                                                                                             |
| D7-03    | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}`                                         | pick one form                                                                                                                    |
| D7-04    | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                                  | use a data set that does                                                                                                         |
| D7-05    | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                              | reconcile against the repo                                                                                                       |
| D7-06    | 07.11.01 doc test                      | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                   | confirm, or revisit                                                                                                              |
| D7-07    | 07.01.01, 07.02.01                     | isolated `## Worked examples` section                                                               | author removed these personally; do not re-emit                                                                                  |
| D8-01    | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer                                            | compute the sum from the returned box                                                                                            |
| D8-02    | 08.01.01 Ex 6 note 3                   | muddled self-correcting sentence about `Box::leak`                                                  | rewrite                                                                                                                          |
| D8-03    | 08.07.01 Further reading               | mandated opener literally untrue on an adapted page; kept plus a `:::note Attribution`              | author confirms wording or supplies a rule                                                                                       |
| D8-04    | 08.07.01 Ex 7 note 2                   | awkward tail-pointer phrasing                                                                       | trim                                                                                                                             |
| D8-05    | 08.07.02 §7 `tests/tree.rs`            | `assert_eq!(g.neighbors(0).len(), 0)` on an empty `Graph` panics — the test as written fails        | delete those lines or build a node first. **Outright error; fix before shipping**                                                |
| D8-06    | 08.07.02                               | `Handle<T>` marker parameter is the value type                                                      | reconcile with 07.09.01                                                                                                          |
| D9-01    | `ch-01-api-design/_meta.json`          | still `type: "file"` for the page folder                                                            | apply S9-D16: one `dir` entry named `09-01-01-api-design`, label `API Design`, collapsible and collapsed true. **Author action** |
| D9-02    | `ch-02-docs/_meta.json`                | wrong type and a page listed under the wrong chapter                                                | author corrected personally; do not re-emit                                                                                      |
| D9-03    | 09.09.01 §4                            | capstone owns entry fields as `String`, not the `Cow` shape S9-D11 recommended                      | author confirms, or requests the `Cow` upgrade with `into_owned` at the serialization boundary                                   |
| D9-04    | 09.09.01 §9                            | CI action versions and `rustup toolchain install` flags unverified; deny gate named but not enabled | verify at `UPDATE REFERENCES`; add a `deny.toml` when policy is decided                                                          |
| D9-05    | 09.02.01 Further reading               | only the rustdoc Book root cited; deep chapter URLs omitted as unverified                           | add the documentation-tests and intra-doc-links links once verified                                                              |
| D9-06    | 09.04.01 §6                            | whether an `Option` field tolerates absence without `#[serde(default)]` deliberately not asserted   | verify and state, or keep the always-pair house form                                                                             |
| D9-07    | 09.07.01                               | clap MSRV discrepancy: crate metadata 1.85 vs docs prose 1.74                                       | page asserts neither; resolve at `UPDATE REFERENCES`                                                                             |
| D9-08    | 09.03.01, 09.05.01, 09.07.01, 09.08.01 | transcripts contain illustrative timing/formatting values, flagged in-page                          | verify by running; adjust observation columns, never guaranteed ones                                                             |
| D9-09    | GLOSSARY                               | Part 09's 88 rows unmerged                                                                          | **RESOLVED** — merged in the uploaded glossary                                                                                   |

### New from Part 10

| ID     | Page                                          | Issue                                                                                                                                                             | Suggested fix                                                             |
| ------ | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| D10-01 | 10.04.01–10.08.01 review notes                | notes said "today 2026-12-20"; the session date is 2026-12-19                                                                                                     | notes only; pages assert no date. Corrected in §3                         |
| D10-02 | 10.01.01 review note                          | glossary rows emitted in the uploaded file's wrapped multi-line form, pasting as broken rows                                                                      | **corrected in session**; re-emitted as single-line rows; now S10-D16     |
| D10-03 | 10.08.01 §3–§8 and several exercise fragments | code blocks emitted without path labels                                                                                                                           | **corrected in session**; ordered path list supplied (§13.1); now S10-D17 |
| D10-04 | 10.05.01, 10.08.01 opening notes              | after the `cargo test` reminder, the note also mentions the run command ("also run as binaries with the usual run command") — a second command reminder in spirit | trim to one reminder; move the alternative to the gates/reference table   |
| D10-05 | 10.02.01, 10.03.01, 10.07.01                  | 13–14 numbered H2 sections instead of the 10–12 target (an extra topic section pushed the count)                                                                  | author confirms the drift or merges two topic sections; content is sound  |
| D10-06 | 10.02.02 §4                                   | the single-check program is labelled code-to-read but, unlike §5, cannot actually hang — it can print a wrong flag                                                | reword the label to "may print a wrong value" rather than implying a hang |
| D10-07 | 10.06.01                                      | rayon method-level APIs used without re-verification (front page only was fetched)                                                                                | V10-07; verify at `UPDATE REFERENCES`                                     |
| D10-08 | 10.08.01                                      | `Entry.line` added to C1's shape; fixture timestamps invented self-contained                                                                                      | reconcile against the repo's C1 (extends D9-03)                           |
| D10-09 | GLOSSARY                                      | Part 10's 104 rows unmerged                                                                                                                                       | author merges (§11)                                                       |
| D10-10 | 10.02.01 §9, 10.07.01 §9                      | `clear_poison` stability and `RwLock` guard auto-trait bounds deliberately unasserted                                                                             | verify and state, or keep as reading shapes                               |

### 13.1 Capstone 2 code-block path list (supplied in session, for the author's annotation)

`lesson.mdx`, in block order:

1. Mermaid flowchart (§2) — diagram, not a file.
2. `c2-pipeline/` — file tree (`text`, §3).
3. `c2-pipeline/Cargo.toml` — virtual workspace root.
4. `c2-pipeline/rust-toolchain.toml`
5. `c2-pipeline/c2-core/Cargo.toml`
6. `c2-pipeline/c2-cli/Cargo.toml`
7. `c2-pipeline/c2-core/src/lib.rs` — part 1 of 4: imports, `Level`, `ParseError`, `Entry`,
   `Failure`, `parse_entry`, `FIXTURE`.
8. `c2-pipeline/c2-core/src/lib.rs` — part 2 of 4, appended: `Report`, `Summary`,
   `impl Report` (`analyze`, counts, `render_text`, `summary`, `render_json`).
9. Output trace — `render_text()`, 12 lines.
10. Output trace — `render_json()`.
11. `src/main.rs` — standalone skeleton demo (§5), reader's own project; **not** a workspace file.
12. Output trace — `25.5`.
13. `c2-pipeline/c2-core/src/lib.rs` — part 3 of 4, appended: `WorkItem`, `Partial`,
    `analyze_concurrent`, `Report::from_partials`.
14. `c2-pipeline/c2-core/src/lib.rs` — part 4 of 4, appended: `Fetch`, `LocalFetch`,
    `fetch_targets`. (Carried no part label in the page.)
15. `c2-pipeline/c2-cli/src/main.rs` — whole file, including its `#[cfg(test)] mod tests`.
16. `c2-pipeline/c2-core/tests/pipeline.rs` — whole file.

`exercises.mdx`, in block order:

1. Ex 2 acceptance — output trace (`total 55`).
2. Ex 2 solution — `src/main.rs`, standalone.
3. Ex 3 input — `let text = …` snippet for a `main` using the lesson's `c2-core`.
4. Ex 3 solution — output trace, 9-line report.
5. Ex 4 — excerpt of `c2-pipeline/c2-core/src/lib.rs` (`Report::from_partials`).
6. Ex 5 — `src/main.rs`, standalone, code to read (do not run).
7. Ex 5 fix — fragment replacing the send-loop/join tail inside that program's
   `thread::scope` closure.
8. Ex 5 — output trace (`total 55`).
9. Ex 6 — excerpt: tail of `fetch_targets` in `c2-pipeline/c2-core/src/lib.rs`.
10. Ex 6 fix — same excerpt restored, same location.
11. Ex 7 acceptance — `c2-pipeline/c2-cli/src/main.rs`, replace `main`.
12. Ex 7 — output trace, 8-line filtered report.
13. Ex 7 solution — `c2-pipeline/c2-core/src/lib.rs`, method added inside `impl Report`.
14. Ex 8 acceptance — output trace, 3 sorted lines.
15. Ex 8 solution — `c2-pipeline/c2-cli/src/main.rs`, replace `main`.

Every single-file program on 10.01.01–10.07.01 is `src/main.rs` in the reader's own project;
the only manifest snippet is 10.06.01's `Cargo.toml` `[dependencies]` line.

## 14. Part 11 plan

**Part 11 — Asynchronous Programming [I/A]. 9 pages, 72 exercises, 11 planned visuals.**

Chapters (labels verbatim from `page_index.md`): 11.01 Why async · 11.02 Futures ·
11.03 Executors · 11.04 Pin · 11.05 Tokio · 11.06 Async communication · 11.07 Cancellation ·
11.08 Async traits/pitfalls · 11.09 Capstone 3.

| ID       | Title                     | Scope                                                  | Tier | Ex  | Vis                              | XPrereq |
| -------- | ------------------------- | ------------------------------------------------------ | ---- | --- | -------------------------------- | ------- |
| 11.01.01 | Why Async                 | Sync vs async; I/O models; cost model                  | I    | 8   | 2 (I/O models, threads vs tasks) | —       |
| 11.02.01 | Futures and Polling       | `Future` trait; state machines; async/await desugaring | A    | 8   | 2 (poll cycle, state machine)    | —       |
| 11.03.01 | Executors and Wakers      | Minimal hand-written executor                          | A    | 8   | 1 (waker flow)                   | —       |
| 11.04.01 | Pin and Unpin             | Self-referential futures; pinning rules                | A    | 8   | 2 (pin move hazard)              | —       |
| 11.05.01 | Tokio Basics              | Runtime; tasks; spawn; select; timers; I/O             | I    | 8   | 0                                | —       |
| 11.06.01 | Async Communication       | Async channels; sync primitives; streams               | I    | 8   | 0                                | —       |
| 11.07.01 | Cancellation              | Timeouts; structured concurrency; cancel safety        | A    | 8   | 1 (cancel points)                | —       |
| 11.08.01 | Async Traits and Pitfalls | AFIT; async closures; blocking; locks across await     | A    | 8   | 0                                | —       |
| 11.09.01 | Capstone 3                | Async TCP/HTTP service                                 | A    | 8   | 1 (service architecture)         | —       |

**Tier note:** Part 11 mixes I and A. Frontmatter `tier` must match `page_index.md` per page
(`Intermediate` for 11.01.01, 11.05.01, 11.06.01; `Advanced` for the rest).

**Proposed slugs** (derive at structure time from the approved titles, never invent):
part `part-11-asynchronous-programming`; chapters `ch-01-why-async`, `ch-02-futures`,
`ch-03-executors`, `ch-04-pin`, `ch-05-tokio`, `ch-06-async-communication`,
`ch-07-cancellation`, `ch-08-async-traits-pitfalls`, `ch-09-capstone-3`; pages
`11-01-01-why-async`, `11-02-01-futures-and-polling`, `11-03-01-executors-and-wakers`,
`11-04-01-pin-and-unpin`, `11-05-01-tokio-basics`, `11-06-01-async-communication`,
`11-07-01-cancellation`, `11-08-01-async-traits-and-pitfalls`, `11-09-01-capstone-3`.
Display labels `1 · Why async` … `9 · Capstone 3`; part label
`Part 11 · Asynchronous Programming`. The author may shorten the part folder (D5-06);
confirm against the root `_meta.json`.

### Open tensions — resolve as S11-D1 … S11-D18 in `planning/structure-11.md`

**S11-D1 — crate policy.** Continue S5-D7/S5-D8 snippet-based (recommended) or return to
crates. Capstone 3 is a service; under snippet policy every file prints inline with a file
tree, each block path-labelled (S10-D17). **Author confirmation required.**

**S11-D2 — concept lifts.** `async`/`await` and the cost model at 11.01.01; `Future`, `poll`,
`Context`, `Poll` and desugaring at 11.02.01; executors, `Waker`, `Wake` at 11.03.01;
`Pin`/`Unpin` at 11.04.01 (discharges the `Self-referential struct` pointer); Tokio at
11.05.01; async channels/streams at 11.06.01; cancellation at 11.07.01; AFIT and async
closures at 11.08.01. Decide whether `Future`/`Poll` may be **named** at 11.01.01 before
their owning page (recommendation: name the shape, defer the model, as Part 10 did for
`Send`/`Sync`).

**S11-D3 — command allowance.** `cargo test` as the single reminder on which pages?
Recommendation: **11.09.01 only** (capstone), possibly 11.03.01 if the executor page is
test-heavy. All others: one plain `cargo run`. Tokio feature flags, `--release`, runtime
worker-thread settings and `RUST_LOG` in reference tables, never steps. Fix D10-04's drift:
exactly one reminder, no "also run with…" clause. **Author confirmation required.**

**S11-D4 — determinism policy (S10-D4 carried, sharpened).** Async output is not
reproducible by default either, and a current-thread runtime still interleaves at every
`await`. Recommendation: every transcript is deterministic by construction (single task,
`join!` with a fixed print order, collected-then-sorted results, an explicit channel
handshake) or explicitly labelled as one possible interleaving with its invariants beside
it. Never assert an interleaving. **No runnable program may hang** — every wait bounded by
`timeout` or a guaranteed wakeup. Decide the house form for a demo that must show
concurrency: prefer `tokio::join!` inside one task over multi-task printing.

**S11-D5 — ecosystem policy.** Tokio is the runtime (11.05.01 onward). **Tokio was NOT
verified** — verify version, MSRV, feature names (`rt`, `rt-multi-thread`, `macros`, `time`,
`net`, `io-util`, `sync`, `signal`) and API shape at writing time. Decide whether
`tokio-stream`, `futures`, `async-stream`, `reqwest`, `hyper`, `axum` are used, named, or
excluded. Recommendation: Tokio used; `tokio-stream` and `futures::Stream` named as reading
shapes; HTTP frameworks excluded (15.08.01 owns axum). Manifests are snippets with caret
requirements on verified majors; never `cargo add`.

**S11-D6 — executor without `unsafe`.** 11.03.01 builds a minimal executor, but `unsafe` and
`RawWaker` are closed until Part 13. Recommendation: build the executor on
**`std::task::Wake`** (safe, `Arc`-based) with a `VecDeque` ready queue; name `RawWaker`/
`RawWakerVTable` as the `unsafe` door Part 13 owns. Verify `Wake`'s exact surface at writing
time. Decide whether a no-op waker is demonstrated.

**S11-D7 — Pin depth.** `Pin<&mut T>`, `Unpin`, why self-referential futures cannot move,
`pin!`, `Box::pin`, `Pin::new_unchecked` named-only. Decide whether `pin-project` is named
(recommendation: named as the ecosystem answer, never used). Discharge the
`Self-referential struct` `(full: 11.04)` pointer concretely.

**S11-D8 — async traits and closures.** AFIT (`async fn` in traits) and async closures are
stable in the pin's era but **verify at writing time**. Decide the dyn-compatibility story:
AFIT makes a trait not dyn compatible without boxing; show `Box<dyn Future>` as the erasure
door and name `async-trait` as the historical macro. Async closures' capture/lifetime rules
need care — verify or keep as a bounded intro.

**S11-D9 — cancellation scope.** Dropping a future cancels it; `select!` cancels the losers;
`timeout` wraps; cancel safety is a documented property of each async method. Decide the
demonstration shape: a cancel-safe vs cancel-unsafe loop, shown deterministically. Structured
concurrency (`JoinSet`, scoped tasks) — used or named. Recommendation: `timeout` and
`select!` used; `JoinSet` named; the cancel-unsafe demo labelled and bounded.

**S11-D10 — streams.** `Stream` is not in std. Decide: `tokio_stream::Stream` used, or
`futures::Stream` named with Tokio's async-iterator alternatives demonstrated.
Recommendation: name the trait and its std absence; demonstrate Tokio's channel receivers
and `async fn` loops as the practical shape; `async-stream` named.

**S11-D11 — locks across await.** This is Part 11's owning hazard (named-and-closed since
Part 10). Show why holding a `std::sync::MutexGuard` across an `await` breaks (the guard is
not `Send`, the future is not `Send`), and the two repairs: scope the guard, or use
`tokio::sync::Mutex`. Also: blocking calls in async context, `spawn_blocking`, and the
"async is for waiting, rayon is for computing" boundary.

**S11-D12 — Capstone 3 shape.** `page_index.md` says "async TCP/HTTP service". Networking
fundamentals belong to 15.04.01. Recommendation: an async TCP service over
`tokio::net::TcpListener` with a **length-prefixed or line-based protocol**, serving the
C1/C2 analyzer contract; the "HTTP" half realised as a minimal request/response over TCP
with a hand-written tiny subset, or named-and-deferred to 15.08. Decide the crate split
(recommend a two-crate workspace mirroring C1/C2: `c3-core` + `c3-server`) and how much of
C1/C2 it reuses. **Author confirmation required — touches the project roadmap.**

**S11-D13 — the `Fetch` seam upgrade.** C2's `Fetch` trait was explicitly built so an async
client could slot in. Decide whether 11.06.01 or 11.08.01 shows the async version of that
trait (AFIT or `Box<dyn Future>`), and whether Capstone 3 uses it. Recommendation: yes —
this is the promised payoff and should be a mapping table + before/after, not a replacement.

**S11-D14 — visuals.** Eleven planned. Recommendation: 11.01.01 I/O models as a table plus
threads-vs-tasks as Mermaid; 11.02.01 poll cycle and state machine as Mermaid; 11.03.01
waker flow as Mermaid; 11.04.01 pin move hazard as Mermaid plus a table (a true move-hazard
animation may justify one asset request, `PIN-001`); 11.07.01 cancel points as Mermaid;
11.09.01 service architecture as Mermaid. Flowchart is the proven form. Vis = 0 pages prefer
tables.

**S11-D15 — writing-time verification list.** Verify before citing: current stable;
`std::future::Future`, `poll`, `Poll`, `Context`, `Waker`, `Wake`, `ready!`;
`std::pin::{Pin, pin}`, `Unpin`, `pin_mut` stability; Tokio version/MSRV/features and the
`#[tokio::main]`, `spawn`, `join!`, `select!`, `timeout`, `sleep`, `TcpListener`, `TcpStream`,
`mpsc`/`oneshot`/`broadcast`/`watch`, `Mutex`/`RwLock`/`Semaphore`/`Notify` surfaces; AFIT and
async-closure stabilization and bounds; `tokio-stream`/`futures` versions if used; every doc
URL. If browsing is unavailable, say so and mark every one a spot-check.

**S11-D16 — task-count and output house forms.** Do not hardcode a machine's core count or a
runtime's worker count. Recommendation: `#[tokio::main(flavor = "current_thread")]` for
deterministic demos, the multi-thread flavour named for production; fixed small task counts;
asserted output collected and printed in a fixed order.

**S11-D17 — runtime construction.** Decide whether 11.05.01 uses `#[tokio::main]` only, or
also shows `Runtime::new()` / `Builder::new_current_thread()` for the hand-built case.
Recommendation: `#[tokio::main]` as the house form; the builder named as a reading shape
until a page needs it.

**S11-D18 — tier and page-shape drift.** Part 11 mixes I and A tiers; confirm frontmatter
matches `page_index.md` per page. Also settle the H2 count: aim for 10–12 numbered topic
sections (D10-05 drifted to 13–14 on three Part-10 pages).

### What Part 11 must discharge

| #   | Promise                                                             | Owning page |
| --- | ------------------------------------------------------------------- | ----------- |
| 1   | Sync vs async; I/O models; why async exists; the cost model         | 11.01.01    |
| 2   | `Future`, polling, state machines, async/await desugaring           | 11.02.01    |
| 3   | Executors, wakers, a minimal hand-written executor                  | 11.03.01    |
| 4   | `Pin`/`Unpin`; self-referential futures (03.09.01's second pointer) | 11.04.01    |
| 5   | Tokio: runtime, tasks, spawn, select, timers, I/O                   | 11.05.01    |
| 6   | Async channels, sync primitives, streams                            | 11.06.01    |
| 7   | Cancellation, timeouts, structured concurrency, cancel safety       | 11.07.01    |
| 8   | Async traits, async closures, blocking, locks across await          | 11.08.01    |
| 9   | Capstone 3 — async service; the C2 `Fetch` seam made async          | 11.09.01    |

### Still closed during Part 11 (owners)

Proc-macro authoring [Part 12 — using `#[derive]`, `#[instrument]` and `#[tokio::main]` is
fine]; `unsafe`, raw pointers, `RawWaker`, `MaybeUninit`, `NonNull`, `ManuallyDrop`,
`unsafe impl Send`/`Sync`, `Pin::new_unchecked` [Part 13]; the full memory-ordering model,
spinlocks, lock-free structures [13.08.01]; custom allocators [13.07.01]; `no_std` [13.09.01];
advanced testing — property-based, fuzzing, Miri, loom [14.02.01]; performance engineering at
depth [14.01.01]; security at depth [14.05.01]; release engineering at depth [14.06.01];
networking fundamentals and sockets in depth [15.04.01]; HTTP frameworks (axum, tower) and
database access [15.08.01–15.08.03].

Unstable and therefore excluded (re-verify at structure time): `mpmc_channel`, std
`Rng`/`SystemRng`, `once_cell_get_mut`, `Vec::repeat`, `Box::new_uninit_in`/`new_zeroed_in`,
`refcell_try_map`, `core::io` items, `iter_advance_by`, `proc_macro_value`, `doc_cfg`.
Check additionally at structure time: `async_gen`, `gen` blocks, `coroutine` machinery,
`std::future::ready!`/`poll_fn` stability, and any async-iterator stabilization.

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
**Every code block inside a page gets its path or label on the line above it (S10-D17).**
Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, single-line rows, S8-D15 + S10-D16),
next page ID. Then stop and wait for review. Ask at most one precise question, only if it
would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`, `GENERATE EXERCISES: [ID]`,
`REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead → "Learning objectives. After
this page and its exercises you can:" (numbered) → `:::note What you will run` → 10–12
numbered H2 topic sections carrying their own programs → engineering notes → common
misconceptions (`:::warning`, false belief as the title) → summary with `### Self-check`
(6 questions, each with its own `:::details Solution`) → `## N. 📚 Further reading`
(mandated opener, ~5 official links).

Exercises: heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution` (reasoning → code →
numbered notes), closing `## Done? Check yourself` GFM task list.

## 16. Next actions

1. Author reviews Part 10 (10 pages) and decides D10-01 … D10-10.
2. Author merges Part 10's 104 glossary rows (§11) as single-line rows.
3. Author adds the THREAD-001 row to `manifest/asset_manifest.md` (§12) and produces the asset.
4. Author annotates the Capstone 2 code blocks with the paths in §13.1.
5. Author confirms the Part 10 folder name against the root `_meta.json`.
6. Author resolves the older outright errors **D8-05, D7-01, D7-02, D5-01, D6-01** before
   those Parts ship, and applies **D9-01** (`ch-01-api-design/_meta.json` to the `dir` form).
7. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
8. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24; the next session may be past
   it. If it shipped, run `UPDATE REFERENCES`, record the new pin here, and re-check the async
   surface before writing.
9. `STRUCTURE: 11` — part skeleton, chapter metas (`[]`), one-time root entry as an append-only
   snippet, and `planning/structure-11.md` resolving S11-D1 … S11-D18. Flag **S11-D1, S11-D3,
   S11-D12** for explicit author confirmation.
10. `WRITE NEXT PAGE` → **11.01.01 Why Async** (8 exercises, Vis = 2, tier Intermediate).
