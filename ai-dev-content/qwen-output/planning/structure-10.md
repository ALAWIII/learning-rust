# STRUCTURE-10 — Part 10 · Concurrency

Status date: 2026-12-19. Resolves S10-D1 … S10-D15 from `PROJECT-STATE-10.md` §14.
Read with `writing_rules.md`, `PROJECT-STATE-10.md`, `page_index.md`, `GLOSSARY.md`,
`STYLE-ANCHOR.md`. Precedence unchanged; this record sits under the state file's
standing decisions and over nothing. S10-D1, S10-D3 and S10-D11 are flagged for
explicit author confirmation; per the S6-D1/S7-D1/S8-D1/S9-D1 precedent, proceeding
to `WRITE NEXT PAGE` counts as confirmation.

## 1. Toolchain pin — verified live at structure time

1. releases.rs (generated 2026-12-18 23:54): Stable **1.100.1**; Beta 1.101.0 due
   2026-12-24 ("5 days left"); Nightly 1.102.0 due 2027-02-04 ("47 days left").
2. Blog release index: newest announcement is 1.100.1 (2026-11-27).
3. Today is 2026-12-19, before the beta due date. **1.101.0 has not shipped.**
   Pin stays **1.100.1 / edition 2024**. Re-verify before every page; if a session
   crosses 2026-12-24, run `UPDATE REFERENCES` first and record the new pin in the
   state file.
4. FCP exclusions re-confirmed live: `mpmc_channel`, std `Rng`/`SystemRng`,
   `once_cell_get_mut`, `refcell_try_map`, `Vec::repeat{_in}`,
   `Box::new_uninit_in`/`new_zeroed_in`, `core::io` items, `iter_advance_by`,
   `proc_macro_value`, `doc_cfg`. All excluded from Part 10.
5. No `rustc`/`cargo`/`rustup` in the authoring sandbox (re-checked today: all
   absent). Nothing in Part 10 will be claimed compiled; every transcript is
   hand-derived and flagged, and every numeric output becomes a V10 spot-check.

## 2. Scope and identity

Part 10 — Concurrency, tier I, 10 pages, 75 planned exercises, 7 planned visuals.
IDs, titles and order are the approved `page_index.md` rows — unchanged.

| #   | ID       | Title (verbatim)        | Page folder                      | Ex  | Vis |
| --- | -------- | ----------------------- | -------------------------------- | --- | --- |
| 1   | 10.01.01 | Threads                 | 10-01-01-threads                 | 7   | 1   |
| 2   | 10.01.02 | Scoped Threads          | 10-01-02-scoped-threads          | 6   | 0   |
| 3   | 10.02.01 | Arc, Mutex, RwLock      | 10-02-01-arc-mutex-rwlock        | 8   | 1   |
| 4   | 10.02.02 | Coordination Primitives | 10-02-02-coordination-primitives | 6   | 0   |
| 5   | 10.03.01 | Send and Sync           | 10-03-01-send-and-sync           | 8   | 1   |
| 6   | 10.04.01 | Channels                | 10-04-01-channels                | 8   | 1   |
| 7   | 10.05.01 | Lock Hazards            | 10-05-01-lock-hazards            | 8   | 1   |
| 8   | 10.06.01 | Data Parallelism        | 10-06-01-data-parallelism        | 8   | 0   |
| 9   | 10.07.01 | Atomics I               | 10-07-01-atomics-i               | 8   | 1   |
| 10  | 10.08.01 | Capstone 2              | 10-08-01-capstone-2              | 8   | 1   |

Extra cross-part prerequisite: 10.03.01 requires 08.04.01 and 08.05.01 (Rc/Weak,
Cell/RefCell) per `page_index.md`; all other rows take the implicit earlier-pages
dependency only.

## 3. Slugs and labels — derived from the approved titles, confirmed

Part folder `part-10-concurrency`; part label `Part 10 · Concurrency`.
Chapter labels are verbatim from `page_index.md` (`Shared state` keeps its
lowercase second word; `Send/Sync` keeps its slash in the label; the slash becomes
a single hyphen in the slug). Kebab-case throughout.

