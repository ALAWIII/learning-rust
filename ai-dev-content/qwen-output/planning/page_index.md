# PAGE_INDEX — APPROVED 2026-12-04 (includes change CC-001)

Baseline: master prompt §14 (approved curriculum). This index only splits chapters into pages;
it does not change Parts, chapters or topics. Changes are logged in BASELINE-v1.0.md.

Legend

- Reading order = row order. Parts run 01→14 in order; a page implicitly requires all earlier
  pages. "XPrereq" lists only extra cross-part refresh dependencies (— = none).
- Tier: [C] core, [I] intermediate, [A] advanced, [S] specialized (per baseline; page-level
  override shown where it differs from the Part).
- Ex = planned exercise count. Core chapter totals target 8–15 (§10); difficulty rises within
  each chapter; every core chapter spans the §10 categories (comprehension, syntax, code reading,
  prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic, integrated).
- Vis = planned visual assets (count + keywords). Static diagrams are written as Mermaid code
  blocks where suitable (plugin confirmed 2026-12-04); animations, screenshots and complex
  layouts remain author-produced via VISUAL ASSET REQUEST + ASSET_MANIFEST.
- Conceptual pages (no crates): 01.01.01, 01.01.02, 01.02.01, 01.02.02, 01.04.01, 03.01.01,
  09.01.01, 14.04.01, 14.05.01, all Appendix A. All other pages ship exercise/ + solution/ crates.
- Crate naming: package `ex-PP-CC-NN` (starter) and `sol-PP-CC-NN` (reference); folders per §8.
- Part 15 and Appendix A splits are PROVISIONAL: re-split and re-approve before writing them.
- Appendix folder scheme (proposed): appendix-a/ch-aNN-slug/a-NN-01-slug; decided at STRUCTURE.

Totals: Parts 01–14 = 123 pages · Part 15 = 32 (provisional) · Appendix A = 5 (provisional) → 160.

## Part 01 — Getting Started [C]

Chapters: 01.01 Why Rust · 01.02 Toolchain · 01.03 First programs · 01.04 Documentation habits

| ID       | Title                              | Scope                                                                         | XPrereq | Tier | Ex  | Vis                          |
| -------- | ---------------------------------- | ----------------------------------------------------------------------------- | ------- | ---- | --- | ---------------------------- |
| 01.01.01 | What Rust Is and Why It Exists     | Memory-bug classes; manual vs GC vs ownership; guarantees and costs           | —       | C    | 8   | 2 (strategies, bug taxonomy) |
| 01.01.02 | Where Rust Fits                    | Use cases; honest trade-offs; fair comparison with C and Python only (CC-001) | —       | C    | 6   | 1 (fit table)                |
| 01.02.01 | rustup, rustc, and Cargo           | Tool roles; install; channels; components                                     | —       | C    | 6   | 1 (toolchain map)            |
| 01.02.02 | Editions, MSRV, and Editor Setup   | Edition 2024 vs compiler version; rust-version; rust-analyzer                 | —       | C    | 6   | 0                            |
| 01.03.01 | Hello World and the Cargo Workflow | new/build/run/check; crate layout; first code exercises                       | —       | C    | 8   | 1 (build pipeline)           |
| 01.03.02 | Reading Compiler Diagnostics       | Error anatomy; error codes; warnings; fix loop                                | —       | C    | 7   | 1 (annotated diagnostic)     |
| 01.04.01 | Navigating Rust Documentation      | std docs; docs.rs; the Reference; reading signatures                          | —       | C    | 8   | 1 (docs anatomy)             |

## Part 02 — Core Language Basics [C]

Chapters: 02.01 Variables · 02.02 Scalars · 02.03 Compounds · 02.04 Expressions · 02.05 Control flow · 02.06 Formatting · 02.07 Style · 02.08 Mini-project

