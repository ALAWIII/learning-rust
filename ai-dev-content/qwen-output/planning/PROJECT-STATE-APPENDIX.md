# PROJECT-STATE-APPENDIX — The Complete Rust Textbook

Supersedes `PROJECT-STATE-14.md`. Self-contained: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.

Status date: 2026-12-24 (close of Part 14).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

---

## 1. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.

`writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
naming, crate policy, section list, numbering, solution placement, meta emission).
`STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.

Author corrections in force: S7-D13 (no isolated "Worked examples" section), S6-D10
(sparse cross-references), S8-D15 (copyable glossary/manifest rows), S9-D15 (MDX
escaping), S9-D16 (chapter meta `dir` shape), S10-D16 (single-line GFM rows), S10-D17
(path labels), S11-D19 (name/number every example), S11-D20 (exercise blocks: path
only), S12-D19 (path label OUTSIDE the fence), S12-D20 (state rows withheld until
session end).

---

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers
learning Rust's specifics, not general programming. Edition 2024, latest stable only.
No version-history or edition-history notes. Unstable features excluded or confined to
a clearly labelled `:::warning`.

---

## 3. THE AUTHOR DECISION THAT CHANGES THE PLAN: Part 15 is deferred

**The author has skipped Part 15 (Specialization Tracks, 32 provisional pages).** It
needs more care and crafting and will be written later. The next writing target is
**Appendix A**.

Consequences that bind every Appendix A page:

1. **Part 15 does not exist.** No Appendix A page may link to a `15.xx.xx` page, cite
   it as written, or assume the reader has read it. Part 15 topics are named in prose
   as "the specialization tracks, to be written" — never linked.
2. **Appendix A's XPrereq "references all Parts" now means Parts 01–14.** The appendix
   is optional background explaining the machine under the Rust the reader already
   knows. It anchors backward to pages that exist.
3. **The "written LAST" rationale is re-scoped.** The master prompt writes Appendix A
   last because it references every Part. It is now written after the _core_ (Parts
   01–14). When Part 15 is eventually written, Appendix A gets a light revision pass
   converting its plain-text Part-15 references into links. Log that as a future action.
4. **Progress arithmetic.** 123 written (Parts 01–14) + 5 Appendix A = **128 of 160**.
   Part 15's 32 pages remain unwritten. The book is _not_ complete at 128.
5. **No index change.** `page_index.md` is untouched; Part 15's rows stay, marked
   provisional. Deferral is a writing-order decision, not a curriculum change, so no
   BASELINE change-control entry is needed. If the author later drops Part 15 entirely,
   that _is_ a change and needs one.

---

## 4. Toolchain and version policy

**Pin: 1.100.1 / edition 2024.**

Last live verification 2026-12-24, repeated before every Part 14 page except 14.03.01:
the release-blog index's newest announcement was 1.100.1 (2026-11-27). releases.rs
(snapshot generated 2026-12-23 09:49:33) reported Stable 1.100.1, Beta 1.101.0 due
2026-12-24 ("1 day left"), Nightly 1.102.0 due 2027-02-04. **1.101.0 had not been
announced at any check that day.** No `UPDATE REFERENCES` was run in Part 14.

**Re-verify before writing anything.** 1.101.0 was due on the last session's date and
may have shipped since. If it or later shipped, run `UPDATE REFERENCES`, record the new
pin here, and re-check every version-sensitive claim touching `unsafe`, raw pointers,
layout and `repr`, `MaybeUninit`, the `Allocator` API, atomics, FFI, `no_std`, the
Cargo profile/publishing/MSRV surface — plus the whole V11, V12, V13 and V14 tables.
If browsing is unavailable, say so and state the assumption.

Browsing availability in Part 14 (erratic — assume nothing):

| Step          | Browsing        |
| ------------- | --------------- |
| STRUCTURE: 14 | live            |
| 14.01.01      | live            |
| 14.02.01      | live            |
| 14.03.01      | **absent**      |
| 14.04.01      | live (returned) |
| 14.05.01      | live            |
| 14.06.01      | live            |

When absent, `web_extractor`, `web_search` and `code_interpreter` each returned
"does not exist". 14.03.01 states the assumption in its review note and asserts no
verbatim signature it could not re-verify.

**No Rust toolchain in the sandbox.** Checked repeatedly through Part 14: `rustc`,
`cargo`, `rustup`, `rustfmt`, `clippy-driver`, `cargo-expand`, `node`, `pnpm`, `perf`
all absent; `cc`/`gcc` present but useless without Rust. **Nothing in Parts 03–14 has
ever been compiled.** Python (`code_interpreter`) was available on most pages and used
for arithmetic cross-checks only — never a Rust compile.

### 4.1 Facts verified by actual fetch — do not re-litigate

Carried from Parts 01–13 (condensed to the load-bearing set):

| #   | Fact                                                                                                                                                                                                                   | Source                                       |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                            | releases.rs; blog index                      |
| 2   | Never type `!` stabilized 1.100.0 in general position; `Infallible` an alias of `!`                                                                                                                                    | 1.100.0 changelog                            |
| 3   | Custom allocators stable 1.100.0: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `with_capacity_in`, `allocator()`                                                                                     | 1.100.0 changelog                            |
| 4   | Current term is **dyn compatibility**; trait-object page is `types/trait-object.html` (singular)                                                                                                                       | Reference                                    |
| 5   | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable 1.82                                                                                                                               | Edition Guide                                |
| 6   | `pub struct Vec<T, A = Global>`; `Vec` of ZSTs never allocates, capacity `usize::MAX`                                                                                                                                  | std Vec                                      |
| 7   | Reference Destructors: two-phase; locals reverse declaration; struct fields declaration order; tuple/array first-to-last; closure captures unspecified; `mem::forget` safe; types may not rely on `Drop` for soundness | reference/destructors.html                   |
| 8   | `Error::source` is `fn source(&self) -> Option<&(dyn Error + 'static)>`; `Box<dyn Error>` blanket `From<E: Error + 'a>`                                                                                                | std Error                                    |
| 9   | Native 1:1 threads; main's return shuts the process down; default stack currently 2 MiB on Tier-1 (**observation**); `spawn` needs `FnOnce() -> T + Send + 'static`; `join` carries happens-before                     | std thread                                   |
| 10  | `Future::poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>`; futures inert; `poll` must not block                                                                                                 | std Future                                   |
| 11  | Pinning is a **library contract**, no codegen change; `Unpin` consulted on the pointee; `PhantomPinned` opts out; drop guarantee                                                                                       | std pin                                      |
| 12  | Reference unsafety lists **eight** unsafe actions; the Book's "five superpowers" is a subset                                                                                                                           | reference/unsafety.html                      |
| 13  | `unsafe_op_in_unsafe_fn` **warn** in edition 2024; `static_mut_refs` **deny**                                                                                                                                          | reference/unsafe-keyword.html; edition guide |
| 14  | UB list explicitly non-exhaustive: data races; dangling/misaligned access; aliasing violations; invalid values; wrong call ABI; unsupported target features; inline-asm misuse                                         | reference/behavior-considered-undefined.html |
| 15  | Provenance has spatial, temporal, mutability components; derivation shrinks, never grows; strict/exposed APIs stable since 1.84                                                                                        | std/ptr                                      |
| 16  | `MaybeUninit<T>` `#[repr(transparent)]` union, no validity requirements, same size/align/ABI; `write` safe, four `assume_init*` doors unsafe                                                                           | std MaybeUninit                              |
| 17  | `Allocator` stable unsafe trait since 1.100.0, dyn compatible; no allocating method may unwind; permits zero-sized layouts, `GlobalAlloc` does not                                                                     | std Allocator                                |
| 18  | Default global allocator **unspecified**; `cdylib`/`staticlib` guaranteed `System`; `#[global_allocator]` once per crate graph                                                                                         | std alloc                                    |
| 19  | Nomicon: Rust considers it **safe** to deadlock, race, leak, overflow integers, abort, "delete the production database"                                                                                                | nomicon/what-unsafe-does.html                |
| 20  | `macro_rules!` mixed-site hygiene; forwarded fragments opaque except `ident`/`lifetime`/`tt`; proc macros unhygienic                                                                                                   | Reference; proc_macro                        |
| 21  | `build.rs` compiled for the **host**; `OUT_DIR` the only writable directory; `cfg!` in a script describes the host                                                                                                     | Cargo build-scripts                          |
| 22  | Const contexts: overflow/out-of-bounds are compile errors in every profile; `for` excluded; a `const fn` called at runtime behaves as if not const                                                                     | reference/const_eval.html                    |

Part 14 research, fetched live 2026-12-24:

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                              | Source fetched                              |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 201 | `black_box` is `pub const fn black_box<T>(dummy: T) -> T`; identity **hint**, best-effort, not a fence, no correctness or constant-time guarantee; `black_box(5 * 10)` still folds the inner expression; const-eval no-op                                                                                                                                                                                                         | std hint::black_box                         |
| 202 | Cargo profiles: dev `opt-level 0`/`debug true`/`overflow-checks true`/`codegen-units 256`/`incremental true`; release `3`/`false`/`false`/`16`/`false`; `test` inherits dev, `bench` inherits release; `lto = false` means **thin local LTO**; profiles read only from the workspace root; overrides cannot set `panic`/`lto`/`rpath`                                                                                             | Cargo profiles                              |
| 203 | Generics are monomorphized into the **calling** crate and take the caller's profile; at `opt-level` 2/3 crates do not share monomorphized generics across crate boundaries                                                                                                                                                                                                                                                        | Cargo profiles                              |
| 204 | rustc codegen options: `opt-level 0/1/2/3/s/z` (`z` also disables loop vectorization); `codegen-units` default 16 non-incremental / 256 incremental; `lto` fat/thin/off, default thin local; `target-cpu=native`; `profile-generate`/`profile-use` (PGO); `force-frame-pointers`; `target-feature` documented as **unsafe to use**; `--emit llvm-ir` mentioned. **`-C inline-threshold` is NOT on that page**                     | rustc codegen-options                       |
| 205 | `AtomicUsize` is now a stable **type alias** `pub type AtomicUsize = Atomic<usize>`; the generic `Atomic` struct and `AtomicPrimitive` are experimental. `new` const; `fetch_add(val, order) -> previous`, wraps; `load` **panics** on Release/AcqRel, `store` **panics** on Acquire/AcqRel; alignment always equals size; atomics lock-free if available, not wait-free; may be implemented with larger-size atomic instructions | std sync::atomic module + type.AtomicUsize  |
| 206 | `Ordering` is `#[non_exhaustive]`; Relaxed = atomicity only; Release only on storing ops, Acquire only on loading ops, AcqRel only on RMW; same as C++20                                                                                                                                                                                                                                                                          | std Ordering                                |
| 207 | `System` is the platform allocator (malloc / HeapAlloc); mixing it with the backing system allocator directly is invalid; the docs' own `Counter` example warns counts "may not be accurate" due to optimizations                                                                                                                                                                                                                 | std alloc::System                           |
| 208 | `Vec` "will not specifically overwrite any data that is removed from it… Do not rely on removed data to be erased for security purposes… Even if you zero a `Vec`'s memory first, that might not actually happen because the optimizer does not consider this a side-effect"                                                                                                                                                      | std Vec                                     |
| 209 | proptest: `#![proptest_config(ProptestConfig { cases: N, ..Default::default() })]`; `Strategy::prop_filter(whence, Fn(&Value)->bool)` and `prop_map`; `Range<f64>` **is** a Strategy; `num::f64` has ANY/INFINITE/NEGATIVE/NORMAL/POSITIVE/QUIET_NAN/SIGNALING_NAN/SUBNORMAL/ZERO — **no FINITE**; `collection::vec(element, size_range)`; failure persistence in `proptest-regressions/`                                         | docs.rs/proptest                            |
| 210 | insta: inline form `assert_snapshot!(value, @"reference")`; `assert_debug_snapshot!`; default feature `colors` only; `INSTA_UPDATE` modes auto/new/always/unseen/no/force; `cargo-insta` optional. **Multi-line raw-string inline form NOT verified**                                                                                                                                                                             | docs.rs/insta; insta.rs snapshot-types      |
| 211 | loom: `loom::model`, `loom::thread`, `loom::sync::Arc`, `loom::sync::atomic::AtomicUsize::{new,load,store,fetch_add}`; `Builder::preemption_bound` / `LOOM_MAX_PREEMPTIONS`; SeqCst treated as AcqRel (false alarms); load buffering not explored (misses bugs); `MAX_THREADS` cap; unfair scheduler needs `yield_now` in spin loops                                                                                              | docs.rs/loom                                |
| 212 | `libfuzzer_sys::fuzz_target!` accepts `\|input\|` / `\|input: &[u8]\|` / typed `Arbitrary` forms, with `#![no_main]`; `Corpus::Keep`/`Reject`                                                                                                                                                                                                                                                                                     | docs.rs/libfuzzer-sys                       |
| 213 | Miri: nightly interpreter; catches OOB/UAF, uninit, intrinsic preconditions, misalignment, invalid values, data races + some weak-memory effects, experimental Stacked/Tree Borrows, leaks; **one execution only**, cannot prove soundness; isolated by default (fake clocks/entropy/env), unsuitable for crypto; no networking/FFI; `cfg(miri)`; `-Zmiri-many-seeds`; docs point to loom for thorough atomic checking            | github.com/rust-lang/miri                   |
| 214 | Cargo workspaces: `default-members` selects packages at a virtual root; virtual manifests **must** set `resolver` explicitly; `workspace.package` inheritance keys include version/edition/rust-version; `workspace.dependencies` features are additive with member features                                                                                                                                                      | Cargo workspaces                            |
| 215 | Feature unification is a **union** across the build; features must be additive; no per-member opt-out; resolver 2/3 avoids unifying for build-deps, proc-macros, dev-deps, target-specific                                                                                                                                                                                                                                        | Cargo features                              |
| 216 | RustSec advisory database; `cargo-audit` scans `Cargo.lock`; `cargo-deny` checks advisories/licenses/bans/sources; `cargo-auditable` embeds the dependency tree; IDs `RUSTSEC-YYYY-NNNN`                                                                                                                                                                                                                                          | rustsec.org; cargo-deny book                |
| 217 | Publishing is **permanent** — a version can never be overwritten or deleted; crates.io requires `description` and `license`/`license-file`; 10 MB `.crate` limit (current policy); `cargo publish --dry-run` = checks + package + verify-build; `cargo package --list`; yank removes from new resolution only, existing lockfiles keep working; publish a fix before yanking; `cargo owner --add`                                 | Cargo publishing; cargo-publish; cargo-yank |
| 218 | CI guide's GitHub Actions shape uses **`actions/checkout@v6`** and `rustup update <tc> && rustup default <tc>`; `cargo-msrv`/`cargo-hack` named for MSRV verification; `build.warnings = "deny"`; a latest-deps job with `continue-on-error`                                                                                                                                                                                      | Cargo CI guide                              |
| 219 | `rust-version` is a floor: Cargo **errors** on an older toolchain; `--ignore-rust-version` opts in; resolver `fallback` prefers compatible dep versions; **raising the MSRV is assumed a minor incompatibility**; support-window policies (N-2 etc.)                                                                                                                                                                              | Cargo rust-version; resolver; semver        |
| 220 | `build.target`, `target.<triple>.linker` (passed via `-C linker`), `target.<triple>.runner`; with `--target`, flags go to the target only — build scripts/proc macros stay host                                                                                                                                                                                                                                                   | Cargo config                                |
| 221 | SemVer catalog: adding an enum variant without `non_exhaustive` is **major**; adding `non_exhaustive` later is **major**; adding a private field when one exists is minor; tightening bounds major; making an `unsafe fn` safe is minor, the reverse major; dropping `no_std` for `std` is major                                                                                                                                  | Cargo semver                                |