| #   | Chapter            | Folder             | Sidebar label    |
| --- | ------------------ | ------------------ | ---------------- |
| 1   | 10.01 Threads      | ch-01-threads      | 1 · Threads      |
| 2   | 10.02 Shared state | ch-02-shared-state | 2 · Shared state |
| 3   | 10.03 Send/Sync    | ch-03-send-sync    | 3 · Send/Sync    |
| 4   | 10.04 Channels     | ch-04-channels     | 4 · Channels     |
| 5   | 10.05 Hazards      | ch-05-hazards      | 5 · Hazards      |
| 6   | 10.06 Rayon        | ch-06-rayon        | 6 · Rayon        |
| 7   | 10.07 Atomics I    | ch-07-atomics-i    | 7 · Atomics I    |
| 8   | 10.08 Capstone 2   | ch-08-capstone-2   | 8 · Capstone 2   |

Frontmatter `location` display form: `Part 10 · Concurrency → C · <Chapter Label>`.
Frontmatter `tier: Intermediate`. Chapter `_meta.json` page labels will be the
plain page titles (`Threads`, `Arc, Mutex, RwLock`, …) — never ID-prefixed.

## 4. Tree as emitted

```text
docs/en/part-10-concurrency/          "Part 10 · Concurrency"
├── _meta.json                        (8 chapter dir entries)
├── ch-01-threads/          _meta.json = []
├── ch-02-shared-state/     _meta.json = []
├── ch-03-send-sync/        _meta.json = []
├── ch-04-channels/         _meta.json = []
├── ch-05-hazards/          _meta.json = []
├── ch-06-rayon/            _meta.json = []
├── ch-07-atomics-i/        _meta.json = []
└── ch-08-capstone-2/       _meta.json = []
```

Chapter folders are pure groups — no `index.mdx`. Page folders are created at
`WRITE PAGE` time and hold exactly `lesson.mdx`, `exercises.mdx`, `_meta.json`.
No `exercise/` or `solution/` folders anywhere (S10-D1 below).

## 5. Navigation emission

Emitted with this record: the part `_meta.json`, eight chapter `_meta.json` files
(`[]` until pages exist), and the one-time root entry as a clearly marked
append-only snippet. `_nav.json` is untouched — `activeMatch: "^/part-"` already
covers Part 10. During page writes, emit only the page `_meta.json`
(`name: "lesson"`, labels `Lesson` / `Exercises`) and its immediate chapter
`_meta.json` in full, listing only pages that exist, each entry `type: "dir"`,
`collapsible: true`, `collapsed: true`, plain-title label (S9-D16). Never
re-emit the root or the part meta during a page write. All groups collapsible
and collapsed, including the active branch.

## 6. Decisions S10-D1 … S10-D15

**S10-D1 — crate policy (FLAGGED: author confirmation).** Continue snippet-based
(S5-D7/S5-D8, confirmed in Parts 06–09). No `exercise/` or `solution/` folders.
Every example is a complete standalone program or complete items plus `main`;
multi-file topics print every file inline with a file tree. Capstone 2 is a
multi-crate workspace printed entirely inline. Cross-page project memory is not
assumed; helpers are reprinted.

**S10-D2 — concept lifts.** Threads, `spawn`, `JoinHandle`, and `move` closures
across threads lift at 10.01.01 (`move` itself is already open from 06.04.01 —
the lift is its cross-thread use). Scoped threads at 10.01.02. `Arc`, `Mutex`,
`RwLock`, lock guards and poisoning at 10.02.01. `Condvar`, `Once`, `OnceLock`
at 10.02.02. `Send`/`Sync` full at 10.03.01 — this lifts the long-standing
"named only" restriction S7-D12 and S8-D12. Channels at 10.04.01. rayon at
10.06.01. Atomics at 10.07.01. Before 10.03.01, `Send`/`Sync` appear only as
named bounds where the compiler demands them (`spawn` requires them); the
structural model is deferred and forward-referenced in prose. `Barrier` lifts
at 10.05.01 (its determinism use); earlier pages achieve determinism by join
order and collect-then-print only. `Builder`, `ThreadId`, `park`/`unpark` are
reading shapes, named not demonstrated; `available_parallelism` is named for
real sizing and demonstrated once at 10.06.01 (verify at writing time).

**S10-D3 — command allowance (FLAGGED: author confirmation).** `cargo test` is
the single reminder on **10.05.01 and 10.08.01 only**, in both lesson and
exercises files (testing concurrent code and the capstone are the topics —
the S9-D3 pattern). All other pages: one plain `cargo run` near the top.
Never `--bin`; never `cargo add` as a step. Thread-count settings,
`cargo tree`, `cargo bench`, `RUST_BACKTRACE` and rayon pool configuration
appear in reference tables only, never as steps.

