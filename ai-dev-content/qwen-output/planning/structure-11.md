# STRUCTURE-11 — Part 11 · Asynchronous Programming

Status date: 2026-12-21. Supersedes nothing; read with `PROJECT-STATE-11.md` (mutable state),
`writing_rules.md` (static contract), `page_index.md` (IDs, titles, order — never changed),
`GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

This record resolves S11-D1 … S11-D18. Three decisions are flagged for explicit author
confirmation: **S11-D1** (crate policy), **S11-D3** (`cargo test` allowance), **S11-D12**
(Capstone 3 shape). No lesson page has been written. No page ID, title or order was changed.

---

## 1. Pin and research log

### 1.1 Pin

**1.100.1 / edition 2024.** Re-verified live 2026-12-21:

1. `https://releases.rs/` — snapshot generated 2026-12-21 00:14:26. Stable **1.100.1**;
   beta **1.101.0** due 2026-12-24 ("3 days left"); nightly **1.102.0** due 2027-02-04.
2. `https://blog.rust-lang.org/releases/` — newest announcement **1.100.1, Nov 27**;
   1.100.0 Nov 12. 1.101.0 has **not** shipped. The Part-10 pin stands.
3. No `rustc`, `cargo`, `rustup`, `rustfmt`, `clippy-driver` in the authoring sandbox
   (re-checked 2026-12-21: all absent). **Nothing in Part 11 is compiled.** Every numeric
   transcript is hand-derived and becomes a V11 spot-check.

Next session may fall after 2026-12-24. Re-verify before writing; if 1.101.0 shipped, run
`UPDATE REFERENCES`, record the new pin in the state file, and re-check the async surface.

### 1.2 Facts verified by actual fetch on 2026-12-21