| ID       | Title                         | Scope                                                                       | XPrereq | Tier | Ex  | Vis                       |
| -------- | ----------------------------- | --------------------------------------------------------------------------- | ------- | ---- | --- | ------------------------- |
| 02.01.01 | Variables and Mutability      | let, mut, shadowing, const, static; differences from other languages        | —       | C    | 10  | 1 (shadowing vs mutation) |
| 02.02.01 | Integers and Overflow         | Integer types; debug/release overflow; wrapping/checking/saturating         | —       | C    | 8   | 1 (overflow modes)        |
| 02.02.02 | Floats, bool, and char        | IEEE-754 caveats; NaN comparisons; Unicode scalar values                    | —       | C    | 6   | 1 (char vs bytes)         |
| 02.03.01 | Tuples, Arrays, and Unit      | Fixed-size compounds; indexing; destructuring basics                        | —       | C    | 8   | 1 (array layout)          |
| 02.04.01 | Expressions and Functions     | Expression orientation; blocks; fn; implicit returns                        | —       | C    | 10  | 0                         |
| 02.05.01 | Control Flow                  | if/loop/while/for; loop labels; ranges; values from loops                   | —       | C    | 10  | 1 (label flow)            |
| 02.06.01 | Printing and Formatting       | println!/format!; macros vs functions (intro); Display/Debug (intro); specs | —       | C    | 8   | 0                         |
| 02.07.01 | Style and Tools               | Comments; naming conventions; rustfmt; clippy workflow                      | —       | C    | 8   | 0                         |
| 02.08.01 | Mini-project P1: Number Tools | Temperature/number CLI (before ownership)                                   | —       | C    | 8   | 0                         |

## Part 03 — Ownership and Borrowing [C]

Chapters: 03.01 Strategies · 03.02 Ownership · 03.03 Moves · 03.04 Copy/Clone · 03.05 Borrowing · 03.06 Borrow checker · 03.07 Slices · 03.08 Lifetimes I · 03.09 Lifetimes II · 03.10 Design patterns

| ID       | Title                             | Scope                                                         | XPrereq | Tier | Ex  | Vis                              |
| -------- | --------------------------------- | ------------------------------------------------------------- | ------- | ---- | --- | -------------------------------- |
| 03.01.01 | Memory Strategies and Bug Classes | Dangling, double free, UAF, data races, iterator invalidation | —       | C    | 8   | 2 (UAF anim, strategies)         |
| 03.02.01 | Ownership Rules                   | Three rules; scope; drop; String running example              | —       | C    | 10  | 2 (String layout, drop timeline) |
| 03.03.01 | Move Semantics                    | Moves in assignment/calls/returns; partial moves              | —       | C    | 10  | 2 (move anim, partial move)      |
| 03.04.01 | Copy and Clone                    | Copy marker semantics; Clone cost model; deriving             | —       | C    | 8   | 1 (copy vs clone)                |
| 03.05.01 | References and Borrowing          | Shared and mutable borrows; aliasing XOR mutability           | —       | C    | 10  | 2 (borrow anim, XOR rule)        |
| 03.06.01 | The Borrow Checker in Practice    | NLL; common error patterns; reading diagnostics               | —       | C    | 10  | 1 (NLL regions)                  |
| 03.07.01 | Slices                            | &str and &[T]; fat pointers; UTF-8 boundary consequences      | —       | C    | 10  | 2 (slice layout, UTF-8)          |
| 03.08.01 | Lifetimes I                       | Why lifetimes exist; fn annotations; elision rules            | —       | C    | 10  | 2 (lifetime regions)             |
| 03.09.01 | Lifetimes II                      | Struct/impl lifetimes; 'static; lifetime bounds (intro)       | —       | C    | 8   | 1 (struct borrow)                |
| 03.10.01 | Ownership Design Patterns         | Owned vs borrowed params/returns; API choices                 | —       | C    | 8   | 0                                |

## Part 04 — Custom Data and Pattern Matching [C]

Chapters: 04.01 Structs · 04.02 Enums · 04.03 Option/Result intro · 04.04 Patterns · 04.05 Type modeling · 04.06 Mini-project