**S10-D4 — determinism policy (adopted as recommended).** Every transcript is
either (1) deterministic by construction — collect results into owned values,
join, then print on the main thread; a single producer; a sorted aggregation;
a barrier from 10.05.01 — or (2) explicitly labelled "one possible interleaving"
with the guaranteed invariants stated beside it. An interleaving is never
asserted as expected output and never appears in an acceptance block. Tests
assert invariants (sums, counts, sorted results, membership), never
interleavings or timings — the 09.08.01 rule carried forward. No runnable
program in Part 10 may hang: every loop has a bound, every wait a timeout or a
guaranteed wakeup. A hanging variant appears only as complete code-to-read
inside a `:::warning` container titled to say it must not be run (S10-D10).

**S10-D5 — ecosystem policy.** rayon is used in programs at 10.06.01 only.
crossbeam is a reading shape at 10.04.01 (MPMC channels, `scope`, `select`
concepts) — named, never a dependency of any printed program. `parking_lot`
named only. Tokio not used (Part 11). Verified snapshots today: rayon 1.12.0
(2026-04-14, MSRV 1.80.0, prelude glob import, `par_iter`/`join`/`scope`,
global thread pool); crossbeam 0.8.5 (2026-09-05, MSRV 1.61, subcrates
channel/deque/epoch/queue/utils). Re-verify both at writing time; the
`select` API shape must be checked against crossbeam-channel docs before
10.04.01 names it precisely. Manifests are snippets with caret requirements
on verified majors (`rayon = "1.12"`); never `cargo add`.

**S10-D6 — atomics depth (10.07.01).** In scope: atomic types (`AtomicUsize`,
`AtomicBool`, one signed type), `load`/`store`, `fetch_add` and friends,
`compare_exchange` vs `compare_exchange_weak`, the CAS loop, `fence` as a
named intro with at most one small demo. `SeqCst` is the demonstrated default;
`Relaxed`/`Acquire`/`Release` are explained conceptually with one paired demo
(payload atomic plus ready flag, Release store / Acquire load). The full
memory model, reordering proofs, spinlocks and lock-free structures stay at
13.08.01. Verify every signature at writing time.

**S10-D7 — Send/Sync scope (10.03.01).** Auto traits and structural derivation;
why `Rc` is neither `Send` nor `Sync`; `Cell`/`RefCell` not `Sync`;
`MutexGuard` not `Send` (verify the negative impl in std docs at writing
time); `Arc<T>` is `Send + Sync` iff `T: Send + Sync`; the
`assert_send`/`assert_sync` function pattern from API Guidelines C-SEND-SYNC
(reference-only). `unsafe impl Send`/`Sync` is **named and never written** —
Part 13 owns `unsafe`. This page discharges 03.01.01's data-race-freedom
promise.

**S10-D8 — poisoning depth (10.02.01).** Demonstrate one poison
deterministically: a spawned thread panics while holding the lock; `join`
returns `Err`; the main thread's next `lock` yields `PoisonError`; recover via
`into_inner`. Name `is_poisoned`, `get_mut`, `clear_poison` (verify
`clear_poison` stability at writing time; exclude if unstable). No policy
framework. `catch_unwind` is not opened — the join-based demo needs only
`spawn`/`join` plus the lock. Panic transcript paraphrased and flagged.

**S10-D9 — channels scope (10.04.01).** std `mpsc`: `channel`, `sync_channel`
(bounded, backpressure), `Sender` cloning, `send`/`recv`/`try_recv`/`iter`,
disconnect on drop (`SendError`, `RecvError`, `TryRecvError`), the
single-consumer rule. `recv_timeout` and `RecvTimeoutError` are shown — they
are the no-hang door this Part needs. `mpmc_channel` excluded (FCP,
re-confirmed today). crossbeam concepts named per S10-D5.

**S10-D10 — hazards scope (10.05.01).** Deadlock via lock-order inversion,
livelock, starvation, lost wakeup; lock ordering as the repair; testing
concurrent code (deterministic harnesses, `Barrier`, repeated runs, invariant
assertions). **No real deadlock is ever run**: demonstrate detection with
`try_lock` (and channel timeouts), and show a blocking variant only as
clearly-labelled code-to-read in a `:::warning` container. `loom` and `Miri`
named for 14.02.01. `thread::panicking` named here or at 10.02.01, not
demonstrated.