Numbering continues the state file's fact table (last carried fact: 50).

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Source fetched                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| 51  | Tokio **1.55.0**, released 2026-12-20. MSRV **1.85**; rolling policy of at least 6 months; MSRV 1.54→now 1.85, 1.48–1.53 1.71. MIT. LTS: 1.51.x to March 2027, 1.53.x to September 2027                                                                                                                                                                                                                                                                                                                                                                                                                | docs.rs/crate/tokio/latest                              |
| 52  | Tokio feature flags: `full`, `rt`, `rt-multi-thread`, `io-util`, `io-std`, `net`, `time`, `process`, `macros`, `sync`, `signal`, `fs`, `test-util`, `parking_lot`. `full` excludes `parking_lot`, `test-util` and unstable. `macros` enables `select!`, `join!`, `try_join!`, `#[tokio::main]`, `#[tokio::test]`. `rt` enables `spawn` and the current-thread scheduler. `io-util` enables the `Ext` traits. `AsyncRead`/`AsyncWrite` need no feature                                                                                                                                                  | docs.rs/tokio/latest/tokio/                             |
| 53  | Tokio core threads default to one per CPU, overridable by `TOKIO_WORKER_THREADS`; blocking threads spawned on demand; swapping tasks happens only at `.await`; `tokio_unstable` cfg gates `tracing`, `taskdump`, `io-uring`, `schedule-latency` and `task::Builder`                                                                                                                                                                                                                                                                                                                                    | docs.rs/tokio/latest/tokio/                             |
| 54  | `Future`: `type Output;` and `fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>`. Futures are **inert**. Do not poll after `Ready` — may panic, block forever or misbehave; never UB. Only the waker from the **most recent** `Context` should be scheduled. `poll` should return quickly and must not block. `Future` **is** dyn compatible                                                                                                                                                                                                                                   | std/future/trait.Future.html                            |
| 55  | `std::future` module: `poll_fn`, `PollFn`, `ready`, `Ready`, `pending`, `Pending`, `IntoFuture` stable; `join!`, `AsyncDrop`, `async_drop_in_place` marked Experimental. No `Stream` trait in the module                                                                                                                                                                                                                                                                                                                                                                                               | std/future/index.html                                   |
| 56  | `Wake`: required `fn wake(self: Arc<Self>)`; provided `fn wake_by_ref(self: &Arc<Self>)` (default clones the `Arc`). `Waker: From<Arc<W>> where W: Wake + Send + Sync + 'static`, with no heap allocation or atomics in the conversion. `Wake` is **not** dyn compatible. Gated on `target_has_atomic=ptr`                                                                                                                                                                                                                                                                                             | std/task/trait.Wake.html                                |
| 57  | `Waker`: `Clone + Send + Sync`; `wake`, `wake_by_ref`, `will_wake` (best-effort false, guaranteed true), `clone_from` avoids a clone when the wakers agree. Each `wake` is followed by at least one `poll`, and `wake` **happens-before** that `poll`; multiple wakeups may be **coalesced**. `Waker::noop()` stable **1.85**; `new`/`from_raw` are `unsafe`; `from_fn_ptr` nightly                                                                                                                                                                                                                    | std/task/struct.Waker.html                              |
| 58  | `std::task`: `ready!` stable **1.64**, documented expansion `match e { Ready(t) => t, Pending => return Poll::Pending }`. `Context`, `Poll`, `RawWaker`, `RawWakerVTable` stable. `LocalWaker`, `LocalWake`, `ContextBuilder`, `waker_fn`, `local_waker_fn` Experimental                                                                                                                                                                                                                                                                                                                               | std/task/index.html, std/task/macro.ready.html          |
| 59  | `std::pin::pin!` stable **1.68**; local ("stack") pinning, no new heap allocation; the `Pin<&mut T>` borrows a block-local and **cannot escape it**; unsuitable for returning a pinned value — use `Box::pin`; the main non-`unsafe` `no_std`-compatible constructor. In async contexts locals crossing an `.await` live in the future's state, so "local pinning" is the accurate term                                                                                                                                                                                                                | std/pin/macro.pin.html                                  |
| 60  | `std::pin` module: pinning is a **library contract**, not compiler magic; `Unpin` is an auto trait cancelling `Pin`'s restrictions through the **pointee** type; `PhantomPinned` opts out; self-referential structs and intrusive lists are the address-sensitive examples; the **drop guarantee** (storage must not be reused before `drop`); structural pinning and the projection choice; `Box::into_pin`, `Pin::set`. `UnsafePinned`, `PinSafePointer` Experimental                                                                                                                                | std/pin/index.html                                      |
| 61  | Reference, `async` blocks: evaluates to a future; producing it is like calling a closure — an anonymous type implementing `Future`; **data format unspecified**; roughly an enum with one variant per await point. Capture modes are the closures' rules; `async move` moves all referenced variables. Async blocks and async fn bodies establish an **async context**. `?` and `return` affect the **future's** output, not the enclosing fn. `break`/`continue` cannot leave an async block (the Reference shows E0267)                                                                              | reference/expressions/block-expr.html                   |
| 62  | `async fn` and return-position `impl Trait` **in traits** stabilized **1.75.0** (2023-12-28)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | releases.rs/docs/1.75.0/                                |
| 63  | **Async closures** stabilized **1.85.0** (2025-02-20, RFC 3668); `AsyncFn*` added to the prelude in all editions; `Waker::noop` in the same release's stabilized APIs                                                                                                                                                                                                                                                                                                                                                                                                                                  | releases.rs/docs/1.85.0/                                |
| 64  | `gen` blocks and `gen fn` remain **unstable** (`gen_blocks`, tracking issue 117078). Coroutine machinery is nightly (`#![feature(coroutines)]` in the std `pin!` docs example)                                                                                                                                                                                                                                                                                                                                                                                                                         | nightly/unstable-book/language-features/gen-blocks.html |
| 65  | `tokio::task`: tasks are lightweight, **cooperatively** scheduled green threads, non-blocking. `spawn` returns a `JoinHandle` that is itself a future; a panicking task yields `JoinError`. `abort` schedules cancellation at the yielded `.await`, drops locals, and makes awaiting the handle fail with a cancelled error — but the task may still finish normally first; `spawn_blocking` tasks cannot be aborted; runtime shutdown cancels all tasks. `spawn_blocking`, `block_in_place` (`rt-multi-thread`), `yield_now`, `spawn_local`, `LocalSet`, `JoinSet`, `AbortHandle`, `Id`, `coop` exist | docs.rs/tokio/latest/tokio/task/index.html              |
| 66  | `tokio::sync`: `oneshot` (single value), `mpsc` (many→one, capacity argument is the backpressure knob, `recv` yields `None` once **all** senders drop), `broadcast` (every consumer sees every value), `watch` (last value only). State primitives `Barrier`, `Mutex`, `Notify`, `RwLock`, `Semaphore`, plus `OnceCell`, `SetOnce`. **Tokio's `MutexGuard` is `Send` and may be held across any `.await`** — the documented contrast with std. All primitives are runtime-agnostic except `*_timeout` methods; they participate in cooperative scheduling to avoid starvation                          | docs.rs/tokio/latest/tokio/sync/index.html              |
| 67  | `#[tokio::main]` args: `flavor = "multi_thread"` (default, needs `rt-multi-thread`), `"current_thread"`, `"local"`; `worker_threads = N`; `name = "..."`; `crate = "..."`; `start_paused` needs `test-util`; `unhandled_panic` needs `tokio_unstable`. Documented expansion: `Builder::new_current_thread().enable_all().build().unwrap().block_on(async { .. })`. The marked function does **not** run as a worker                                                                                                                                                                                    | docs.rs/tokio/latest/tokio/attr.main.html               |
| 68  | `tokio::join!` (`macros`): polls all branches **on the same task** — concurrent, not parallel; returns a tuple; waits for all even on `Err` (`try_join!` returns early); futures stored inline, no `Vec`; by default it **rotates** which branch is polled first on each wake; `biased;` fixes top-to-bottom poll order and makes fairness the author's responsibility                                                                                                                                                                                                                                 | docs.rs/tokio/latest/tokio/macro.join.html              |
| 69  | `tokio::time::sleep(Duration) -> Sleep` (`time`): equivalent to `sleep_until(Instant::now() + d)`; millisecond granularity, platform-specific; cancelled by dropping the future; **panics if there is no current timer**, and `rt.block_on(sleep(..))` panics while `rt.block_on(async { sleep(..).await })` does not                                                                                                                                                                                                                                                                                  | docs.rs/tokio/latest/tokio/time/fn.sleep.html           |
| 70  | Rspress `DirSideMeta` = `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional `icon`, `tag`, `overviewHeaders`, `context`). Item types `file`, `dir`, `divider`, `section-header`, `dir-section-header`, `custom-link`, or a bare string. A root `_meta.json` beside `_nav.json` gives one global sidebar                                                                                                                                                                                                                                                                                    | rspress.rs/guide/basic/auto-nav-sidebar                 |
| 71  | Async Book front page: the book is **undergoing a rewrite**; async concurrency happens inside the program with the OS uninvolved; context switches are cheap and task memory overhead is lower than threads'; cancellation is a first-class concept; async iterators (streams), some async-in-trait uses and async destruction are the named rough edges                                                                                                                                                                                                                                               | rust-lang.github.io/async-book/                         |

FCP list re-checked 2026-12-21 and still open: `mpmc_channel`, `Rng`/`SystemRng`,
`Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`,
`core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`,
`doc_cfg`. **`once_cell_get_mut` did not appear in today's list** — its status is unverified;
it stays excluded until checked. New entries irrelevant to Part 11 (`write_filled`,
`tcp_keepalive`, `Duration::as_millis_f{32,64}`, `supertrait_item_shadowing`,
`derive(CoercePointee)`, frontmatter) are noted and not used.

### 1.3 URLs verified reachable today

`releases.rs` · `blog.rust-lang.org/releases/` · `releases.rs/docs/1.75.0/` ·
`releases.rs/docs/1.85.0/` · `docs.rs/tokio/latest/tokio/` · `docs.rs/crate/tokio/latest` ·
`docs.rs/tokio/latest/tokio/task/index.html` · `docs.rs/tokio/latest/tokio/sync/index.html` ·
`docs.rs/tokio/latest/tokio/attr.main.html` · `docs.rs/tokio/latest/tokio/macro.join.html` ·
`docs.rs/tokio/latest/tokio/time/fn.sleep.html` · `std/future/trait.Future.html` ·
`std/future/index.html` · `std/task/index.html` · `std/task/trait.Wake.html` ·
`std/task/struct.Waker.html` · `std/task/macro.ready.html` · `std/pin/index.html` ·
`std/pin/macro.pin.html` · `reference/expressions/block-expr.html` ·
`reference/expressions/operator-expr.html` · `rspress.rs/guide/basic/auto-nav-sidebar` ·
`rust-lang.github.io/async-book/` ·
`nightly/unstable-book/language-features/gen-blocks.html`.

Two URL corrections to carry: **`std/macro.pin.html` 404s** — the macro lives at
`std/pin/macro.pin.html`. **`ready!` is `std::task::ready!`, not `std::future::ready!`** —
the state file's §14 research list names the wrong module; the corrected path is above.
The nightly unstable book has **no `async-gen` page** at that path (404); do not cite it.
The Reference's operator page was fetched but the extraction truncated before the `await`
section — cite the page, not an anchor, until the section is read at 11.02.01.

---

## 2. Identity, slugs and labels — confirmed

Part title from `page_index.md`: **Asynchronous Programming**. Chapter labels are verbatim
from the index; page titles are verbatim; every slug is the kebab-case form of its label.
Nothing invented.

| ID       | Title (verbatim)          | Page folder                          | Tier         | Ex  | Vis |
| -------- | ------------------------- | ------------------------------------ | ------------ | --- | --- |
| 11.01.01 | Why Async                 | `11-01-01-why-async`                 | Intermediate | 8   | 2   |
| 11.02.01 | Futures and Polling       | `11-02-01-futures-and-polling`       | Advanced     | 8   | 2   |
| 11.03.01 | Executors and Wakers      | `11-03-01-executors-and-wakers`      | Advanced     | 8   | 1   |
| 11.04.01 | Pin and Unpin             | `11-04-01-pin-and-unpin`             | Advanced     | 8   | 2   |
| 11.05.01 | Tokio Basics              | `11-05-01-tokio-basics`              | Intermediate | 8   | 0   |
| 11.06.01 | Async Communication       | `11-06-01-async-communication`       | Intermediate | 8   | 0   |
| 11.07.01 | Cancellation              | `11-07-01-cancellation`              | Advanced     | 8   | 1   |
| 11.08.01 | Async Traits and Pitfalls | `11-08-01-async-traits-and-pitfalls` | Advanced     | 8   | 0   |
| 11.09.01 | Capstone 3                | `11-09-01-capstone-3`                | Advanced     | 8   | 1   |

Totals: **9 pages, 72 exercises, 9 planned visuals** (see D11-01 — the state file says 11).

Part folder `part-11-asynchronous-programming`, label `Part 11 · Asynchronous Programming`.
Chapter folders and labels:

| Chapter | Label (verbatim from the index) | Folder                        |
| ------- | ------------------------------- | ----------------------------- |
| 11.01   | Why async                       | `ch-01-why-async`             |
| 11.02   | Futures                         | `ch-02-futures`               |
| 11.03   | Executors                       | `ch-03-executors`             |
| 11.04   | Pin                             | `ch-04-pin`                   |
| 11.05   | Tokio                           | `ch-05-tokio`                 |
| 11.06   | Async communication             | `ch-06-async-communication`   |
| 11.07   | Cancellation                    | `ch-07-cancellation`          |
| 11.08   | Async traits/pitfalls           | `ch-08-async-traits-pitfalls` |
| 11.09   | Capstone 3                      | `ch-09-capstone-3`            |

Display labels carry the numeric prefix: `1 · Why async` … `9 · Capstone 3`. The slash in
`8 · Async traits/pitfalls` is kept because the index's label is authoritative (Part 10 kept
`3 · Send/Sync` the same way). Frontmatter `location` therefore reads, for example,
`Part 11 · Asynchronous Programming → 4 · Pin`.

**Author action (extends D5-06):** confirm the repo's Part 11 folder name against the root
`_meta.json`. If the author shortens it, the append snippet's `name` must match the folder.

---

## 3. Navigation emitted at this STRUCTURE

1. `docs/en/part-11-asynchronous-programming/_meta.json` — nine `dir` entries, all
   `collapsible: true`, `collapsed: true`.
2. Nine chapter `_meta.json` files, each `[]` until its pages exist.
3. One append-only object for `docs/en/_meta.json`, clearly marked as a snippet.

Not emitted: the root `_meta.json` in full, any existing part `_meta.json`, `_nav.json`,
any `index.mdx`. Chapter folders are pure groups. Page `_meta.json` files arrive with their
page (`name: "lesson"`, `label: "Lesson"`; `label: "Exercises"`), and each chapter's list is
rewritten in full at that point, listing only its own pages, as `type: "dir"` with the plain
page title as `label` (S9-D16, S10-D17).

---

## 4. Decisions

### S11-D1 — crate policy · **FLAGGED FOR AUTHOR CONFIRMATION**

**Decision (recommended): continue snippet-based**, exactly as S5-D7/S5-D8 and S6-D1 …
S10-D1. No `exercise/` or `solution/` folders anywhere in Part 11. Lesson code lives in
`lesson.mdx`, solution code in `exercises.mdx`. Every example is a complete runnable program
or complete items plus `main`; helpers are reprinted; multi-file topics print every file
inline with a file tree.

Capstone 3 is a two-crate workspace printed **entirely inline**: a file tree, then every
manifest and source file with its workspace-relative path on the line above the block, and
files printed in appended parts numbered "part 1 of N" (S10-D17). Within-page reuse is
allowed; cross-page project memory is not.

Rationale: five Parts have shipped this way; returning to crates now would fork the
repository's shape mid-book and re-open the workspace/CI question the author already settled.

### S11-D2 — concept lifts

| Page     | Opens                                                                                                                                                                                                                                                      | Named only here                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 11.01.01 | `async fn`, `async` blocks, `.await`, laziness, cooperative yielding, the thread-vs-task cost model, I/O models; **minimal Tokio entry point** (see below)                                                                                                 | `Future`, `Poll`, `Context`, `spawn`, executors                                                                 |
| 11.02.01 | `Future`, `Output`, `poll`, `Poll::{Pending, Ready}`, `Context`, `std::task::ready!`, `poll_fn`, `future::ready`, `future::pending`, `IntoFuture`, async-block desugaring, hand-written `poll`, `Waker::noop()`                                            | `Waker` mechanics, `Pin`/`Unpin` model, `RawWaker`                                                              |
| 11.03.01 | `Wake`, `Waker::from(Arc<W>)`, `Context::from_waker`, a hand-written `block_on` and a small multi-task executor, wakeup contract                                                                                                                           | `RawWaker`, `RawWakerVTable`, `LocalWaker` (excluded)                                                           |
| 11.04.01 | `Pin<&mut T>`, `Pin<Box<T>>`, `Unpin`, `PhantomPinned`, `pin!`, `Box::pin`, `Box::into_pin`, `Pin::new`, `Pin::get_mut`, `as_mut`, structural pinning, the drop guarantee — **discharges 03.09.01's `Self-referential struct` pointer**                    | `Pin::new_unchecked`, `get_unchecked_mut`, `map_unchecked_mut`, `pin-project`                                   |
| 11.05.01 | Tokio runtime model, `#[tokio::main]` flavours, the `Builder` expansion, `spawn`, `JoinHandle`, `JoinError`, `yield_now`, `join!`, `try_join!`, `select!`, `sleep`, `timeout`, `TcpListener`, `TcpStream`, `AsyncReadExt`/`AsyncWriteExt`                  | `interval`, `spawn_blocking`, `block_in_place`, `LocalSet`, `spawn_local`, `JoinSet`, `abort`, `#[tokio::test]` |
| 11.06.01 | `tokio::sync::{mpsc, oneshot, broadcast, watch, Mutex, RwLock, Semaphore, Notify}`; the async readings-pipeline upgrade; streams as a reading shape                                                                                                        | `Barrier`, `OnceCell`, `SetOnce`, `tokio-stream`, `futures`, `async-stream`                                     |
| 11.07.01 | drop-as-cancellation, `select!` losers, `timeout`, cancel safety per method, `tokio::pin!` to resume across iterations, `JoinHandle::abort`                                                                                                                | `JoinSet`, `AbortHandle`, scoped-task crates                                                                    |
| 11.08.01 | AFIT, RPITIT, dyn incompatibility and `Pin<Box<dyn Future>>` erasure, async closures (`AsyncFn`/`AsyncFnMut`/`AsyncFnOnce`), blocking in async context, `spawn_blocking`, **locks across `await`**, the async-vs-rayon boundary; the async `Fetch` upgrade | `async-trait`, `block_in_place`, `coop`                                                                         |
| 11.09.01 | Capstone 3 — the assembled async service                                                                                                                                                                                                                   | HTTP frameworks, real network clients                                                                           |