| ID       | Title                             | Scope                                                               | XPrereq | Tier | Ex  | Vis                |
| -------- | --------------------------------- | ------------------------------------------------------------------- | ------- | ---- | --- | ------------------ |
| 04.01.01 | Structs and Methods               | Named/tuple/unit structs; impl; self receivers                      | —       | C    | 7   | 1 (receivers)      |
| 04.01.02 | Associated Functions and Builders | new; constructors; builder pattern (intro)                          | —       | C    | 6   | 0                  |
| 04.02.01 | Enums and Algebraic Data Types    | Variants with data; modeling states; tag+payload layout             | —       | C    | 10  | 1 (enum layout)    |
| 04.03.01 | Option and Result (intro)         | Null problem; absence vs failure; basic combinators                 | —       | C    | 8   | 1 (null vs Option) |
| 04.04.01 | match and Patterns                | Exhaustiveness; guards; bindings; destructuring                     | —       | C    | 8   | 0                  |
| 04.04.02 | Pattern Conveniences              | if let; let else; while let; let chains (stable 1.88, edition 2024) | —       | C    | 6   | 0                  |
| 04.05.01 | Modeling with Types               | Illegal states unrepresentable; newtype (intro)                     | —       | C    | 8   | 1 (state modeling) |
| 04.06.01 | Mini-project P2: Inventory        | Inventory state machine using enums and matching                    | —       | C    | 8   | 1 (state machine)  |

## Part 05 — Errors, Testing [C]

Chapters: 05.01 Philosophy · 05.02 ? operator · 05.03 Error types · 05.04 Unit tests · 05.05 Integration/docs · 05.06 Modules · 05.07 Packages · 05.08 Debugging · 05.09 Mini-project

| ID       | Title                        | Scope                                                             | XPrereq | Tier | Ex  | Vis                   |
| -------- | ---------------------------- | ----------------------------------------------------------------- | ------- | ---- | --- | --------------------- |
| 05.01.01 | panic vs Result              | Recoverability; unwrap/expect policy                              | —       | C    | 8   | 1 (decision flow)     |
| 05.02.01 | The ? Operator               | Early return; From-based conversion; ? on Option                  | —       | C    | 10  | 1 (? flow)            |
| 05.03.01 | Custom Error Types           | std::error::Error; source chaining; Box<dyn Error>                | —       | C    | 7   | 0                     |
| 05.03.02 | thiserror and anyhow         | Ergonomic errors; library vs application strategy                 | —       | C    | 6   | 0                     |
| 05.04.01 | Unit Testing                 | #[test]; assertions; should_panic; Result tests; cargo test flags | —       | C    | 10  | 0                     |
| 05.05.01 | Integration and Doc Tests    | tests/ directory; doc tests; fixtures                             | —       | C    | 8   | 0                     |
| 05.06.01 | Modules and Visibility       | mod/use/paths; pub; privacy rules                                 | —       | C    | 8   | 1 (module tree)       |
| 05.06.02 | File Layout and Re-exports   | File/folder modules; pub use; re-export patterns                  | —       | C    | 6   | 0                     |
| 05.07.01 | Packages, Crates, Workspaces | Cargo.toml; dependencies; semver; lockfiles; features (intro)     | —       | C    | 8   | 1 (package hierarchy) |
| 05.08.01 | Debugging                    | dbg!; RUST_BACKTRACE; debugger basics; reading panics             | —       | C    | 8   | 1 (panic anatomy)     |
| 05.09.01 | Mini-project P3: CLI Tool    | Multi-module CLI with errors and tests                            | —       | C    | 8   | 0                     |

## Part 06 — Collections, Strings, Iterators, Closures [C]

Chapters: 06.01 Vec · 06.02 Strings · 06.03 Maps/sets · 06.04 Closures · 06.05 Iterators · 06.06 Sorting · 06.07 Mini-project