**S10-D11 — Capstone 2 shape (FLAGGED: author confirmation).** 10.08.01 is
Capstone 2: a **concurrent worker pipeline**, realised as an upgrade of
Capstone 1's log analyzer — no network. The "web crawler" alternative in the
approved scope line is realised as a bounded `Fetch` trait over a local
in-memory fixture (a fake fetcher with the same shape a network client would
have); networking stays closed until Part 11 / 15.04.01. Shape: two-crate
workspace `c2-pipeline` — virtual root, `c2-core` (lib) + `c2-cli` (bin),
mirroring Capstone 1's split and CI gates. Reuse: C1's fixture (9 lines →
7 entries, 1 failure at line 8), parse/report contract and every printed
message, byte-for-byte; P5's stage-pipeline idea informs the worker design;
P6 is not reused. Concurrency: a bounded `sync_channel` work queue, a fixed
small worker count, results carrying 1-based line numbers, deterministic
aggregation (sort by line number before reporting) so the C1 report contract
survives concurrency unchanged. Presentation per S5-D8: mapping tables +
method-level before/after + a standalone demo, never a replacement; every
file printed inline with a file tree. `cargo test` allowed here (S10-D3).

**S10-D12 — rayon depth (10.06.01).** `par_iter`, `par_iter_mut`, `join`,
ordered `collect` vs unordered `for_each`, `sum`/`map`/`filter` on parallel
iterators, work stealing named as the scheduling model, and when parallelism
loses (small workloads, allocation-bound bodies, ordered side effects).
`par_bridge` and `scope` are named reading shapes. `current_num_threads` and
`available_parallelism` named for sizing; never assert a machine's core count.
Verify every API name against docs.rs at writing time (front page verified
today; method-level surface deferred).

**S10-D13 — visuals.** Seven planned, discharged as follows; every diagram is
a Mermaid **flowchart** (the proven form — no `sequenceDiagram`), no
`%%{init}%%`, no `<br/>`, quoted plain labels, no angle brackets or `&` in
labels.

| #   | Page     | Vis | Discharge                                                                                                                                                                                                 |
| --- | -------- | --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 10.01.01 | 1   | Mermaid spawn/join flowchart + interleaving table; plus asset request THREAD-001 (animated thread timeline) because temporal overlap is the one thing a static flowchart cannot show — author may decline |
| 2   | 10.02.01 | 1   | Lock-acquisition timeline as a table                                                                                                                                                                      |
| 3   | 10.03.01 | 1   | Send/Sync matrix as a table                                                                                                                                                                               |
| 4   | 10.04.01 | 1   | Mermaid channel flow (producers → bounded queue → consumer)                                                                                                                                               |
| 5   | 10.05.01 | 1   | Mermaid deadlock cycle (wait-for graph)                                                                                                                                                                   |
| 6   | 10.07.01 | 1   | Mermaid CAS loop (load → compute → compare_exchange → retry)                                                                                                                                              |
| 7   | 10.08.01 | 1   | Mermaid pipeline architecture (fetch → queue → workers → aggregate → report)                                                                                                                              |

Vis = 0 pages (10.01.02, 10.02.02, 10.06.01) prefer tables. THREAD-001's full
`{/* VISUAL ASSET REQUEST */}` placeholder and its `manifest/asset_manifest.md`
row are emitted when 10.01.01 is written — not now. No image files are created
or claimed.

**S10-D14 — writing-time verification.** Verified today: the pin (§1), the FCP
exclusion list, rayon/crossbeam versions and front-page API. Deferred to page
writes, each a V10 spot-check until fetched: `std::thread` surface (`spawn`,
`JoinHandle`, `Builder`, `scope`, `available_parallelism`, `park`/`unpark`,
`ThreadId`, `panicking`); `Arc`/`Mutex`/`RwLock` guard types, `PoisonError`
doors and `clear_poison` stability; `Condvar` (`wait`, `wait_while`,
`notify_one`/`notify_all`); `Once`/`OnceLock` (`OnceCell::get_mut` excluded —
FCP); `mpsc` surface incl. `recv_timeout`; the Reference's auto-trait and
`Send`/`Sync` rules; `MutexGuard`'s `!Send` impl; atomic signatures and
`fence`; rayon method-level APIs and ordering guarantees; crossbeam `select`
shape; every doc URL cited. If browsing is unavailable at a page write, say
so in the review note and state the assumption.