**Opening decision required by `writing_rules.md` §8 — the Tokio pre-lift at 11.01.01.**
`async fn main` does not run without a runtime, and the runtime is 11.05.01's subject.
11.01.01 therefore lifts the **smallest possible Tokio surface**, under an explicit forward
reference in the page's opening note:

1. the entry-point attribute `#[tokio::main(flavor = "current_thread")]`, presented as
   boilerplate whose expansion is shown at 11.05.01 (fact 67);
2. `tokio::time::sleep` as the waiting primitive — without a wait there is no "why async";
3. `tokio::join!` as the one concurrency combinator, which is also the determinism house
   form (S11-D4).

`tokio::spawn`, `select!`, `timeout`, tasks, the scheduler, the I/O driver and the builder
stay closed until 11.05.01. The manifest snippet at 11.01.01 is
`tokio = { version = "1", features = ["rt", "macros", "time"] }` — features verified (fact 52),
caret on the verified major 1 (fact 51). This mirrors the Async Book's own opening, which
labels `#[tokio::main]` as boilerplate explained later; it is a reference, not adapted text.

**Second opening decision — polling before pinning.** 11.02.01 must call `poll`, whose
receiver is `Pin<&mut Self>`, two pages before `Pin` is taught. Allowed reading shapes there:
`Box::pin(fut)` with `fut.as_mut().poll(&mut cx)` (`Box` is 08.01.01), and `Pin::new(&mut fut)`
for a future whose fields are all happy to move. The page says plainly that the receiver
wraps a pointer, that the rule for which types qualify is the next-but-one page, and that
`Waker::noop()` discards the wakeup notification (fact 57) — which is exactly the gap
11.03.01 fills. `pin!`, `Unpin` and `PhantomPinned` are not used at 11.02.01.