| ID       | Title                           | Scope                                                            | XPrereq | Tier | Ex  | Vis                           |
| -------- | ------------------------------- | ---------------------------------------------------------------- | ------- | ---- | --- | ----------------------------- |
| 06.01.01 | Vec                             | Capacity and growth; indexing vs get; amortized cost             | —       | C    | 10  | 2 (growth anim, layout)       |
| 06.02.01 | Strings in Depth                | String/&str; UTF-8; chars/bytes/graphemes; OsString/Path (intro) | —       | C    | 10  | 2 (UTF-8 views, string types) |
| 06.03.01 | HashMap and HashSet             | Entry API; hashing basics; iteration order                       | —       | C    | 8   | 1 (bucket map)                |
| 06.03.02 | Choosing Collections            | BTreeMap/Set; VecDeque; BinaryHeap; trade-offs                   | —       | C    | 6   | 1 (decision table)            |
| 06.04.01 | Closures                        | Capture modes; Fn/FnMut/FnOnce; move                             | —       | C    | 10  | 1 (capture modes)             |
| 06.05.01 | The Iterator Trait and Laziness | next; lazy adaptors; for-loop desugaring (intro)                 | —       | C    | 7   | 1 (pipeline)                  |
| 06.05.02 | Adaptors and Consumers          | map/filter/fold/collect; chains vs loops; zero-cost model        | —       | C    | 7   | 0                             |
| 06.06.01 | Sorting and Searching           | sort family; binary_search; slice API; basic algorithms          | —       | C    | 10  | 0                             |
| 06.07.01 | Mini-project P4: Log Analyzer   | Text-processing CLI with iterators and collections               | —       | C    | 8   | 0                             |

## Part 07 — Generics and Traits [C]

Chapters: 07.01 Generics · 07.02 Traits · 07.03 Bounds · 07.04 Std traits · 07.05 Operators/conversions · 07.06 Associated items · 07.07 Trait objects · 07.08 Advanced traits · 07.09 Advanced types · 07.10 HRTBs · 07.11 Mini-project

| ID       | Title                          | Scope                                                             | XPrereq  | Tier | Ex  | Vis                     |
| -------- | ------------------------------ | ----------------------------------------------------------------- | -------- | ---- | --- | ----------------------- |
| 07.01.01 | Generics                       | Parametric polymorphism; monomorphization; const generics (intro) | —        | C    | 10  | 1 (monomorphization)    |
| 07.02.01 | Defining Traits                | impl; default methods; coherence and orphan rule                  | —        | C    | 10  | 1 (impl resolution)     |
| 07.03.01 | Bounds and impl Trait          | where clauses; APIT/RPIT; edition-2024 capture rules              | —        | C    | 10  | 0                       |
| 07.04.01 | Standard Traits                | Debug/Display/Clone/Copy/Eq/Ord/Hash/Default contracts            | —        | C    | 10  | 1 (trait map)           |
| 07.05.01 | Operators and Conversions      | Operator traits; From/Into/TryFrom/AsRef/Borrow                   | —        | C    | 10  | 0                       |
| 07.06.01 | Associated Items               | Associated types/consts; Iterator revisited; GATs (intro)         | —        | C    | 8   | 0                       |
| 07.07.01 | Trait Objects                  | dyn Trait; object safety; vtables; dispatch trade-offs            | —        | C    | 10  | 2 (vtable, fat pointer) |
| 07.08.01 | Advanced Traits                | Supertraits; blanket impls; marker/auto traits; Sized/?Sized      | —        | C    | 8   | 0                       |
| 07.09.01 | Advanced Types                 | Newtype; type aliases; never type; PhantomData; ZSTs              | —        | C    | 8   | 1 (ZST layout)          |
| 07.10.01 | Higher-Ranked Trait Bounds     | for<'a>; lifetimes combined with generics                         | 03.09.01 | C    | 8   | 0                       |
| 07.11.01 | Mini-project P5: Plugin Engine | Trait-based plugin design                                         | —        | C    | 8   | 1 (plugin architecture) |

## Part 08 — Smart Pointers and Resource Management [C/I]

Chapters: 08.01 Box · 08.02 Deref · 08.03 Drop · 08.04 Rc/Weak · 08.05 Interior mutability · 08.06 Cow · 08.07 Data structures

| ID       | Title                     | Scope                                                             | XPrereq  | Tier | Ex  | Vis                      |
| -------- | ------------------------- | ----------------------------------------------------------------- | -------- | ---- | --- | ------------------------ |
| 08.01.01 | Box                       | Heap allocation; recursive types                                  | —        | C    | 8   | 1 (box layout)           |
| 08.02.01 | Deref                     | Deref/DerefMut; coercion chains; anti-patterns                    | —        | C    | 8   | 1 (coercion chain)       |
| 08.03.01 | Drop and RAII             | Drop order; mem::drop/take/replace/swap                           | —        | C    | 10  | 1 (drop order)           |
| 08.04.01 | Rc and Weak               | Shared ownership; counts; cycles and leaks                        | —        | I    | 10  | 2 (refcount anim, cycle) |
| 08.05.01 | Interior Mutability       | Cell/RefCell; runtime borrow checking                             | —        | I    | 10  | 1 (RefCell states)       |
| 08.06.01 | Cow                       | Borrowed-or-owned APIs; clone-on-write                            | 03.10.01 | I    | 8   | 0                        |
| 08.07.01 | Linked Lists Done Right   | Safe list design; informed by Too Many Linked Lists (attribution) | —        | I    | 7   | 2 (list operations)      |
| 08.07.02 | Trees, Graphs, and Arenas | Ownership-friendly structures; index arenas (P6)                  | —        | I    | 7   | 2 (arena layout)         |