FCP list re-checked 2026-12-24, still open and therefore excluded: `mpmc_channel`,
`Rng`/`SystemRng`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`,
`<[MaybeUninit<T>]>::write_filled`, `refcell_try_map`, `core::io::{Error, ErrorKind,
IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`, `doc_cfg`, `offset_of_slice`,
`more_qualified_paths`, `derive(CoercePointee)`, `supertrait_item_shadowing`,
`Frontmatter`, `fn_align`, `breakpoint`, `unchecked_disjoint_bitor`,
`Duration::as_millis_f{32,64}`, `tcp_keepalive`, `unix_kill_process_group`,
`tcp_deferaccept`, `chroot`, `stack-protector`, `outline-atomics`,
`diagnostic::on_unknown`, **Polonius Alpha**, ThinLTO module ordering.
`once_cell_get_mut` absent again — status unverified, stays excluded.

### 4.2 URL corrections (carry these)

- The Book's macros chapter is `book/ch20-05-macros.html`; unsafe chapter
  `book/ch20-01-unsafe-rust.html`. `ch19-05-macros.html` and `ch20-00-macros.html` 404.
- `track_caller` is documented on `reference/attributes/codegen.html`.
- `proc_macro` docs live at `doc.rust-lang.org/proc_macro/`, not under `std/`.
- `reference/hygiene.html` was never fetched and may not exist — do not cite it.
- The 1.100.0 blog post 404s in both forms; the changelog is read at
  `releases.rs/docs/1.100.0/`.
- Reference trait-object page is `types/trait-object.html` — singular.
- `std/macro.pin.html` 404s — the macro is at `std/pin/macro.pin.html`.
- `ready!` is `std::task::ready!`. Async Book why-async is `02_why_async.html`.
- `reference/unsafe-blocks.html`, `unsafe-functions.html`, `unsafe-traits.html` all
  serve `unsafe-keyword.html`; cite the canonical page.
- **New in Part 14:** `std/sync/atomic/struct.AtomicUsize.html` **404s** — the page is
  `std/sync/atomic/type.AtomicUsize.html`. `spin_loop_hint` is deprecated in favour of
  `std::hint::spin_loop`.

Never fetched in this project — name in prose, do not link until verified:
`reference/type-layout.html`, `attributes/type-system.html`, `items/static-items.html`,
`items/unions.html`, `items/external-blocks.html`, `inline-assembly.html`,
`runtime.html`; std `mem::size_of`/`align_of`/`size_of_val`/`align_of_val`/`transmute`/
`offset_of!` pages; `std::cell::UnsafeCell`; `std::slice::from_raw_parts_mut`;
`std::ffi::{CStr, CString, c_char, c_void}`; `std::alloc::GlobalAlloc` and `Layout`;
the `no_std`/`no_main`/`panic_handler`/lang-item/prelude docs; **the whole rustc dev
guide** (`rustc-dev-guide.rust-lang.org` — HIR, THIR, MIR, borrowck pages); the rustc
book overview page. The dev guide is **not** in the permitted set: reference-only at
most, never adapted.

### 4.3 Crate versions verified (snapshot — re-verify at writing time)

| Crate                                                 | Version                                 | Verified   | Notes                                                                                                                                                                        |
| ----------------------------------------------------- | --------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| thiserror                                             | 2.0.21                                  | 2026-12-19 | `#[error]`, `#[from]`, `#[source]`, transparent                                                                                                                              |
| anyhow                                                | 1.0.105                                 | 2026-12-19 | `Context`, `chain()`, `bail!`, `ensure!`                                                                                                                                     |
| serde / serde_json                                    | 1.0.230 / 1.0.157                       | 2026-12-19 | derive feature; `Value`, `json!`                                                                                                                                             |
| tracing / tracing-subscriber                          | 0.1.45 / 0.3.24                         | 2026-12-19 | MSRV 1.71; env-filter/fmt/json                                                                                                                                               |
| clap                                                  | 4.6.10                                  | 2026-12-19 | metadata MSRV 1.85 (docs prose says 1.74 — stale)                                                                                                                            |
| rand                                                  | 0.10.5                                  | 2026-12-19 | `random()`, `random_range()`, `rng()`                                                                                                                                        |
| time                                                  | 0.3.55                                  | 2026-12-19 | `Date`, `OffsetDateTime`, `SignedDuration`                                                                                                                                   |
| rayon                                                 | 1.12.0                                  | 2026-12-19 | MSRV 1.80                                                                                                                                                                    |
| crossbeam                                             | 0.8.5                                   | 2026-12-19 | MSRV 1.61; `CachePadded` named at 14.01                                                                                                                                      |
| tokio                                                 | 1.55.0                                  | 2026-12-21 | MSRV 1.85; MIT                                                                                                                                                               |
| syn / quote / proc-macro2                             | 3.0.10 / 1.0.47 / 1.0.107               | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                                                                                                                                 |
| libc / cc                                             | 0.2.192 / 1.15.0                        | 2026-12-23 | MSRV 1.65                                                                                                                                                                    |
| bytemuck / zerocopy                                   | 1.25.2 / 0.8.66                         | 2026-12-23 | checked-transmute doors                                                                                                                                                      |
| bumpalo / typed-arena / slotmap / arrayvec / smallvec | 3.20.4 / 2.0.2 / 1.1.1 / 0.7.9 / 1.16.7 | 2026-12-23 | named at 13.07                                                                                                                                                               |
| **criterion**                                         | **0.8.2**                               | 2026-12-24 | edition 2021; declared MSRV **1.86**; Apache-2.0 OR MIT; default features rayon+plotters+cargo_bench_support; `html_reports` optional; `criterion::black_box` **deprecated** |
| **proptest**                                          | **1.12.0**                              | 2026-12-24 | README MSRV **1.88** (policy: stable − 7); MIT OR Apache-2.0                                                                                                                 |
| **insta**                                             | **1.49.0**                              | 2026-12-24 | edition 2021; declared MSRV **1.66.0**; Apache-2.0; default feature `colors`                                                                                                 |
| **loom**                                              | **0.7.3**                               | 2026-12-24 | edition 2021; declared MSRV **1.73**; MIT; `checkpoint`, `futures` optional                                                                                                  |
| **mockall**                                           | **0.15.0**                              | 2026-12-24 | README MSRV **1.77.0**; MIT OR Apache-2.0                                                                                                                                    |
| **cargo-fuzz**                                        | **0.13.2**                              | 2026-12-24 | edition 2021; no MSRV declared; **nightly required**, x86-64/Aarch64 Unix only                                                                                               |
| **cargo-nextest**                                     | **0.9.154**                             | 2026-12-24 | edition 2024; install needs `--locked`; two MSRVs, numbers unasserted                                                                                                        |
| **cargo-audit**                                       | **0.23.0**                              | 2026-12-24 | edition-2024 badge; README says MSRV 1.74 — contradicts the badge, **unasserted**                                                                                            |
| **cargo-deny**                                        | **0.22.3**                              | 2026-12-24 | edition 2024; MIT OR Apache-2.0                                                                                                                                              |
| **cargo-semver-checks**                               | **0.52.0**                              | 2026-12-24 | edition 2024; two MSRVs, numbers unasserted; MSRV bumps not major                                                                                                            |
| chrono                                                | not used                                | —          | deprecated/unmaintained per its own docs; advisory RUSTSEC-2026-0543                                                                                                         |

Named with **no version claim**: `libfuzzer-sys`, `cargo-insta`, `cargo-release`,
`cargo-smart-release`, `release-plz`, `cargo-msrv`, `cargo-hack`, `cross`,
`cargo-auditable`, `perf`, `cargo-flamegraph`, `quickcheck`, `zeroize`, `subtle`,
`getrandom`, `ring`, the RustCrypto project, `bindgen`, `cbindgen`, `trybuild`,
`prettyplease`, `cargo-expand`. `miri` is a rustup component, not a crate.

**Appendix A needs no crates.** It is machine background; every program is std-only.

---

## 5. Progress

| Part           | Pages                | Exercises                            | Visuals                         | Status                              |
| -------------- | -------------------- | ------------------------------------ | ------------------------------- | ----------------------------------- |
| 01             | 7                    | —                                    | —                               | author-approved                     |
| 02             | 9                    | —                                    | —                               | author-approved                     |
| 03             | 10                   | —                                    | 3 asset requests                | complete; nothing compiled          |
| 04             | 8                    | 61                                   | 5 Mermaid                       | complete; awaiting review           |
| 05             | 11                   | 87                                   | 5 Mermaid                       | complete; awaiting review           |
| 06             | 9                    | 76                                   | 5 Mermaid + tables + 1 asset    | complete; awaiting review           |
| 07             | 11                   | 100                                  | 4 Mermaid + 3 tables            | complete; awaiting review           |
| 08             | 8                    | 68                                   | 6 Mermaid + 2 tables + 2 assets | complete; awaiting review           |
| 09             | 9                    | 72                                   | 2 Mermaid + tables              | complete; awaiting review           |
| 10             | 10                   | 75                                   | 5 Mermaid + 2 tables + 1 asset  | complete; awaiting review           |
| 11             | 9                    | 72 planned / **73 emitted** (D11-06) | 6 Mermaid + 2 tables + 1 asset  | complete; awaiting review           |
| 12             | 6                    | 42                                   | 2 Mermaid + tables              | complete; awaiting review           |
| 13             | 10                   | 78                                   | 6 Mermaid + tables              | complete; awaiting review           |
| **14**         | **6**                | **48**                               | **2 Mermaid + tables**          | **complete; awaiting review**       |
| **15**         | **32 (provisional)** | —                                    | —                               | **DEFERRED by author decision**     |
| **Appendix A** | **5 (provisional)**  | **20 planned**                       | **5 planned**                   | **next; needs re-split + approval** |

**Total written: 123 of 160.** After Appendix A: 128 of 160. Part 15's 32 remain.

### Part 14 per-page record

| ID       | Title                   | Folder                           | Tier     | Ex  | Visual discharge                                     |
| -------- | ----------------------- | -------------------------------- | -------- | --- | ---------------------------------------------------- |
| 14.01.01 | Performance Engineering | 14-01-01-performance-engineering | Advanced | 8   | cache-line occupancy table + hierarchy/layout tables |
| 14.02.01 | Advanced Testing        | 14-02-01-advanced-testing        | Advanced | 8   | tables only (Vis = 0)                                |
| 14.03.01 | Compiler Pipeline       | 14-03-01-compiler-pipeline       | Advanced | 8   | **Mermaid pipeline** + stage/question tables         |
| 14.04.01 | Architecture at Scale   | 14-04-01-architecture-at-scale   | Advanced | 8   | **Mermaid hexagon** + layer/registry tables          |
| 14.05.01 | Security                | 14-05-01-security                | Advanced | 8   | tables only (Vis = 0)                                |
| 14.06.01 | Release Engineering     | 14-06-01-release-engineering     | Advanced | 8   | tables only (Vis = 0)                                |

Exercise sum 8×6 = 48, matching the index. Three planned visuals discharged as two
Mermaid flowcharts plus the cache-line occupancy table. **No asset requests, no
source-register rows** — reference-only throughout. **Every page has 12 numbered H2
sections except 14.03.01, which has 11** — all within the 10–12 target; the
D10-05/D12-06/D13-03 drift was **not** repeated.

### Part 14 tree as built

```
docs/en/part-14-advanced-engineering/          "Part 14 · Advanced Engineering"
├── ch-01-performance/    "1 · Performance"   └── 14-01-01-performance-engineering/
├── ch-02-testing/        "2 · Testing"       └── 14-02-01-advanced-testing/
├── ch-03-compiler/       "3 · Compiler"      └── 14-03-01-compiler-pipeline/
├── ch-04-architecture/   "4 · Architecture"  └── 14-04-01-architecture-at-scale/
├── ch-05-security/       "5 · Security"      └── 14-05-01-security/
└── ch-06-release/        "6 · Release"       └── 14-06-01-release-engineering/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name
`part-14-advanced-engineering`, label `Part 14 · Advanced Engineering`,
`collapsible: true`, `collapsed: true`. Confirm the repo's Part 14 folder name against
the root `_meta.json` (D5-06 class).

Multi-file pages in Part 14: **14.01.01** (single-file programs plus a four-file
Criterion exhibit `p-bench`: `Cargo.toml`, `rust-toolchain.toml`, `src/lib.rs`,
`benches/layout.rs`); **14.02.01** (`t-demo`: `Cargo.toml`, `rust-toolchain.toml`,
`src/lib.rs`, `tests/properties.rs`, `tests/snapshots.rs`, `tests/loom_cell.rs`, plus
two labelled reference sketches); **14.04.01** (`a-scale`: virtual root +
`rust-toolchain.toml` + `a-core` + `a-adapters` + `a-app`); **14.06.01** (`r-demo`:
`Cargo.toml`, `rust-toolchain.toml`, `README.md`, `src/lib.rs`, `src/main.rs`,
`.github/workflows/ci.yml`). 14.03.01 and 14.05.01 are single-file.

### Earlier trees (unchanged, compact)

```
part-13-unsafe-rust-and-systems-programming/
  ch-01-unsafe-meaning/13-01-01-what-unsafe-means · ch-02-raw-pointers/13-02-01-raw-pointers
  ch-03-layout/13-03-01-memory-layout · ch-04-safe-abstractions/13-04-01-safe-abstractions
  ch-05-uninit-vec/{13-05-01-uninitialized-memory, 13-05-02-vec-from-scratch}
  ch-06-ffi/13-06-01-ffi · ch-07-allocators/13-07-01-allocators
  ch-08-atomics-ii/13-08-01-atomics-ii · ch-09-no-std/13-09-01-no-std
part-12-macros-and-metaprogramming/
  ch-01-macro-rules/{12-01-01-macro-rules-basics, 12-01-02-hygiene-and-debugging-macros}
  ch-02-proc-macros/{12-02-01-derive-macros, 12-02-02-attribute-and-function-like-macros}
  ch-03-build-scripts-cfg/12-03-01-build-scripts-and-cfg · ch-04-compile-time/12-04-01-compile-time-computation
part-11-asynchronous-programming/
  ch-01-why-async/11-01-01-why-async · ch-02-futures/11-02-01-futures-and-polling
  ch-03-executors/11-03-01-executors-and-wakers · ch-04-pin/11-04-01-pin-and-unpin
  ch-05-tokio/11-05-01-tokio-basics · ch-06-async-communication/11-06-01-async-communication
  ch-07-cancellation/11-07-01-cancellation · ch-08-async-traits-pitfalls/11-08-01-async-traits-and-pitfalls
  ch-09-capstone-3/11-09-01-capstone-3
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
  ch-06-cow/08-06-01-cow · ch-07-data-structures/{08-07-01-linked-lists-done-right, 08-07-02-trees-graphs-and-arenas}
part-07-generics-and-traits/  (11 chapters, 07-01 … 07-11, one page each)
part-06-collections-strings-iterators-closures/  (7 chapters, 9 pages)
part-05-errors-testing/  (9 chapters, 11 pages)
Parts 03 and 04 trees unchanged; same PP-CC-NN-slug scheme.
```

### Navigation conventions in force

Part label `Part N · <Title>`; chapter label `C · <Chapter Label>`; page `_meta.json`
is `[{file lesson Lesson},{file exercises Exercises}]`; all groups
`collapsible: true`, `collapsed: true`; `_nav.json` untouched
(`activeMatch: "^/part-"`). Chapter `_meta.json` page entries are `type: "dir"`,
`label` = the **plain page title** (S9-D16). A chapter lists only its own pages.

**New navigation problem for Appendix A:** `_nav.json`'s `activeMatch` is `"^/part-"`.
An `appendix-a-…` route does **not** match, so the "Book" navbar item will not stay
highlighted on appendix pages. See SA-D2 — this needs an author decision.

---

## 6. Standing author decisions

### Carried from Parts 03–13 (condensed; all resolved)

- **S3/S4**: named-field-only stopgap and the single sanctioned `impl` lifted at
  04.01.01; no `Drop` impls until 08.03.01; combinators-first; builders before `Option`.
- **S5-D3/D5/D7/D8**: `cargo test` only on named test-heavy pages; never `--bin`; never
  `cargo add` as a step; testing before modules; framing not condemnation ("here is
  when that was acceptable", never "those pages were wrong"); **snippet-based** — code
  in `lesson.mdx`, solutions in `exercises.mdx`, no `exercise/` or `solution/` folders;
  self-contained examples, multi-file topics print every file inline plus a tree;
  within-page reuse allowed, cross-page project memory not; upgrades are mapping tables
  - method-level before/after + standalone demo.
- **S6**: closure ban held to 06.03.02; deref coercion reading shape; P4 reads stdin or
  its `FIXTURE`; **S6-D10 sparse cross-references** (plain prose, no page-ID litter).
- **S7**: `impl Trait for Type` opened 07.02.01; `&dyn` only in Part 07; **S7-D13** —
  "Worked examples" means spread examples through the page inside the section that
  explains them; never an isolated `## Worked examples` section. Shape: numbered H2
  topic sections (why → mental model → topic sections carrying their own programs →
  engineering notes → common misconceptions → summary + `### Self-check` →
  `## N. 📚 Further reading`). **10–12 numbered H2 sections.** The author removed the
  two isolated sections from 07.01.01 and 07.02.01 personally — do not re-emit.
- **S8**: `mem::drop` from 08.01.01; owned registry and `Box<dyn Error>` at 08.01.01;
  deref coercion opened 08.02.01 (house policy: smart pointers coerce, domain newtypes
  keep explicit accessors, prefer `as_slice`/`as_str`/`&*x`); explicit `Rc::clone(&x)`;
  counts as inspection aids; **S8-D15** glossary/manifest rows are raw markdown inside a
  fenced block, never a rendered table in the review note.
- **S9**: ecosystem policy; API Guidelines reference-only; Capstone 1 = `c1-core` +
  `c1-cli` under a virtual root; one CI workflow + gates table; **S9-D15 MDX escaping** —
  wrap every lifetime, generic, attribute and any token containing `< > { }` in
  backticks in prose; show intra-doc-link, attribute and fence syntax only inside fenced
  blocks; close every inline code span; **S9-D16 chapter meta shape** — a page folder is
  a directory, so its chapter entry is `type: "dir"`, never `type: "file"`.
- **S10**: **S10-D4 determinism** — every transcript deterministic by construction or
  labelled one possible interleaving with its invariants; tests assert invariants, never
  interleavings or timings; no runnable program may hang; rayon used, crossbeam a
  reading shape; fixed small crews, never hardcode a core count; **S10-D16** rows are
  single-line GFM inside the fenced block (the uploaded glossary's wrapped form is an
  extraction artifact — never reproduce it); **S10-D17** path labels on every code
  block, multi-file topics label every file, appended parts numbered, excerpts named,
  traces/trees/diagrams labelled as such.
- **S11**: Tokio the runtime; the executor built on `std::task::Wake`, no `unsafe`;
  `RawWaker`/`Waker::from_raw` named never written; Pin's three doors, `Pin::new_unchecked`
  named never written; AFIT + async closures ordinary stable Rust; std has no stable
  async-iterator trait; **S11-D4** no timing number ever asserted; `current_thread` for
  demos; `#[tokio::main]` the house form; **S11-D19** every code example carries a name
  or number merged with the path label (`src/main.rs` — Program A); **S11-D20** in
  exercises the path alone is enough — no exercise number, no "solution".
- **S12**: every expansion a hand-derived trace, no fabricated tool transcript; syn 3 /
  quote 1 / proc-macro2 1 with caret requirements; thin proc-macro entry points, no
  endless loops; never assert an `OUT_DIR` path, a build timestamp or a host triple;
  never invent an error code; **S12-D19 PATH LABELS GO OUTSIDE THE FENCE** — the exact
  path on the line above the block, never as the first line inside the content box
  (stated twice by the author, the second time emphatically; 12.01.01/12.01.02 violated
  it, corrected from 12.02.01 onward — **never repeat**); **S12-D20** state rows withheld
  mid-session — no error-string registry rows, verification-debt tables or defect tables
  in per-page review notes; collected here at session end. Glossary and manifest rows
  are still emitted per page.
- **S13**: no runnable program requires a host C compiler (13.06.01 uses `libc` plus a
  self-exported `#[unsafe(no_mangle)] pub extern "C" fn`); `cargo test` on 13.05.02 only;
  **S13-D4 the UB rule (absolute)** — no runnable program may exhibit UB or hang; every
  runnable `unsafe` block is sound and states its obligation; unsound code only as a
  labelled non-compiling or do-not-run fragment naming the rule, never a wrong version
  followed by a corrected one; a panic is defined, UB is not and has no diagnostic; no
  fabricated Miri transcript; every spin bounded, every retry capped; **S13-D17** layout
  numbers are observations unless a `repr` guarantees them; never assert an address, a
  host triple or a padding byte's value; language guarantee, `repr` guarantee, library
  contract and implementation choice separated in the page text.

### Part 14 (S14-D1 … S14-D20) — all resolved

Resolved in `planning/structure-14.md`. S14-D1, S14-D3, S14-D7 and S14-D12 were flagged;
the author confirmed by proceeding (the S6-D1 … S13-D1 precedent).

- **S14-D1** snippet-based continues; multi-file pages 14.02.01 (`t-demo`), 14.04.01
  (`a-scale`), 14.06.01 (`r-demo`); 14.01.01 single-file plus a Criterion exhibit.
- **S14-D2** concept lifts as §7 below.
- **S14-D3** `cargo test` the single reminder on **14.02.01 only**; every other page one
  plain `cargo run`. `cargo bench`, `cargo +nightly miri`, `cargo fuzz`,
  `cargo insta review`, `cargo nextest`, `cargo audit`, `cargo deny`,
  `cargo semver-checks`, `cargo publish --dry-run`, `--target`, `rustup target add`,
  `RUSTFLAGS`, `-Zunpretty`, `cargo rustc -- --emit`, `objdump`, `perf` appear only in
  reference tables.
- **S14-D4 the measurement rule (absolute).** No timing number is ever asserted. No
  benchmark result, cache-miss count, instruction count or allocation count presented as
  a contract. Every measurement shown is a labelled observation about one machine on one
  run, or a relationship. **Cache-line size, page size and core count are target-dependent
  and never hardcoded.** This is S10-D4 → S11-D4 → S12-D13 → S13-D17 sharpened.
- **S14-D5** ecosystem verified at structure time (§4.3); proptest/insta/loom/criterion
  used, the rest named.
- **S14-D6** 14.01.01: cache lines and locality, false sharing tied to 13.08, allocation
  counting via 13.07's `Counting`, AoS/SoA with `repr` consequences, branch prediction and
  inlining as implementation behaviour, profilers named, `black_box` revisited; the
  Criterion benchmark written in full, results never asserted.
- **S14-D7** 14.02.01: proptest (bounded cases), insta (single-line inline snapshots),
  loom (one bounded two-thread model, `should_panic` lost update plus the `fetch_add`
  fix) runnable on stable; cargo-fuzz, Miri, mockall, nextest named with invocations in
  reference tables.
- **S14-D8** 14.03.01: AST → HIR → THIR → MIR → LLVM IR → machine code; the borrow-checker
  model (regions, liveness, loans, two-phase); Polonius named as open FCP, never used;
  monomorphization cost; IR dumps reference-table only; every IR shape a labelled
  hand-derived schematic, never a tool transcript.
- **S14-D9** 14.04.01: the `a-scale` workspace, ports/adapters generalizing `Fetch`, error
  layering with `From`/`source`, plugin registries, feature unification, the module ladder.
- **S14-D10** 14.05.01: safety limits, secret zeroing, supply chain, crypto caveats (no
  crypto code, no crate versions), input validation and resource bounding, the soundness
  checklist as audit.
- **S14-D11** 14.06.01: C1's CI **upgraded**, not replaced; three version numbers; MSRV
  policy; cross-compilation as reference; publishing, dry run, yank, semver enforcement.
- **S14-D12** visuals: 14.01 occupancy table, 14.03 and 14.04 Mermaid flowcharts. No new
  asset requests; the eight pending rows stand.
- **S14-D13** running-example upgrades as §8 below; every P3/P4/P5/C1/C2/C3 contract
  preserved byte-for-byte.
- **S14-D14** closed list as §14 below.
- **S14-D15** writing-time verification → V14 (§11.7).
- **S14-D16** all six pages Advanced; 10–12 numbered H2; counts 8 each; numeric labels only.
- **S14-D17** never invent an error code; every transcript a labelled paraphrase; no
  fabricated benchmark table or Miri transcript.
- **S14-D18** no-hang and no-UB carries; every property/fuzz case count bounded, every
  loom model bounded, every spin bounded, every retry capped.
- **S14-D19** both "conceptual" pages (14.04.01, 14.05.01) carry runnable programs anyway.
- **S14-D20** flags confirmed by proceeding.

---

## 7. What Part 14 discharged (do not redo)

| #   | Promise                                                                                                               | Discharged at |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------------- |
| 1   | Cache behaviour, allocation cost, data layout, profiling at depth                                                     | 14.01.01      |
| 2   | Property-based testing, fuzzing, snapshots, mocking trade-offs, **Miri in practice** (the 13.02.01 pointer), **loom** | 14.02.01      |
| 3   | HIR/MIR/LLVM, the borrow-checker model, monomorphization's cost                                                       | 14.03.01      |
| 4   | Modularity, error layering, ports/adapters, plugin systems at scale                                                   | 14.04.01      |
| 5   | Limits of memory safety, supply chain, cryptography caveats, input validation                                         | 14.05.01      |
| 6   | CI, MSRV policy, cross-compilation, publishing                                                                        | 14.06.01      |

The `Miri` `(full: 14.02.01)` glossary pointer is **discharged**. **No `(full: X)`
pointer remains open anywhere in the glossary.**

---

## 8. Running examples — reuse, never replace

### Canonical data

- Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
  Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`, sum `51`. Sum after
  `push(12.0)` = `37.5`. Two-element subset `[7.0, 21.5]` sums `28.5`.
- Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
  `68 C3 A9 6C 6C 6F`. (Deliberate UTF-8 test string; the English-only rule targets stray
  non-English words, not this datum.) **Appendix A.01.01 owns the byte-level explanation.**
- P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
  `5 → 12` after `reserve A-1` then `restock B-2 10`. `LOW_STOCK = 5`.
- P4/C1/C2 fixture: nine lines — TRACE auth, DEBUG cache, INFO auth, WARN disk, ERROR
  cache, INFO db, blank, BOGUS db, WARN disk. Blank line 7 skipped silently; line 8 the
  only failure (`unknown level`). **7 entries, 1 failure**; levels TRACE 1, DEBUG 1,
  INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2. Text report 12 lines;
  JSON summary `{"entries":7,"failures":1}`. Non-blank 1-based line numbers
  `[1,2,3,4,5,6,8,9]`; blank count 1. Timestamps are teaching values.
- P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
  `DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
- P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
  `subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`.
- Integer fan-out datum `1..=100`: quarters sum 325/950/1575/2200, total 5050; sum of
  squares 338350; sum of squares to 10 = 385; first five squares `[1,4,9,16,25]` sum 55.
- Three-worker five-increment counter total **15**.

### Canonical shapes (reprint, do not reinvent)

```
fn parse_reading(text: &str) -> Result<f64, &'static str>   // "empty input"; "not a number"
fn mean(readings: &[f64]) -> Option<f64>
fn total(readings: &[f64]) -> f64
enum ReadingError { Empty, NotANumber(std::num::ParseFloatError) }
enum ReportError { BadReading(ReadingError), NoReadings }
enum Stock { Available(u32), Reserved(u32), Sold(u32) }
enum Event { Reserve, Release, Sell, Restock(u32) }
fn transition(stock: Stock, event: Event) -> Result<Stock, StockError>
mod sku { pub struct Sku(String); /* private field, pub new, pub as_str */ }
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`,
`Point`, `Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder,
`Pair<T>`, `Slot<T>`, `Window<'a, T>`, `Handle<T>`, `Table<T>`, `Batch`, `Engine`,
`Summarize`/`Named`; Part 08's `Heap<T>`, `Tag`/`Stage`, `Session`, `Holder`, `Buffer`,
`Restore<'a>`, `Counter`/`Tally`/`Hits`, `SharedReadings`, `SharedLog`, `Memo`, `Lease`,
`Message<'a>`, `List<T>`/`Node<T>`/`Link<T>`/`Iter`/`IterMut`/`IntoIter`, `GenId`/
`GenSlot<T>`/`GenArena<T>`, `Graph`; Part 09's `docdemo`, `demo`, serde shapes,
`target/io-demo`, `feature-demo`, `dep-workspace`, `widget`, `Args`/`Cli`/`Command`,
`work(n)`, `measure<F: FnMut>`, `growth_events`, `bench-demo`; Part 11's `SumLater`,
`Signal`/`QueueWaker`/`TaskSignal`, `Executor`, `Staged`, `Record`, `Moveable`/`Pinned`,
`Pause`, `Command` actor, `Fetch`/`LocalFetch`, the boxed-erasure `Fetch`; Part 12's
`sum_of!`, `total_fn!`, `total_of!`, `zip_totals!`, `twice!`/`triple!`, `readings!`,
`assert_total!`, `report!`, `temperature!`, the `Describe` derive, `#[announce]`,
`ReadingList`, `b-demo`'s generated table, `const fn total`/`mean`, `FixedReadings<N>`,
`Buffer<N>`; Part 13's `MyVec<T>`, `Record`, `Bump`, `IndexArena`, `SpinLock<T>`, `Stack`,
`Level`/`Entry`/`Failure`/`FixedBuf<N>`, `Counting`, `NonNull` doors, `MaybeUninit` patterns.

Capstone 1 `c1-log-tool` = `c1-core` + `c1-cli` (virtual root, resolver 3,
`workspace.package`/`workspace.dependencies`, pin 1.100.1, additive default-on `serde`
feature, `Box<dyn Error>` seam, one CI workflow + gates table).
Capstone 2 `c2-pipeline` = `c2-core` + `c2-cli` (`Entry.line`, `analyze_concurrent`,
bounded `sync_channel(workers * 2)`, `Mutex<Receiver>`, scoped workers, `Fetch`/`LocalFetch`).
Capstone 3 `c3-service` = `c3-core` + `c3-server` (sync core, async shell, counted-line
protocol, `MAX_CONNECTIONS = 4`, `IDLE = 5s`, HTTP subset).

### New in Part 14 and reusable

- **14.01.01**: `distinct_lines` / `transitions` line-touch models; `Reading { value: f64,
  valid: bool }` AoS vs column SoA; `total_aos` / `total_values`; the three-worker
  adjacent-atomic vs private-then-merge counter; the `Counting` global allocator with
  five measured regions; `work(n)` with `black_box` on input and output;
  `conditional_sum` / `select_sum`; the `p-bench` Criterion exhibit.
- **14.02.01**: `t-demo` (`parse_reading`, `total`, `mean`, `summary`); four proptest
  properties (crash-freedom, finite round trip, dyadic exactness, dyadic split); three
  insta inline snapshots; the loom `lost_update_is_found` / `atomic_increment_holds`
  pair; the `MapFetch` fake and `total_lines`; the `fuzz_targets/parse.rs` sketch.
- **14.03.01**: `total_for` / `total_manual` (the `for` desugaring); `parse_three` /
  `parse_three_explicit` (the `?` desugaring); `Tag` with an early-return `Drop` trace;
  the two-phase `push(v.last()…)` demo; `count_at_least<I: IntoIterator<Item = Level>>`;
  `Summarize` / `Entries` / `Failures` with `show_static` / `show_dynamic`.
- **14.04.01**: `a-scale` — `a-core` (`Fetch` port, `FetchError`, `ParseError`,
  `TotalError` with `From`/`source`, `parse_reading`, `total_for`, feature-gated
  `banner`), `a-adapters` (`LocalFetch::fixture`), `a-app` (`chain_len`, `run`, one
  `Box<dyn Error>` seam); the borrowed/owned `Plugin` registry program.
- **14.05.01**: `sum_counts` wrapping demo; the `String::clear` capacity observation and
  `Box::leak`; the fixture `parse_entry`/`analyze` validation boundary; `bounded_reserve`;
  the do-not-run unsound `nth`.
- **14.06.01**: `r-demo` — the publishable readings library (`parse_reading`, `total`,
  `mean`, `summary`, each with a doc test), the thin shell, the release manifest with
  `[lints.rust] missing_docs = "deny"`, and the two-job CI workflow.

**Reconciliation flag** (extends D7-05/D8-06/D9-03/D10-08/D11-14/D12-07/D13-07): every
Part-08 … Part-14 type above was defined self-contained from documented behaviour, not
quoted from the repo. Reconcile against the author's carried definitions — especially
C2's `Entry.line`, the fixture timestamps, the `String`-vs-`Cow` storage decision, C3's
re-declaration of the analyzer contract, Part 12's `Reading`/`Summary` field lists,
Part 13's `Record`/`MyVec`/`Level`/`Entry`/`Failure`, and Part 14's `ParseError`
(a unit-plus-cause mirror of `ReadingError`), the `Fetch` port signature, and
`summary`'s exact rendering.

---

## 9. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

Rows 1–54 (Parts 01–12) and 55–65 (Part 13) are carried unchanged; the load-bearing ones:

| #   | String                                                                                                        | Owner / status                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1   | empty input                                                                                                   | `ReadingError::Empty`; preserved through Part 14                                     |
| 2   | not a number                                                                                                  | `ReadingError::NotANumber`; preserved through Part 14                                |
| 4   | no readings                                                                                                   | `ReportError::NoReadings`; reused 14.04.01                                           |
| 17  | duplicate sku                                                                                                 | Part 05/06                                                                           |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE / unknown level                                         | P4 `ParseError`; reused 09.05, 09.09, 10.08, 11.09, 13.09, **14.05**                 |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                                    | `Plugin::banner` default; `[scale]`/`[offset]` reused 14.04                          |
| 26  | drop {name} / dropping {name} / …                                                                             | Part 08 traces; `drop {}` reused 13.01–13.05, **14.03**                              |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                           | 09.09 `render_text`; reused 10.08, 11.09, 13.09, **14.05**                           |
| 32  | worker failed / lock poisoned / …                                                                             | Part 10 `expect` messages; `worker failed` reused 13.01, 13.04, **14.01, 14.02**     |
| 34  | String writes are infallible / summary cannot fail to serialize                                               | 10.08 `expect` messages                                                              |
| 40  | ok {n} / err {message} / absent / missing target / unknown command / unknown level                            | 11.09 protocol surface — a contract; `missing target` reused **14.02, 14.04, 14.06** |
| 44  | total mismatch                                                                                                | 12.01 `assert_total!` — a contract                                                   |
| 46  | unsupported unit: use celsius or fahrenheit                                                                   | 12.01.02 `compile_error!` — a contract                                               |
| 48  | Describe supports named-field structs only                                                                    | 12.02.01 derive rejection — a contract                                               |
| 55  | index {i} is out of range                                                                                     | 13.01.01 — a contract                                                                |
| 57  | split point is out of range                                                                                   | 13.04.01 — a contract                                                                |
| 59  | capacity overflows the layout / capacity was valid / capacity overflow                                        | 13.05.02 `MyVec` — contracts                                                         |
| 63  | spin budget exhausted / publication did not arrive / push retry budget exhausted / pop retry budget exhausted | 13.08.01 bounded-retry failures — contracts                                          |

### New in Part 14 (collected here at session end per S12-D20)

| #   | String                                                                                                         | Owner                                                          |
| --- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 66  | row-major {n} / column-major {n}                                                                               | 14.01.01 Program A                                             |
| 67  | line {w}: sequential {a} lines, strided {b} lines; useful bytes per line {x} vs {y}                            | 14.01.01 Program B                                             |
| 68  | record size {n} / record align {n} / value element {n} / flag element {n}                                      | 14.01.01 Program C                                             |
| 69  | aos {v} / soa {v}                                                                                              | 14.01.01 Program D                                             |
| 70  | atomic size {n} / atomic align {n} / adjacent total {n} / private total {n}                                    | 14.01.01 Program E                                             |
| 71  | counting allocations / grown {n} / reserved {n} / stack {n} / records {n} / columns {n}                        | 14.01.01 Program F                                             |
| 72  | observed {n} / hidden-input result {n}                                                                         | 14.01.01 Program G                                             |
| 73  | sorted {n} / permuted {n} / select {n}                                                                         | 14.01.01 Program H                                             |
| 74  | count 3 total 25.5 mean 8.5 / count 0 total 0 mean none                                                        | 14.02.01 snapshots; **reused 14.06.01 `summary` — a contract** |
| 75  | lines Ok(3) / missing Err("missing target")                                                                    | 14.02.01 Program A                                             |
| 76  | for {v} / manual {v}                                                                                           | 14.03.01 Program A                                             |
| 77  | good Ok(25.5) / bad Err("empty input") / explicit Ok(25.5)                                                     | 14.03.01 Program B                                             |
| 78  | vec iter {n} / array {n} / vec iter info {n} / array info {n}                                                  | 14.03.01 Program E                                             |
| 79  | verbose on / total {v} / missing err missing target / empty err no readings / bad err not a number / chain {n} | 14.04.01 `a-app` shell — contracts                             |
| 80  | [scale] / [offset] / borrowed {v} / owned {v}                                                                  | 14.04.01 Program A                                             |
| 81  | non-finite reading                                                                                             | 14.04.01 Ex 6 `TotalError::NonFinite` — a new contract         |
| 82  | sum {n}                                                                                                        | 14.05.01 Program A                                             |
| 83  | len 0 capacity-kept true / leak is safe leaked                                                                 | 14.05.01 Program B                                             |
| 84  | requested capacity exceeds the limit                                                                           | 14.05.01 Program D and Ex 5 — a contract                       |
| 85  | ok Ok(true) / too big Some("…") / hostile Some("…")                                                            | 14.05.01 Program D, Ex 5                                       |
| 86  | wide {n} / checked None / severe {n} / rejected line: {line} / stored Some(25.5)                               | 14.05.01 / 14.04.01 exercise lines                             |
| 87  | total {v} / other err missing target                                                                           | 14.06.01 Ex 2                                                  |

---

## 10. Facts already stated — do not contradict

Condensed. Appendix A explains the machine under all of this; it must not re-teach or
contradict it.

**Parts 01–06.** Two failure channels (`Result`/`Option` normal, panic emergency); the
axis is recoverability. `?` yields or returns, converting via `From::from`. Error enums
are the API; `Display` user, `Debug` developer. Features are additive and unify. Privacy
is module-based; struct fields private by default. A package holds at most one library.
Tests are independent and parallel. `debug_assert!` is compiled out when debug
assertions are off. `Vec`: contiguous, `new()` does not allocate, push never reallocates
below capacity and always does at `len == capacity`, amortized O(1), never shrinks on its
own; growth factor and header order not guaranteed. `String`/`&str` always valid UTF-8;
`len` counts bytes; slicing is boundary-checked. `HashMap`/`HashSet` promise no order;
`BTreeMap`/`BTreeSet` sorted; `VecDeque` a ring buffer. Closures capture the places they
use; `move` changes ownership, not the `Fn` family. `Iterator` has one required method
`next`; `for` desugars through `IntoIterator`; adaptors are lazy. `sort` stable,
`sort_unstable` in place; derived `Ord` compares in declaration order; `binary_search`
on unsorted input is unspecified.

**Part 07.** Monomorphization is a strategy, not a guarantee; the guarantee is static
per-type checking. Coherence: at most one impl per trait per type; orphan rule; no
specialization on stable. `f64` is `PartialEq`/`PartialOrd`/`Hash`/`Copy`/`Default` — not
`Eq`, not `Ord`. `Display` never derivable. `From` → `Into` blankets. Associated types
are outputs; parameters are inputs. Associated consts and GATs make a trait not dyn
compatible. Trait objects are DSTs behind a fat pointer; vtable layout is an
implementation detail. Every generic parameter has an implicit `Sized` bound.
`repr(transparent)` makes layout equivalence a guarantee. `!` is uninhabited and coerces
to any type. HRTB `for<'a>` late-binds.

**Part 08.** `Box<T>` uniquely owns one allocation; moving a box copies the pointer.
Recursive types need indirection (E0072). `Box::leak` yields an unbounded-lifetime
reference; leaking is safe. `Deref` powers three mechanisms; array-to-slice is unsizing,
not deref coercion. Destructors are two phases; locals reverse declaration; closure
captures and `Vec` element order unspecified. `Copy` + `Drop` E0184; move-out-of-`Drop`
E0509. `Rc::clone` bumps a count; value drops at strong zero, allocation frees at weak
zero; cycles leak safely. `Cell` never lends references; `RefCell` lends guards. `Cow`
clones on `to_mut` if borrowed. Default drop glue recurses one frame per node; iterative
`Drop` gives O(1) stack. An arena owns every node; handles are `Copy`; generation counters
restore an honest `None`.

**Part 09.** `as_` free borrowed, `to_` expensive, `into_` consuming. Eager common-trait
implementation is an obligation because of the orphan rule. Libraries expose typed enums,
applications erase at one seam. Semver: removing items, adding variants, tightening bounds
are major. rustdoc: doc tests are separate crates seeing only the public API. tracing:
libraries instrument, applications install. serde: three roles, no reflection. I/O: four
layers; `Read`/`Write` taken by value; `BufRead::lines` yields owned newline-stripped
`String`s. Cargo: manifest ranges, lockfile exact, features additive and unified,
resolver 3 MSRV-aware, profiles only from the root. `Instant` monotonic, `SystemTime`
fallible. Performance: the optimizer may delete unobserved work; `black_box` is a hint;
`#[bench]` nightly, `harness = false` on stable; `panic = "abort"` removes unwinding.

**Part 10.** Native 1:1 threads; main's return shuts the process down; `spawn` needs
`Send + 'static`; `join` carries happens-before; dropping detaches. `thread::scope`
auto-joins on every path. `Arc<T>` is `Send`/`Sync` iff `T: Send + Sync`; `Mutex` gives
runtime exclusion, guards release on drop, std mutexes are not reentrant, poisoning marks
a panicked holder. `Send`/`Sync` are auto traits derived structurally; `&T: Send` iff
`T: Sync`; `MutexGuard` is not `Send`; the guarantee is **data-race freedom, not race
freedom**. `mpsc`: `Sender` cloneable, `Receiver` neither `Clone` nor `Sync`; disconnect on
last-sender drop; `sync_channel(0)` rendezvous. Safe Rust prevents data races, not
deadlock/livelock/starvation/lost wakeups. rayon: work stealing, ordered `collect`,
unordered `for_each`. Atomics: indivisible per location, `fetch_*` returns the previous
value and wraps, `compare_exchange_weak` must be looped, ordering is separate from
atomicity.

**Part 11.** Async is different, not better. A thread is preempted by the OS anywhere; a
task yields to a library scheduler only at an `.await`. The four I/O models are blocking,
non-blocking with busy polling, readiness notification and completion; runtimes build on
the last two, the language on none. std ships no runtime. Futures are inert; dropping
cancels. `poll` never blocks; `Pending` obliges a wakeup. An async body compiles to an
anonymous state machine whose data format is unspecified. Pinning is a library contract,
not compiler magic; `PhantomPinned` opts out but prevents nothing by itself. Tokio: three
flavours; `spawn` needs `Send + 'static`; `join!` waits for all in written order; `select!`
takes the first and cancels the rest. Cancellation is ownership; cancel safety is
per-method. AFIT makes a trait not dyn compatible; the erasure door is
`Pin<Box<dyn Future<Output = T> + Send + 'a>>`. Async is for waiting, a thread pool is for
computing.

**Part 12.** A declarative macro matches token structure, not values, and expands before
type checking; rules tried in written order, no backtracking, no lookahead. Mixed-site
hygiene; `$crate` changes lookup, not visibility. A procedural macro lives in the root of
a `proc-macro` crate, is unhygienic, and must return syntax, panic, or loop endlessly. A
package with a build script is compiled twice — script for the host, package for the
target; `OUT_DIR` is its only writable directory. `#[cfg]` removes an item unchecked;
`cfg!` becomes a literal with both branches checked. `#[track_caller]` is a hint, lost
across fn-pointer and trait-object coercion. A const context must be evaluated at compile
time; overflow and out-of-bounds are compile errors in every profile. `const` names a
value with no promised address; `static` names one place for the whole program.

**Part 13.** `unsafe` is a proof obligation, not a permission switch; it disables no other
check. The Reference lists eight unsafe actions. Safe describes a signature; sound
describes an implementation no safe caller can break. A panic is defined and testable; UB
has no diagnostic. Safe code may leak, forget, abort and never call your methods; types
may not rely on `Drop` for soundness. A raw pointer is an address plus provenance;
creating one is safe, using one is not. `add`/`sub`/`offset` must stay inside one
allocation; one past the end is legal to hold and compare, never to load. Alignment is a
power of two; size is a multiple of alignment. The default representation promises nothing
about field order; `repr(C)` gives declaration order and computable offsets;
`repr(packed)` removes padding and the alignment guarantee together. Soundness is
non-local; privacy is the boundary. `UnsafeCell` is the only legal exception to
shared-reference immutability. `MaybeUninit<T>` removes the validity assumption at the
same size, alignment and ABI; uninitialized memory has no fixed value. A growable buffer
is a header owning one allocation with an invariant stating which slots are initialized.
An ABI is the agreement letting separately compiled code call each other; the linker
matches names, not types. A layout is a size and an alignment; the block must be freed
with the layout it was allocated with. Atomicity is a property of one location; visibility
comes from happens-before. A spinlock is `AtomicBool` plus `UnsafeCell`. Lock-free is not
wait-free. `#![no_std]` removes the `std` dependency and swaps the prelude to `core`; the
language is unchanged.

**Part 14 additions (new — do not contradict).** Performance engineering is a loop:
correct, measure in release, profile, change one thing, re-measure, keep the win as a
regression test. Caches transfer **lines**, not bytes; spatial and temporal locality decide
how much of each fetched line you use; the working set decides whether you stay in cache.
**Line width is target-dependent — model it, never hardcode it.** AoS keeps records
together, SoA keeps columns together; the choice follows the access pattern and the
allocation count is part of the trade. False sharing is coherence traffic on distinct
locations sharing a line; the fix is structural. Guarantee-derived allocation counts are
relationships; growth counts are observations. `black_box` hides inputs and requires
outputs; it is a hint, not a fence, and offers no constant-time guarantee. Branch
prediction and inlining are implementation behaviour. A property test has a generator and
an independent oracle; passing means no counterexample in N cases, not correctness.
Shrinking gives a small local-minimal counterexample; persistence remembers the seed.
Snapshots guard large deterministic output through a review gate; CI sets
`INSTA_UPDATE=no`. Fuzzing mutates bytes with coverage feedback and needs nightly. Miri
catches UB on executed paths — not soundness, not unexecuted paths, not most platform
APIs. loom explores interleavings of loom-typed models, with documented blind spots.
Prefer a fake asserted on state at a seam. The compiler lowers source through tokens, AST,
HIR, THIR, MIR, LLVM IR and machine code; the internal IRs are implementation details
whose forms change. The borrow checker runs on MIR; regions are computed from uses;
two-phase reservation permits a shared argument loan; the analysis is conservative.
Monomorphization produces one copy per concrete type set, in the calling crate, under the
caller's profile. Architecture at scale is a dependency rule: compile-time dependencies
point inward; the core defines ports and names no implementor; the composition root
chooses. Errors layer: one enum per layer, `From` at the seams, `source` preserving the
chain, one typed-to-opaque erasure seam. Features unify as a union and must be additive.
Memory safety is not security: logic bugs, leaks, deadlock, side channels, resource
exhaustion, supply-chain compromise and crypto misuse remain possible in safe code.
Clearing or dropping a buffer does not erase a secret. Validate untrusted input at a
boundary and bound every resource it can request. Publishing is permanent; the dry run
rehearses it; yanking stops new resolution without deleting; publish a fix before yanking.
Three version numbers travel with a package: the semver version, the `rust-version` floor,
and the toolchain pin. Raising the MSRV is a minor incompatibility.

---

## 11. Verification debt

**Nothing in Parts 03–14 was compiled.** Compiler, Clippy, libtest and panic output shown
in pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not.
Never invent an error code — describe the rule in prose.

### 11.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried
forward. Author action: paste it here when available.

### 11.2 Parts 04–09 — V4 … V9 (carried, still open)

Summary: V4 `Option`/`Result` `Copy`, range exhaustiveness, `let`-chain temporaries;
V5 panic transcripts, `?`/`From` mechanics, thiserror/anyhow mappings, libtest behaviours,
doc-test rules, privacy and Cargo resolution; V6 capacity traces, E0502 wording, UTF-8
boundaries, map/set ordering, closure capture, iterator contracts, sort/search behaviours;
V7 monomorphization, resolution order, `use<>` captures, APIT/RPIT restrictions, `f64`
trait set, GATs, trait-object widths, HRTB elision; V8 deref-move, `Box::leak`, blanket
`From` bounds, E0072/E0507/E0040/E0184/E0509 wording, `Rc`/`Weak` counts, `RefCell` guard
timing, `Cow` forwarding, list drop and arena handles; V9 API-guideline mappings, doc-test
counts, tracing builder names, serde attribute semantics, I/O contracts, feature syntax,
profile switches, Capstone 1 wiring.

### 11.3 Part 10 — V10 (still open)

V10-01 scoped-thread signatures · V10-02 `Arc`/`Mutex`/`RwLock` surfaces and guard auto
traits · V10-03 `Condvar`/`Once`/`OnceLock` · V10-04 `Send`/`Sync` derivation matrix ·
V10-05 `mpsc` surfaces and error renderings · V10-06 `Barrier`/`try_lock` · V10-07 rayon
method-level APIs · V10-08 atomic surfaces and ordering · V10-09 Capstone 2 wiring ·
V10-10 every Part-10 doc URL not actually fetched.

### 11.4 Part 11 — V11 (still open)

V11-01 Tokio manifest/attribute expansion/`join!` order/`sleep` granularity ·
V11-02 `Context`/`Poll`/`poll_fn`/`IntoFuture`/`Pin::new` bounds · V11-03 `Wake`
dyn-compatibility, `Waker::from` bounds, the no-hang argument · V11-04 `Pin` method surface
(`Pin::as_ref` highest risk), `Box::into_pin` version unasserted · V11-05
`runtime::Builder`/`Runtime::block_on`/`spawn` where-clause; `select!` and `timeout` not
demonstrated (D11-11) · V11-06 `tokio::sync` surfaces; `watch::changed()` return type
deliberately unasserted · **V11-07 `timeout`'s exact return/error type and `select!`'s full
syntax — largest outstanding debt in Part 11** · V11-08 async-closure bound syntax not
asserted; `async-trait` version unasserted · V11-09 `BufReader::read_line`,
`Semaphore::acquire_owned`, `#[tokio::test]` default flavour, the HTTP subset's header
rendering, the whole `c3-service` workspace · V11-10 every Part-11 URL not fetched.

### 11.5 Part 12 — V12 (still open)

V12-01 every hand-derived expansion trace · V12-02 the hygiene table's outcomes,
`$crate` forwarding, `stringify!` rendering · **V12-03 exact `syn` field names — highest
risk in Part 12** · V12-04 `ItemFn`/`Signature`/`ParseStream` surfaces, `proc_macro2`
spacing · V12-05 `Location::caller().line()`, `env!("OUT_DIR")`, `include!` in a module
body · V12-06 const-promotion, `&mut self` const methods, `[0.0; N]`, const `panic!` ·
**V12-07 the syn/quote/proc-macro2 crate front pages were never fetched (D12-13); their
API-shape claims are unverified** · V12-08 every Part-12 URL not fetched · V12-09 the whole
V11 table plus V4–V10.

### 11.6 Part 13 — V13 (still open)

13.03.01, 13.04.01 and 13.05.02–13.09.01 were written without browsing.
V13-01 the eight-action list's currency, every program compiling · V13-02 `get_unchecked`'s
exact signature not re-fetched · **V13-03 `reference/type-layout.html`,
`items/static-items.html`, `items/unions.html`, `attributes/type-system.html` never
fetched; the `size_of`/`align_of` pages never fetched** · V13-04 `UnsafeCell` and
`from_raw_parts_mut` pages never fetched · V13-05 fetched in full (lowest debt) ·
V13-06 `alloc`/`dealloc`/`realloc` signatures, `Layout::array`, whether
`handle_alloc_error` diverges, the whole `v-scratch` package · V13-07 the `std::ffi` pages,
`libc::abs`/`strlen` signatures, **the self-export round trip linking — highest risk on
the page** · V13-08 `GlobalAlloc`'s own page, the `_in` constructors, the bump arena's
soundness argument · **V13-09 the atomics surface — partially discharged at 14.01.01
(`Ordering`, `AtomicUsize`, the module page fetched); `AtomicBool`, `AtomicPtr`, `fence`,
`compiler_fence`, `spin_loop` pages still never fetched; the happens-before arguments in
13.08's Programs B–E and the `SpinLock` `Sync` argument remain open** · V13-10 the
`no_std`/`no_main`/`panic_handler`/lang-item/prelude docs never fetched · V13-11 every
Part-13 URL not fetched, plus V11/V12 and V4–V10.

### 11.7 Part 14 — V14 (new)

| ID     | Claim                                                                                                                                                                                                                                                                                                          | Page     |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V14-01 | Every program compiling; every hand-derived output; the `Counting` five-region counts (the `grown` count is an observation); the atomic size/align observation; the Criterion exhibit actually running under `cargo bench`                                                                                     | 14.01.01 |
| V14-02 | The `proptest!` inner-attribute config form used verbatim; `any::<f64>()` in the prelude; the four properties passing; the insta single-line inline references matching exactly; the loom `should_panic` model actually finding the lost update; `Builder::check` deliberately not written                     | 14.02.01 |
| V14-03 | **Written without browsing.** The dev-guide HIR/THIR/MIR/borrowck pages never fetched; the pipeline's stage responsibilities stated from established behaviour; the IR-dump flags' exact accepted values and stability unverified; every MIR and desugaring schematic hand-derived                             | 14.03.01 |
| V14-04 | The `a-scale` workspace building with plain `cargo run` at a virtual root via `default-members`; the feature-unification claim observable at run time; the `chain 3` count; every hand-derived output                                                                                                          | 14.04.01 |
| V14-05 | Every program compiling; the fixture counts; the `deny.toml` sketch's field names against the current cargo-deny schema (labelled a sketch in-page); no crypto crate version asserted                                                                                                                          | 14.05.01 |
| V14-06 | The `r-demo` package building and its doc tests passing; `cargo publish --dry-run` accepting the manifest; **the rustup override precedence claim (env `RUSTUP_TOOLCHAIN` beats `rust-toolchain.toml`) stated from carried behaviour, not re-fetched**; the `cargo package --list` output in Ex 7 hand-derived | 14.06.01 |
| V14-07 | Every Part-14 doc URL not in the fetched set; the whole V11, V12 and V13 tables; V4–V10                                                                                                                                                                                                                        | all      |

### 11.8 Numeric spot-checks — Parts 04–13 (carried, hand-derived)

Load-bearing anchors: Part 04 `21.5`/`-999`/`25.5`/`8.5`, totals `5→12`; Part 05 `8.5`,
test counts `7+2+3+2 = 14`; Part 06 capacity `0,4,4,4,4,8,8,8,8,16`, P4 7 entries and
`line 8: unknown level`; Part 07 F `51`, P5 report five lines; Part 08 `37.5`, memo
`12586269025`; Part 09 fixture 7/1, report 12 lines, JSON `{"entries":7,"failures":1}`;
Part 10 `5050`, `338350`, `total 15`, `[14.0, 43.0]`/`total 57`; Part 11 `25.5`, `51`,
`325/950/1575/2200`; Part 12 A `total 25.5`, E `0`/`7`/`25.5`, `338350`/`385`, `64`/`8`
(target-dependent); Part 13's full per-page list is in `PROJECT-STATE-14.md` §10.8 and
remains open — the load-bearing ones are the growth traces `[4,4,4,4,8,8,8,8,16]` and
`[3,3,3,6,6,6,12]`, the destructor counts, `total 15`, `observed 25.5`, and the `no_std`
shell's `entries 7 / failures 1 / line 8: unknown level`.

### 11.9 Numeric spot-checks — Part 14 (new, hand-derived; Python-cross-checked where noted)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.01.01 | A `row-major 136 / column-major 136`; B three model lines (16/8, 8/8, 4/4 lines; useful 32v8, 64v8, 128v16); C `record size 16 / record align 8 / value element 8 / flag element 1` (**observation**); D `aos 25.5 / soa 25.5`; E `atomic size 8 / atomic align 8` (**observation**) `/ adjacent total 15 / private total 15`; F `grown 3` (**observation**) `/ reserved 1 / stack 0 / records 1 / columns 2`; G `observed 333283335000 / hidden-input result 333283335000`; H `sorted 24512 / permuted 24512 / select 24512`. Ex 2 four model lines; Ex 3 the five counts; Ex 6 `merged total 15`; Ex 7 `136/136`, transitions `1/7` and `511/4095`, sums `8390656`. **Python-verified: 136, the model counts, 333283335000, 24512, 15, transitions.** |
| 14.02.01 | The four proptest properties passing; three snapshots matching; both loom tests behaving as stated; Program A `lines Ok(3) / missing Err("missing target")`. Ex 2 passes; Ex 3 the seven verdicts; Ex 5 the repaired generator; Ex 6 `total 10`; Ex 7 all three properties. **Python-verified: dyadic exactness and split (0 mismatches / 300k trials), finite round trip (0 failures), the summary strings, the parse verdicts.**                                                                                                                                                                                                                                                                                                                      |
| 14.03.01 | A `for 25.5 / manual 25.5`; B `good Ok(25.5) / bad Err("empty input") / explicit Ok(25.5)`; C `drop second / drop first / total 25.5`; D `[7.0, 21.5, -3.0, -3.0] / len 4`; E `vec iter 3 / array 3 / vec iter info 5 / array info 5`; F `entries 7 / failures 1` twice. Ex 3 block sequences; Ex 4 `[1, 2, 3, 3]`; Ex 5 both repairs print `localhost`; Ex 6 two lines; Ex 7 counts 3+2=5.                                                                                                                                                                                                                                                                                                                                                             |
| 14.04.01 | Shell `verbose on / total 25.5 / missing err missing target / empty err no readings / bad err not a number / chain 3`; Program A `[scale] / [offset] / borrowed 15 / owned 15`. Ex 2 `total 25.5 / other err missing target`; Ex 3 the four verdicts and chain lengths; Ex 6 `nan err non-finite reading`; Ex 7 `total 25.5 / stored Some(25.5)`. **Python-verified: 25.5, 15.0.**                                                                                                                                                                                                                                                                                                                                                                      |
| 14.05.01 | A `sum 44`; B `len 0 capacity-kept true / leak is safe leaked`; C `entries 7 / failures 1 / line 8: unknown level`; D `ok Ok(true) / too big Some("requested capacity exceeds the limit")`. Ex 2 `wide 300 / checked None`; Ex 3 the counts; Ex 5 `ok Ok(true) / hostile Some(...)`; Ex 6 `severe 2`. **Python-verified: 44, the fixture counts and distribution.**                                                                                                                                                                                                                                                                                                                                                                                     |
| 14.06.01 | `cargo run` prints `count 3 total 25.5 mean 8.5`; the five doc tests passing; the CI workflow's two jobs. Ex 3 the eight bump decisions; Ex 7 the hand-derived file list. **Python-verified: the summary strings.**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

`Debug` keeps the trailing `.0`; `Display` omits it. `Empty { }`'s double space (12.02.01)
and `Ready(51.0)`/`Ready(21.0)` (11.02.01) are deliberate, not typos. All elapsed-millisecond
figures in Part 11, all target-dependent widths in Parts 12–14, every alignment column in
13.03.01, and the size/align observations at 14.01.01 are labelled observations.

---

## 12. Glossary

`GLOSSARY.md` is extended per page: append-only single-line GFM rows inside a fenced
markdown block (S8-D15 + S10-D16), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` ends at `Panic without unwinding` (13.09.01)
— **Part 13's rows ARE now merged.** Part 14's **95 rows are NOT merged.** Append only
genuinely new Appendix A terms; do not re-emit Part 14 rows blindly.

### Part 14 rows emitted, by page (term names only, for the author's merge)

| Page     | Rows | Terms                                                                                                                                                                                                                                                                                                                                                        |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 14.01.01 | 18   | Cache line; Memory hierarchy; Locality; Spatial locality; Temporal locality; Stride; Working set; Line-touch model; False sharing; AoS vs SoA; Allocation cost; Branch prediction; Branchless form; Inlining; Profile-guided optimization; Flame graph; Hot path; Criterion                                                                                  |
| 14.02.01 | 22   | Property-based test; Generator (proptest); Strategy (proptest); Shrinking; Failure persistence; Oracle (test); Round-trip property; Crash-freedom property; Snapshot test; Inline snapshot; Test double; Fake; Mock; Mocking trade-off; Fuzzing; Coverage-guided fuzzing; Corpus; Fuzz target; Miri in practice; loom; Permutation testing; Preemption bound |
| 14.03.01 | 17   | AST; HIR; THIR; MIR; LLVM IR; Desugaring; Basic block; Terminator; Control-flow graph; Drop elaboration; Region (borrow); Liveness; Loan; Borrow-checker model; Polonius; Monomorphization cost; IR dump                                                                                                                                                     |
| 14.04.01 | 12   | Hexagonal architecture; Port; Adapter; Driving adapter; Driven adapter; Dependency inversion; Composition root; Use case; Error layer; Module boundary; Plugin system (scale); Workspace topology                                                                                                                                                            |
| 14.05.01 | 12   | Safety limits; Logic bug; Side channel; Secret zeroing; Resource exhaustion; Supply-chain attack; Advisory; Constant-time; Input validation; Untrusted boundary; Auditable build; Threat model                                                                                                                                                               |
| 14.06.01 | 14   | Release engineering; MSRV policy; Support window; Publishing; Yank; Crate ownership; Package file; Semver enforcement; Cross-compilation; Target install; Target runner; Reproducible build; Release checklist; Minimum publish age                                                                                                                          |

### Duplicates and near-duplicates to reconcile before appending Appendix A

| Term                                             | Rows                                           | Resolution                                                                                                             |
| ------------------------------------------------ | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Pinned receiver                                  | 11.02.01 and 11.04.01                          | keep one; preserve the later `(full: X)` pointer                                                                       |
| join! (tokio)                                    | 11.01.01 and 11.05.01                          | keep one                                                                                                               |
| select! / select! (tokio)                        | 11.05.01 and 11.07.01                          | keep one, preserving `(full: 11.07)`                                                                                   |
| Ephemeral port                                   | two rows                                       | keep the pointer form                                                                                                  |
| Safe abstraction                                 | 13.01.01 `(full: 13.04.01)` and 13.04.01 plain | keep one; 13.04.01 owns the full treatment                                                                             |
| UnsafeCell                                       | 08.05.01 `(full: 13.04.01)` and 13.04.01       | **update the existing row's definition**, do not append a duplicate                                                    |
| Error layer (14.04) vs Error layering (05.03.01) | near-duplicate                                 | author decides: keep both (layer = one enum; layering = the practice) or merge                                         |
| Package file (14.06) vs Package (05.07.01)       | near-duplicate                                 | distinct (the `.crate` archive vs the Cargo unit); confirm wording                                                     |
| Logic bug (14.05) vs Logic hazard (10.05.01)     | near-duplicate                                 | distinct (a wrong computation vs a coordination bug); confirm wording                                                  |
| Port (14.04) vs the running-example type `Port`  | **name collision, not a row collision**        | the hexagonal port and the validated network-port newtype share a word; note it in the 14.04 row or rename the concept |

### Naming caution for Appendix A

Collisions already in the glossary — **reuse, never redefine**: `IEEE-754 binary32 /
binary64`, `Significand (mantissa)`, `Dyadic rational`, `Machine epsilon`, `ULP`,
`Shortest round-trip display`, `NaN`, `Infinity`, `Signed zero`, `Two's complement`,
`Integer width`, `Overflow`, `usize / isize`, `Unicode scalar value`, `Code point`,
`Surrogate`, `UTF-8 code unit`, `Grapheme cluster`, `Byte literal`, `Character boundary`,
`Contiguous layout`, `Zero-sized type (ZST)` (all Part 02/03); `Alignment`, `Padding`,
`Tail padding`, `Layout`, `Size (of a type)`, `Field offset`, `Layout observation`,
`Pointer metadata`, `Unaligned access` (13.03.01); `Provenance`, `Address (pointer)`,
`Allocation`, `Dereferenceable`, `One-past-the-end`, `Thin pointer` (13.02.01); `Box`,
`Indirection`, `Deref (trait)`, `Drop scope`, `Drop order`, `Drop flag`, `RAII` (Part 08);
`Thread`, `Main thread`, `Interleaving`, `Concurrency`, `Parallelism`, `Worker thread`
(Part 10/11); `Memory model`, `Happens-before`, `Acquire / Release`, `SeqCst`,
`Relaxed ordering`, `fence`, `Lock-free`, `Wait-free` (10.07/13.08); `Cache line`,
`Memory hierarchy`, `Locality`, `Spatial locality`, `Temporal locality`, `Stride`,
`Working set`, `False sharing`, `Branch prediction` (14.01.01); `AST`, `HIR`, `THIR`,
`MIR`, `LLVM IR`, `Desugaring`, `Basic block`, `Control-flow graph`, `IR dump` (14.03.01);
`Monomorphization`, `Instantiation`, `Codegen unit`, `Link-time optimization (LTO)`,
`opt-level` (07.01/09.08); `ABI`, `Calling convention`, `Name mangling`, `Unmangled
export`, `FFI boundary` (13.06.01); `Crate`, `Linker`, `Toolchain`, `Target triple`,
`Shim` (01.02.01); `Package`, `Workspace`, `Library target`, `Binary target`, `Target
(Cargo)` (05.07.01); `no_std`, `core`, `alloc`, `std`, `Freestanding`, `Panic handler`,
`Entry point (freestanding)` (13.09.01); `Host/target split`, `Build script`, `OUT_DIR`
(12.03.01); `Cross-compilation`, `Target install`, `Target runner`, `Reproducible build`
(14.06.01); `Undefined behavior (UB)`, `Memory safety`, `Data race`, `Memory leak`
(01.01.01).

**Appendix A will therefore introduce very few new terms.** Candidates, if genuinely new:
`Machine word`, `Address space`, `Stack frame`, `Frame pointer`, `Heap allocation site`,
`Syscall`, `User/kernel boundary`, `Context switch`, `Translation unit`, `Object file`,
`Symbol table`, `Relocation`, `Static vs dynamic linking`, `Cache hit / miss`,
`Memory-level parallelism`, `Store buffer`, `Out-of-order execution`, `Bit pattern`,
`Hexadecimal literal`, `Endianness`. Most are machine concepts the earlier pages named
without defining; Appendix A owns the definitions. Qualify each and check the collision
list first.

**Rows with a `(full: X)` pointer still open: none.** Every pointer is discharged.

---

## 13. Manifests and assets

### `manifest/source_register.md` — two rows

Schema: `| # | Source | URL | What was used | Page | Attribution wording | Date |`.

| #   | Source                                              | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | --------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists      | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |
| 2   | Tokio crate documentation — TCP echo server example | https://docs.rs/tokio/latest/tokio/               | Program G's read-and-echo shape, restructured into a bounded single-connection loopback exchange. MIT-licensed. Credited in Further reading.                                                                                       | 11.05.01 | "Program G's read-and-echo shape follows the Tokio crate documentation's TCP echo example, restructured into a bounded loopback exchange; that example is MIT-licensed."                                | 2026-12-21 |

**D11-15 still outstanding:** row 2 was emitted in session with a five-column schema. The
row above is the corrected seven-column form. **Author action: append it.**

Parts 09, 10, the rest of 11, all of 12, 13 and **14** added none — reference-only
throughout. **Appendix A recommendation: reference-only again.** It explains machine
behaviour; the Reference, std docs, rustc book and Nomicon are references, not sources to
adapt. Decide at structure time; if any page adapts a permitted source, add a seven-column
row and a visible 📚 attribution note.

### `manifest/asset_manifest.md` — eight pending rows

Schema: `| ID | Type | Page | Purpose | Suggested path | Status |`.

| ID         | Type             | Page     | Purpose                                                                                                                            | Suggested path                               | Status  |
| ---------- | ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------- |
| BUGS-001   | Animated diagram | 03.01.01 | (Part 03 request)                                                                                                                  | (Part 03 request)                            | Pending |
| MOVES-001  | Animated diagram | 03.03.01 | (Part 03 request)                                                                                                                  | (Part 03 request)                            | Pending |
| BORROW-001 | Animated diagram | 03.05.01 | (Part 03 request)                                                                                                                  | (Part 03 request)                            | Pending |
| VEC-001    | Animated diagram | 06.01.01 | Vec growth and relocation                                                                                                          | public/img/part-06/vec-001-growth.svg        | Pending |
| RC-001     | Animated diagram | 08.04.01 | Reference counts and cycle                                                                                                         | public/img/part-08/rc-001-refcounts.svg      | Pending |
| LIST-001   | Animated diagram | 08.07.01 | List push/pop                                                                                                                      | public/img/part-08/list-001-push-pop.svg     | Pending |
| THREAD-001 | Animated diagram | 10.01.01 | Spawn/join timeline                                                                                                                | public/img/part-10/thread-001-spawn-join.svg | Pending |
| PIN-001    | Animated diagram | 11.04.01 | Move hazard: a self-referential future's internal reference valid before a byte-for-byte move and stale after; Pin blocks the move | public/img/part-11/pin-001-move-hazard.svg   | Pending |

Parts 04, 05, 07, 09, 12, 13 and 14 added none. **Appendix A plans 5 visuals** — decide the
split at structure time (SA-D12). Never create or claim to create image files.

---

## 14. Known defects awaiting author decision

### Carried (unchanged)

| ID        | Page                                       | Issue                                                                                                                               | Suggested fix                                                                                                                                                |
| --------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D4-01…05  | Part 04                                    | see the Part 04 review notes                                                                                                        | author decides                                                                                                                                               |
| D5-01     | 05.06.01 §6                                | stray non-English word in the "I can mark an enum variant private" warning                                                          | delete it; English-only violation. Reported eight times                                                                                                      |
| D5-02     | 05.04.01, 05.09.01                         | `transition` restated, not quoted                                                                                                   | reconcile against 04.06.01                                                                                                                                   |
| D5-04     | 05.03.01 scope                             | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                                                       | log the scope note in `BASELINE-v1.0.md`                                                                                                                     |
| D5-05     | 05.01.01                                   | four crate files emitted then withdrawn                                                                                             | confirm deleted from the repo                                                                                                                                |
| D5-06     | Parts 05/07/08/09/10/11/12/13/**14** roots | folder names may have been shortened                                                                                                | confirm root `_meta.json` matches each part folder                                                                                                           |
| D5-08     | 05.09.01                                   | `Item::line` / `Store::report` renderings stated explicitly                                                                         | reconcile with the author's P2                                                                                                                               |
| D6-01     | 06.03.02 §3                                | `BTreeSet` example printed twice                                                                                                    | delete the first block and the sentence                                                                                                                      |
| D6-02     | 06.07.01 exercises                         | solutions extend the lesson's project                                                                                               | confirm this reading of S5-D8                                                                                                                                |
| D6-03     | 05.08.01 Ex 6 vs 06.06.01                  | "debug panics on unsorted" vs documented "unspecified and meaningless"                                                              | reconcile                                                                                                                                                    |
| D7-01     | 07.08.01 Ex 7                              | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                                                   | make `Audited` a supertrait, or drop the marker                                                                                                              |
| D7-02     | 07.05.01 Ex 2                              | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                                                                | correct the block or switch to `{}`                                                                                                                          |
| D7-03     | 07.01.01 Ex 2                              | task states the `{}`-unwrapped form; solution prints `{:?}`                                                                         | pick one                                                                                                                                                     |
| D7-04     | 07.04.01 Ex 4 part 3                       | sample data does not separate the two field orders                                                                                  | use a data set that does                                                                                                                                     |
| D7-05     | 07.02.01, 07.06.01, 07.01.01, 07.05.01     | types defined self-contained                                                                                                        | reconcile against the repo                                                                                                                                   |
| D7-06     | 07.11.01 doc test                          | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                                                   | confirm or revisit                                                                                                                                           |
| D7-07     | 07.01.01, 07.02.01                         | isolated `## Worked examples` section                                                                                               | author removed these personally; do not re-emit                                                                                                              |
| D8-01     | 08.01.01 Ex 3                              | `println!` hardcodes the answer                                                                                                     | compute the sum from the returned box                                                                                                                        |
| D8-02     | 08.01.01 Ex 6 note 3                       | muddled self-correcting sentence about `Box::leak`                                                                                  | rewrite                                                                                                                                                      |
| D8-03     | 08.07.01 Further reading                   | mandated opener literally untrue on an adapted page                                                                                 | author confirms wording or supplies a rule                                                                                                                   |
| D8-04     | 08.07.01 Ex 7 note 2                       | awkward tail-pointer phrasing                                                                                                       | trim                                                                                                                                                         |
| D8-05     | 08.07.02 §7                                | `assert_eq!(g.neighbors(0).len(), 0)` on an empty `Graph` panics — the test as written fails                                        | delete those lines or build a node first. **Outright error; fix before shipping**                                                                            |
| D8-06     | 08.07.02                                   | `Handle<T>` marker parameter is the value type                                                                                      | reconcile with 07.09.01                                                                                                                                      |
| D9-01     | ch-01-api-design/_meta.json                | still `type: "file"` for the page folder                                                                                            | apply S9-D16. **Author action**                                                                                                                              |
| D9-03     | 09.09.01 §4                                | capstone owns entry fields as `String`, not `Cow`                                                                                   | author confirms                                                                                                                                              |
| D9-04     | 09.09.01 §9                                | CI action versions unverified; deny gate named but not enabled                                                                      | **RESOLVED at 14.06.01** — the CI guide's shape (`actions/checkout@v6`, `rustup update/default`) fetched and used. Back-port to 09.09.01 if the author wants |
| D9-05     | 09.02.01 Further reading                   | deep chapter URLs omitted as unverified                                                                                             | add once verified                                                                                                                                            |
| D9-06     | 09.04.01 §6                                | whether an `Option` field tolerates absence without `#[serde(default)]` deliberately not asserted                                   | verify and state, or keep the house form                                                                                                                     |
| D9-07     | 09.07.01                                   | clap MSRV discrepancy: metadata 1.85 vs docs prose 1.74                                                                             | page asserts neither; resolve at UPDATE REFERENCES                                                                                                           |
| D9-08     | 09.03/09.05/09.07/09.08                    | illustrative timing/formatting values, flagged in-page                                                                              | verify by running                                                                                                                                            |
| D10-01    | 10.04–10.08 notes                          | notes said "today 2026-12-20"; session date was 2026-12-19                                                                          | notes only; corrected                                                                                                                                        |
| D10-02    | 10.01.01 note                              | glossary rows in wrapped form                                                                                                       | corrected; now S10-D16                                                                                                                                       |
| D10-03    | 10.08.01 blocks                            | code blocks without path labels                                                                                                     | corrected; now S10-D17                                                                                                                                       |
| D10-04    | 10.05.01, 10.08.01 notes                   | a second command reminder in spirit                                                                                                 | trimmed; fixed pre-emptively in Parts 11–14                                                                                                                  |
| D10-05    | 10.02.01, 10.03.01, 10.07.01               | 13–14 numbered H2 sections                                                                                                          | author confirms or merges; recurred at 12.02.02 (D12-06) and 13.09.01 (D13-03). **Not repeated in Part 14**                                                  |
| D10-06    | 10.02.02 §4                                | "code-to-read" label implies a hang that cannot occur                                                                               | reword to "may print a wrong value"                                                                                                                          |
| D10-07    | 10.06.01                                   | rayon method-level APIs used without re-verification                                                                                | V10-07                                                                                                                                                       |
| D10-08    | 10.08.01                                   | `Entry.line` added; fixture timestamps invented                                                                                     | reconcile against C1                                                                                                                                         |
| D10-10    | 10.02.01 §9, 10.07.01 §9                   | `clear_poison` stability and `RwLock` guard bounds unasserted                                                                       | verify or keep as reading shapes                                                                                                                             |
| D11-05    | Part 11 folder name                        | the author may shorten it                                                                                                           | confirm against the root `_meta.json`                                                                                                                        |
| D11-06    | 11.03.01 exercises                         | nine exercises; the index fixes eight                                                                                               | delete Exercise 4 and renumber. **Fix before shipping**                                                                                                      |
| D11-07    | 11.03.01 Ex 9                              | the `Runtime::run` loop has a shutdown gap — may hang                                                                               | rewrite `run` to break on an explicit live-task count. **Fix before shipping**                                                                               |
| D11-08    | 11.04.01 §3                                | a broken Program B printed followed by a corrected one                                                                              | delete the first block and its two paragraphs. **Fix before shipping**                                                                                       |
| D11-09    | 11.04.01 Ex 8                              | stray backtick instead of `**`; "oblege" misspelling                                                                                | fix both                                                                                                                                                     |
| D11-10    | 11.05.01 Program F                         | the first printed line restates inertness rather than demonstrating the timer panic                                                 | replace once verified                                                                                                                                        |
| D11-11    | 11.05.01                                   | `select!` and `timeout` named, not demonstrated                                                                                     | acknowledge or re-emit §5/§6 after UPDATE REFERENCES                                                                                                         |
| D11-12    | 11.06.01 §10                               | third misconception opens `::warning` (two colons)                                                                                  | add the third colon. **Fix before shipping**                                                                                                                 |
| D11-13    | 11.07.01                                   | `timeout`'s return/error type and `select!'s` full syntax unverified                                                                | V11-07                                                                                                                                                       |
| D11-14    | 11.09.01                                   | fixture timestamps are teaching values; the core re-declares the C1/C2 contract                                                     | reconcile                                                                                                                                                    |
| D11-15    | manifest/source_register.md                | the Tokio row emitted with a five-column schema                                                                                     | append the corrected seven-column row (§13)                                                                                                                  |
| D11-17    | 11.01–11.07 exercises                      | blocks annotated "Exercise N solution"                                                                                              | superseded by S11-D20                                                                                                                                        |
| D12-01    | Book ch20-05 vs verified syn               | the Book pins syn 2; current major is 3                                                                                             | pages assert syn 3. Note only                                                                                                                                |
| D12-04    | 12.01.01, 12.01.02                         | the file path placed inside the fenced content box                                                                                  | strip that first line from all four blocks. **Fix before shipping**                                                                                          |
| D12-05    | 12.01.02 exercises                         | first emission truncated; re-emitted complete                                                                                       | confirm the repo holds the complete version. **Fix before shipping**                                                                                         |
| D12-06    | 12.02.02 lesson                            | 13 numbered H2 sections                                                                                                             | merge §5 into §4, or author accepts                                                                                                                          |
| D12-07    | 12.02.01                                   | `Reading`/`Summary`/`Filter` defined self-contained                                                                                 | reconcile                                                                                                                                                    |
| D12-08    | 12.03.01                                   | fixture timestamps are teaching values                                                                                              | reconcile                                                                                                                                                    |
| D12-09    | 12.02.02 §8                                | the exact-text `to_string()` assertion is an observation                                                                            | verify or replace with the count assertion                                                                                                                   |
| D12-10/13 | 12.02.01, 12.02.02                         | syn field names used without re-verification; the crate front pages never fetched                                                   | V12-03, V12-04, V12-07                                                                                                                                       |
| D12-11    | 12.02.01 Ex 4                              | `Empty { }` double space                                                                                                            | confirm by running                                                                                                                                           |
| D12-12    | 12.04.01                                   | `<[T]>::len` avoided in const bodies; `Result::unwrap` not const-stable                                                             | confirm both                                                                                                                                                 |
| D12-14    | GLOSSARY                                   | four duplicate Part 11 term names                                                                                                   | keep one row per duplicate                                                                                                                                   |
| D13-01    | 13.01.01 Program G                         | the `ZeroIsValid` doc comment lists `bool` and `char` as types that must not implement it; both **do** have valid all-zero patterns | trim `bool` and `char`. **Outright factual error; fix before shipping**                                                                                      |
| D13-02    | 13.06.01 Ex 4 part 3                       | a self-answered rhetorical stumble ("…already a multiple of 4? No —")                                                               | replace with the plain statement. **Fix before shipping**                                                                                                    |
| D13-03    | 13.09.01 lesson                            | 13 numbered H2 sections                                                                                                             | merge §9 into §8, or author accepts                                                                                                                          |
| D13-04    | 13.09.01 lesson                            | a Mermaid flowchart although the index plans Vis = 0                                                                                | author keeps or removes. Note only                                                                                                                           |
| D13-05    | STRUCTURE:13, 13.01, 13.02 notes           | notes said "today is 2026-12-23"; the session date was 2026-12-24                                                                   | notes only                                                                                                                                                   |
| D13-06    | 13.03, 13.04, 13.05.02–13.09               | written without browsing                                                                                                            | V13-03…V13-10                                                                                                                                                |
| D13-07    | Part 13                                    | types defined self-contained                                                                                                        | reconcile                                                                                                                                                    |
| D13-08    | 13.09.01 §6                                | the shell does not re-derive the full 12-line report layout                                                                         | author confirms or supplies the exact layout                                                                                                                 |
| D13-09    | 13.09.01 Ex 8                              | `render` discards overflow with `let _ = write!`                                                                                    | author may prefer the `Result` form                                                                                                                          |
| D13-10    | Part 13 Further reading                    | deep URLs never fetched are named, not linked                                                                                       | add once verified                                                                                                                                            |
| D13-11    | GLOSSARY                                   | Part 13's 179 rows were unmerged                                                                                                    | **RESOLVED — merged**                                                                                                                                        |
| D13-12    | 13.08.01 Program F                         | the Treiber stack runs single-threaded with a marker                                                                                | deliberate scope; author confirms                                                                                                                            |

### New from Part 14

| ID     | Page                           | Issue                                                                                                                                                                                                     | Suggested fix                                                                                                                                                                                                                                        |
| ------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D14-01 | 14.01.01 Criterion exhibit     | the structure record said a two-file exhibit; four files were printed (manifest, toolchain pin, `src/lib.rs`, bench) because a Cargo package needs a library target and the house form pins the toolchain | author trims or accepts. Note only                                                                                                                                                                                                                   |
| D14-02 | GLOSSARY `bool` row (02.02.02) | the row says "no arithmetic, no integer conversion by `as`". **`true as u8` is legal Rust and equals 1**; it is integer→`bool` that is rejected. The row is factually wrong as written                    | reword to "no arithmetic; `bool` converts to an integer by `as`, but no integer converts to `bool`". 14.01.01 deliberately used a select form rather than `bool as u32` to avoid relying on the row. **Outright factual error; fix before shipping** |
| D14-03 | 14.02.01 snapshots             | only single-line inline snapshots written; the multi-line raw-string form was not verified this session                                                                                                   | verify the `@r###"…"###` form and optionally upgrade the report snapshot                                                                                                                                                                             |
| D14-04 | 14.03.01                       | written **without browsing**; the dev-guide pages never fetched; IR-dump flags' exact values and stability unasserted                                                                                     | V14-03. Re-verify before shipping                                                                                                                                                                                                                    |
| D14-05 | 14.06.01 §5                    | the rustup override precedence (env `RUSTUP_TOOLCHAIN` beats `rust-toolchain.toml`) stated from carried behaviour, not re-fetched                                                                         | V14-06. Verify against the rustup docs                                                                                                                                                                                                               |
| D14-06 | 14.06.01 Ex 7                  | the `cargo package --list` output is hand-derived and flagged in-page                                                                                                                                     | verify by running                                                                                                                                                                                                                                    |
| D14-07 | Part 14                        | `t-demo`, `a-scale`, `r-demo`, `p-bench`, `ParseError`, the `Fetch` port and `summary` defined self-contained                                                                                             | reconcile against the repo (extends D7-05/D13-07)                                                                                                                                                                                                    |
| D14-08 | GLOSSARY                       | Part 14's **95 rows** unmerged; four near-duplicate names plus the `Port` name collision (§12)                                                                                                            | author merges as single-line rows                                                                                                                                                                                                                    |
| D14-09 | 14.05.01 `deny.toml`           | labelled a reference sketch; the field names were not verified against the current cargo-deny schema                                                                                                      | verify or keep the sketch label                                                                                                                                                                                                                      |
| D14-10 | 14.01.01 §7                    | `select_sum` is named for the source form, not a codegen claim; the glossary's "Branchless form" row matches                                                                                              | note only                                                                                                                                                                                                                                            |

**Outright errors to fix before those Parts ship:** D8-05, D7-01, D7-02, D5-01, D6-01,
D11-06, D11-07, D11-08, D11-12, D12-04, D12-05, D13-01, D13-02, **D14-02**, plus the
navigation fix D9-01.

---

## 15. Appendix A plan

**Appendix A — How Computers Run Rust** [optional background]. 5 provisional pages,
20 planned exercises, 5 planned visuals. **PROVISIONAL — re-split and re-approve before
writing.** Progress after this Appendix: 128 of 160 (Part 15's 32 remain deferred).

Rows verbatim from `page_index.md`:

| ID      | Title                           | Scope                                                    | Tier | Ex  | Vis                 |
| ------- | ------------------------------- | -------------------------------------------------------- | ---- | --- | ------------------- |
| A.01.01 | Data Representation             | Binary/hex; two's complement; IEEE-754 overview; UTF-8   | C    | 4   | 1 (bit layouts)     |
| A.02.01 | Memory and Addresses            | Addresses; alignment; stack frames; heap                 | C    | 4   | 1 (address space)   |
| A.03.01 | Processes, Threads, OS Boundary | Syscalls; scheduling; what the OS provides               | C    | 4   | 1 (OS boundary)     |
| A.04.01 | Compilation and Linking         | Translation units; object files; linkers                 | C    | 4   | 1 (link pipeline)   |
| A.05.01 | CPU and Memory Behavior         | Caches; reordering; relevance to atomics and performance | C    | 4   | 1 (cache hierarchy) |

Exercise sum 4×5 = **20**. Visual sum **5**. **Tier: every page Core** — not Advanced.
This is the first tier change since Part 13; do not carry Part 14's Advanced default.

**The appendix's job.** It is _optional background_, not a fifteenth Part. Every section
anchors backward to a page the reader has already read and explains the machine fact
underneath it. It never re-teaches Rust and never introduces a Rust feature. The voice is
"here is the machine under the Rust you already know", not "here is how computers work".

**Proposed slugs** (derive at structure time from the approved titles, never invent). The
index proposes `appendix-a/ch-aNN-slug/a-NN-01-slug`. Recommended house-consistent form:
part `appendix-a-how-computers-run-rust`; chapters `ch-01-data-representation`,
`ch-02-memory-and-addresses`, `ch-03-processes-threads-os`, `ch-04-compilation-and-linking`,
`ch-05-cpu-and-memory-behavior`; pages `a-01-01-data-representation`,
`a-02-01-memory-and-addresses`, `a-03-01-processes-threads-and-the-os-boundary`,
`a-04-01-compilation-and-linking`, `a-05-01-cpu-and-memory-behavior`. Display labels
`1 · Data Representation` … `5 · CPU and Memory Behavior`; part label
`Appendix A · How Computers Run Rust`. **Confirm at structure time (SA-D1).**

### Open tensions — resolve as SA-D1 … SA-D16 in `planning/structure-appendix.md`

**SA-D1 — folder and slug scheme.** The index proposes `ch-aNN-slug`; the house form is
`ch-NN-slug`. Recommend the house-consistent variant above. **Flag for author confirmation.**

**SA-D2 — the navbar `activeMatch` problem.** `_nav.json` uses `"^/part-"`, which does not
match an `appendix-a-…` route, so the "Book" item will not stay highlighted on appendix
pages. Options: (1) accept the unhighlighted tab; (2) the author approves a one-time
`activeMatch` change to `"^/(part-|appendix-)"` — a deliberate deviation from "_nav.json is
correct, do not touch"; (3) name the part folder so it matches. **Flag; the author decides.**

**SA-D3 — tier and exercise counts.** Core tier, **4 exercises per page**, 20 total. The
index's core-chapter target of 8–15 does not apply — the appendix rows fix 4. Recommend a
four-rung ladder per page: comprehension → calculation/prediction → code reading or
diagnosis → integrated/open-ended. **Flag for confirmation.**

**SA-D4 — crate policy.** Snippet-based continues. Recommend **all five pages single-file**,
std-only, no crates, no multi-file topics. Each page carries one to three small complete
programs plus tables and traces.

**SA-D5 — command allowance.** One plain `cargo run` per page. **No `cargo test` page** —
four exercises do not need one. `objdump`, `nm`, `readelf`, `RUSTFLAGS`, `--emit`,
`cargo rustc`, `rustc --print`, `-Zunpretty` belong in reference tables, never as steps.

**SA-D6 — the measurement rule, with full force.** S14-D4 carries: no timing number ever
asserted; no cache-miss count, instruction count or allocation count as a contract.
**Cache-line size, page size, core count and stack size are target-dependent and never
hardcoded.** S13-D17 carries: **never assert an address.** A.02 may _print_ an address as a
labelled observation; it may never assert its value.

**SA-D7 — A.01.01 depth.** Binary and hexadecimal literals; two's complement and the width
tables; the IEEE-754 binary32/binary64 field layout (sign, exponent, significand) and why
dyadic rationals are exact; UTF-8's one-to-four-byte encoding and the `"héllo"` datum's
bytes. Exact numbers here are **guaranteed by the standards and the types**, not
observations — say which is which. Anchor to 02.02.01, 02.02.02, 03.07.01, 06.02.01.

**SA-D8 — A.02.01 depth.** What an address is; the address space as a map, not a number;
alignment as a power of two and size as a multiple of it; stack frames and what a call
pushes; the heap as allocator-managed region. Anchor to 03.02.01, 08.01.01, 13.03.01,
11.04.01. Never assert an address or a frame size.

**SA-D9 — A.03.01 depth.** Process versus thread; the user/kernel boundary and what a
syscall costs conceptually; scheduling and preemption; what the OS provides that `std`
assumes and `core` does not. Anchor to 10.01.01, 11.01.01, 09.05.01, 13.09.01. No syscall
transcript, no timing.

**SA-D10 — A.04.01 depth.** Translation units and crates; object files and symbol tables;
what the linker resolves and what it does not check; static versus dynamic linking;
where monomorphized code and LTO fit. Anchor to 01.02.01, 05.07.01, 13.06.01, 14.03.01.
No fabricated `nm`/`objdump` transcript.

**SA-D11 — A.05.01 depth.** The cache hierarchy and line transfer; hits, misses and
prefetch as concepts; out-of-order execution and store buffers; why the memory model
exists and why `SeqCst` costs what it costs. Anchor to 14.01.01, 13.08.01, 10.07.01.
Every performance statement a relationship, never a number.

**SA-D12 — visuals.** Five planned, one per page. Recommend **three Mermaid flowcharts**
(A.02 address space, A.03 OS boundary, A.04 link pipeline) plus **two tables** (A.01 bit
layouts, A.05 cache hierarchy). **No new asset requests**; the eight pending rows stand.
**Flag for confirmation.**

**SA-D13 — backward-reference discipline.** Appendix A may link Parts 01–14 pages, which
exist. It must **not** link Part 15 pages. Part 15 topics are named in prose as "the
specialization tracks, to be written". The XPrereq "references all Parts" is read as
Parts 01–14.

**SA-D14 — frontmatter prerequisites.** Recommend A.01.01's `Prerequisites` names
14.06.01 (the last written page) with the lead stating the appendix assumes the whole
core; later appendix pages name the preceding appendix page. Confirm at structure time.

**SA-D15 — writing-time verification → VA.** Verify before citing: current stable; the
Reference's type-layout and numeric-representation pages (**never fetched — fetch them
now, they are A.01/A.02's primary sources**); std `mem::size_of`/`align_of` pages
(**never fetched**); the std primitive integer/float pages; the Nomicon's
representation/ABI chapters; the rustc book's codegen and linking material; the Reference's
`runtime.html` and `inline-assembly.html` (**named only, never fetched**). If browsing is
unavailable, say so and mark every one a spot-check.

**SA-D16 — what stays closed.** All of Part 15's surface: WebAssembly, embedded, boot and
bare metal, networking, storage engines, language implementation, graphics, web backends.
Appendix A explains the machine, not the specialization. Inline assembly stays named only.
Unstable and excluded: the carried FCP list, Polonius Alpha, `generic_const_exprs`,
`adt_const_params`, `const_trait_impl`, `doc_cfg`, `proc_macro_value`, `offset_of_slice`,
`more_qualified_paths`, `derive(CoercePointee)`, `asm`/`naked_asm` in practice, the unstable
`alloc` and pointer surfaces.

### Still closed during Appendix A (owners)

Networking fundamentals [15.04.01] · TCP/UDP in Rust [15.04.02] · protocols and framing
[15.04.03] · distributed patterns [15.04.04] · HTTP and axum [15.08.01] · extractors and
middleware [15.08.02] · database access [15.08.03] · service capstone [15.08.04] ·
WebAssembly [15.01] · embedded [15.02] · boot and bare metal [15.03] · storage engines
[15.05] · language implementation [15.06] · graphics and games [15.07]. **All deferred
with Part 15.**

---

## 16. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block (S12-D19). Four-backtick fence around MDX containing
code. Every code block gets its path or label on the line above it (S10-D17), with a
Program/Example name or number in lesson files (S11-D19) and the path alone in exercise
files (S11-D20).

Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, single-line rows), next page ID.
State rows — error-string registry, V-tables, defects — are withheld per S12-D20 and
collected into the next `PROJECT-STATE-NN.md` at session end. Then stop and wait for review.

Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead → "Learning objectives.
After this page and its exercises you can:" (numbered) → `:::note What you will run` →
10–12 numbered H2 topic sections carrying their own programs → engineering notes → common
misconceptions (`:::warning`, false belief as the title) → summary with `### Self-check`
(6 questions, each with its own `:::details Solution`) → `## N. 📚 Further reading`
(mandated opener, about five official links).

**Exercises:** heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution` (reasoning →
code → numbered notes), closing `## Done? Check yourself` GFM task list.

---

## 17. Next actions

1. Author reviews Part 14 (6 pages) and decides D14-01 … D14-10.
2. Author fixes the outright errors before shipping, including the new **D14-02** (the
   glossary's `bool` row) and the carried D13-01, D13-02, D12-04, D12-05, D11-06, D11-07,
   D11-08, D11-12, D8-05, D7-01, D7-02, D5-01, D6-01, plus the navigation fix D9-01.
3. Author merges Part 14's **95 glossary rows** (§12) as single-line rows and resolves the
   near-duplicates and the `Port` name collision.
4. Author appends the corrected source-register row (§13, D11-15).
5. Author confirms the Part 14 folder name against the root `_meta.json` (D5-06 class).
6. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
7. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24 and had not been
   announced as of the last live check that day. If it has shipped, run `UPDATE REFERENCES`,
   record the new pin here, and re-check the V11–V14 tables before writing.
8. **`STRUCTURE: APPENDIX`** — the appendix skeleton, chapter metas (`[]`), the one-time
   root entry as an append-only snippet, and `planning/structure-appendix.md` resolving
   SA-D1 … SA-D16. Flag SA-D1, SA-D2, SA-D3 and SA-D12 for explicit author confirmation.
9. **`WRITE NEXT PAGE` → A.01.01 Data Representation** (4 exercises, Vis = 1, tier **Core**).
10. When Part 15 is eventually written, re-visit Appendix A to convert its plain-text
    Part-15 references into links, and re-approve the Part 15 split.