### S11-D3 — command allowance · **FLAGGED FOR AUTHOR CONFIRMATION**

**Decision (recommended): `cargo test` is the single reminder on 11.09.01 only** (both
files). Every other page gets exactly one plain `cargo run`. 11.03.01's acceptance is a
printed trace, not a test suite, so it does not need the second allowance.

D10-04 is fixed pre-emptively: **one reminder, no "also run with…" clause**. Feature flags,
`--release`, `TOKIO_WORKER_THREADS`, `RUST_LOG`, `RUST_BACKTRACE`, runtime flavours and
`#[tokio::test]` appear in reference tables, never as steps. `cargo run --bin` and
`cargo add` are never written. Test-heavy machinery is concentrated in the capstone so the
Part has one place where the test command is taught-in-context again.

### S11-D4 — determinism policy (S10-D4 carried and sharpened)

Async output is not reproducible by default, and **a current-thread runtime still
interleaves at every `.await`** — every page that uses one says so rather than implying
determinism.

House forms, in preference order:

1. **Single task, no concurrency.** Deterministic by construction.
2. **`tokio::join!` inside one task, results printed after the join in a fixed order.** The
   tuple order is the macro's contract (fact 68); the print order is ours.
3. **Collect then sort.** Results carry a key (task index, line number, target name) and are
   ordered before printing — the C2 lesson reused.
4. **Explicit handshake.** A `oneshot` or a channel message forces an ordering when a demo
   must show two tasks meeting.

Anything else is labelled **one possible interleaving**, with the guaranteed invariants
stated beside it (counts, sums, membership, per-task order). Never assert an interleaving.
`biased;` may be used to fix poll order (fact 68) but the page must state that biased polling
fixes **poll order, not completion order** — it is not a licence to assert output order.

**No runnable program may hang.** Every wait is bounded by `timeout` or has a guaranteed
wakeup; unbounded, deadlocking or cancel-unsafe variants appear only as clearly labelled
code to read. No timing number is ever asserted: `Instant` measurements are labelled
observations, and `sleep`'s millisecond granularity is platform-specific (fact 69).

### S11-D5 — ecosystem policy

**Tokio is the runtime**, used from 11.01.01 (the narrow pre-lift above) and owned at
11.05.01. Verified: **1.55.0**, MSRV **1.85**, MIT (fact 51). Manifests are snippets with a
caret requirement on the verified major: `tokio = { version = "1", features = [..] }`. Each
page enables only the features it uses; `full` is named as the docs' beginner recommendation
and deliberately not used, so the feature-to-API mapping stays visible (fact 52).

Named as reading shapes, never depended on, **versions not asserted**: `tokio-stream`,
`futures`, `async-stream`, `async-trait`, `pin-project`, `futures-concurrency`.
Excluded with owners: `reqwest`, `hyper`, `axum`, `tower`, `tonic` (15.04 networking depth;
15.08 HTTP frameworks). Reused unchanged from earlier Parts: `tracing`/`tracing-subscriber`
(09.03.01), `serde`/`serde_json` (09.04.01), `clap` (09.07.01), `thiserror`/`anyhow`
(05.03.02), `rayon` (10.06.01, for the CPU-bound boundary only).

Everything gated on `--cfg tokio_unstable` is excluded: `task::Builder`, `tracing`,
`taskdump`, `io-uring`, `schedule-latency`, `unhandled_panic` (facts 53, 67).

### S11-D6 — the executor without `unsafe`

11.03.01 builds on **`std::task::Wake`** — the documented memory-safe alternative to
`RawWaker` (facts 56, 57). House design, original to this book:

1. a waker type holding a task id and a `std::sync::mpsc::Sender<usize>` (10.04.01), whose
   `wake` sends the id;
2. `Waker::from(Arc<W>)` — no `unsafe`, one allocation, no atomics in the conversion;
3. `block_on`: pin the future, poll, and on `Pending` block on the ready channel's `recv`.
   The wakeup is guaranteed because the future registered the waker, so the wait cannot
   hang for the futures this page writes;
4. a fixed-set multi-task executor over `Vec<Pin<Box<dyn Future<Output = ()>>>>` plus the
   ready channel, printing collected results in task-id order.

The channel-based ready queue is chosen deliberately over the std docs' `ThreadWaker` /
`park`-`unpark` single-future example, so the page is original in structure and needs no
adaptation row. **If the final `block_on` ends up closely following that example, add a
`manifest/source_register.md` row and a visible attribution note at writing time.**

`Waker::noop()` (stable 1.85) **is demonstrated**, at 11.02.01, for one-shot polling — with
the documented caveat that it discards the notification. `RawWaker`, `RawWakerVTable`,
`Waker::new`, `Waker::from_raw` are named and never written (Part 13). `LocalWaker`,
`LocalWake`, `ContextBuilder`, `waker_fn`, `local_waker_fn`, `Waker::from_fn_ptr` are
unstable and excluded (facts 57, 58). `Wake` is not dyn compatible — stated, not worked
around.

### S11-D7 — Pin depth

11.04.01 covers: why an address-sensitive value cannot move; `Unpin` as the auto-trait
opt-out evaluated on the **pointee**; `PhantomPinned`; the three doors (`pin!` for local
pinning, `Box::pin` for returning, `Pin::new` for `Unpin` types); `as_mut` and repeated
polling; `Box::into_pin`; the projection choice and structural pinning **conceptually**;
the drop guarantee. `pin!`'s documented limits are taught explicitly: it cannot escape its
block and is unsuitable for returning (fact 59).

The `Self-referential struct` `(full: 08.07, 11.04)` pointer is discharged here with a
concrete self-referential future-shaped example, framed as the compiler-generated state
machine's problem — the Reference's own motivating case (facts 60, 61). No `unsafe` is
written: the demonstration uses safe pinning doors and shows the _rejected_ move as code to
read. `Pin::new_unchecked`, `get_unchecked_mut`, `map_unchecked_mut` are named with their
invariants and never written (13.04.01). `pin-project` is named as the ecosystem answer and
never used. `UnsafePinned` and `PinSafePointer` are unstable and excluded.

### S11-D8 — async traits and closures

Both are stable well before the pin: **AFIT and RPITIT in 1.75.0**, **async closures in
1.85.0**, with `AsyncFn*` in the prelude in all editions (facts 62, 63). Both are taught as
ordinary stable Rust; no version-history note is written.

11.08.01 covers `async fn` in traits, return-position `impl Trait` in traits, and the dyn
story: an `async fn` in a trait makes the trait not dyn compatible, and the erasure door is
a method returning `Pin<Box<dyn Future<Output = T> + Send + '_>>` — `Future` itself **is**
dyn compatible (fact 54), which is why the door works. `async-trait` is named as the
historical macro that produced this shape by hand.

Async closures are a **bounded intro**: the three `AsyncFn*` bounds, one capturing example,
and the capture/lifetime caveat stated in prose. Exact bound syntax and lifetime rules are
re-verified at writing time (V11-08); nothing is asserted about `dyn AsyncFn*`.

### S11-D9 — cancellation scope

11.07.01 owns: dropping a future cancels it; `select!` cancels the losers; `timeout` wraps a
future and drops it on expiry; **cancel safety is a documented per-method property**, not a
general guarantee. `sleep` is the clean cancel-safe example — the docs state cancellation is
just dropping the future, with no cleanup (fact 69).