## Part 09 — Professional Rust Practice [C/I]

Chapters: 09.01 API design · 09.02 Docs · 09.03 Tracing · 09.04 Serde · 09.05 I/O · 09.06 Dependencies · 09.07 Everyday crates · 09.08 Performance · 09.09 Capstone 1

| ID       | Title                 | Scope                                                    | XPrereq | Tier | Ex  | Vis                        |
| -------- | --------------------- | -------------------------------------------------------- | ------- | ---- | --- | -------------------------- |
| 09.01.01 | API Design            | API Guidelines; naming; ergonomics; error design; semver | —       | C    | 8   | 0                          |
| 09.02.01 | Documentation         | rustdoc; doc tests; intra-doc links                      | —       | C    | 8   | 0                          |
| 09.03.01 | Logging and Tracing   | tracing crate; spans; subscribers                        | —       | I    | 8   | 0                          |
| 09.04.01 | Serialization         | serde fundamentals; JSON; format ecosystem               | —       | I    | 8   | 0                          |
| 09.05.01 | Files and I/O         | Read/Write; buffering; paths; directories                | —       | C    | 8   | 1 (buffered I/O)           |
| 09.06.01 | Dependency Management | Features; workspaces; audit/deny; supply-chain security  | —       | I    | 8   | 0                          |
| 09.07.01 | Everyday Crates       | Time; randomness; environment; clap                      | —       | I    | 8   | 0                          |
| 09.08.01 | Performance Basics    | Release profiles; benchmarking; profiling intro          | —       | I    | 8   | 0                          |
| 09.09.01 | Capstone 1            | Multi-crate CLI application; tests; docs; CI             | —       | I    | 8   | 1 (workspace architecture) |

## Part 10 — Concurrency [I]

Chapters: 10.01 Threads · 10.02 Shared state · 10.03 Send/Sync · 10.04 Channels · 10.05 Hazards · 10.06 Rayon · 10.07 Atomics I · 10.08 Capstone 2

| ID       | Title                   | Scope                                                     | XPrereq            | Tier | Ex  | Vis                       |
| -------- | ----------------------- | --------------------------------------------------------- | ------------------ | ---- | --- | ------------------------- |
| 10.01.01 | Threads                 | Concurrency vs parallelism; spawn/join; move closures     | —                  | I    | 7   | 1 (thread timeline)       |
| 10.01.02 | Scoped Threads          | Borrowing across threads; scope API                       | —                  | I    | 6   | 0                         |
| 10.02.01 | Arc, Mutex, RwLock      | Shared state; poisoning; lock guards                      | —                  | I    | 8   | 1 (lock timeline)         |
| 10.02.02 | Coordination Primitives | Condvar; Once/OnceLock                                    | —                  | I    | 6   | 0                         |
| 10.03.01 | Send and Sync           | Auto traits; how data-race freedom is enforced            | 08.04.01, 08.05.01 | I    | 8   | 1 (Send/Sync matrix)      |
| 10.04.01 | Channels                | mpsc; crossbeam concepts; pipelines                       | —                  | I    | 8   | 1 (channel flow)          |
| 10.05.01 | Lock Hazards            | Deadlock/livelock; lock ordering; testing concurrent code | —                  | I    | 8   | 1 (deadlock cycle)        |
| 10.06.01 | Data Parallelism        | rayon; par_iter; work stealing                            | —                  | I    | 8   | 0                         |
| 10.07.01 | Atomics I               | Atomic types; compare-exchange; fences (intro)            | —                  | I    | 8   | 1 (CAS loop)              |
| 10.08.01 | Capstone 2              | Concurrent pipeline / web crawler                         | —                  | I    | 8   | 1 (pipeline architecture) |

