# PROJECT-STATE-12 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-11.md`. **Self-contained**: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.

Status date: **2026-12-21** (close of Part 11).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

---

## 1. Precedence

1. An explicit author instruction **in session** overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.

`writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
naming, crate policy, section list, numbering, solution placement, meta emission).
`STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — **numeric only**.

Author corrections in force: **S7-D13** (no isolated "Worked examples" section),
**S8-D15** (copyable glossary/manifest rows), **S9-D15** (MDX escaping), **S9-D16**
(chapter meta `dir` shape), **S10-D16** (single-line GFM rows), **S10-D17** (path labels),
**S11-D19** (name/number every example), **S11-D20** (exercise blocks: path only).

---

## 2. Project identity

Rspress site, **English only**, 160 approved pages. Audience: experienced programmers
learning Rust's specifics, not general programming. Edition 2024, latest stable only.
No version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

---

## 3. Toolchain and version policy

**Pin: 1.100.1 / edition 2024.**

Verified live **2026-12-21** at `STRUCTURE: 11` and again before 11.01.01:
releases.rs (snapshot generated 2026-12-21 00:14:26) reported Stable **1.100.1**, Beta
**1.101.0** due **2026-12-24** ("3 days left"), Nightly **1.102.0** due 2027-02-04. The
release-blog index's newest announcement was 1.100.1 (2026-11-27).

**The next session is very likely past 2026-12-24.** Re-verify before writing anything.
If 1.101.0 or later shipped, run `UPDATE REFERENCES`, record the new pin here, and re-check
every version-sensitive claim touching macros, `const` evaluation, `cfg`, build scripts and
the proc-macro ecosystem. If browsing is unavailable, say so in the review note and state
the assumption.