Demonstrations: a cancel-safe loop and a cancel-unsafe loop over the same channel, both
deterministic (fixed message count, collected totals, no timing assertions). The
cancel-unsafe variant that can lose data is bounded and labelled; a variant that could hang
is code to read only. `tokio::pin!` is taught here as the way to resume the **same** future
across `select!` iterations — the documented `watch` example's pattern (fact 66).

`JoinHandle::abort` is demonstrated once here, with the documented subtleties: it schedules
cancellation, the task stops at the `.await` it yielded at, locals are dropped, awaiting the
handle then reports cancellation — but the task may finish normally first, and
`spawn_blocking` tasks cannot be aborted (fact 65). `JoinSet` and `AbortHandle` are named as
the structured-concurrency doors; scoped-task crates are named, not used.

### S11-D10 — streams

**std has no stable `Stream` trait** (fact 55; the Async Book names async iterators as a
rough edge, fact 71). 11.06.01 states this plainly and demonstrates the practical shape:
`while let Some(x) = rx.recv().await` over a Tokio receiver, and `async fn` loops. The
`Stream` trait, `StreamExt`, `tokio-stream`, `futures` and `async-stream` are named as
reading shapes with no dependency and no version asserted. `gen` blocks, `gen fn` and
coroutine machinery are unstable and excluded (fact 64); `AsyncDrop` and
`async_drop_in_place` are Experimental and excluded (fact 55) — async destruction is named
as an open gap, matching the Async Book.

### S11-D11 — locks across `await` (owned at 11.08.01)

Named-and-closed since Part 10; finally owned here. The page shows:

1. a `std::sync::MutexGuard` held across an `.await`: the guard is not `Send` (10.03.01), so
   the future is not `Send`, so `tokio::spawn` rejects it. The rule is described in prose;
   **no error code is invented**. The rejection is shown as trimmed, flagged compiler-style
   output only if a real run is available — otherwise prose plus the code to read.
2. repair 1 — scope the guard so it drops before the `.await`;
3. repair 2 — `tokio::sync::Mutex`, whose guard **is** `Send` and is documented as holdable
   across any `.await` (fact 66);
4. the current-thread deadlock shape (a std mutex held across an await while another task
   wants it) as **labelled code to read, never run**;
5. blocking in async context: `spawn_blocking`, `block_in_place` (multi-thread only),
   `yield_now`, and the boundary — **async is for waiting, rayon is for computing**
   (10.06.01), with Tokio's own docs recommending a separate pool for CPU-bound work
   (fact 53).

### S11-D12 — Capstone 3 shape · **FLAGGED FOR AUTHOR CONFIRMATION**

`page_index.md` scope: "Async TCP/HTTP service". Networking fundamentals belong to 15.04.01
and HTTP frameworks to 15.08. **Recommended resolution — build the TCP service in full and
bound the HTTP half honestly, changing no ID, title or order:**

1. **Workspace `c3-service`** — virtual root (resolver 3, `workspace.package`,
   `workspace.dependencies`), `rust-toolchain.toml` pinned to 1.100.1 with rustfmt/clippy,
   members **`c3-core`** (lib) and **`c3-server`** (bin). Mirrors C1 (`c1-log-tool`) and C2
   (`c2-pipeline`).