## Part 11 — Asynchronous Programming [I/A]

Chapters: 11.01 Why async · 11.02 Futures · 11.03 Executors · 11.04 Pin · 11.05 Tokio · 11.06 Async communication · 11.07 Cancellation · 11.08 Async traits/pitfalls · 11.09 Capstone 3

| ID       | Title                     | Scope                                                | XPrereq | Tier | Ex  | Vis                              |
| -------- | ------------------------- | ---------------------------------------------------- | ------- | ---- | --- | -------------------------------- |
| 11.01.01 | Why Async                 | Sync vs async; I/O models; cost model                | —       | I    | 8   | 2 (I/O models, threads vs tasks) |
| 11.02.01 | Futures and Polling       | Future trait; state machines; async/await desugaring | —       | A    | 8   | 2 (poll cycle, state machine)    |
| 11.03.01 | Executors and Wakers      | Minimal hand-written executor                        | —       | A    | 8   | 1 (waker flow)                   |
| 11.04.01 | Pin and Unpin             | Self-referential futures; pinning rules              | —       | A    | 8   | 2 (pin move hazard)              |
| 11.05.01 | Tokio Basics              | Runtime; tasks; spawn; select; timers; I/O           | —       | I    | 8   | 0                                |
| 11.06.01 | Async Communication       | Async channels; sync primitives; streams             | —       | I    | 8   | 0                                |
| 11.07.01 | Cancellation              | Timeouts; structured concurrency; cancel safety      | —       | A    | 8   | 1 (cancel points)                |
| 11.08.01 | Async Traits and Pitfalls | AFIT; async closures; blocking; locks across await   | —       | A    | 8   | 0                                |
| 11.09.01 | Capstone 3                | Async TCP/HTTP service                               | —       | A    | 8   | 1 (service architecture)         |

## Part 12 — Macros and Metaprogramming [I/A]

Chapters: 12.01 macro_rules! · 12.02 Proc macros · 12.03 Build scripts/cfg · 12.04 Compile-time

| ID       | Title                              | Scope                                             | XPrereq                     | Tier | Ex  | Vis                 |
| -------- | ---------------------------------- | ------------------------------------------------- | --------------------------- | ---- | --- | ------------------- |
| 12.01.01 | macro_rules! Basics                | Fragments; repetition; expansion                  | 07, 09 (per dependency map) | I    | 7   | 1 (expansion steps) |
| 12.01.02 | Hygiene and Debugging Macros       | Hygiene; tracing expansions; common errors        | —                           | I    | 6   | 0                   |
| 12.02.01 | Derive Macros                      | Proc-macro crates; syn/quote; token streams       | —                           | A    | 7   | 1 (token pipeline)  |
| 12.02.02 | Attribute and Function-like Macros | Attributes; function-like macros; testing         | —                           | A    | 6   | 0                   |
| 12.03.01 | Build Scripts and cfg              | build.rs; cfg; features; conditional compilation  | —                           | I    | 8   | 0                   |
| 12.04.01 | Compile-time Computation           | const fn; const generics; const evaluation limits | —                           | A    | 8   | 0                   |

## Part 13 — Unsafe Rust and Systems Programming [A]

Chapters: 13.01 unsafe meaning · 13.02 Raw pointers · 13.03 Layout · 13.04 Safe abstractions · 13.05 Uninit/Vec · 13.06 FFI · 13.07 Allocators · 13.08 Atomics II · 13.09 no_std