**Browsing availability in Part 11.** Live at `STRUCTURE: 11` and before 11.01.01
(releases.rs, blog index, std `future`/`task`/`pin` pages, the Reference's block-expr page,
Tokio crate/task/sync/attr.main/macro.join/time.sleep pages, Rspress auto-nav-sidebar,
Async Book front page and two chapter pages, releases.rs 1.75.0 and 1.85.0 changelogs,
the nightly unstable book's `gen-blocks` page).
**Absent from 11.02.01 onward** — extractor and interpreter left the toolset mid-session.
Pages 11.02.01–11.09.01 state the assumption in their review notes and assert no verbatim
signature they could not re-verify.

**No `rustc`/`cargo`/`rustup`/`rustfmt`/`clippy-driver` in the authoring sandbox**
(re-checked 2026-12-21: all absent). **Nothing in Parts 03–11 has ever been compiled.**

### 3.1 Facts verified by actual fetch — do not re-litigate

Carried from earlier Parts (condensed; the full table lived in `PROJECT-STATE-11.md` §3.1):

| #   | Fact                                                                                                                                                                                                                                                                                                                                                  | Source                                                           |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                                           | releases.rs; blog release index                                  |
| 2   | Never type `!` stabilized in 1.100.0, general type position; `Infallible` is now an alias of `!`; never-type fallback is `!` on all editions                                                                                                                                                                                                          | releases.rs/docs/1.100.0/                                        |
| 3   | Custom allocators stabilized: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`                                                                                                                                                                                              | 1.100.0 changelog                                                |
| 4   | Also new in 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, `mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`                                                                                                                                                         | 1.100.0 changelog                                                |
| 5   | 1.100.0 compatibility: next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                                               | 1.100.0 changelog                                                |
| 6   | Current term is **dyn compatibility** (formerly "object safety"); trait-object page is `types/trait-object.html` (**singular**)                                                                                                                                                                                                                       | Reference                                                        |
| 7   | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable since 1.82; `impl_trait_overcaptures` lint                                                                                                                                                                                                                        | Edition Guide RPIT page                                          |
| 8   | `pub struct Vec<T, A = Global> where A: Allocator`; `Vec` of ZSTs never allocates, capacity `usize::MAX`                                                                                                                                                                                                                                              | std Vec page                                                     |
| 9   | Const params: integers, `char`, `bool`; lifetimes first, then type/const intermixed. `for` in a where clause introduces higher-ranked **lifetime** params only                                                                                                                                                                                        | Reference items/generics.html                                    |
| 10  | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context)                                                                                                                                                                                                                              | Rspress auto-nav-sidebar docs                                    |
| 11  | Reference **Destructors**: two-phase; locals reverse declaration; struct/active-variant fields declaration order; tuple/array/owned-slice first-to-last; closure captures unspecified; params drop last, reverse order; `mem::forget` safe; non-unwinding exit skips destructors; types may not rely on `Drop` for soundness                          | Reference destructors.html                                       |
| 12  | Reference **Trait objects**: DSTs behind a pointer; fat pointer = data + vtable; vtable per type                                                                                                                                                                                                                                                      | Reference types/trait-object.html                                |
| 13  | `std::error::Error::source` is `fn source(&self) -> Option<&(dyn Error + 'static)>`; `description` deprecated 1.42, `cause` 1.33; `provide`/`sources` nightly; `impl Error for !` and for `AllocError` landed 1.100.0                                                                                                                                 | std Error page                                                   |
| 14  | `Box<dyn Error>` blanket `From<E: Error + 'a>`, plus `From<&str>`, `From<String>`, `From<Cow<str>>`; `Send`/`Sync` variants exist                                                                                                                                                                                                                     | std Error page                                                   |
| 15  | Book 15.1 E0072 "recursive type has infinite size"; Book 9.2 `main` may return `Result<(), Box<dyn Error>>`                                                                                                                                                                                                                                           | Book ch15-01, ch09-02                                            |
| 16  | API Guidelines checklist IDs and the C-CONV / C-COMMON-TRAITS / C-CONV-TRAITS / C-GOOD-ERR / C-SEND-SYNC / C-RW-VALUE rules (full list in `PROJECT-STATE-11.md` §3.1 facts 24–30)                                                                                                                                                                     | api-guidelines                                                   |
| 17  | Cargo SemVer catalog (fact 31), sealed-trait pattern and `non_exhaustive` breaking-change rule (fact 32)                                                                                                                                                                                                                                              | cargo/reference/semver.html; api-guidelines/future-proofing.html |
| 18  | `cargo bench`: `#[bench]` nightly-only; Criterion named; `harness = false` disables libtest; bench profile optimizes and disables debug info                                                                                                                                                                                                          | cargo/commands/cargo-bench.html                                  |
| 19  | `cargo-audit`, `cargo-deny`, `cargo-auditable` exist; audit reads `Cargo.lock` against RustSec; deny checks policy                                                                                                                                                                                                                                    | rustsec.org; cargo-deny book                                     |
| 20  | `chrono` is **deprecated and unmaintained** per its own docs; recommends `jiff` or `time`; advisory RUSTSEC-2026-0543                                                                                                                                                                                                                                 | docs.rs/chrono/latest                                            |
| 21  | std `thread`: native 1:1 OS threads; main thread's return shuts the process down; default stack currently 2 MiB on Tier-1 (observation); `spawn` needs `FnOnce() -> T + Send + 'static`, `T: Send + 'static`, panics on OS failure; `Builder::spawn` returns `io::Result`; `JoinHandle` non-`Clone`, `join` carries happens-before; dropping detaches | std thread module, spawn, JoinHandle, Builder pages              |
| 22  | `io::stdout()` is a shared global buffer behind a mutex, line-buffered on a terminal                                                                                                                                                                                                                                                                  | std io::stdout page                                              |
| 23  | Book ch16-01: 1:1 model; E0373 and E0382 transcripts                                                                                                                                                                                                                                                                                                  | Book ch16-01                                                     |
| 24  | rayon **1.12.0**, MSRV 1.80; prelude; `par_iter`/`map`/`sum`; `join`/`scope`; ordered `collect` vs unordered `for_each`; same results as sequential, side-effect order differs; dual MIT/Apache-2.0                                                                                                                                                   | docs.rs/crate/rayon/latest                                       |
| 25  | crossbeam **0.8.5**, MSRV 1.61; channel/deque/epoch/queue/utils; `scope`, `Parker`, `WaitGroup`, `Backoff`, `CachePadded`, `AtomicCell`                                                                                                                                                                                                               | docs.rs/crate/crossbeam/latest                                   |

Part 11 research, fetched live 2026-12-21 (facts 51–71 in the previous numbering):

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Source fetched                                                                                      |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 51  | Tokio **1.55.0** (2026-12-20). MSRV **1.85**; rolling ≥6-month policy; MSRV 1.54→now 1.85, 1.48–1.53 1.71. MIT. LTS 1.51.x to March 2027, 1.53.x to September 2027                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | docs.rs/crate/tokio/latest                                                                          |
| 52  | Tokio features: `full`, `rt`, `rt-multi-thread`, `io-util`, `io-std`, `net`, `time`, `process`, `macros`, `sync`, `signal`, `fs`, `test-util`, `parking_lot`. `full` excludes `parking_lot`/`test-util`/unstable. `macros` enables `select!`, `join!`, `try_join!`, `#[tokio::main]`, `#[tokio::test]`. `rt` enables `spawn` + current-thread scheduler. `io-util` enables the `Ext` traits. `AsyncRead`/`AsyncWrite` need no feature                                                                                                                                                                                                                                            | docs.rs/tokio/latest/tokio/                                                                         |
| 53  | Core threads default one per CPU, `TOKIO_WORKER_THREADS` overrides; blocking threads on demand; task switching only at `.await`; `tokio_unstable` cfg gates `tracing`, `taskdump`, `io-uring`, `schedule-latency`, `task::Builder`                                                                                                                                                                                                                                                                                                                                                                                                                                               | docs.rs/tokio/latest/tokio/                                                                         |
| 54  | `Future`: `type Output;` and `fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>`. Futures **inert**. Do not poll after `Ready` — may panic, block forever or misbehave; **never UB**. Only the **most recent** waker should be scheduled. `poll` must return quickly and not block. `Future` **is** dyn compatible                                                                                                                                                                                                                                                                                                                                       | std/future/trait.Future.html                                                                        |
| 55  | `std::future`: `poll_fn`, `PollFn`, `ready`, `Ready`, `pending`, `Pending`, `IntoFuture` stable; `join!`, `AsyncDrop`, `async_drop_in_place` Experimental. **No `Stream` trait**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | std/future/index.html                                                                               |
| 56  | `Wake`: required `fn wake(self: Arc<Self>)`; provided `fn wake_by_ref(self: &Arc<Self>)`. `Waker: From<Arc<W>> where W: Wake + Send + Sync + 'static`, no allocation or atomics in the conversion. `Wake` **not** dyn compatible. Gated `target_has_atomic=ptr`                                                                                                                                                                                                                                                                                                                                                                                                                  | std/task/trait.Wake.html                                                                            |
| 57  | `Waker`: `Clone + Send + Sync`; `wake`, `wake_by_ref`, `will_wake` (best-effort), `clone_from`. Each wake followed by ≥1 poll and **happens-before** it; wakeups may **coalesce**. `Waker::noop()` stable **1.85**; `new`/`from_raw` unsafe; `from_fn_ptr` nightly                                                                                                                                                                                                                                                                                                                                                                                                               | std/task/struct.Waker.html                                                                          |
| 58  | `std::task`: **`ready!` stable 1.64**, expansion `match e { Ready(t) => t, Pending => return Poll::Pending }`. `Context`, `Poll`, `RawWaker`, `RawWakerVTable` stable. `LocalWaker`, `LocalWake`, `ContextBuilder`, `waker_fn`, `local_waker_fn` Experimental                                                                                                                                                                                                                                                                                                                                                                                                                    | std/task/index.html, macro.ready.html                                                               |
| 59  | `std::pin::pin!` stable **1.68**; local pinning, no new heap allocation; the `Pin<&mut T>` **cannot escape its block**; unsuitable for returning — use `Box::pin`; the main non-`unsafe` `no_std`-compatible constructor. Its docs show **E0716** for the escape case                                                                                                                                                                                                                                                                                                                                                                                                            | std/pin/macro.pin.html                                                                              |
| 60  | `std::pin` module: pinning is a **library contract**, no codegen change; `Unpin` auto trait consulted on the **pointee**; `PhantomPinned` opts out; self-referential structs and intrusive lists are the address-sensitive cases; the **drop guarantee**; structural pinning and its four obligations; `Box::into_pin`, `Pin::set`; `Pin<Box<T>>` and `Pin<&mut T>` are always themselves `Unpin`; `repr(packed)` incompatible. `UnsafePinned`, `PinSafePointer` Experimental                                                                                                                                                                                                    | std/pin/index.html                                                                                  |
| 61  | Reference `async` blocks: evaluates to a future; anonymous type like a closure's; **data format unspecified**; roughly an enum with one variant per await point; capture modes are the closures' rules; `async move` moves all referenced variables; establishes an **async context**; `?`/`return` affect the **future's** output; `break`/`continue` cannot escape (Reference shows **E0267**)                                                                                                                                                                                                                                                                                 | reference/expressions/block-expr.html                                                               |
| 62  | `async fn` and return-position `impl Trait` **in traits** stabilized **1.75.0** (2023-12-28)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | releases.rs/docs/1.75.0/                                                                            |
| 63  | **Async closures** stabilized **1.85.0** (2025-02-20, RFC 3668); `AsyncFn*` in the prelude in all editions; `Waker::noop` in the same release                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | releases.rs/docs/1.85.0/                                                                            |
| 64  | `gen` blocks and `gen fn` **unstable** (`gen_blocks`, tracking 117078); coroutine machinery nightly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | nightly/unstable-book/language-features/gen-blocks.html                                             |
| 65  | `tokio::task`: cooperative green threads; `spawn` → awaitable `JoinHandle`; panic → `JoinError`. `abort` schedules cancellation at the yielded `.await`, drops locals, handle reports cancelled — but the task may finish normally first; `spawn_blocking` not abortable; runtime shutdown cancels all tasks. `spawn_blocking`, `block_in_place` (`rt-multi-thread`), `yield_now`, `spawn_local`, `LocalSet`, `JoinSet`, `AbortHandle`, `Id`, `coop` exist                                                                                                                                                                                                                       | docs.rs/tokio/latest/tokio/task/index.html                                                          |
| 66  | `tokio::sync`: `oneshot` (single value, non-async `send`, awaitable receiver), `mpsc` (capacity = backpressure, `recv` → `None` once **all** senders drop), `broadcast` (every consumer every value, `tx.subscribe()`), `watch` (latest only, `borrow`/`borrow_and_update`/`changed`). `Barrier`, `Mutex`, `Notify`, `RwLock`, `Semaphore`, `OnceCell`, `SetOnce`. **Tokio's `MutexGuard` is `Send`, holdable across any `.await`**. All runtime-agnostic except `*_timeout`; cooperative scheduling avoids starvation. `try_lock`/`try_read`/`try_write`/`acquire`/`try_acquire` named by their error types. The `watch` example uses `tokio::pin!` + `select!` with `&mut fut` | docs.rs/tokio/latest/tokio/sync/index.html                                                          |
| 67  | `#[tokio::main]` args: `flavor = "multi_thread"` (default, needs `rt-multi-thread`), `"current_thread"`, `"local"`; `worker_threads`; `name`; `crate`; `start_paused` needs `test-util`; `unhandled_panic` needs `tokio_unstable`. Expansion: `Builder::new_current_thread().enable_all().build().unwrap().block_on(async { .. })`. The marked fn is **not** a worker                                                                                                                                                                                                                                                                                                            | docs.rs/tokio/latest/tokio/attr.main.html                                                           |
| 68  | `tokio::join!` (`macros`): all branches on the **current task** — concurrent, not parallel; tuple in written order; waits for all even on `Err`; `try_join!` returns early; inline storage, no `Vec`; **rotates** first-polled branch by default; `biased;` fixes top-to-bottom order                                                                                                                                                                                                                                                                                                                                                                                            | docs.rs/tokio/latest/tokio/macro.join.html                                                          |
| 69  | `tokio::time::sleep(Duration) -> Sleep` (`time`): ≡ `sleep_until(now + d)`; ms granularity, platform-specific; cancelled by dropping; **panics if no current timer**; `rt.block_on(sleep(..))` panics, `rt.block_on(async { sleep(..).await })` does not                                                                                                                                                                                                                                                                                                                                                                                                                         | docs.rs/tokio/latest/tokio/time/fn.sleep.html                                                       |
| 70  | Rspress item types `file`, `dir`, `divider`, `section-header`, `dir-section-header`, `custom-link`, or a bare string; a root `_meta.json` beside `_nav.json` gives one global sidebar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | rspress.rs/guide/basic/auto-nav-sidebar                                                             |
| 71  | Async Book: undergoing rewrite; async concurrency is in-program, OS uninvolved; **futures inert**; **no built-in runtime**; both single- and multi-threaded runtimes; larger binaries from state machines; "not better than threads, but different"; streams, some async-in-trait uses and async destruction are the named rough edges                                                                                                                                                                                                                                                                                                                                           | rust-lang.github.io/async-book/ + 01_getting_started/02_why_async.html + 04_async_await_primer.html |
| 72  | `std::thread::sleep` sleeps **at least** the duration, never less; docs say it "is blocking, and should not be used in `async` functions". `Instant::elapsed` returns a `Duration`, zero if the clock went backwards                                                                                                                                                                                                                                                                                                                                                                                                                                                             | std/thread/fn.sleep.html, std/time/struct.Instant.html                                              |

**FCP list re-checked 2026-12-21**, still open and therefore excluded: `mpmc_channel`,
`Rng`/`SystemRng`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`,
`refcell_try_map`, `core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`,
**`proc_macro_value`**, **`doc_cfg`**. `once_cell_get_mut` was **absent** from that day's
list — status unverified, stays excluded until checked.

### 3.2 URL corrections (carry these)

1. The 1.100.0 blog post 404s in both `/2026-11-12/Rust-1.100.0/` and `.html` forms; the
   changelog was read at `releases.rs/docs/1.100.0/`.
2. The Reference trait-object page is `types/trait-object.html` — **singular**.
3. **`std/macro.pin.html` 404s** — the macro is at `std/pin/macro.pin.html`.
4. **`ready!` is `std::task::ready!`**, not `std::future::ready!`.
5. **Async Book `01_getting_started/01_why_async.html` 404s** — the page is
   `02_why_async.html`. The primer is `04_async_await_primer.html`.
6. The nightly unstable book has **no `async-gen` page** at that path (404).

### 3.3 Crate versions verified (snapshot — re-verify at writing time)

| Crate              | Version    | Verified       | Notes                                                                                               |
| ------------------ | ---------- | -------------- | --------------------------------------------------------------------------------------------------- |
| thiserror          | 2.0.21     | 2026-12-19     | `#[error]`, `#[from]`, `#[source]`, `#[error(transparent)]`                                         |
| anyhow             | 1.0.105    | 2026-12-19     | `Context`, `chain()`, `bail!`, `ensure!`                                                            |
| serde              | 1.0.230    | 2026-12-19     | `derive` feature                                                                                    |
| serde_json         | 1.0.157    | 2026-12-19     | `Value`, `from_str`/`to_string`, `json!`                                                            |
| tracing            | 0.1.45     | 2026-12-19     | MSRV 1.71; `attributes`, `std` defaults                                                             |
| tracing-subscriber | 0.3.24     | 2026-12-19     | `env-filter`, `fmt`, `ansi`, `registry`, `json`                                                     |
| clap               | 4.6.10     | 2026-12-19     | `derive = ["dep:clap_derive"]`; metadata MSRV **1.85**, edition 2024 (docs prose says 1.74 — stale) |
| rand               | 0.10.5     | 2026-12-19     | `random()`, `random_range()`, `rng()`; `TryRng`, `Rng`, `SeedableRng`                               |
| time               | 0.3.55     | 2026-12-19     | `Date`, `OffsetDateTime`, `SignedDuration`, …                                                       |
| rayon              | 1.12.0     | 2026-12-19     | MSRV 1.80                                                                                           |
| crossbeam          | 0.8.5      | 2026-12-19     | MSRV 1.61                                                                                           |
| **tokio**          | **1.55.0** | **2026-12-21** | **MSRV 1.85**; MIT; features per fact 52                                                            |
| chrono             | not used   | —              | deprecated                                                                                          |

**NOT verified, needed by Part 12:** `syn`, `quote`, `proc-macro2`, `trybuild`,
`cargo-expand`, `paste`, `macrotest`. Verify version, MSRV, feature names and API shape at
`STRUCTURE: 12`. `tokio-stream`, `futures`, `async-stream`, `reqwest`, `hyper`, `axum`
remain unverified and unused.

---

## 4. Progress

| Part | Pages | Exercises                            | Visuals                         | Status                     |
| ---- | ----- | ------------------------------------ | ------------------------------- | -------------------------- |
| 01   | 7     | —                                    | —                               | author-approved            |
| 02   | 9     | —                                    | —                               | author-approved            |
| 03   | 10    | —                                    | 3 asset requests                | complete; nothing compiled |
| 04   | 8     | 61                                   | 5 Mermaid                       | complete; awaiting review  |
| 05   | 11    | 87                                   | 5 Mermaid                       | complete; awaiting review  |
| 06   | 9     | 76                                   | 5 Mermaid + tables + 1 asset    | complete; awaiting review  |
| 07   | 11    | 100                                  | 4 Mermaid + 3 tables            | complete; awaiting review  |
| 08   | 8     | 68                                   | 6 Mermaid + 2 tables + 2 assets | complete; awaiting review  |
| 09   | 9     | 72                                   | 2 Mermaid + tables              | complete; awaiting review  |
| 10   | 10    | 75                                   | 5 Mermaid + 2 tables + 1 asset  | complete; awaiting review  |
| 11   | 9     | 72 planned / **73 emitted** (D11-06) | 6 Mermaid + 2 tables + 1 asset  | complete; awaiting review  |

**Total: 101 of 160 pages written.** Next unfinished page: **12.01.01 macro_rules! Basics**
(requires `STRUCTURE: 12` first).

### Part 11 per-page record

| ID       | Title                     | Folder                               | Tier         | Ex    | Visual discharge                            |
| -------- | ------------------------- | ------------------------------------ | ------------ | ----- | ------------------------------------------- |
| 11.01.01 | Why Async                 | `11-01-01-why-async`                 | Intermediate | 8     | Mermaid threads-vs-tasks + I/O-models table |
| 11.02.01 | Futures and Polling       | `11-02-01-futures-and-polling`       | Advanced     | 8     | Mermaid poll cycle + state-machine table    |
| 11.03.01 | Executors and Wakers      | `11-03-01-executors-and-wakers`      | Advanced     | **9** | Mermaid waker flow                          |
| 11.04.01 | Pin and Unpin             | `11-04-01-pin-and-unpin`             | Advanced     | 8     | Mermaid pinning doors + **PIN-001**         |
| 11.05.01 | Tokio Basics              | `11-05-01-tokio-basics`              | Intermediate | 8     | tables only                                 |
| 11.06.01 | Async Communication       | `11-06-01-async-communication`       | Intermediate | 8     | tables only                                 |
| 11.07.01 | Cancellation              | `11-07-01-cancellation`              | Advanced     | 8     | Mermaid cancel points                       |
| 11.08.01 | Async Traits and Pitfalls | `11-08-01-async-traits-and-pitfalls` | Advanced     | 8     | tables only                                 |
| 11.09.01 | Capstone 3                | `11-09-01-capstone-3`                | Advanced     | 8     | Mermaid service architecture                |

### Part 11 tree as built

```text
docs/en/part-11-asynchronous-programming/     "Part 11 · Asynchronous Programming"
├── ch-01-why-async/            "1 · Why async"              → 11-01-01-why-async
├── ch-02-futures/              "2 · Futures"                → 11-02-01-futures-and-polling
├── ch-03-executors/            "3 · Executors"              → 11-03-01-executors-and-wakers
├── ch-04-pin/                  "4 · Pin"                    → 11-04-01-pin-and-unpin
├── ch-05-tokio/                "5 · Tokio"                  → 11-05-01-tokio-basics
├── ch-06-async-communication/  "6 · Async communication"    → 11-06-01-async-communication
├── ch-07-cancellation/         "7 · Cancellation"           → 11-07-01-cancellation
├── ch-08-async-traits-pitfalls/"8 · Async traits/pitfalls"  → 11-08-01-async-traits-and-pitfalls
└── ch-09-capstone-3/           "9 · Capstone 3"             → 11-09-01-capstone-3
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name `part-11-asynchronous-programming`,
label `Part 11 · Asynchronous Programming`, `collapsible: true`, `collapsed: true`.
**Confirm the repo's Part 11 folder name against the root `_meta.json`** (D5-06/D11-05).

### Earlier trees (unchanged, compact)

```text
part-10-concurrency/
    ch-01-threads/{10-01-01-threads, 10-01-02-scoped-threads}
    ch-02-shared-state/{10-02-01-arc-mutex-rwlock, 10-02-02-coordination-primitives}
    ch-03-send-sync/10-03-01-send-and-sync · ch-04-channels/10-04-01-channels
    ch-05-hazards/10-05-01-lock-hazards · ch-06-rayon/10-06-01-data-parallelism
    ch-07-atomics-i/10-07-01-atomics-i · ch-08-capstone-2/10-08-01-capstone-2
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
`collapsed: true`; `_nav.json` untouched (`activeMatch: "^/part-"`). Chapter `_meta.json`
page entries are `type: "dir"`, `label` = the **plain page title** (S9-D16). A chapter lists
only its own pages.

---

## 5. Standing author decisions

### Carried from Parts 03–04

S3-D1 named-field-only struct stopgap — lifted 04.01.01 · S3-D3 single sanctioned minimal
`impl` — lifted 04.01.01 · S3-D4 no `Drop` impls — lifted 08.03.01 (`mem::drop` from
08.01.01) · S4-D1 combinators-first, closure half lifted 06.04.01 · S4-D2 builders before
`Option` · S4-D3 `Excerpt` expanded in place · S4-D4 Part-04 closed list; P2 arrays lifted
06.01.01.

### Part 05 (S5-D1 … S5-D8)

S5-D1 narrow staged trait-impl lift (discharged 07.02.01) · S5-D2 superseded by S5-D7 ·
**S5-D3** command allowance: `cargo test` only on named test-heavy pages; never `--bin`;
never `cargo add` as a step · S5-D4 concrete error enums in Parts 05–06, superseded for
`dyn` by S7-D6 and for `Box<dyn Error>` by S8-D3 (**scope note still to log in
`BASELINE-v1.0.md`**) · S5-D5 testing before modules · **S5-D6** framing, not condemnation —
never "those pages were wrong", always "here is when that was acceptable" · **S5-D7**
snippet-based: code in `lesson.mdx`, solutions in `exercises.mdx`, no `exercise/` or
`solution/` folders · **S5-D8** self-contained examples; multi-file topics print every file
inline plus a file tree; within-page reuse allowed, cross-page project memory not; upgrades
are mapping tables + method-level before/after + standalone demo.

### Part 06 (S6-D1 … S6-D10) — all resolved

Snippet-based · closure ban held to 06.03.02, payoff 06.04.01 · first `impl Iterator` at
07.02.01, formalized 07.06.01 · deref coercion reading shape discharged 08.02.01 · owned
closure combinators · iterator invalidation at 06.01.01 and 06.05.01 · P4 reads stdin or its
`FIXTURE` · `cargo test` on 06.07.01 only · sidebar label form · **S6-D10** sparse
cross-references (plain prose, no page-ID litter).

### Part 07 (S7-D1 … S7-D13) — all resolved

Snippet-based · `impl Trait for Type` opened 07.02.01 · associated-type split · generics
formalized 07.01.01 · standard-trait contracts 07.04.01 · `&dyn` only in Part 07 · P5
borrowed registry · no `Deref` impls in Part 07 · writing-time checks · `cargo test` on
07.11.01 only · GATs and HRTBs bounded intros · `Send`/`Sync` named only — **lifted
10.03.01** · **S7-D13 (author instruction)**: "Worked examples" means spread examples
through the page inside the section that explains them — never an isolated
`## Worked examples` section. Shape: numbered H2 **topic** sections (why → mental model →
topic sections carrying their own programs → engineering notes → common misconceptions →
summary + `### Self-check` → `## N. 📚 Further reading`). **10–12** numbered H2 sections.
The author removed the two isolated sections from 07.01.01 and 07.02.01 personally — do
not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

Snippet-based · `mem::drop` from 08.01.01 · owned registry and `Box<dyn Error>` at 08.01.01 ·
deref coercion opened 08.02.01 (house policy: smart pointers coerce; domain newtypes keep
explicit accessors; prefer `as_slice`/`as_str` and `&*x`) · drop scope/order, `Copy`+`Drop`
E0184, move-out-of-`Drop` E0509, drop flags as implementation, `take`/`replace`/`swap`, RAII
guards · explicit `Rc::clone(&x)` house form, counts as inspection aids, cycles leak safely ·
`Cell` whole-value ops, `RefCell` guards and `try` doors, `UnsafeCell` named never used ·
`Cow`, `ToOwned`, `from_utf8_lossy` · list with `take`-based push/pop, three iterators,
iterative `Drop`; **first adapted source** with register row + visible attribution · P6 index
arena, `Handle<T>`, generation counters + free list · `cargo test` on 08.07.02 lesson only ·
`Send`/`Sync` named with reasons — lifted 10.03.01 · closed list with owners · V8 ·
**S8-D15 (author instruction)**: glossary append rows are raw markdown inside a fenced code
block (copyable), never a rendered table in the review note. Manifest rows likewise.

### Part 09 (S9-D1 … S9-D16) — all resolved

Snippet-based; Capstone 1 printed entirely inline · concept lifts (I/O 09.05.01, logging
09.03.01, serde 09.04.01, clap 09.07.01) · `cargo test` single reminder on 09.02.01 and
09.09.01 only · ecosystem policy · API Guidelines reference-only · rustdoc/tracing/serde/I/O
scopes, house form `target/io-demo` · features/workspaces · Capstone 1 = `c1-core` + `c1-cli`
under a virtual root · one CI workflow + gates table · visuals Mermaid + tables · V9 ·
**S9-D15 (author instruction) MDX escaping**: wrap every lifetime, generic, attribute and
any token containing `< > { }` in backticks in prose; show intra-doc-link, attribute and
fence syntax **only inside fenced blocks**; close every inline code span; never a stray
backtick · **S9-D16 (author correction) chapter meta shape**: a page folder is a directory,
so its chapter entry is `type: "dir"`, `name: "PP-CC-NN-slug"`, `label: "Plain Page Title"`,
`collapsible: true`, `collapsed: true`. Never `type: "file"` for a page folder.

### Part 10 (S10-D1 … S10-D17) — all resolved

S10-D1 snippet-based continues; Capstone 2 printed entirely inline · S10-D2 concept lifts
(threads 10.01.01; scoped 10.01.02; `Arc`/`Mutex`/`RwLock` 10.02.01; `Condvar`/`Once`/
`OnceLock` 10.02.02; **`Send`/`Sync` full 10.03.01**, lifting S7-D12/S8-D12; `mpsc`
10.04.01; `Barrier` + concurrent testing 10.05.01; rayon 10.06.01; atomics/CAS 10.07.01;
Capstone 2 10.08.01) · **S10-D3** `cargo test` single reminder on 10.05.01 and 10.08.01
only; all other pages one plain `cargo run`; flags in reference tables · **S10-D4**
determinism: every transcript deterministic by construction or labelled one possible
interleaving with its invariants; tests assert invariants, never interleavings or timings;
no runnable program may hang · S10-D5 rayon used, crossbeam a reading shape, `parking_lot`
named, Tokio not used; manifests are snippets with caret requirements on verified majors ·
S10-D6 atomics depth (full model at 13.08.01) · S10-D7 Send/Sync scope · S10-D8 poisoning,
`catch_unwind` stays closed · S10-D9 channels, `mpmc_channel` excluded · S10-D10 hazards,
no real deadlock ever run · S10-D11 Capstone 2 shape (`c2-pipeline` = `c2-core` + `c2-cli`,
`Fetch` over a local fixture, contract preserved byte-for-byte) · S10-D12 rayon depth ·
S10-D13 visuals + THREAD-001 · S10-D14 → V10 · S10-D15 fixed small crews, never hardcode a
core count · **S10-D16 (author correction)** glossary/manifest rows are **single-line GFM**
inside the fenced block; the uploaded glossary's wrapped multi-line form is an extraction
artifact — never reproduce it · **S10-D17 (author correction)** path labels on every code
block; multi-file topics label every manifest and source file, appended parts numbered,
excerpts named, traces/trees/diagrams labelled as such.

### Part 11 (S11-D1 … S11-D20) — all resolved

Resolved in `planning/structure-11.md`. **S11-D1, S11-D3 and S11-D12 were flagged; the
author confirmed by proceeding** (the S6-D1/S7-D1/S8-D1/S9-D1/S10-D1 precedent).

1. **S11-D1** — snippet-based continues. Capstone 3 is a two-crate workspace printed
   entirely inline with a file tree and a path label on every block.
2. **S11-D2** — concept lifts: `async fn`/`async` blocks/`.await`/laziness/cost model at
   11.01.01 with a **minimal Tokio pre-lift** (`#[tokio::main(flavor = "current_thread")]`,
   `time::sleep`, `join!`) under an explicit forward reference; `Future`/`poll`/`Poll`/
   `Context`/`ready!`/`poll_fn`/desugaring at 11.02.01 (pinning as a **reading shape**:
   `Box::pin` + `as_mut`, `Pin::new` for move-happy values; `Waker::noop()` demonstrated);
   `Wake`/`Waker::from`/`block_on`/multi-task executor at 11.03.01; `Pin`/`Unpin`/
   `PhantomPinned`/`pin!`/structural pinning/drop guarantee at 11.04.01 (**discharges
   03.09.01's `Self-referential struct` pointer**); Tokio runtime/tasks/timers/net at
   11.05.01; async channels + sync primitives + streams-as-reading-shape at 11.06.01;
   cancellation at 11.07.01; AFIT/async closures/blocking/**locks across await** at
   11.08.01; Capstone 3 at 11.09.01.
3. **S11-D3** — `cargo test` is the single reminder on **11.09.01 only**. Every other page:
   one plain `cargo run`. Exactly one reminder, no "also run with…" clause (fixes D10-04).
4. **S11-D4** — determinism carried and sharpened. House forms: single task; `join!` with a
   fixed print order after completion; collect-then-sort; explicit channel handshake.
   Anything else labelled one possible interleaving with its invariants. **A current-thread
   runtime still interleaves at every `.await`** — say so. `biased;` fixes poll order, not
   completion order. No runnable program may hang; every wait bounded or guaranteed.
   No timing number is ever asserted.
5. **S11-D5** — Tokio is the runtime, verified 1.55.0 / MSRV 1.85; manifests
   `tokio = { version = "1", features = [..] }`, only the features each page uses; `full`
   named but not used. `tokio-stream`, `futures`, `async-stream`, `async-trait`,
   `pin-project`, `futures-concurrency` named as reading shapes, **versions not asserted**.
   `reqwest`/`hyper`/`axum`/`tower`/`tonic` excluded (15.04, 15.08). Reused unchanged:
   tracing, serde, clap, thiserror/anyhow, rayon. All `tokio_unstable` items excluded.
6. **S11-D6** — the executor is built on **`std::task::Wake`**, no `unsafe`. House design:
   a waker holding a task id and an `mpsc::Sender`, `Waker::from(Arc<W>)`, `block_on` that
   blocks on `recv`, a fixed-set multi-task executor over
   `Vec<Pin<Box<dyn Future<Output = ()>>>>`. Deliberately **not** the std docs'
   `ThreadWaker`/park example. `Waker::noop()` demonstrated at 11.02.01 with its discard
   caveat. `RawWaker`/`RawWakerVTable`/`Waker::new`/`from_raw` named, never written.
7. **S11-D7** — Pin depth: three doors, `Unpin` on the pointee, `PhantomPinned`, projection
   and structural pinning conceptually, the drop guarantee. `Pin::new_unchecked`,
   `get_unchecked_mut`, `map_unchecked_mut` named never written; `pin-project` named.
8. **S11-D8** — AFIT + RPITIT (1.75) and async closures (1.85) taught as ordinary stable
   Rust. Dyn story: an `async fn` in a trait makes it not dyn compatible; the erasure door
   is `Pin<Box<dyn Future<Output = T> + Send + 'a>>`. `async-trait` named as historical.
   Async closures a bounded intro; exact bound syntax re-verified where relied on.
9. **S11-D9** — cancellation: drop cancels; `select!` cancels losers; `timeout` bounds;
   cancel safety is per-method. `tokio::pin!` to resume across iterations.
   `JoinHandle::abort` demonstrated once; `JoinSet`/`AbortHandle` named.
10. **S11-D10** — streams: std has no stable async-iterator trait; the receive loop is the
    practical shape; ecosystem crates named, no versions asserted.
11. **S11-D11** — locks across await owned at 11.08.01: std guard not `Send` → future not
    `Send` → spawn rejects; repairs are scoping the guard or `tokio::sync::Mutex`.
12. **S11-D12** — Capstone 3 = `c3-service` workspace (`c3-core` lib + `c3-server` lib+bin),
    async TCP on `TcpListener`, **counted-line protocol**, the async `Fetch` seam over
    `LocalFetch`, a bounded connection budget, idle timeout, watch shutdown, a
    deterministic **loopback demo**, integration tests, and one bounded hand-written
    HTTP/1.1 subset section.
13. **S11-D13** — three running-example upgrades: the readings pipeline as async stages at
    11.06.01 (`[14.0, 43.0]`, count 2, total 57 preserved); the C2 `Fetch` seam made async
    at 11.08.01; the C1/C2 report contract preserved byte-for-byte at 11.09.01.
    **P5 is not upgraded in Part 11.**
14. **S11-D14** — **9** planned visuals (not 11 — D11-01): 6 Mermaid + 2 tables + PIN-001.
15. **S11-D15** — writing-time verification → V11 (§10.12).
16. **S11-D16** — `current_thread` for demos, multi-thread named for production; fixed small
    task counts; never hardcode a worker count; asserted output collected and printed in a
    fixed order.
17. **S11-D17** — `#[tokio::main]` is the house form; the builder demonstrated **once** at
    11.05.01 as the documented expansion.
18. **S11-D18** — tiers per `page_index.md`; 10–12 numbered H2 sections; 8 exercises per
    page; numeric labels only.
19. **S11-D19 (author instruction, after 11.04.01)** — **every code example carries a name
    or number** above the fence, merged with the path label: `src/main.rs` — Program A;
    `Cargo.toml` — the `[dependencies]` section, Programs A to F; traces labelled with
    their program.
20. **S11-D20 (author instruction, after 11.07.01)** — **in exercises, do not annotate the
    block with the exercise number or "solution"**. The path alone is enough:
    `src/main.rs`, `c3-service/c3-core/src/lib.rs`. Applies from 11.08.01 onward; earlier
    exercise files may be re-annotated by the author.

---

## 6. What Part 11 discharged (do not redo)

| #   | Promise                                                                 | Discharged at               |
| --- | ----------------------------------------------------------------------- | --------------------------- |
| 1   | Sync vs async; I/O models; why async exists; the cost model             | 11.01.01                    |
| 2   | `Future`, polling, state machines, async/await desugaring               | 11.02.01                    |
| 3   | Executors, wakers, a minimal hand-written executor (no `unsafe`)        | 11.03.01                    |
| 4   | `Pin`/`Unpin`; self-referential futures — **03.09.01's second pointer** | 11.04.01                    |
| 5   | Tokio: runtime, tasks, spawn, join family, timers, I/O                  | 11.05.01 (partial — D11-11) |
| 6   | Async channels, sync primitives, streams                                | 11.06.01                    |
| 7   | Cancellation, timeouts, structured concurrency, cancel safety           | 11.07.01                    |
| 8   | Async traits, async closures, blocking, **locks across await**          | 11.08.01                    |
| 9   | Capstone 3 — async service; the C2 `Fetch` seam made async              | 11.09.01                    |

**Caveat on row 5:** `select!` and `timeout` were **named and described, not demonstrated**,
at 11.05.01 because browsing was unavailable and their syntax had not been fetched. Both
are demonstrated at 11.07.01 from the branch shape verified in the `watch` example, but
`timeout`'s exact return/error type is still unasserted. This is the largest open debt in
Part 11 (V11-05, V11-07).

---

## 7. Running examples — reuse, never replace

### Canonical data

1. Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
   Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`, sum `51`. Sum after
   `push(12.0)` = `37.5`. Two-element subset `[7.0, 21.5]` sums `28.5`.
2. Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
   `68 C3 A9 6C 6C 6F`. (Deliberate UTF-8 test string; the English-only rule targets stray
   non-English words, not this datum.)
3. P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
   `5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
   `" reorder"` when `needs_restock`. `LOW_STOCK = 5`.
4. P4/C1/C2 fixture: nine lines — TRACE auth, DEBUG cache, INFO auth, WARN disk, ERROR
   cache, INFO db, blank, BOGUS db, WARN disk. Blank line 7 skipped silently; line 8 the
   only failure (`unknown level`). **7 entries, 1 failure**; levels TRACE 1, DEBUG 1,
   INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2. Text report **12 lines**;
   JSON summary `{"entries":7,"failures":1}`.
5. P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
   `DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
6. P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
   `subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`.
7. Integer fan-out datum `1..=100`: quarters sum 325 / 950 / 1575 / 2200, total **5050**;
   sum of squares **338350**. Three-worker five-increment counter total 15.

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
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`,
`Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder, `Pair<T>`,
`Slot<T>`, `Window<'a, T>`, `Handle<T>`, `Table<T>`, `Batch`, `Engine`, `Summarize`/`Named`;
Part 08's `Heap<T>`, `Tag`/`Stage`, `Session`, `Holder`, `Buffer`, `Restore<'a>`,
`Counter`/`Tally`/`Hits`, `SharedReadings`, `SharedLog`, `Memo`, `Lease`, `Message<'a>`,
`List<T>`/`Node<T>`/`Link<T>`/`Iter`/`IterMut`/`IntoIter`, `GenId`/`GenSlot<T>`/`GenArena<T>`,
`Graph`; Part 09's `docdemo`, `demo`, serde shapes, `target/io-demo`, `feature-demo`,
`dep-workspace`, `widget`, `Args`/`Cli`/`Command`, `work(n)`, `measure<F: FnMut>`,
`growth_events`, `bench-demo`.

**Capstone 1** `c1-log-tool` = `c1-core` + `c1-cli` under a virtual root (resolver 3,
`workspace.package`, `workspace.dependencies`), `rust-toolchain.toml` pinned 1.100.1,
`c1-core`'s additive default-on `serde` feature, `#[tracing::instrument(skip(text))]`,
`c1-cli`'s `EnvFilter::try_from_default_env` → `info` fallback and `Box<dyn Error>` seam.

**Capstone 2** `c2-pipeline` = `c2-core` + `c2-cli`. `Entry` gains a `line` field (the sort
key); `analyze_concurrent(text, workers)`, `Report::from_partials`, `WorkItem`, `Partial`,
`Fetch` + `LocalFetch` + `fetch_targets`; bounded `sync_channel(workers * 2)`, a
`Mutex<Receiver>` whose lock covers only the `recv`, scoped workers returning private
partials, producer drops the sender to terminate.

### New in Part 11 and reusable

1. **11.01.01**: `async fn greet`/`total`; the laziness trace; `tokio::join!` over two
   `fetch(name, delay)` calls; the `biased;` waits-vs-computes demo (`338350`).
2. **11.02.01**: `SumLater { readings, polls }` (three polls → `25.5`); `pipeline` chaining
   two `SumLater`s (five polls → `51.0`); `poll_fn` counter; `poll_sum` with `ready!`;
   `future::pending` polled once.
3. **11.03.01**: `Signal`/`QueueWaker`/`TaskSignal` implementing `Wake`; `block_on` over an
   `mpsc` ready channel; `Executor` with `Vec<Option<Task>>` + `VecDeque` + channel;
   `Staged { left, value }`; the four-task fan-out giving 325/950/1575/2200, total 5050.
4. **11.04.01**: `Record { readings, _pin: PhantomPinned }`; `Moveable`/`Pinned` probe
   structs; `assert_unpin::<T>()`; `Pause` (Pending once, then Ready); `first_total()`
   holding `&readings[0]` across an await; the `mod record` pinned-API discipline.
5. **11.05.01**: `scaled(value)`; the builder expansion; `reading(index) -> Result<f64, String>`;
   `wait_for(millis)`; the loopback echo over `TcpListener`/`TcpStream`.
6. **11.06.01**: `Command { Add(f64), Total(oneshot::Sender<f64>) }` actor; broadcast
   fan-out; watch latest-value + shutdown; `Arc<tokio::sync::Mutex<f64>>`; the four-stage
   async readings pipeline.
7. **11.07.01**: `timeout` over `pending` and a ready block; `select!` ready-vs-sleep;
   `tokio::pin!` on a `oneshot` receiver raced against `yield_now`; `abort` on a
   `pending` task.
8. **11.08.01**: `trait Fetch { async fn fetch(&self, target: &str) -> Option<f64> }` and
   the boxed-erasure variant with an explicit `'a`; `LocalFetch`; `read<F: Fetch>`;
   `crawl<F: Fetch>`; the async closure `total`; `sum_of_squares` on `spawn_blocking`;
   the tokio-mutex guard-across-yield demo.
9. **11.09.01 Capstone 3** `c3-service`: root virtual manifest + `rust-toolchain.toml`;
   `c3-core` (`Level` with `ALL`/`parse`/`tag`, `ParseError`, `Entry`, `Failure`,
   `parse_entry`, `FIXTURE`, `Report` with `analyze`/`level_counts`/`service_counts`/
   `render_text`/`summary`/`render_json`, `Summary`, `trait Fetch`, `LocalFetch::fixture`,
   `fetch_targets`); `c3-server` lib (`MAX_CONNECTIONS = 4`, `IDLE = 5s`, `Response`,
   `dispatch`, `write_response`, `handle_line`, `handle_connection`, `serve`, `serve_addr`,
   `write_request`, `read_response`, `demo`, `handle_http`, `write_http`) + thin `main.rs`
   (`--serve`) + `tests/service.rs` (two tests). Ex 2 adds `levels`; Ex 7 `report_for`;
   Ex 8 `Report::filter_min_level` + a `filter` command + a third test.

**Reconciliation flag (extends D7-05/D8-06/D9-03/D10-08):** every Part-08 … Part-11 type
above was defined self-contained from documented behaviour, not quoted from the repo.
Reconcile against the author's carried definitions — especially C2's `Entry.line`, the
fixture timestamps, the `String`-vs-`Cow` storage decision, and C3's re-declaration of the
whole analyzer contract.

**Not carried into P3 (deliberate):** `Damaged(u32)`/`Event::Damage`/`"damaged is final"`;
`Store::counts`; `Script`/`run`.

---

## 8. Error-string registry

Every string an earlier page printed. **Never silently change one.** If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                                                                                                                                  | Owner / status                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 1   | empty input                                                                                                                                                                                                             | `ReadingError::Empty`; preserved through Part 11                    |
| 2   | not a number                                                                                                                                                                                                            | `ReadingError::NotANumber`                                          |
| 3   | could not read a value                                                                                                                                                                                                  | retired at 05.02.01; old/new table shown                            |
| 4   | no readings                                                                                                                                                                                                             | `ReportError::NoReadings`; reused by `PluginError::NoReadings`      |
| 5   | sku is blank                                                                                                                                                                                                            | `InventoryError::BlankSku` / `SkuError::Blank`                      |
| 6   | unknown sku                                                                                                                                                                                                             | `InventoryError::UnknownSku`                                        |
| 7   | nothing to reserve                                                                                                                                                                                                      | `InventoryError::NothingToReserve`                                  |
| 8   | restock must be positive                                                                                                                                                                                                | `InventoryError::RestockMustBePositive`                             |
| 9   | restock overflows the count                                                                                                                                                                                             | `InventoryError::RestockOverflows`                                  |
| 10  | sold is final                                                                                                                                                                                                           | `InventoryError::SoldIsFinal`                                       |
| 11  | transition not allowed                                                                                                                                                                                                  | `InventoryError::TransitionNotAllowed`                              |
| 12  | damaged is final                                                                                                                                                                                                        | not migrated                                                        |
| 13  | privileged port                                                                                                                                                                                                         | `PortError::PrivilegedPort`                                         |
| 14  | out of range                                                                                                                                                                                                            | `PortError::OutOfRange`                                             |
| 15  | need exactly three readings                                                                                                                                                                                             | Part 05                                                             |
| 16  | unknown command, not a count, expected: `<command> <sku> [count]`                                                                                                                                                       | P3 `CommandError`                                                   |
| 17  | duplicate sku                                                                                                                                                                                                           | Part 05; reused unchanged in Part 06                                |
| 18  | negative reading, not finite                                                                                                                                                                                            | Part 05/06 pipelines                                                |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                                                                                                                                    | P4 `ParseError`; reused 09.05.01, 09.09.01, 10.08.01, **11.09.01**  |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                                                                                                                                              | `Summarize`/`Display` for `Stock`                                   |
| 21  | stage {name}: {cause}                                                                                                                                                                                                   | `StageError`                                                        |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                                                                                                                                              | `Plugin::banner` default                                            |
| 23  | {name}: {summary}                                                                                                                                                                                                       | `Summarize::headline`                                               |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`                                                                                                                        | asserted whole-text 07.11.01                                        |
| 25  | [scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57                                                                                                                                            | 08.01.01 owned-registry demo                                        |
| 26  | drop {name} / dropping {name} / session end / holder end / buffer closed / reclaim {name} / {label}: {n}                                                                                                                | Part 08 guard and destructor traces                                 |
| 27  | already borrowed: BorrowMutError                                                                                                                                                                                        | 08.05.01 conflict panic — paraphrased and flagged                   |
| 28  | child sees parent {bool} / parent strong {n} / root strong {n}                                                                                                                                                          | 08.04.01 / 08.05.01 / 08.07.02                                      |
| 29  | bad reading                                                                                                                                                                                                             | 09.01.01 source-chain wrapper                                       |
| 30  | blank host                                                                                                                                                                                                              | 09.01.01 Ex 8 `ConfigError::BlankHost`                              |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                                                                                                                                     | 09.09.01 `render_text`; reused byte-for-byte 10.08.01, **11.09.01** |
| 32  | worker panicked / worker failed / A panicked / B panicked / worker gone / receiver gone / sender gone / stage gone / workers gone / receiver lock poisoned / lock poisoned / poisoned                                   | Part 10 `expect` messages                                           |
| 33  | worker failed mid-update / scoped worker failed / negative reading                                                                                                                                                      | Part 10 deliberate panic messages                                   |
| 34  | String writes are infallible / summary cannot fail to serialize                                                                                                                                                         | 10.08.01 `expect` messages                                          |
| 35  | total {n} / successes {n} total {v} / worker {i}: ok / worker {i}: panicked / poisoned: {bool} / recovered value {n} / recovered total {v} / timed out / flag is {bool} / init runs {n} / owners {n} / owners after {n} | Part 10 observation lines                                           |

**New in Part 11** (demo and protocol surfaces, flagged in their pages):

| #   | String                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Owner                                                      |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 36  | signal lock poisoned / counter lock poisoned / task set poisoned / a live task must have a pending wake / waker sender dropped / every task finished / semaphore closed                                                                                                                                                                                                                                                                                                | 11.03.01, 11.09.01 `expect` messages                       |
| 37  | task failed / blocking task failed / server task failed / collector failed / producer failed / doubler failed / filter failed / processor failed / watcher failed / actor failed / actor replied / count reported / receiver alive / processor alive / actor alive / watcher alive / server alive / sender sent                                                                                                                                                        | Part 11 `expect` messages                                  |
| 38  | deliberate task failure                                                                                                                                                                                                                                                                                                                                                                                                                                                | 11.05.01 deliberate panic message                          |
| 39  | runtime build failed / bind failed / local addr failed / accept failed / connect failed / server read failed / server write failed / client read failed / client write failed / not utf-8 / no response / bad count / short response / bad response                                                                                                                                                                                                                    | 11.05.01, 11.09.01 I/O `expect`/error strings              |
| 40  | ok {n} / err {message} / absent / missing target / unknown command / unknown level                                                                                                                                                                                                                                                                                                                                                                                     | **11.09.01 protocol surface** — a contract, not decoration |
| 41  | unknown argument {other} / server stopped                                                                                                                                                                                                                                                                                                                                                                                                                              | 11.09.01 `main` and `serve_addr`                           |
| 42  | auth: done / cache: done / done done / winner {value} / done / timer / got {value} / stopped / gave up / initial {v} / latest {v} / latest again {v} / first poll / second poll / attempt {n} / poll {n} / call {n} / counter {n} / sum / pending / ready {v} / after one poll / after calling greet / greet ran / after awaiting / built {n} / nothing ran / relocated / contents / wake fired / aborted / slow timed out / fast ok / total {v} / count {n} / elapsed | Part 11 observation and acceptance lines                   |
| 43  | b.log: cache document / a.log: auth document / missing: absent                                                                                                                                                                                                                                                                                                                                                                                                         | 11.08.01 `crawl` demo                                      |

---

## 9. Facts already stated — do not contradict

Parts 01–10 are condensed in `PROJECT-STATE-11.md` §9; the load-bearing rules are carried
here in brief, and **Part 11's additions are new**.

**Parts 01–06.** Two failure channels (`Result`/`Option` normal, panic emergency); the axis
is recoverability. `?` yields or returns, converting via `From::from`; `Option` has nothing
to convert. `main` may return `Result<(), E>` when `E: Debug`. Error enums are the API;
`Display` user, `Debug` developer; `Error` requires both. `#[from]` generates `From` +
`source()`. Features are additive and unify. Privacy is module-based; struct fields private
by default; enum variants inherit visibility. A package holds at most one library;
integration tests link a library. Tests are independent and parallel. `debug_assert!` is
compiled out when debug assertions are off; `dbg!` is not. `Vec`: contiguous, `new()` does
not allocate, push never reallocates below capacity and always does at `len == capacity`,
amortized O(1), never shrinks on its own; growth factor and header order are not guaranteed.
`String`/`&str` always valid UTF-8; `len` counts bytes; slicing is boundary-checked.
`HashMap`/`HashSet` promise no order; `BTreeMap`/`BTreeSet` sorted; `BinaryHeap` unordered;
`VecDeque` a ring buffer. Closures capture the places they use; `move` changes ownership,
not the `Fn` family; non-capturing closures coerce to `fn`. `Iterator` has one required
method `next`; `for` desugars through `IntoIterator`; adaptors are lazy; permanent
exhaustion is not a trait promise. `sort` stable, `sort_unstable` in place; derived `Ord`
compares in declaration order; `binary_search` on unsorted input is unspecified; `dedup`
removes consecutive only.

**Part 07.** Monomorphization is a strategy, not a guarantee; the guarantee is static
per-type checking. Bounds assumed in the body, proved at each call site. Coherence: at most
one impl per trait per type; orphan rule; no specialization on stable. Trait ladder
`Copy: Clone`, `Eq: PartialEq`, `Ord: Eq + PartialOrd`, `Error: Debug + Display`. `f64` is
`PartialEq`/`PartialOrd`/`Hash`/`Copy`/`Default` — not `Eq`, not `Ord`. `Hash`/`Eq` agreement
is one-directional. `Display` never derivable; never implement `ToString`. `From`→`Into`,
`TryFrom`→`TryInto` blankets. Associated types are outputs; parameters are inputs.
Associated consts and GATs make a trait not dyn compatible; `where Self: Sized` escapes.
Trait objects are DSTs behind a fat pointer; vtable layout is an implementation detail.
Every generic parameter has an implicit `Sized` bound; `?Sized` opts out. `repr(transparent)`
makes layout equivalence a guarantee; a type alias introduces no new type. `!` is stable in
general position, uninhabited, coerces to any type; `Infallible` is an alias. HRTB `for<'a>`
late-binds; `Fn(&str)` elides to `for<'a> Fn(&'a str)`.

**Part 08.** `Box<T>` uniquely owns one allocation; moving a box copies the pointer.
Move-out-of-deref is a `Box`-only special case (E0507 otherwise). Recursive types need
indirection (E0072). `Box::leak` yields an unbounded-lifetime reference; leaking is safe.
`Deref` powers three mechanisms; array-to-slice is unsizing, not deref coercion; nearer
levels win; inherent before trait. Destructors are two phases; locals reverse declaration;
struct fields declaration order; closure captures and `Vec` element order unspecified.
`Copy`+`Drop` E0184; move-out-of-`Drop` E0509; explicit `.drop()` E0040. `let _ = guard`
drops at statement end; `let _guard` lives to scope end. `Rc::clone` bumps a count; value
drops at strong zero, allocation frees at weak zero; cycles leak safely. `Cell` never lends
references; `RefCell` lends guards, conflict panics or returns `Err`; a borrow ends at guard
drop. `Cow` clones on `to_mut` if borrowed. `Option<Box<Node<T>>>` is the list link; default
drop glue recurses one frame per node; iterative `Drop` gives O(1) stack. An arena owns every
node; handles are `Copy` and survive growth; generation counters restore an honest `None`.

**Part 09.** `as_` free borrowed, `to_` expensive, `into_` consuming; getters drop `get_`.
Eager common-trait implementation is an obligation because of the orphan rule. Implement
`From`/`TryFrom`, never `Into`/`TryInto`. Error types implement `Error + Send + Sync`;
`Display` lowercase without trailing punctuation; `()` is never an error type. Libraries
expose typed enums, applications erase at one seam. Semver: removing items, adding variants,
tightening bounds are major. `#[non_exhaustive]`, private fields, sealed traits keep room to
change. rustdoc: `///` following item, `//!` enclosing; doc tests are separate crates seeing
only the public API and run for library targets; hidden `#` lines; fence attributes;
intra-doc links and disambiguators. tracing: events/spans/subscribers; libraries instrument,
applications install; `EnvFilter` directives; `with_default` is thread-local and scoped.
serde: three roles, no reflection; `rename` changes both directions; `default` input,
`skip_serializing_if` output; non-finite floats become `null`. I/O: four layers;
`PathBuf::join` replaces on absolute; `Read`/`Write` taken by value; `BufRead::lines` yields
owned newline-stripped `String`s; `ErrorKind` non-exhaustive. Cargo: manifest ranges,
lockfile exact, features additive and unified, resolver 3 MSRV-aware, profiles only from the
root. `Instant` monotonic, `SystemTime` fallible; `args_os`/`var_os` for platform text; env
mutation is `unsafe` in edition 2024. Performance: the optimizer may delete unobserved work;
`black_box` is a hint; `#[bench]` nightly, `harness = false` on stable; `panic = "abort"`
removes unwinding.

**Part 10.** Native 1:1 threads; main's return shuts the process down; `spawn` needs
`Send + 'static`; `JoinHandle` non-`Clone`, `join` carries happens-before; dropping detaches.
`thread::scope` auto-joins on every path, letting workers borrow non-`'static` data.
`Arc<T>` is `Send`/`Sync` iff `T: Send + Sync`; `Mutex` gives runtime exclusion, guards
release on drop, std mutexes are not reentrant, poisoning marks a panicked holder.
`Condvar`'s predicate lives in the mutex-protected state; `wait` atomically releases and
re-acquires; signals are not stored; loop on the predicate. `Once` poisons on a panicked
initializer; `OnceLock` written once, read lock-free. `Send`/`Sync` are auto traits derived
structurally; `&T: Send` iff `T: Sync`; `MutexGuard` is **not `Send`**; a bare `dyn Trait`
carries no auto traits; the guarantee is **data-race freedom, not race freedom**. `mpsc`:
`Sender` cloneable, `Receiver` neither `Clone` nor `Sync`; disconnect on last-sender drop;
`channel()` unbounded, `sync_channel(n)` backpressure, `sync_channel(0)` rendezvous;
forgetting to drop the original sender is the classic hang. Safe Rust prevents data races,
**not** deadlock/livelock/starvation/lost wakeups; a global lock order breaks circular wait;
`Barrier` forces overlap; concurrent tests assert invariants. rayon: work stealing, ordered
`collect`, unordered `for_each`, same results as sequential, side-effect order differs.
Atomics: indivisible per location, `fetch_*` returns the previous value and wraps,
`compare_exchange_weak` must be looped, ordering is separate from atomicity, `SeqCst` is the
safe default.

**Part 11 additions (new — do not contradict).**

1. **Async is different, not better.** A thread is preempted by the OS anywhere; a task
   yields to a library scheduler **only at an `.await`**. Between await points nothing else
   on that worker runs. The four I/O models are blocking, non-blocking with busy polling,
   readiness notification and completion; runtimes build on the last two, the language on
   none. `async`/`.await` are language features; the executor, timer and sockets are a
   runtime crate. **std ships no runtime.**
2. **Futures are inert.** Calling an `async fn` builds a value and runs nothing. Dropping it
   cancels work that may never have started. `poll` returns `Ready(value)` or `Pending`,
   never blocks, and should return quickly. Returning `Pending` obliges the future to
   arrange a wakeup. **Do not poll after `Ready`** — unspecified, never UB. Only the most
   recent waker should be scheduled; wakeups may coalesce; each wake is followed by at least
   one poll and happens-before it.
3. **An async body compiles to an anonymous state machine** holding what survives each
   await; the Reference says the data format is **unspecified** and describes roughly one
   variant per await point. `?`/`return` inside an async block affect the **future's**
   output; `break`/`continue` cannot escape it. A poll that completes an inner future
   continues into the next await **in the same call**.
4. **`Wake` is the safe door.** `fn wake(self: Arc<Self>)`; `Waker::from(Arc<W>)` needs
   `W: Wake + Send + Sync + 'static`. `Wake` is **not** dyn compatible; `Waker` is the
   library's erased handle. `RawWaker`/`RawWakerVTable` are the `unsafe` door (Part 13).
   An executor's no-hang invariant: **every live task is queued or has a wake in flight**.
   Stale wakeups after retirement are ordinary and must be skipped, not panicked on.
5. **Pinning is a library contract, not compiler magic.** `Pin<Ptr>` pins the **pointee**;
   `Unpin` is consulted on the pointee and cancels the restrictions; `PhantomPinned` opts
   out but **prevents nothing by itself** — the prevention is private fields plus a
   pinned-only API. `Pin<Box<T>>` and `Pin<&mut T>` are always themselves `Unpin`, which is
   what lets a wrapper store pinned boxes and skip projection. Three doors: `pin!` (local,
   no allocation, **cannot escape its block**), `Box::pin` (returnable), `Pin::new`
   (move-happy only). Structural pinning brings four obligations; the **drop guarantee**
   forbids reusing storage before the destructor runs; leaking is sound, inhibiting a
   destructor is not.
6. **Tokio.** Three flavours: `current_thread`, `multi_thread` (work-stealing, the
   **default**), `local`. The entry attribute expands to a builder plus `block_on`;
   `enable_all` turns on driver and timer; the marked fn is **not** a worker. `spawn` needs
   `Send + 'static`; a panicking task surfaces as an error on its handle. `join!` waits for
   all and returns a tuple in written order; `try_join!` returns early on the first `Err`
   and drops the rest; `select!` takes the first completion and cancels the rest; **none
   spawns anything**. `sleep` has ms granularity and is cancelled by dropping; a timer must
   be **enabled** and the future polled **inside** the runtime — constructing a timer future
   outside is fine because futures are inert. `read` returns a count, zero means closed;
   `write_all` loops for you; binding port zero plus `local_addr` makes a loopback program
   self-contained.
7. **Async channels keep Part 10's semantics.** `mpsc::channel(n)` is **bounded** and the
   capacity is the backpressure knob; `send` awaits and is fallible; `recv` awaits and
   returns `Option`; the receiver binding must be `mut`; the loop ends when **every** sender
   clone drops. `oneshot`'s `send` is not async and its receiver is itself a future.
   `broadcast` delivers every buffered value to every receiver; `watch` keeps only the
   newest. Async locks wait without parking a worker and their guards **are `Send`**.
   std has **no stable async-iterator trait**; the receive loop is the practical shape.
8. **Cancellation is ownership.** Dropping a future stops it and drops its stored locals.
   `timeout` gives `Ok` on completion, `Err` on expiry with the inner future dropped.
   `select!` drops the losers. **Cancel safety is per-method**; a safe receive can still be
   used unsafely by awaiting between taking a value and using it. `tokio::pin!` keeps a
   future alive across iterations. `abort` schedules cancellation at the next suspension;
   the task may finish normally first; `spawn_blocking` cannot be aborted; runtime shutdown
   cancels all tasks.
9. **AFIT and async closures are ordinary stable Rust.** An async trait method returns an
   opaque future, so the trait is **not dyn compatible**; the erasure door is
   `Pin<Box<dyn Future<Output = T> + Send + 'a>>` at one allocation per call. Async closures
   lend captures across an await; `AsyncFn`/`AsyncFnMut`/`AsyncFnOnce` are in the prelude.
   **Blocking holds the worker**; `spawn_blocking` moves it to a dedicated pool.
   **A std guard across an await makes the future non-`Send`** and spawn rejects it; scope
   the guard or use the async lock. **Async is for waiting, a thread pool is for computing.**
10. **Capstone 3.** The core stays synchronous; the server owns the runtime, sockets, tasks
    and shutdown. TCP is a byte stream — the **counted-line protocol** frames multi-line
    responses. A semaphore bounds connections, a timeout bounds idle reads, a watch bounds
    the accept loop. The loopback demo is deterministic **by data handshake**, not by
    runtime flavour. The HTTP half is a **bounded teaching subset**, not an implementation.

---

## 10. Verification debt

**Nothing in Parts 03–11 was compiled.** Compiler, Clippy, libtest and panic output shown in
pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not. **Never
invent an error code** — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
**Author action:** paste it here when available. Known shape: several compiler-behaviour
claims plus hand-derived numeric output.

### 10.2 Parts 04–09 (carried, still open)

The full V4 … V9 tables live in `PROJECT-STATE-11.md` §10.2–§10.7 and remain open. Summary
of what each covers: V4 `Option`/`Result` `Copy`, range exhaustiveness, pattern rejections,
`let`-chain temporaries, derive-bypasses-constructor; V5 panic transcripts, `?`/`From`
mechanics, `Error` supertraits, thiserror/anyhow mappings, libtest behaviours, doc-test
rules, privacy and Cargo resolution, `dbg!`/backtrace/`track_caller`; V6 capacity traces,
E0502 wording, UTF-8 boundaries, map/set ordering, closure capture and coercion, iterator
contracts, sort/search behaviours; V7 monomorphization, resolution order, `use<>` captures,
APIT/RPIT restrictions, `f64` trait set, conversion reflexivity, GATs, trait-object widths,
never-type and ZST sizes, HRTB elision; V8 deref-move, size observations, `Box::leak`,
blanket `From` bounds, E0072/E0507/E0040/E0184/E0509 wording, `Rc`/`Weak` counts,
`RefCell` guard timing, `Cow` forwarding, list drop and arena handles; V9 API-guideline
mappings, doc-test counts, tracing builder names, serde attribute semantics, I/O contracts,
feature syntax, everyday-crate signatures, profile switches, Capstone 1 wiring.

### 10.3 Part 10 — V10 (still open)

V10-01 scoped-thread signatures and auto-join · V10-02 `Arc`/`Mutex`/`RwLock` surfaces and
guard auto traits · V10-03 `Condvar`/`Once`/`OnceLock` surfaces · V10-04 `Send`/`Sync`
derivation and the standard-type matrix · V10-05 `mpsc` surfaces and error renderings ·
V10-06 `Barrier` and `try_lock` · V10-07 rayon method-level APIs (front page only was
fetched) · V10-08 atomic surfaces and ordering · V10-09 Capstone 2 wiring · V10-10 every
Part-10 doc URL not actually fetched.

### 10.4 Part 11 — V11 (new, all open)

Pages 11.02.01 onward were written **without browsing**. Everything below must be
re-verified when tools return.

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                                                            | Page     |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V11-01 | Tokio three-feature manifest; the attribute expansion; `join!` tuple order and rotation; `sleep` granularity; **Program D's determinism argument** (`biased;` + an await-free branch completing in its first poll) — reasoned, not executed                                                                                                                                                                                      | 11.01.01 |
| V11-02 | `Context::from_waker`/`Context::waker` exact signatures; `Poll` variant docs and `Debug` rendering; `poll_fn`/`IntoFuture` bounds; `Pin::new`'s `Unpin` requirement; **`Poll::is_ready` deliberately avoided in favour of `matches!`**; the Reference `await` section (page fetched, section not read); **poll counts across await chains**                                                                                      | 11.02.01 |
| V11-03 | `Wake` object-safety wording; `Waker::from` bounds; happens-before and coalescing; the channel executor's no-hang argument; `Pin<Box<dyn Future>>` object construction; `mpsc`/`VecDeque` method names used from Part-10 behaviour                                                                                                                                                                                               | 11.03.01 |
| V11-04 | `Pin` method surface (**`Pin::as_ref` used in Ex 7 — highest risk**; `get_mut` avoided in favour of `&mut *pinned`); `Box::into_pin` stability version unasserted; `PhantomPinned` auto-trait impls beyond `!Unpin`; `Cell<usize>: Unpin`; whether a specific generated future is `Unpin` (**deliberately never asserted**)                                                                                                      | 11.04.01 |
| V11-05 | `runtime::Builder` method names and `Runtime::block_on` receiver; `spawn`'s exact where-clause; **`select!` and `timeout` not demonstrated here** (D11-11); `TcpListener::local_addr` (**highest risk**); `AsyncBufReadExt::lines`, `interval`, `sleep_until`, `io::split`, `JoinSet`, `spawn_blocking` named only; `catch_unwind` around a `Sleep` constructor (Program F's `false` line)                                       | 11.05.01 |
| V11-06 | **`tokio::sync::Mutex::new` and `.lock().await`** used from established behaviour (highest risk); `watch::changed()` return type **deliberately unasserted** (`let _ = …await` everywhere); broadcast lagging variants **deliberately unasserted**; `Semaphore`/`Notify`/`RwLock`/`Barrier`/`OnceCell` method surfaces (roles only); `mpsc::unbounded_channel` **deliberately not mentioned**; the four `sync/*` sub-module URLs | 11.06.01 |
| V11-07 | **`tokio::time::timeout` exact return/error type — only `Ok`/`Err` asserted**; `select!` full syntax beyond the fetched branch shape (no `biased;` in runnable code); `RecvError` rendering in Ex 5; `JoinSet` surface (named only). **Largest outstanding debt in Part 11**                                                                                                                                                     | 11.07.01 |
| V11-08 | Async-closure **bound syntax** (`AsyncFn(f64) -> f64`) **deliberately not asserted**; the Reference's AFIT dyn-compatibility wording (rule stated in prose, no error code); boxed-future lifetime elision **avoided** by an explicit `'a`; `async-trait` version unasserted                                                                                                                                                      | 11.08.01 |
| V11-09 | **`BufReader::read_line` exact signature and newline behaviour**; `BufReader::get_mut` writing through the underlying socket; **`Semaphore::new` / `acquire_owned` on `Arc<Semaphore>`**; `TcpListener::local_addr`; `#[tokio::test]` default flavour; `io::Error::new` with `ErrorKind::Other`; the hand-written HTTP subset's header rendering; the whole `c3-service` workspace compiling and its two tests passing           | 11.09.01 |
| V11-10 | Every Part-11 doc URL not in the fetched set; `tokio-stream`/`futures`/`async-stream` versions if ever asserted; `once_cell_get_mut` current status                                                                                                                                                                                                                                                                              | all      |

### 10.5 Numeric spot-checks — Parts 04–10 (carried, hand-derived)

The full tables live in `PROJECT-STATE-11.md` §10.9–§10.11. Load-bearing anchors:
Part 04 `21.5`/`-999`/`25.5`/`8.5`, totals `5→12`; Part 05 `8.5`, test counts
`7+2+3+2 = 14`; Part 06 capacity `0,4,4,4,4,8,8,8,8,16`, Store total 5/9, `[14.0, 43.0, -6.0]`,
P4 7 entries and `line 8: unknown level`, 12 tests; Part 07 F `51`, P5 report five lines and
8 tests; Part 08 `37.5`, memo `12586269025`, built 100000, P6 summary 3/2/1; Part 09 fixture
7/1, report 12 lines, JSON `{"entries":7,"failures":1}`, filtered WARN count 3; Part 10
`5050`, `338350`, `total 15`, `[14.0, 43.0]`/`total 57`, CAS `total 25`, Capstone 2 baseline
12-line report.

### 10.6 Numeric spot-checks — Part 11 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 11.01.01 | A `after calling greet` / `greet ran` / `after awaiting`; B `25.5` / `43`; C `auth: done` / `cache: done` + elapsed observation (~400 ms); join version ~200 ms; D `waits: start` / `computes: start` / `computes: 338350` / `waits: end`; Ex 2 `14 43 -6` / `51`; Ex 3 `created` / `b run` / `a run` / `done`; Ex 4 `auth: done` / `cache: done`; Ex 5 `25.5`; Ex 6 `auth: done cache: done`; Ex 7 `28.5 -3`; Ex 8 `auth 28.5` / `cache -3` / `missing absent` / `total 25.5`                               |
| 11.02.01 | A `built 2` / `nothing ran`; B `ready 25.5`; C `Pending, Pending, Ready(25.5)`; D five polls ending `Ready(51.0)`; E `counter 1–3`, `sum Ready(25.5)`, `pending Pending`; §7 `after one poll: Pending`; Ex 2 `ready 21.5` / `pending Pending`; Ex 3 four polls ending `Ready(21.0)`; Ex 4 three `Pending`, repair three `Ready(25.5)`; Ex 5 `Ready(25.5)`; Ex 6 four polls ending `Ready(21.5)`; Ex 7 four polls ending `Ready(25.5)`; Ex 8 three polls ending `Ready(28.5)`                                 |
| 11.03.01 | A `first poll: Pending` / `wake fired: true`; C `51` (6 polls, 5 receives, 0 real blocks); D `325 / 950 / 1575 / 2200 / total 5050`; Ex 2 `Pending, Pending, Ready(21.5)` / `wakes 4`; Ex 5 `ping`; Ex 6 two lines then hang, repair `51`; Ex 7 `14 / 43 / total 57`; Ex 8 `results [7.0, 14.0, 43.0, -6.0]` / `polls [1, 3, 3, 3]` / `total polls 10`; Ex 9 `[14.0, 43.0, -6.0]` / `total 51`                                                                                                               |
| 11.04.01 | A `relocated: true` / `[7.0, 21.5, -3.0]`; B `all six are Unpin` / `total 25.5`; C `1 / 1 / 3 / 7`; D `Pending` / `Ready(25.5)`; Ex 2 `total 25.5`; Ex 3 line 2–3 guaranteed, line 1 observation; Ex 4 `Ready(43.0)`; Ex 5 both repairs `[7.0, 21.5, -3.0, 12.0]`; Ex 6 `a [21.5, -3.0]` / `b [7.0]`; Ex 7 `len 3` / `first 7` / `bumps 2`; Ex 8 `Pending` / `Ready(Some(25.5))` / `Ready(None)`                                                                                                             |
| 11.05.01 | A/B `total 25.5`; C `total 51` / `task failed: true`; D `join Ok(7.0) Ok(21.5)` / `true` / `true`; E `done done` + elapsed observation; F `false` / `awaited inside: slept`; G `total 25.5`; Ex 2 `14 43 -6` / `51`; Ex 3 `total 51`; Ex 4 `join Ok(7.0) Err("no such reading")` / `true` / `true`; Ex 5 `25.5`; Ex 6 `done done`; Ex 7 `total 25.5`; Ex 8 `total 25.5`                                                                                                                                      |
| 11.06.01 | A `[-3.0, 7.0, 21.5]` / `total 25.5`; B `total 25.5`; C `first 7 21.5` / `second 7 21.5`; D `initial 7` / `latest 21.5` / `latest again -3` / `stopped`; E `total 25.5`; F `[14.0, 43.0]` / `count 2` / `total 57`; Ex 2 `[7.0, 21.5, -3.0]` / `total 25.5`; Ex 3 arrangement 1 `[7.0, 21.5, -3.0]`, arrangement 2 hangs at the **second** send; Ex 4 `7 21.5 -3` and `-3`; Ex 5 `Some(7.0)`; Ex 6 no output then hang, repair `total 25.5`; Ex 7 `total 25.5`; Ex 8 `[14.0, 43.0]` / `count 2` / `total 57` |
| 11.07.01 | A `slow timed out: true` / `fast ok: true`; B `winner 25.5` / `done`; C `got 25.5`; D `aborted: true`; Ex 2 = A; Ex 3 = B; Ex 4 `got 25.5`; Ex 5 `Ok(25.5) Err(RecvError)`; Ex 7 `total 25.5`; Ex 8 `total 51`                                                                                                                                                                                                                                                                                               |
| 11.08.01 | A `Some(21.5)` / `None`; B `Some(21.5)` / `None`; C `25.5` / `51`; D `b.log: cache document` / `a.log: auth document` / `missing: absent`; E `total 338350`; F `total 25.5`; Ex 2 `43`; Ex 3 `Some(7.0)` / `Some(21.5)`; Ex 4 `Some(21.5)`; Ex 5 `Some(21.5)`; Ex 6 `done done`; Ex 7 `Some(21.5)` / `None`; Ex 8 `14` / `43`                                                                                                                                                                                |
| 11.09.01 | fixture 7 entries / 1 failure at line 8; levels TRACE 1 / DEBUG 1 / INFO 2 / WARN 2 / ERROR 1; services auth 2 / cache 2 / db 1 / disk 2; text report **12 lines**; JSON `{"entries":7,"failures":1}`; demo **13 lines**; Ex 2 five level lines; Ex 3 `ok 12` / `ok 1` / `err absent`; Ex 8 filtered `entries 3` / `failures 1` / `line 8: unknown level`; two integration tests pass, three after Ex 8                                                                                                      |

**`Debug` keeps the trailing `.0`; `Display` omits it.** `Ready(51.0)` and `Ready(21.0)` in
11.02.01 are deliberate, not typos. All elapsed-millisecond figures in Part 11 are labelled
observations, never assertions.

---

## 11. Glossary

`GLOSSARY.md` is extended per page: **append-only single-line GFM rows inside a fenced
markdown block** (S8-D15 + S10-D16), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` ends at `Termination signal` (10.08.01) —
**Part 10's 104 rows ARE merged**. **Part 11's 143 rows are NOT merged.** Append only
genuinely new Part 12 terms; do not re-emit Part 11 rows blindly.

### Part 11 rows emitted, by page (term names only, for the author's merge)

| Page     | Rows | Terms                                                                                                                                                                                                                                                                                                                                            |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 11.01.01 | 20   | Asynchronous programming; Task (async); Future; Inert future; Yield point; Cooperative scheduling; Preemptive scheduling; Executor; Runtime (async); Worker thread; Current-thread runtime; Blocking call; Busy polling; Readiness notification; Completion-based I/O; Async block; Async context; join! (tokio); Biased polling; Async boundary |
| 11.02.01 | 18   | poll; Poll; Pending (Poll); Ready (Poll); Context (task); Waker; No-op waker; Wakeup registration; Latest-waker rule; Coalesced wakeup; State machine (future); Async fn desugaring; poll_fn; ready! (task); future::ready; future::pending; IntoFuture; Pinned receiver                                                                         |
| 11.03.01 | 12   | Ready queue; Task slab; Wake; Waker construction; block_on; Executor loop; No-hang invariant; Stale wakeup; Task retirement; Self-wake; Round-robin scheduling; Yield (task)                                                                                                                                                                     |
| 11.04.01 | 15   | Pinning; Pinning pointer; Unpin; PhantomPinned; Address-sensitive state; pin!; Box::pin; Box::into_pin; Structural pinning; Pin projection; Drop guarantee; Pinned receiver; Local pinning; Mechanical move; Fuse (future)                                                                                                                       |
| 11.05.01 | 12   | Runtime flavour; Multi-thread runtime; I/O driver; Timer (runtime); Blocking pool; spawn (task); JoinHandle (tokio); join! (tokio); try_join!; select!; Runtime builder; Ephemeral port                                                                                                                                                          |
| 11.06.01 | 13   | Channel (async mpsc); oneshot; Actor pattern; broadcast channel; watch channel; Latest-value retention; Mutex (async); Lock guard (async); Permit (semaphore); Notify; Barrier (async); Pipeline (async); Stream (async iterator)                                                                                                                |
| 11.07.01 | 12   | Cancellation; Cancel point; Drop cancellation; timeout (tokio); Bounded wait; select! (tokio); Loser cancellation; Cancel safety; Cancel-unsafe composition; tokio::pin!; abort (task); Structured concurrency                                                                                                                                   |
| 11.08.01 | 12   | AFIT; RPITIT; Async closure; AsyncFn; Boxed future; Async trait erasure; spawn_blocking; block_in_place; Lock across await; Sync core, async shell; Blocking boundary; async-trait                                                                                                                                                               |
| 11.09.01 | 10   | Counted-line protocol; Loopback demo; Connection budget; Idle timeout; Graceful shutdown; HTTP subset; Service architecture; Framing contract; Severity filter; Ephemeral port                                                                                                                                                                   |

**Duplicates to reconcile at merge (D11-16):** `Pinned receiver` (11.02.01 and 11.04.01);
`join! (tokio)` (11.01.01 and 11.05.01); `select!` (11.05.01) vs `select! (tokio)`
(11.07.01); `Ephemeral port` (11.05.01 and 11.09.01). Keep one row each; the later page's
`(full: X)` pointer is the one to preserve.

**Naming caution for Part 12.** Collisions already in the glossary:
`Macro` (01.03.01, full Part 12); `Attribute` (02.04.01, full Part 12); `vec!` (06.01.01,
full Part 12); `format_args!` (02.06.01, full Part 12); `Derive` (07.04.01) vs a
**derive macro** you author; `Span` (01.03.02 diagnostic) and `Span (tracing)` (09.03.01) vs
**`proc_macro::Span`**; `Token` is new; `Feature (Cargo)` (05.07.01) and `Explicit feature`
(09.06.01) — reuse, do not redefine; `const fn` (02.04.01, full 12.04);
`Constant evaluation` (02.04.01); `Const generic parameter` (07.01.01, full 12.04.01);
`#[track_caller]` (05.08.01, full 12.03.01); `Item` (02.04.01); `Opaque type` (07.03.01).
Qualify new rows: `Fragment specifier`, `Repetition`, `Macro hygiene`, `Definition site`,
`Call site`, `$crate`, `Token stream`, `Token tree`, `Proc-macro crate`, `Derive macro`,
`Attribute macro`, `Function-like macro`, `Build script`, `OUT_DIR`, `rerun-if-changed`,
`cfg predicate`, `Conditional compilation`, `Const context`, `Const evaluation limit`.

### Rows with a `(full: X)` pointer still open

| Row                          | Introduced | Full treatment | Status                                         |
| ---------------------------- | ---------- | -------------- | ---------------------------------------------- |
| `Macro`                      | 01.03.01   | Part 12        | **opens 12.01.01**                             |
| `vec!`                       | 06.01.01   | Part 12        | **opens 12.01.01**                             |
| `format_args!`               | 02.06.01   | Part 12        | **opens 12.01.01**                             |
| `Attribute`                  | 02.04.01   | Part 12        | **opens 12.01.01 / 12.02.02**                  |
| `#[track_caller]`            | 05.08.01   | 12.03.01       | **opens 12.03.01** — placement tension S12-D10 |
| `Const generic parameter`    | 07.01.01   | 12.04.01       | **opens 12.04.01**                             |
| `const fn`                   | 02.04.01   | 12.04          | **opens 12.04.01**                             |
| `Default type parameter`     | 07.01.01   | 13.07.01       | stays closed                                   |
| `Fat pointer`                | 03.07.01   | 13.03          | stays closed                                   |
| `Transparent representation` | 07.09.01   | 13.03.01       | stays closed                                   |
| `UnsafeCell`                 | 08.05.01   | 13.04.01       | stays closed                                   |

`Self-referential struct` (03.09.01 → 08.07 ✔, 11.04 ✔) is now **fully discharged**.

---

## 12. Manifests and assets

### `manifest/source_register.md` — two rows

Existing schema: `| # | Source | URL | What was used | Page | Attribution wording | Date |`.

| #   | Source                                              | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | --------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists      | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |
| 2   | Tokio crate documentation — TCP echo server example | https://docs.rs/tokio/latest/tokio/               | Program G's read-and-echo shape, restructured into a bounded single-connection loopback exchange. MIT-licensed. Credited in Further reading.                                                                                       | 11.05.01 | "Program G's read-and-echo shape follows the Tokio crate documentation's TCP echo example, restructured into a bounded loopback exchange; that example is MIT-licensed."                                | 2026-12-21 |

**D11-15:** row 2 was emitted in session with a five-column schema
(`Source | URL | Licence | Pages | Usage`) that does not match the file's seven-column
schema. The row above is the corrected form. **Author action:** append the corrected row.

Parts 09, 10 and the rest of 11 added none — all other sources reference-only.
**Part 12 recommendation:** reference-only throughout (the Reference, the Book's macro
chapter, the proc-macro API docs, `syn`/`quote` docs are references, not adapted text).

### `manifest/asset_manifest.md` — eight pending rows

Schema: `| ID | Type | Page | Purpose | Suggested path | Status |`.

| ID         | Type             | Page     | Purpose                                                                                                                                  | Suggested path                               | Status  |
| ---------- | ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------- |
| BUGS-001   | Animated diagram | 03.01.01 | (Part 03 request)                                                                                                                        | (Part 03 request)                            | Pending |
| MOVES-001  | Animated diagram | 03.03.01 | (Part 03 request)                                                                                                                        | (Part 03 request)                            | Pending |
| BORROW-001 | Animated diagram | 03.05.01 | (Part 03 request)                                                                                                                        | (Part 03 request)                            | Pending |
| VEC-001    | Animated diagram | 06.01.01 | Vec growth and relocation                                                                                                                | public/img/part-06/vec-001-growth.svg        | Pending |
| RC-001     | Animated diagram | 08.04.01 | Reference counts and cycle                                                                                                               | public/img/part-08/rc-001-refcounts.svg      | Pending |
| LIST-001   | Animated diagram | 08.07.01 | List push/pop                                                                                                                            | public/img/part-08/list-001-push-pop.svg     | Pending |
| THREAD-001 | Animated diagram | 10.01.01 | Spawn/join timeline: two stacks, OS-scheduled overlap, join wait, result handback                                                        | public/img/part-10/thread-001-spawn-join.svg | Pending |
| PIN-001    | Animated diagram | 11.04.01 | Move hazard: a self-referential future's internal reference is valid before a byte-for-byte move and stale after it; Pin blocks the move | public/img/part-11/pin-001-move-hazard.svg   | Pending |

Parts 04, 05, 07 and 09 added none. **Part 12 plans 2 visuals** — decide the split at
structure time (S12-D12). **Never create or claim to create image files.**

---

## 13. Known defects awaiting author decision

### Carried (unchanged)

| ID        | Page                                   | Issue                                                                                               | Suggested fix                                                                                                                    |
| --------- | -------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D4-01…05  | Part 04                                | see the Part 04 review notes                                                                        | author decides                                                                                                                   |
| D5-01     | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                          | delete it; English-only violation. Reported eight times                                                                          |
| D5-02     | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                      | reconcile against 04.06.01                                                                                                       |
| D5-04     | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                       | log the scope note in `BASELINE-v1.0.md`                                                                                         |
| D5-05     | 05.01.01                               | four crate files emitted then withdrawn                                                             | confirm deleted from the repo                                                                                                    |
| D5-06     | Part 05/07/08/09/10/11 roots           | folder names may have been shortened                                                                | confirm root `_meta.json` matches each part folder                                                                               |
| D5-08     | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                         | reconcile with the author's P2                                                                                                   |
| D6-01     | 06.03.02 §3                            | `BTreeSet` example printed twice                                                                    | delete the first block and the sentence                                                                                          |
| D6-02     | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                               | confirm this reading of S5-D8                                                                                                    |
| D6-03     | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                              | reconcile; 06.06.01 states the contract                                                                                          |
| D7-01     | 07.08.01 Ex 7                          | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                   | make `Audited` a supertrait of `Publish`, or drop the marker                                                                     |
| D7-02     | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                                | correct the block, or switch to `{}`                                                                                             |
| D7-03     | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}`                                         | pick one form                                                                                                                    |
| D7-04     | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                                  | use a data set that does                                                                                                         |
| D7-05     | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                              | reconcile against the repo                                                                                                       |
| D7-06     | 07.11.01 doc test                      | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                   | confirm, or revisit                                                                                                              |
| D7-07     | 07.01.01, 07.02.01                     | isolated `## Worked examples` section                                                               | author removed these personally; do not re-emit                                                                                  |
| D8-01     | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer                                            | compute the sum from the returned box                                                                                            |
| D8-02     | 08.01.01 Ex 6 note 3                   | muddled self-correcting sentence about `Box::leak`                                                  | rewrite                                                                                                                          |
| D8-03     | 08.07.01 Further reading               | mandated opener literally untrue on an adapted page; kept plus a `:::note Attribution`              | author confirms wording or supplies a rule                                                                                       |
| D8-04     | 08.07.01 Ex 7 note 2                   | awkward tail-pointer phrasing                                                                       | trim                                                                                                                             |
| **D8-05** | 08.07.02 §7 `tests/tree.rs`            | `assert_eq!(g.neighbors(0).len(), 0)` on an empty `Graph` panics — the test as written fails        | delete those lines or build a node first. **Outright error; fix before shipping**                                                |
| D8-06     | 08.07.02                               | `Handle<T>` marker parameter is the value type                                                      | reconcile with 07.09.01                                                                                                          |
| **D9-01** | `ch-01-api-design/_meta.json`          | still `type: "file"` for the page folder                                                            | apply S9-D16: one `dir` entry named `09-01-01-api-design`, label `API Design`, collapsible and collapsed true. **Author action** |
| D9-02     | `ch-02-docs/_meta.json`                | wrong type and a page under the wrong chapter                                                       | author corrected personally; do not re-emit                                                                                      |
| D9-03     | 09.09.01 §4                            | capstone owns entry fields as `String`, not the `Cow` shape                                         | author confirms, or requests the `Cow` upgrade                                                                                   |
| D9-04     | 09.09.01 §9                            | CI action versions and `rustup toolchain install` flags unverified; deny gate named but not enabled | verify at `UPDATE REFERENCES`                                                                                                    |
| D9-05     | 09.02.01 Further reading               | only the rustdoc Book root cited; deep chapter URLs omitted as unverified                           | add once verified                                                                                                                |
| D9-06     | 09.04.01 §6                            | whether an `Option` field tolerates absence without `#[serde(default)]` deliberately not asserted   | verify and state, or keep the always-pair house form                                                                             |
| D9-07     | 09.07.01                               | clap MSRV discrepancy: metadata 1.85 vs docs prose 1.74                                             | page asserts neither; resolve at `UPDATE REFERENCES`                                                                             |
| D9-08     | 09.03.01, 09.05.01, 09.07.01, 09.08.01 | illustrative timing/formatting values, flagged in-page                                              | verify by running                                                                                                                |
| D10-01    | 10.04.01–10.08.01 notes                | notes said "today 2026-12-20"; the session date was 2026-12-19                                      | notes only; corrected                                                                                                            |
| D10-02    | 10.01.01 note                          | glossary rows in wrapped multi-line form                                                            | corrected; now S10-D16                                                                                                           |
| D10-03    | 10.08.01 blocks                        | code blocks without path labels                                                                     | corrected; now S10-D17                                                                                                           |
| D10-04    | 10.05.01, 10.08.01 notes               | a second command reminder in spirit                                                                 | trim to one; fixed pre-emptively in Part 11                                                                                      |
| D10-05    | 10.02.01, 10.03.01, 10.07.01           | 13–14 numbered H2 sections instead of 10–12                                                         | author confirms or merges; **not repeated in Part 11**                                                                           |
| D10-06    | 10.02.02 §4                            | "code-to-read" label implies a hang that cannot occur                                               | reword to "may print a wrong value"                                                                                              |
| D10-07    | 10.06.01                               | rayon method-level APIs used without re-verification                                                | V10-07                                                                                                                           |
| D10-08    | 10.08.01                               | `Entry.line` added; fixture timestamps invented                                                     | reconcile against C1                                                                                                             |
| D10-09    | GLOSSARY                               | Part 10's 104 rows unmerged                                                                         | **RESOLVED** — merged in the uploaded glossary                                                                                   |
| D10-10    | 10.02.01 §9, 10.07.01 §9               | `clear_poison` stability and `RwLock` guard bounds unasserted                                       | verify or keep as reading shapes                                                                                                 |

### New from Part 11

| ID         | Page                             | Issue                                                                                                                                                                     | Suggested fix                                                                                                                                                        |
| ---------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D11-01     | state §12/§14 vs `page_index.md` | the state file said Part 11 plans **11 visuals**; the index sums to **9**                                                                                                 | index wins; 9 planned and discharged. Note only                                                                                                                      |
| D11-02     | state §14 research list          | named `std::future::ready!`; the macro is **`std::task::ready!`**                                                                                                         | corrected path used throughout                                                                                                                                       |
| D11-03     | state §14 research list          | `std/macro.pin.html` **404s**                                                                                                                                             | cite `std/pin/macro.pin.html`                                                                                                                                        |
| D11-04     | carried FCP list                 | `once_cell_get_mut` absent from the 2026-12-21 list                                                                                                                       | status unverified; stays excluded                                                                                                                                    |
| D11-05     | Part 11 folder name              | the author may shorten it                                                                                                                                                 | confirm against the root `_meta.json` before shipping                                                                                                                |
| **D11-06** | 11.03.01 `exercises.mdx`         | **nine exercises; the index fixes the count at eight**                                                                                                                    | delete Exercise 4 (code reading, overlaps Ex 8) and renumber 5→4 … 9→8. **Fix before shipping**                                                                      |
| **D11-07** | 11.03.01 Ex 9                    | the `Runtime::run` loop has a **known shutdown gap** — with `Spawner` handles alive the final `recv` blocks; the solution states this but the program as printed may hang | rewrite `run` to break on an explicit live-task count, or drop every sender before the final `recv`. **Fix before shipping**                                         |
| **D11-08** | 11.04.01 §3                      | a deliberately broken Program B is printed **followed by a corrected one** — violates the no-self-corrections rule                                                        | delete the first block and its two paragraphs; keep only the working version, with one sentence on why no stable runtime trait query exists. **Fix before shipping** |
| D11-09     | 11.04.01 Ex 8                    | requirement 3 closes with a stray backtick instead of `**`; note 1 has a misspelling ("oblege")                                                                           | fix the emphasis and the word                                                                                                                                        |
| D11-10     | 11.05.01 Program F               | the first printed line (`false`) restates inertness rather than demonstrating the timer panic; §7's prose has to explain the over-promise                                 | replace with the builder-without-`enable_all` case that actually panics inside `block_on`, once verified                                                             |
| **D11-11** | 11.05.01                         | **`select!` and `timeout` named, not demonstrated** — a scope deviation forced by unavailable browsing                                                                    | acknowledge, or re-emit §5/§6 with verified syntax after `UPDATE REFERENCES`                                                                                         |
| D11-12     | 11.06.01 §10                     | the third misconception opens with `::warning` (two colons)                                                                                                               | add the third colon. **Fix before shipping**                                                                                                                         |
| D11-13     | 11.07.01                         | `timeout`'s return/error type and `select!`'s full syntax unverified                                                                                                      | V11-07; verify before shipping                                                                                                                                       |
| D11-14     | 11.09.01                         | fixture timestamps are teaching values (`00:00:01`…`00:00:09`); the core re-declares the whole C1/C2 contract                                                             | reconcile against the repo's C1/C2 (extends D10-08)                                                                                                                  |
| D11-15     | `manifest/source_register.md`    | the Tokio row was emitted with a five-column schema                                                                                                                       | append the corrected seven-column row (§12)                                                                                                                          |
| D11-16     | GLOSSARY                         | Part 11's **143 rows** unmerged; four duplicate term names                                                                                                                | author merges (§11); keep one row per duplicate                                                                                                                      |
| D11-17     | 11.01.01–11.07.01 exercises      | code blocks annotated with "Exercise N solution"                                                                                                                          | superseded by S11-D20; the author may re-annotate                                                                                                                    |

**Outright errors to fix before those Parts ship: D8-05, D7-01, D7-02, D5-01, D6-01,
D11-06, D11-07, D11-08, D11-12**, plus the navigation fix **D9-01**.

---

## 14. Part 12 plan

**Part 12 — Macros and Metaprogramming [I/A]. 6 pages, 44 exercises, 2 planned visuals.**

Chapters (labels verbatim from `page_index.md`):
12.01 macro_rules! · 12.02 Proc macros · 12.03 Build scripts/cfg · 12.04 Compile-time.

| ID       | Title                              | Scope                                             | Tier | Ex  | Vis                 | XPrereq |
| -------- | ---------------------------------- | ------------------------------------------------- | ---- | --- | ------------------- | ------- |
| 12.01.01 | macro_rules! Basics                | Fragments; repetition; expansion                  | I    | 7   | 1 (expansion steps) | 07, 09  |
| 12.01.02 | Hygiene and Debugging Macros       | Hygiene; tracing expansions; common errors        | I    | 6   | 0                   | —       |
| 12.02.01 | Derive Macros                      | Proc-macro crates; syn/quote; token streams       | A    | 7   | 1 (token pipeline)  | —       |
| 12.02.02 | Attribute and Function-like Macros | Attributes; function-like macros; testing         | A    | 6   | 0                   | —       |
| 12.03.01 | Build Scripts and cfg              | build.rs; cfg; features; conditional compilation  | I    | 8   | 0                   | —       |
| 12.04.01 | Compile-time Computation           | const fn; const generics; const evaluation limits | A    | 8   | 0                   | —       |

**Tier note:** frontmatter `tier` must match per page — `Intermediate` for 12.01.01,
12.01.02, 12.03.01; `Advanced` for 12.02.01, 12.02.02, 12.04.01.

**Proposed slugs** (derive at structure time from the approved titles, never invent):
part `part-12-macros-and-metaprogramming`; chapters `ch-01-macro-rules`, `ch-02-proc-macros`,
`ch-03-build-scripts-cfg`, `ch-04-compile-time`; pages `12-01-01-macro-rules-basics`,
`12-01-02-hygiene-and-debugging-macros`, `12-02-01-derive-macros`,
`12-02-02-attribute-and-function-like-macros`, `12-03-01-build-scripts-and-cfg`,
`12-04-01-compile-time-computation`.
Display labels `1 · macro_rules!` … `4 · Compile-time`; part label
`Part 12 · Macros and Metaprogramming`. **The `macro_rules!` chapter slug needs a decision**
(`ch-01-macro-rules` drops the `!` and `_`; confirm at structure time).

### Open tensions — resolve as S12-D1 … S12-D18 in `planning/structure-12.md`

1. **S12-D1 — crate policy.** Continue snippet-based (recommended) or return to crates.
   **This is the hardest instance yet:** a procedural macro **must** live in its own crate
   with `proc-macro = true`, and the consuming crate must be separate. Under snippet policy
   every file prints inline with a file tree — so 12.02.01 and 12.02.02 need a **two-crate
   workspace** (`m-demo-macros` + `m-demo`, say), exactly as the capstones did.
   `macro_rules!` and `const` pages stay single-file. **Author confirmation required.**
2. **S12-D2 — concept lifts.** `macro_rules!` fragments/repetition/expansion at 12.01.01;
   hygiene, `$crate`, debugging at 12.01.02; proc-macro crates, `syn`/`quote`, token streams,
   derive at 12.02.01; attribute and function-like macros plus testing at 12.02.02;
   `build.rs`, `cfg`, `cfg_attr`, features, `env!`/`option_env!`/`include!` at 12.03.01;
   `const fn`, const generics, const contexts and evaluation limits at 12.04.01.
   Decide whether `macro_rules!` may be **named** earlier — it already has been
   (`vec!`, `println!`, `matches!`, `assert_eq!`, `dbg!`, `todo!`), so 12.01.01 discharges
   the long-standing `(full: Part 12)` pointers rather than introducing macros cold.
3. **S12-D3 — command allowance.** `cargo test` as the single reminder on which pages?
   Recommendation: **12.02.02 only** (macro testing is its stated scope), possibly also
   12.01.02 if the debugging page is test-heavy. All others: one plain `cargo run`.
   `cargo expand`, `cargo rustc -- -Zunpretty=expanded`, `RUSTFLAGS`, `OUT_DIR` inspection
   in reference tables, never steps. **Author confirmation required.**
4. **S12-D4 — expansion accuracy.** Macro expansion is deterministic, but **you cannot run
   `cargo expand`** (not installed, and it is a third-party subcommand). Recommendation:
   teach expansion by **hand-tracing** with a numbered step table, plus the compiler's own
   diagnostics; never present a fabricated `cargo expand` transcript as real output.
   Any expansion shown is a **hand-derived trace**, flagged as such.
5. **S12-D5 — ecosystem policy.** `syn`, `quote`, `proc-macro2` are **required** for
   12.02.01–02 and were **NOT verified**. Verify version, MSRV, feature names
   (`syn`'s `full`, `parsing`, `printing`, `derive`, `extra-traits`) and API shape at
   structure time. Decide whether `trybuild`, `paste`, `macrotest`, `cargo-expand` are used,
   named or excluded. Recommendation: `syn`/`quote`/`proc-macro2` used; `trybuild` named as
   the compile-fail testing door; `cargo-expand` named as a tool, never a step; `paste`
   excluded. Manifests are snippets with caret requirements on verified majors.
6. **S12-D6 — proc-macro crate mechanics.** A proc-macro crate may export **only** procedural
   macros; it cannot export ordinary items; unit tests inside it cannot invoke its own
   macros. Decide the testing story: unit-test the helper functions inside the macro crate,
   and test the generated code from the **consuming** crate. Verify `proc_macro::TokenStream`,
   `TokenTree`, `Span`, `Delimiter`, `Ident`, `Punct`, `Literal` surfaces at writing time.
7. **S12-D7 — derive depth.** Which derives to build? Recommendation: one honest
   `Describe`-style derive over named-field structs (field names and types as strings), plus
   a `#[allow(...)]`-free look at what `#[derive(Debug)]` generates conceptually. Decide
   whether to handle generics, enums and attributes (`#[helper(...)]`) — recommendation:
   named-field structs only, generics and enums named as the next complexity step, helper
   attributes demonstrated once if verified.
8. **S12-D8 — attribute and function-like depth.** Attribute macros on functions and items;
   function-like macros with a custom input grammar parsed by `syn`. Decide whether to
   reimplement a tracing-style `#[instrument]` (named, not copied) and whether to parse a
   small DSL. Recommendation: one attribute macro that wraps a function body, one
   function-like macro parsing a tiny comma-separated list; `#[instrument]` named as the
   real-world example the reader already uses.
9. **S12-D9 — build scripts and cfg.** `build.rs` with `cargo:rustc-env`,
   `cargo:rerun-if-changed`, `cargo:rustc-cfg`, `OUT_DIR` plus `env!`/`include!`; `cfg`
   predicates (`target_os`, `feature`, `all`/`any`/`not`), `cfg!` vs `#[cfg]`, `cfg_attr`.
   Decide whether the build script generates code into `OUT_DIR` (recommended: yes, one
   small generated table) or only sets an env var. Verify every `cargo:` instruction name.
10. **S12-D10 — `#[track_caller]` placement.** The glossary points
    `#[track_caller]` (05.08.01) at **12.03.01**, whose scope is build scripts and `cfg`.
    Thematically it belongs with attributes (12.02.02) or with panic location. Options:
    discharge it at 12.03.01 as an attribute-and-diagnostics section, or move the discharge
    to 12.02.02 and record the pointer change. **Do not change page scope or IDs without
    author approval.** Recommendation: discharge at 12.03.01 in a clearly-labelled section,
    keeping the pointer intact. **Author confirmation required.**
11. **S12-D11 — const depth.** `const fn`, `const` items vs `static`, `const` blocks,
    compile-time overflow checking (always on), `const` generics beyond array lengths,
    `const` panics, and the evaluation limits. Verify what is stable in the pin's era:
    `const_mut_refs`, `const_trait_impl` (unstable), `adt_const_params` (unstable),
    `generic_const_exprs` (unstable), `const_cmp`/`const_ops` status. Recommendation:
    demonstrate `const fn` arithmetic and a const-generic fixed buffer; name the unstable
    doors in a labelled warning; never write them.
12. **S12-D12 — visuals.** Two planned: 12.01.01 expansion steps, 12.02.01 token pipeline.
    Recommendation: both Mermaid flowcharts; Vis = 0 pages prefer tables. Decide whether
    hygiene needs a true animation (`HYGIENE-001`) — recommendation: no, a two-column
    definition-site/call-site table is clearer and cheaper.
13. **S12-D13 — determinism and output.** Macro expansion is deterministic; **build-script
    output is not** (paths, timestamps, host triple). Recommendation: never assert an
    `OUT_DIR` path, a build timestamp or a host triple; assert generated **content**, not
    locations. `env!` values that the build script sets are contracts; anything the host
    supplies is an observation.
14. **S12-D14 — writing-time verification list.** Verify before citing: current stable;
    the Reference's `macros-by-example.html`, `macro-ambiguity.html`, `hygiene.html`,
    `procedural-macros.html`, `attributes.html`, `conditional-compilation.html`,
    `const_eval.html`, `items/constant-items.html`, `items/generics.html`; std
    `macro_rules` built-ins (`compile_error!`, `concat!`, `stringify!`, `env!`, `option_env!`,
    `include!`, `include_str!`, `include_bytes!`, `cfg!`, `line!`, `column!`, `file!`,
    `module_path!`); `proc_macro` and `proc_macro2`/`syn`/`quote` docs; the Cargo Book's
    build-scripts page; every doc URL. If browsing is unavailable, say so and mark every
    one a spot-check.
15. **S12-D15 — error-string and diagnostic policy.** Macro errors are notoriously noisy.
    Never invent an error code; describe the rule in prose. `compile_error!` messages are
    **your** strings and become part of the registry. Decide the house form for showing a
    macro diagnostic: trimmed, paraphrased, flagged.
16. **S12-D16 — running-example upgrades.** Which projects upgrade? Recommendation: a
    `readings!` macro building the canonical datum; an `assert_total!` macro; a `Describe`
    derive over `Reading`/`Summary`; a build script generating the fixture's line count as
    an env constant; a `const fn` computing the readings sum at compile time. **Mapping
    table + before/after + standalone demo**, never a replacement. P3/P4/P5/C1/C2/C3
    contracts preserved byte-for-byte wherever touched.
17. **S12-D17 — tier and page shape.** Confirm frontmatter tiers per page; **10–12 numbered
    H2 sections** (D10-05's drift not repeated); exercise counts 7/6/7/6/8/8 exactly;
    numeric labels only; S11-D19 and S11-D20 in force.
18. **S12-D18 — what stays closed.** `unsafe` and raw pointers (Part 13) — note that
    proc-macro crates are **safe Rust**, so nothing in Part 12 needs `unsafe`; the full
    compiler pipeline (14.03.01); `no_std` (13.09.01); advanced testing including
    `trybuild`-style compile-fail suites at depth (14.02.01); performance of macro expansion
    (14.01.01). Unstable and excluded: `decl_macro`, `macro_metavar_expr`,
    `proc_macro_hygiene` (function-like in expression position is stable — verify),
    `const_trait_impl`, `adt_const_params`, `generic_const_exprs`, `proc_macro_value`,
    `doc_cfg`, plus the carried FCP list.

### What Part 12 must discharge

| #   | Promise                                                                           | Owning page         |
| --- | --------------------------------------------------------------------------------- | ------------------- |
| 1   | `Macro` (01.03.01), `vec!` (06.01.01), `format_args!` (02.06.01) — full treatment | 12.01.01            |
| 2   | `Attribute` (02.04.01) — full treatment                                           | 12.01.01 / 12.02.02 |
| 3   | Macro hygiene, `$crate`, debugging expansions                                     | 12.01.02            |
| 4   | Proc-macro authoring — **closed since Part 11**, opens here                       | 12.02.01            |
| 5   | Attribute and function-like macros; macro testing                                 | 12.02.02            |
| 6   | `#[track_caller]` (05.08.01 → 12.03.01)                                           | 12.03.01 (S12-D10)  |
| 7   | Build scripts, `cfg`, conditional compilation                                     | 12.03.01            |
| 8   | `const fn` (02.04.01), `Const generic parameter` (07.01.01 → 12.04.01)            | 12.04.01            |

### Still closed during Part 12 (owners)

`unsafe`, raw pointers, `MaybeUninit`, `NonNull`, `ManuallyDrop`, `unsafe impl Send`/`Sync`,
`Pin::new_unchecked` [Part 13]; the full memory-ordering model, spinlocks, lock-free
structures [13.08.01]; custom allocators [13.07.01]; `no_std` [13.09.01]; advanced testing —
property-based, fuzzing, Miri, loom, compile-fail suites at depth [14.02.01]; the compiler
pipeline in depth [14.03.01]; performance engineering at depth [14.01.01]; security at depth
[14.05.01]; release engineering at depth [14.06.01]; networking fundamentals [15.04.01];
HTTP frameworks and database access [15.08.01–15.08.03].

---

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
**Every code block gets its path or label on the line above it** (S10-D17), **with a
Program/Example name or number in lesson files** (S11-D19) and **the path alone in exercise
files** (S11-D20).

Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, single-line rows), next page ID.
Then **stop and wait for review**. Ask at most one precise question, only if it would
materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead →
"Learning objectives. After this page and its exercises you can:" (numbered) →
`:::note What you will run` → 10–12 numbered H2 topic sections carrying their own programs →
engineering notes → common misconceptions (`:::warning`, false belief as the title) →
summary with `### Self-check` (6 questions, each with its own `:::details Solution`) →
`## N. 📚 Further reading` (mandated opener, ~5 official links).

**Exercises:** heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution`
(reasoning → code → numbered notes), closing `## Done? Check yourself` GFM task list.

---

## 16. Next actions

1. **Author reviews Part 11** (9 pages) and decides D11-01 … D11-17.
2. **Author fixes the outright errors before shipping:** D11-06 (nine exercises),
   D11-07 (Ex 9 shutdown gap), D11-08 (self-correcting Program B), D11-12 (`::warning`),
   plus the carried D8-05, D7-01, D7-02, D5-01, D6-01 and the navigation fix D9-01.
3. **Author merges Part 11's 143 glossary rows** (§11) as single-line rows, reconciling the
   four duplicates.
4. **Author appends the corrected source-register row** (§12, D11-15) and the PIN-001 asset
   row, then produces PIN-001.
5. **Author confirms the Part 11 folder name** against the root `_meta.json` (D11-05).
6. **Author logs the S5-D4 scope note** in `planning/BASELINE-v1.0.md` (still outstanding).
7. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24; the next session is very
   likely past it. If it shipped, run `UPDATE REFERENCES`, record the new pin here, and
   re-check the macro/const/cfg surface **and the whole V11 table** before writing.
8. **`STRUCTURE: 12`** — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-12.md` resolving S12-D1 … S12-D18.
   Flag **S12-D1, S12-D3, S12-D10** for explicit author confirmation.
9. **`WRITE NEXT PAGE`** → **12.01.01 macro_rules! Basics** (7 exercises, Vis = 1,
   tier Intermediate).