2. **`c3-core` reuses the C1/C2 analyzer contract, reprinted self-contained**: `Level` with
   derived `Ord`, `ParseError`, `Entry` (with the `line` field C2 added), `Failure`,
   `parse_entry`, `FIXTURE`, `Report`, `Summary`, `level_counts`, `service_counts`,
   `render_text`, `summary`, `render_json`. **Every printed message preserved byte-for-byte**
   (registry #19 and #31): the 12-line text report, `line 8: unknown level`, and
   `{"entries":7,"failures":1}`. Blank lines skipped silently; malformed non-blank lines
   reported with 1-based numbers. The `serde` feature stays additive and default-on.
3. **Protocol: line-based requests, counted-line responses.** One request per line
   (`analyze <target>`, `summary <target>`, `fetch <target>`, `quit`); the response is
   `ok <n>` followed by exactly `n` lines, or `err <message>`. Line-based keeps
   `BufReader::lines` usable; the count makes multi-line reports unambiguous. Framing in
   depth stays at 15.04.03.
4. **`c3-server`**: `TcpListener::bind`, an accept loop, one `tokio::spawn` task per
   connection, a `Semaphore` bounding live connections, `timeout` on idle reads so no
   connection can hang, and a `watch` channel for graceful shutdown.
5. **The `Fetch` seam is async here** (S11-D13): `fetch <target>` is served by the async
   `Fetch` over `LocalFetch` — still a local fixture, no network. A real client slots in at
   15.08.
6. **Deterministic acceptance without a second terminal**: with no arguments the binary runs
   a **loopback demo** — binds `127.0.0.1:0`, spawns the server task, connects a client in
   the same process, sends the canonical requests, prints the responses in a fixed order,
   shuts down and exits. `--serve <addr>` runs the real listener. Integration tests drive
   the same protocol against an ephemeral port and assert whole response texts; that is
   where the single `cargo test` reminder lives.
7. **The HTTP half, one bounded section**: a hand-written minimal HTTP/1.1 subset
   (`GET /summary`, `GET /report`) over the same core, explicitly labelled a teaching subset
   and not an HTTP implementation, with a table mapping routes to core calls. No framework,
   no claim of completeness; real HTTP at 15.08.01.

**Alternative if the author prefers a smaller capstone:** drop item 7 and name-and-defer the
HTTP half entirely to 15.08.01, keeping the title and scope line unchanged and recording the
scope note in `planning/BASELINE-v1.0.md`. The recommendation is item 7 included, because the
approved scope says TCP/HTTP and a bounded subset satisfies it without a framework.

Author confirmation is required because this touches the project roadmap (C3's crate split
and how much of C1/C2 is reused).

### S11-D13 — the running-example upgrades

Upgrade, never replace (S5-D6, S5-D8): mapping table, then method-level before/after, then a
standalone demo. Three upgrades, each owned by one page:

| #   | Before                                                          | After                                                   | Page     | Invariants preserved                                                                         |
| --- | --------------------------------------------------------------- | ------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------- |
| 1   | 10.04.01's three-stage readings pipeline over `std::sync::mpsc` | async stages over `tokio::sync::mpsc`                   | 11.06.01 | `[7.0, 21.5, -3.0]` → `[14.0, 43.0]`, count 2, total 57                                      |
| 2   | C2's `Fetch` trait + `LocalFetch` (10.08.01)                    | `async fn fetch` (AFIT), then the boxed-erasure variant | 11.08.01 | sorted targets, `None` for absence, no network                                               |
| 3   | C1/C2's sequential and threaded analyzer                        | async service over the same core                        | 11.09.01 | 12-line report, `{"entries":7,"failures":1}`, failure at line 8, every message byte-for-byte |

P5's plugin engine is **not** upgraded in Part 11 — the AFIT demonstration is the `Fetch`
seam, so the Part carries one trait upgrade, not two. The readings datum, the P3 roster and
the P4/C1/C2 fixture are reused unchanged; nothing is re-derived.

### S11-D14 — visuals

`writing_rules.md` §4 caps a page at **one Mermaid diagram**; `Vis = 2` means one Mermaid
plus a table or an asset request. `page_index.md` sums to **9** planned visuals for Part 11,
not the 11 the state file reports (D11-01). Plan:

| Page     | Vis | Discharge                                                                                                  |
| -------- | --- | ---------------------------------------------------------------------------------------------------------- |
| 11.01.01 | 2   | Mermaid: threads versus tasks. Table: I/O models (blocking, non-blocking busy-poll, readiness, completion) |
| 11.02.01 | 2   | Mermaid: the poll cycle. Table: the generated state machine (state, stored locals, resume point)           |
| 11.03.01 | 1   | Mermaid: waker flow (poll → Pending → wake → ready queue → poll)                                           |
| 11.04.01 | 2   | Mermaid: the pinning doors and the move decision. **Asset request `PIN-001`**                              |
| 11.05.01 | 0   | Tables only (flavours, task API, feature flags)                                                            |
| 11.06.01 | 0   | Tables only (channel flavours, sync primitives)                                                            |
| 11.07.01 | 1   | Mermaid: cancel points (drop, `select!` loser, `timeout`, `abort`)                                         |
| 11.08.01 | 0   | Tables only (AFIT versus boxed erasure; std versus Tokio mutex)                                            |
| 11.09.01 | 1   | Mermaid: service architecture                                                                              |

Totals: **6 Mermaid + 2 tables + 1 asset request = 9.** Every diagram is a `flowchart`,
quoted plain labels, no `%%{init}%%`, no `<br/>`, no `<`, `>` or `&` inside labels.

**`PIN-001` is justified**: the move hazard is temporal — a value at address A holds a
pointer into A, the bytes are copied to B, the internal pointer still names A. A static
flowchart cannot show the address changing under a live self-pointer, exactly as
`THREAD-001` could not show overlap. The request placeholder and its
`manifest/asset_manifest.md` row are emitted **when 11.04.01 is written**, not now. Suggested
path `public/img/part-11/pin-001-move-hazard.svg`. No image is created or claimed.

### S11-D15 — writing-time verification

Verified today: everything in §1.2 (facts 51–71). Deferred to the owning page, listed as
**V11** in §11 below. Rule for every page: browse first, cite only what was actually
fetched, and if browsing is unavailable say so in the review note and assert no verbatim
signature that could not be re-verified.

### S11-D16 — task-count and output house forms

1. `#[tokio::main(flavor = "current_thread")]` is the demo house form; the multi-thread
   flavour is the production default and is named as such (fact 67).
2. Never hardcode a machine's core count or a runtime's worker count.
   `TOKIO_WORKER_THREADS` and `worker_threads` live in reference tables.
3. Fixed small task counts (2–4), never "one per item".
4. Asserted output is collected and printed in a fixed order; live multi-task printing is
   labelled one possible interleaving with its invariants beside it.
5. No asserted timings, ever. `sleep`'s granularity is platform-specific (fact 69).

### S11-D17 — runtime construction

`#[tokio::main]` is the house form from 11.01.01. **11.05.01 additionally shows the builder
once** — `Builder::new_current_thread().enable_all().build()` plus `block_on` — because the
page owns "runtime" and the documented expansion makes the attribute non-magical (fact 67).
Elsewhere the builder is a reading shape. Exact method names are re-verified at 11.05.01
(V11-05). The `sleep`-outside-a-runtime panic (fact 69) is taught there as the concrete
reason the runtime must exist before a timer is created.

### S11-D18 — tier and page shape

Frontmatter `tier` matches `page_index.md` per page: **Intermediate** for 11.01.01, 11.05.01,
11.06.01; **Advanced** for the other six. Keys in order: `title`, `description`, `page_id`,
`location`, `tier`, `Prerequisites`, `time`, `format`. No invented keys.

Page shape (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead → `Learning objectives. After this page
and its exercises you can:` (numbered) → `:::note What you will run` → numbered H2 topic
sections carrying their own programs → engineering notes → common misconceptions →
summary with `### Self-check` (6 questions, each its own `:::details Solution`) →
`## N. 📚 Further reading` with the mandated opener. **10–12 numbered H2 sections including
Further reading** — D10-05's drift to 13–14 is not repeated; the skeletons in §6 are the
budget. No isolated "Worked examples" section anywhere.

Exercises: 8 per page, `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note (`Difficulty: ★ recall → ★★★★ design. Try each problem before opening its
solution.`), optional `:::details Hint`, mandatory `:::details Solution` directly beneath
(reasoning → code → numbered notes), closing `## Done? Check yourself` GFM task list. Each
page spans at least five categories; the Part covers all ten. Numeric labels only.

---

## 5. Closed during Part 11, with owners

| Closed                                                                                                                                                                                                             | Owner                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| Proc-macro authoring (`#[derive]`, `#[instrument]`, `#[tokio::main]` may be _used_)                                                                                                                                | Part 12               |
| `unsafe`, raw pointers, `RawWaker`, `RawWakerVTable`, `Waker::new`/`from_raw`, `Pin::new_unchecked`, `get_unchecked_mut`, `map_unchecked_mut`, `MaybeUninit`, `NonNull`, `ManuallyDrop`, `unsafe impl Send`/`Sync` | Part 13 (13.01–13.05) |
| Full memory-ordering model, spinlocks, lock-free structures                                                                                                                                                        | 13.08.01              |
| Custom allocators                                                                                                                                                                                                  | 13.07.01              |
| `no_std`, `core`/`alloc`                                                                                                                                                                                           | 13.09.01              |
| Property-based testing, fuzzing, Miri, loom                                                                                                                                                                        | 14.02.01              |
| Performance engineering at depth                                                                                                                                                                                   | 14.01.01              |
| Security at depth                                                                                                                                                                                                  | 14.05.01              |
| Release engineering at depth                                                                                                                                                                                       | 14.06.01              |
| Networking fundamentals, sockets in depth, framing in depth                                                                                                                                                        | 15.04.01, 15.04.03    |
| HTTP frameworks (axum, tower), real HTTP clients, database access                                                                                                                                                  | 15.08.01–15.08.03     |

Unstable and therefore excluded: `gen_blocks` and `gen fn`, coroutine machinery,
`std::future::join!`, `AsyncDrop`, `async_drop_in_place`, `LocalWaker`, `LocalWake`,
`ContextBuilder`, `waker_fn`, `local_waker_fn`, `Waker::from_fn_ptr`, `UnsafePinned`,
`PinSafePointer`, all `tokio_unstable` items, plus the carried FCP list in §1.2.

---

## 6. Per-page writing briefs

Section skeletons are the H2 budget (S11-D18). Programs are spread inside the section that
explains them. Acceptance anchors are hand-derived and become V11 spot-checks.

**11.01.01 Why Async** — Intermediate, 8 ex, Vis 2, ~50 min lesson + ~70 min exercises.
1 Why waiting is the problem · 2 Mental model: a task that yields instead of blocking ·
3 The I/O models (table) · 4 Threads versus tasks: the cost model (Mermaid) ·
5 Your first async program · 6 Overlapping waits with `join!` · 7 What async does not buy
you · 8 Engineering notes · 9 Common misconceptions · 10 Summary · 11 Further reading.
Anchors: readings sum `25.5`; a `join!` tuple printed in fixed order; elapsed times labelled
observations. Opens with the Tokio pre-lift note (S11-D2).

**11.02.01 Futures and Polling** — Advanced, 8 ex, Vis 2, ~60 + ~80.
1 Why a future is inert · 2 Mental model: poll, Pending, Ready, waker (Mermaid) ·
3 The `Future` trait and `Poll` · 4 Async blocks are state machines (table) · 5 Writing a
future by hand · 6 `ready!`, `poll_fn`, `ready`, `pending` · 7 Polling with a no-op waker,
and why it is not enough · 8 Engineering notes · 9 Common misconceptions · 10 Summary ·
11 Further reading.
Anchors: a three-poll future then `Ready`; sum `25.5`; poll counts exact.

**11.03.01 Executors and Wakers** — Advanced, 8 ex, Vis 1, ~60 + ~80.
1 Why someone must drive the future · 2 Mental model: ready queue and waker (Mermaid) ·
3 `Wake` and building a `Waker` safely · 4 A single-future `block_on` · 5 A multi-task
executor · 6 The wakeup contract: coalescing, latest waker, no missed wakeups · 7 What a
real executor adds · 8 Engineering notes · 9 Common misconceptions · 10 Summary ·
11 Further reading.
Anchors: four tasks over the quarters of `1..=100` → `325 / 950 / 1575 / 2200`, total
`5050`, printed in task-id order.

**11.04.01 Pin and Unpin** — Advanced, 8 ex, Vis 2, ~60 + ~80.
1 Why moving a future can break it · 2 Mental model: address-sensitive state (Mermaid +
`PIN-001`) · 3 `Unpin`: the opt-out that makes `Pin` free · 4 The pinning doors · 5 A
self-referential future, concretely · 6 Projection and structural pinning · 7 The drop
guarantee · 8 Engineering notes · 9 Common misconceptions · 10 Summary · 11 Further reading.
Anchors: no asserted addresses or sizes; equality assertions on a buffer against its own
view; the rejected move shown as code to read. Discharges 03.09.01's second pointer.

**11.05.01 Tokio Basics** — Intermediate, 8 ex, Vis 0, ~55 + ~75.
1 Why a runtime · 2 Mental model: scheduler, I/O driver, timer (tables) · 3 Building a
runtime: the attribute and the builder · 4 Tasks: `spawn`, `JoinHandle`, failure ·
5 `join!`, `try_join!`, `select!` · 6 Timers: `sleep` and `timeout` · 7 Async I/O:
`TcpListener`, `TcpStream`, the Ext traits · 8 Engineering notes · 9 Common misconceptions ·
10 Summary · 11 Further reading.
Anchors: spawned tasks over the readings datum → `25.5`; a `timeout` expiry reported as a
value; every multi-task transcript labelled or collected.

**11.06.01 Async Communication** — Intermediate, 8 ex, Vis 0, ~55 + ~75.
1 Why async channels · 2 Mental model: await instead of block (flavour table) · 3 `mpsc`:
capacity, backpressure, disconnect · 4 `oneshot`: request and response · 5 `broadcast` and
`watch` · 6 Async state: `Mutex`, `RwLock`, `Semaphore`, `Notify` · 7 Upgrading the readings
pipeline to async stages · 8 Streams: what std does not have · 9 Engineering notes ·
10 Common misconceptions · 11 Summary · 12 Further reading.
Anchors: `[14.0, 43.0]`, count 2, total 57 — identical to 10.04.01.

**11.07.01 Cancellation** — Advanced, 8 ex, Vis 1, ~60 + ~80.
1 Why cancellation is different here · 2 Mental model: drop is cancellation (Mermaid) ·
3 `timeout` · 4 `select!` and the losers · 5 Cancel safety, per method · 6 Resuming across
iterations with `tokio::pin!` · 7 Aborting tasks and structured concurrency ·
8 Engineering notes · 9 Common misconceptions · 10 Summary · 11 Further reading.
Anchors: fixed totals after a fixed number of timeouts; the cancel-unsafe loss shown as a
bounded, labelled observation, never a hang.

**11.08.01 Async Traits and Pitfalls** — Advanced, 8 ex, Vis 0, ~60 + ~85.
1 Why async in traits was hard · 2 Mental model: an async fn returns a future (table) ·
3 AFIT and RPITIT · 4 Erasure and dyn compatibility · 5 Async closures · 6 Upgrading C2's
`Fetch` seam · 7 Blocking in async context · 8 Locks across `await` · 9 Engineering notes ·
10 Common misconceptions · 11 Summary · 12 Further reading.
Anchors: async `Fetch` over `LocalFetch` returns sorted targets and `None` for absence, as
10.08.01 Ex 6; the guard-across-await rejection described in prose.

**11.09.01 Capstone 3** — Advanced, 8 ex, Vis 1, ~90 + ~110.
1 What we are building · 2 Architecture (Mermaid) · 3 The workspace and the core contract ·
4 The protocol · 5 The accept loop and per-connection tasks · 6 Bounded concurrency,
timeouts and shutdown · 7 The loopback demo and the tests · 8 The HTTP half, honestly
bounded · 9 Engineering notes · 10 Common misconceptions · 11 Summary · 12 Further reading.
Anchors: the 12-line text report; `{"entries":7,"failures":1}`; fixture 9 lines, 7 entries,
one failure at line 8 (`unknown level`); counted-line responses exact. Single `cargo test`
reminder here (S11-D3). Every file printed inline with a path label (S11-D1, S10-D17).

---

## 7. Determinism, output and error-string policy

1. S11-D4 governs every transcript. Deterministic by construction, or labelled as one
   possible interleaving with its invariants.
2. Compiler, Clippy, libtest and panic output is trimmed, paraphrased and flagged. Error
   codes are stable; wording is not. **Never invent an error code** — describe the rule in
   prose. The only code this Part may cite from a fetched source is the Reference's E0267
   for `break` inside an async block (fact 61), and only with the flag.
3. The error-string registry is append-only. Every C1/C2 message reused in Capstone 3 is
   byte-for-byte: `empty line`, `expected: TIMESTAMP LEVEL SERVICE MESSAGE`, `unknown level`,
   `entries {n}`, `failures {n}`, `line {n}: {msg}`, `level {TAG} {n}`, `service {name} {n}`.
   New demo surfaces (`err <message>`, `ok <n>`, expect messages on `recv`/`send`/`join`)
   are additive, flagged in their pages, and registered when written.
4. Every hand-derived number goes into the review note as a spot-check item.

---

## 8. Glossary plan

No rows are emitted at STRUCTURE — no lesson content exists yet. Rows are appended per page
as single-line GFM inside a fenced markdown block (S8-D15, S10-D16). Part 10's 104 rows are
still unmerged in the uploaded glossary; **append only genuinely new Part 11 terms**.

Collisions to qualify, not redefine:

| Existing row                                                          | Part 11 qualification                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------- |
| `Thread` (10.01.01)                                                   | new row `Task (async)` — cooperatively scheduled, runtime-owned |
| `spawn` (10.01.01)                                                    | new row `spawn (task)`                                          |
| `JoinHandle` (10.01.01), `join` (10.01.01), `join (rayon)` (10.06.01) | new rows `JoinHandle (tokio)`, `join! (tokio)`, `try_join!`     |
| `Channel (mpsc)` (10.04.01)                                           | new row `Channel (async mpsc)`; reuse `Backpressure` unchanged  |
| `Mutex` (10.02.01), `Lock guard` (10.02.01), `RwLock` (10.02.01)      | new rows `Mutex (async)`, `Lock guard (async)`                  |
| `Barrier` (10.05.01)                                                  | new row `Barrier (async)` if used; otherwise no row             |
| `Scope` (02.01.01), `Thread scope` (10.01.02)                         | new row `LocalSet` if named-and-used; no redefinition           |
| `Send`/`Sync` (10.03.01)                                              | reuse in full; never re-derive                                  |
| `Ordering` (07.04.01) vs `Memory ordering` (10.07.01)                 | untouched in Part 11                                            |

Expected new terms, by owner: `Future`, `Poll`, `poll`, `async block`, `async context`,
`state machine (future)`, `waker`, `executor`, `ready queue`, `Wake`, `noop waker`,
`coalesced wakeup`, `Pin`, `Unpin`, `PhantomPinned`, `structural pinning`, `drop guarantee`,
`address-sensitive state`, `task`, `runtime`, `current-thread runtime`, `worker thread`,
`cooperative scheduling`, `yield point`, `join! (tokio)`, `select!`, `biased polling`,
`cancellation`, `cancel safety`, `cancel point`, `abort (task)`, `AFIT`, `RPITIT`,
`async closure`, `boxed future`, `spawn_blocking`, `blocking in async context`,
`stream (async iterator)`, `counted-line protocol`, `loopback demo`, `connection budget`.

---

## 9. Manifests

`manifest/source_register.md` — **no rows added.** Part 11 is reference-only: the Reference,
std API docs, the Async Book, Tokio's docs and the Cargo Book are cited, never adapted. The
register still holds exactly one row (Too Many Linked Lists, 08.07.01). The conditional in
S11-D6 applies: if 11.03.01's `block_on` ends up closely following the std `Wake` example,
add a row and a visible attribution note at that time.

`manifest/asset_manifest.md` — **no rows added now.** Seven rows remain pending (BUGS-001,
MOVES-001, BORROW-001, VEC-001, RC-001, LIST-001, THREAD-001). `PIN-001` is planned for
11.04.01 and its row is emitted with that page. No image is created or claimed.

---

## 10. Verification debt — V11 (all open)

Nothing in Part 11 is compiled. Everything below must be re-verified at its owning page,
and every numeric anchor in §6 is a spot-check item.

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                   | Page     |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V11-01 | Tokio manifest shape and the three-feature set at 11.01.01; `#[tokio::main(flavor = "current_thread")]` expansion; `join!` tuple order and rotation; `sleep` granularity and the no-timer panic — surfaces fetched, program behaviour not run                                                                                                                                           | 11.01.01 |
| V11-02 | `Context::from_waker` / `Context::waker` exact signatures; `Poll` variant docs; `poll_fn` and `IntoFuture` bounds; `Pin::new`'s `Unpin` requirement; polling after `Ready` described in prose only; the Reference `await` section (page fetched, section not read)                                                                                                                      | 11.02.01 |
| V11-03 | `Wake` object-safety wording; `Waker::from` bounds; the happens-before and coalescing guarantees; the channel-based executor's no-hang argument; `Pin<Box<dyn Future>>` object construction                                                                                                                                                                                             | 11.03.01 |
| V11-04 | `Pin` method-level surface (`new`, `get_mut`, `as_mut`, `set`, `into_inner`), `Box::into_pin`, `PhantomPinned` auto-trait effect, structural-pinning rules, the drop guarantee, `pin!` escape rejection (E0716 shown in the std docs — cite only with the flag)                                                                                                                         | 11.04.01 |
| V11-05 | `runtime::Builder` method names and `Runtime::block_on`; `spawn` bounds (`Send + 'static`) and `JoinError` rendering; `select!` syntax, branch guards, `biased;`, drop order of losers; `try_join!` early return; `timeout` return type and `Elapsed`; `TcpListener::bind`/`accept`, `TcpStream`, `AsyncReadExt`/`AsyncWriteExt` method names; `BufReader` and `AsyncBufReadExt::lines` | 11.05.01 |
| V11-06 | `tokio::sync` method-level surfaces: `mpsc::channel`/`send`/`recv`/`try_recv`/`Sender::clone`/disconnect, `oneshot`, `broadcast` lagging behaviour, `watch::borrow_and_update`/`changed`, `Mutex`/`RwLock` guard types, `Semaphore::acquire`/`permits`, `Notify::notified`/`notify_waiters`; the async pipeline's exact totals                                                          | 11.06.01 |
| V11-07 | Per-method cancel-safety statements (`mpsc::Receiver::recv`, `Sender::send`, `sleep`, `timeout`); `tokio::pin!` and `Pin::set`/`reset` semantics across `select!` iterations; `JoinHandle::abort` subtleties; `JoinSet` surface (named)                                                                                                                                                 | 11.07.01 |
| V11-08 | AFIT dyn-compatibility wording in the Reference; the boxed-future return type's exact bounds and lifetime elision; `AsyncFn`/`AsyncFnMut`/`AsyncFnOnce` bound syntax and capture-lifetime rules; `spawn_blocking` bounds; `block_in_place` restrictions; the std-guard-across-await rejection (prose, no invented code); Tokio `MutexGuard: Send`                                       | 11.08.01 |
| V11-09 | Capstone 3: `TcpListener::bind("127.0.0.1:0")` and `local_addr`; `Semaphore` permit lifetime; `watch` shutdown; `timeout` on reads; `BufReader::lines` framing; clap `--serve` parsing; `#[tokio::test]`; the loopback demo's determinism; the 12-line report and JSON summary reproduced byte-for-byte; the HTTP subset's response headers                                             | 11.09.01 |
| V11-10 | Every doc URL cited in Part 11 that is not in §1.3; `tokio-stream`/`futures`/`async-stream` versions if ever asserted; `once_cell_get_mut` current status                                                                                                                                                                                                                               | all      |

---

## 11. Discrepancies and defects

| ID     | Where                                   | Issue                                                                                                  | Resolution                                                                                              |
| ------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| D11-01 | `PROJECT-STATE-11.md` §12 and §14       | Both say Part 11 plans **11 visuals**. `page_index.md`'s Part 11 rows sum to **9** (2+2+1+2+0+0+1+0+1) | `page_index.md` is authoritative: plan **9** (§4, S11-D14). State-file note only; no page or ID changes |
| D11-02 | `PROJECT-STATE-11.md` §14 research list | Names `std::future::ready!`; the stable macro is **`std::task::ready!`** (fact 58)                     | Corrected path recorded in §1.3; use it at 11.02.01                                                     |
| D11-03 | `PROJECT-STATE-11.md` §14 research list | Suggests verifying `std::pin::{Pin, pin}`; `std/macro.pin.html` **404s**                               | Cite `std/pin/macro.pin.html` (verified)                                                                |
| D11-04 | Carried FCP list                        | `once_cell_get_mut` absent from the 2026-12-21 list                                                    | Status unverified; stays excluded until checked (V11-10)                                                |
| D11-05 | Part 11 folder name                     | The author may shorten the part folder (extends D5-06)                                                 | Confirm against the root `_meta.json` before the first page write                                       |

Carried defects unchanged and still the author's to decide: D4-01…05, D5-01/02/04/05/06/08,
D6-01/02/03, D7-01…07, D8-01…06, D9-01/03/04/05/06/07/08, D10-01…10. The outright errors to
fix before those Parts ship remain **D8-05, D7-01, D7-02, D5-01, D6-01**, plus **D9-01**
(`ch-01-api-design/_meta.json` still needs the `dir` form).

---

## 12. Next actions

1. **Author confirms S11-D1, S11-D3, S11-D12.** Everything else in this record is a
   recommendation already consistent with the standing decisions.
2. Author applies the append-only root entry and confirms the Part 11 folder name (D11-05).
3. Author merges Part 10's 104 glossary rows and adds the THREAD-001 asset row (state §11–12).
4. `WRITE NEXT PAGE` → **11.01.01 Why Async** (Intermediate, 8 exercises, Vis 2, one Mermaid
   plus the I/O-models table, Tokio pre-lift note, one plain `cargo run`). Browse first:
   re-verify the pin, then the 11.01.01 surface (V11-01).