| ID       | Title                | Scope                                                                 | XPrereq           | Tier | Ex  | Vis                |
| -------- | -------------------- | --------------------------------------------------------------------- | ----------------- | ---- | --- | ------------------ |
| 13.01.01 | What unsafe Means    | Superpowers; soundness vs safety; unsafe_op_in_unsafe_fn              | 03, 07, 08, 10.07 | A    | 8   | 0                  |
| 13.02.01 | Raw Pointers         | Aliasing; provenance (conceptual); Miri                               | —                 | A    | 8   | 1 (provenance)     |
| 13.03.01 | Memory Layout        | Size/alignment/padding; repr(Rust/C/transparent/packed)               | —                 | A    | 8   | 2 (padding, reprs) |
| 13.04.01 | Safe Abstractions    | Invariants; # Safety docs; unsafe traits                              | —                 | A    | 8   | 0                  |
| 13.05.01 | Uninitialized Memory | MaybeUninit; ManuallyDrop; NonNull                                    | —                 | A    | 7   | 1 (init states)    |
| 13.05.02 | Vec from Scratch     | Capstone 4a: safe Vec over an unsafe core                             | —                 | A    | 7   | 1 (Vec internals)  |
| 13.06.01 | FFI                  | extern "C"; unsafe extern blocks; ABI; bindgen/cbindgen (Capstone 4b) | —                 | A    | 8   | 1 (FFI boundary)   |
| 13.07.01 | Allocators           | GlobalAlloc; Allocator API (verify stable scope at writing); arenas   | —                 | A    | 8   | 0                  |
| 13.08.01 | Atomics II           | Memory ordering; spinlock; lock-free intro                            | 10.07.01          | A    | 8   | 1 (reordering)     |
| 13.09.01 | no_std               | core/alloc split; freestanding basics                                 | —                 | A    | 8   | 0                  |

## Part 14 — Advanced Engineering [A]

Chapters: 14.01 Performance · 14.02 Testing · 14.03 Compiler · 14.04 Architecture · 14.05 Security · 14.06 Release

| ID       | Title                   | Scope                                                               | XPrereq            | Tier | Ex  | Vis                  |
| -------- | ----------------------- | ------------------------------------------------------------------- | ------------------ | ---- | --- | -------------------- |
| 14.01.01 | Performance Engineering | Cache behavior; allocation costs; profiling; data layout            | 09.08.01, 13.03.01 | A    | 8   | 1 (cache lines)      |
| 14.02.01 | Advanced Testing        | Property-based; fuzzing; snapshot; mocking trade-offs; Miri; loom   | —                  | A    | 8   | 0                    |
| 14.03.01 | Compiler Pipeline       | HIR/MIR/LLVM; borrow-checker model; monomorphization                | —                  | A    | 8   | 1 (pipeline)         |
| 14.04.01 | Architecture at Scale   | Modularity; error layering; ports/adapters; plugin systems          | —                  | A    | 8   | 1 (hexagonal layout) |
| 14.05.01 | Security                | Safety limits; supply chain; cryptography caveats; input validation | —                  | A    | 8   | 0                    |
| 14.06.01 | Release Engineering     | CI; MSRV policy; cross-compilation; publishing to crates.io         | —                  | A    | 8   | 0                    |

## Part 15 — Specialization Tracks [S] — PROVISIONAL (written after core; re-split before writing)

Tracks: T1 WebAssembly · T2 Embedded · T3 OS dev · T4 Networking · T5 Databases · T6 Languages · T7 Graphics/games · T8 Web backend