**S10-D15 — thread-count and output house forms.** Fixed small thread counts
(2–4) in every example; never hardcode a machine's core count in asserted
output. `available_parallelism` named for real sizing; rayon's default pool
size named, not asserted. House form for asserted multi-thread output:
workers return owned values through `join` handles (or a channel), the main
thread collects, sorts if order matters, and prints — determinism by
construction. Live printing from several threads goes through a locked
stdout handle (the 09.05.01 shape) and is always labelled as one possible
interleaving.

## 7. Concept ledger

Lifts (owner page): threads/`spawn`/`JoinHandle`/cross-thread `move` → 10.01.01;
scoped threads → 10.01.02; `Arc`/`Mutex`/`RwLock`/guards/poisoning → 10.02.01;
`Condvar`/`Once`/`OnceLock` → 10.02.02; `Send`/`Sync` full (lifts S7-D12,
S8-D12) → 10.03.01; `mpsc` channels → 10.04.01; `Barrier` + concurrent testing
→ 10.05.01; rayon → 10.06.01; atomics/CAS/`fence` intro → 10.07.01; Capstone 2
→ 10.08.01.

Named-only in Part 10: `unsafe impl Send`/`Sync` (never written), `Builder`,
`ThreadId`, `park`/`unpark`, `panicking`, crossbeam, `parking_lot`,
`par_bridge`, rayon `scope`, `loom`, `Miri`.

Still closed, with owners: async, Tokio, `Pin`/`Unpin`, locks across `await`
[Part 11]; proc-macro authoring [Part 12 — using `#[derive]` is fine]; `unsafe`,
raw pointers, `MaybeUninit`, `NonNull`, `ManuallyDrop` [Part 13]; the full
memory-ordering model, spinlocks, lock-free structures [13.08.01]; custom
allocators [13.07.01]; `no_std` [13.09.01]; property-based/fuzz testing, Miri,
loom [14.02.01]; performance at depth [14.01.01]; security at depth [14.05.01];
release engineering at depth [14.06.01]; networking and sockets [15.04.01].
`catch_unwind` stays closed (not in the curriculum; the poisoning demo uses
join). Unstable exclusions per §1.4.

## 8. Running examples — upgrade, never replace

Canonical data carries forward unchanged: readings `[7.0, 21.5, -3.0]`, sum
`25.5`, doubled `[14.0, 43.0, -6.0]` (parallel-sum and `par_iter_mut` demos);
P5's pipeline result count 2 / total 57 (rayon retrofit candidate); the C1
fixture and its whole report contract (7 entries, 1 failure at line 8, levels
TRACE 1 / DEBUG 1 / INFO 2 / WARN 2 / ERROR 1, services auth 2 / cache 2 /
db 1 / disk 2, 12-line text report, `{"entries":7,"failures":1}` JSON summary).
Every error-string registry message is preserved. Upgrades are mapping tables

- method-level before/after + standalone demos; each page reprints every
  helper it uses. New Part-10 types will be defined self-contained from
  documented behaviour and flagged for reconciliation against the repo, as in
  Parts 08–09.

## 9. Glossary and manifests

No glossary rows at structure time — terms arrive per page, append-only, in
copyable fenced blocks (S8-D15). Collision qualifiers planned: `Channel (mpsc)`
vs the release `Channel` (01.02.01); `Thread` vs `Task` (Part 11); `Lock guard`
vs `RAII guard` / `Borrow guard` / `Span guard`; `Memory ordering` vs
`Ordering` (07.04.01); `Scope (thread)` vs `Scope` (02.01.01). `Data race`
(01.01.01) is reused, never redefined. `manifest/source_register.md`: Part 10
is reference-only throughout (recommendation adopted) — no new rows planned;
the register stays at its single Too Many Linked Lists row.
`manifest/asset_manifest.md`: one new row (THREAD-001) when 10.01.01 is written.

## 10. Open questions — author confirmation requested

1. S10-D1: continue snippet-based, including Capstone 2 as an inline-printed
   two-crate workspace?
2. S10-D3: `cargo test` as the single reminder on 10.05.01 and 10.08.01 only?
3. S10-D11: Capstone 2 as the concurrent C1-analyzer upgrade with a local
   `Fetch` fixture standing in for the crawler (no network), workspace
   `c2-pipeline` = `c2-core` + `c2-cli`?

Next action after approval: `WRITE NEXT PAGE` → 10.01.01 Threads
(7 exercises, Vis = 1, THREAD-001 request).