| ID       | Title                         | Scope                                     | XPrereq            | Tier | Ex  | Vis             |
| -------- | ----------------------------- | ----------------------------------------- | ------------------ | ---- | --- | --------------- |
| 15.01.01 | Wasm Targets and wasm-bindgen | Targets; bindgen basics                   | Part 09            | S    | 5   | 0               |
| 15.01.02 | JS Interop and wasm-pack      | Boundary types; packaging                 | —                  | S    | 5   | 0               |
| 15.01.03 | Wasm App Worked Example       | Browser app end to end                    | —                  | S    | 5   | 0               |
| 15.01.04 | WASI and Components           | WASI; component model (verify scope)      | —                  | S    | 4   | 0               |
| 15.02.01 | Embedded Landscape            | no_std recap; probe-rs; cortex-m setup    | 13.09.01           | S    | 5   | 1 (board setup) |
| 15.02.02 | HALs and Peripherals          | GPIO; embedded-hal traits                 | —                  | S    | 5   | 0               |
| 15.02.03 | Interrupts and Concurrency    | Interrupt safety; RTIC concepts           | —                  | S    | 5   | 0               |
| 15.02.04 | Embedded Capstone             | Sensor/logger project                     | —                  | S    | 5   | 0               |
| 15.03.01 | Boot and Bare Metal           | Boot process; custom targets              | Part 13            | S    | 5   | 1 (boot flow)   |
| 15.03.02 | Output and Panics             | VGA/serial output; panic handling         | —                  | S    | 5   | 0               |
| 15.03.03 | Memory and Paging             | Physical/virtual memory; allocator        | —                  | S    | 5   | 1 (paging)      |
| 15.03.04 | Tasks and Scheduling          | Context switching; simple scheduler       | —                  | S    | 5   | 0               |
| 15.04.01 | Networking Fundamentals       | Sockets; TCP/UDP; DNS basics              | Part 11            | S    | 5   | 1 (packet path) |
| 15.04.02 | TCP/UDP in Rust               | std::net and Tokio net                    | —                  | S    | 5   | 0               |
| 15.04.03 | Protocols and Framing         | Length-prefixed framing; serde over wires | —                  | S    | 5   | 0               |
| 15.04.04 | Distributed Patterns          | Retries; idempotency; consensus overview  | —                  | S    | 5   | 0               |
| 15.05.01 | Storage Engines               | Pages; files; buffer management           | 09.05.01, 13.03.01 | S    | 5   | 1 (page layout) |
| 15.05.02 | B-Trees and LSM               | Index structures; trade-offs              | —                  | S    | 5   | 1 (B-tree)      |
| 15.05.03 | Transactions and WAL          | Durability; recovery                      | —                  | S    | 5   | 0               |
| 15.05.04 | KV Store Capstone             | Mini database end to end                  | —                  | S    | 5   | 0               |
| 15.06.01 | Lexing and Parsing            | Tokens; recursive descent                 | 07.11.01, 08.07.02 | S    | 5   | 0               |
| 15.06.02 | ASTs and Evaluation           | Enums as ASTs; interpreters               | —                  | S    | 5   | 1 (AST)         |
| 15.06.03 | Types and Errors              | Type checking; diagnostics                | —                  | S    | 5   | 0               |
| 15.06.04 | Language Capstone             | Interpreter project                       | —                  | S    | 5   | 0               |
| 15.07.01 | wgpu Basics                   | Device/queue; render pipeline             | Part 09            | S    | 5   | 1 (pipeline)    |
| 15.07.02 | Render Loop and Assets        | Frames; buffers; textures                 | —                  | S    | 5   | 0               |
| 15.07.03 | ECS Concepts                  | Entities/components/systems; bevy/hecs    | —                  | S    | 5   | 1 (ECS layout)  |
| 15.07.04 | Game Capstone                 | Small game project                        | —                  | S    | 5   | 0               |
| 15.08.01 | HTTP and axum                 | Handlers; routing basics                  | 11.09.01, 09.04.01 | S    | 5   | 0               |
| 15.08.02 | Extractors and Middleware     | tower; state; error responses             | —                  | S    | 5   | 0               |
| 15.08.03 | Database Access               | sqlx; migrations; pooling                 | —                  | S    | 5   | 0               |
| 15.08.04 | Service Capstone              | Auth; testing; deployment                 | —                  | S    | 5   | 0               |

## Appendix A — How Computers Run Rust [optional background] — PROVISIONAL (written LAST)

| ID      | Title                           | Scope                                                    | XPrereq              | Tier | Ex  | Vis                 |
| ------- | ------------------------------- | -------------------------------------------------------- | -------------------- | ---- | --- | ------------------- |
| A.01.01 | Data Representation             | Binary/hex; two's complement; IEEE-754 overview; UTF-8   | references all Parts | C    | 4   | 1 (bit layouts)     |
| A.02.01 | Memory and Addresses            | Addresses; alignment; stack frames; heap                 | references all Parts | C    | 4   | 1 (address space)   |
| A.03.01 | Processes, Threads, OS Boundary | Syscalls; scheduling; what the OS provides               | references all Parts | C    | 4   | 1 (OS boundary)     |
| A.04.01 | Compilation and Linking         | Translation units; object files; linkers                 | references all Parts | C    | 4   | 1 (link pipeline)   |
| A.05.01 | CPU and Memory Behavior         | Caches; reordering; relevance to atomics and performance | references all Parts | C    | 4   | 1 (cache hierarchy) |
