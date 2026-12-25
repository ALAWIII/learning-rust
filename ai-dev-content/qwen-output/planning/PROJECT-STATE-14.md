PROJECT-STATE-14 — The Complete Rust Textbook
Supersedes `PROJECT-STATE-13.md`. Self-contained: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.
Status date: 2026-12-24 (close of Part 13).
Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

## 1. Precedence

An explicit author instruction in session overrides every written file.
The author's repo version of any page is always authoritative. The author edits every page.
This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
(IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.
`writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
naming, crate policy, section list, numbering, solution placement, meta emission).
`STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.

Author corrections in force: S7-D13 (no isolated "Worked examples" section), S6-D10 (sparse
cross-references), S8-D15 (copyable glossary/manifest rows), S9-D15 (MDX escaping), S9-D16
(chapter meta `dir` shape), S10-D16 (single-line GFM rows), S10-D17 (path labels), S11-D19
(name/number every example), S11-D20 (exercise blocks: path only), S12-D19 (path label
OUTSIDE the fence), S12-D20 (state rows withheld until session end).

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**.

Last live verification 2026-12-24, before 13.05.01: the release-blog index's newest
announcement was **1.100.1 (2026-11-27)** — so 1.101.0 had **not** shipped at that moment,
despite being due that day. releases.rs (snapshot generated 2026-12-23 09:49:33) reported
Stable 1.100.1, Beta 1.101.0 due 2026-12-24 ("1 day left"), Nightly 1.102.0 due 2027-02-04.
No `UPDATE REFERENCES` was run in Part 13.

**Re-verify before writing anything.** 1.101.0 was due on the last session's date and may
have shipped since. If it or later shipped, run `UPDATE REFERENCES`, record the new pin
here, and re-check every version-sensitive claim touching `unsafe`, raw pointers, layout
and `repr`, `MaybeUninit`, the `Allocator` API, atomics, FFI and `no_std` — plus the whole
V11, V12 and V13 tables. If browsing is unavailable, say so and state the assumption.

Browsing availability in Part 13 (erratic — assume nothing):

| Step                | Browsing        |
| ------------------- | --------------- |
| STRUCTURE: 13       | live            |
| 13.01.01            | live            |
| 13.02.01            | live            |
| 13.03.01            | absent          |
| 13.04.01            | absent          |
| 13.05.01            | live (returned) |
| 13.05.02 – 13.09.01 | absent          |

When absent, `web_extractor`, `web_search` and `code_interpreter` each returned
"does not exist". Pages written without browsing state the assumption in their review
notes and assert no verbatim signature they could not re-verify.

No toolchain in the sandbox. Last checked 2026-12-23: `rustc`, `cargo`, `rustup`, `rustfmt`,
`clippy-driver`, `cargo-expand`, `node`, `pnpm` all absent; `cc`/`gcc` present but useless
without Rust. **Nothing in Parts 03–13 has ever been compiled.**

### 3.1 Facts verified by actual fetch — do not re-litigate

Carried from Parts 01–11 (condensed):

| #   | Fact                                                                                                                                                                                                                                                                                                                         | Source                                                           |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                  | releases.rs; blog release index                                  |
| 2   | Never type `!` stabilized 1.100.0 in general type position; `Infallible` is an alias of `!`; never-type fallback is `!` on all editions                                                                                                                                                                                      | releases.rs/docs/1.100.0/                                        |
| 3   | Custom allocators stabilized 1.100.0: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`                                                                                                                                                             | 1.100.0 changelog                                                |
| 4   | Also new 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, `mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`                                                                                                                                   | 1.100.0 changelog                                                |
| 5   | 1.100.0 compatibility: next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                      | 1.100.0 changelog                                                |
| 6   | Current term is `dyn compatibility`; trait-object page is `types/trait-object.html` (singular)                                                                                                                                                                                                                               | Reference                                                        |
| 7   | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable since 1.82; `impl_trait_overcaptures` lint                                                                                                                                                                                               | Edition Guide RPIT page                                          |
| 8   | `pub struct Vec<T, A = Global> where A: Allocator`; `Vec` of ZSTs never allocates, capacity `usize::MAX`                                                                                                                                                                                                                     | std Vec page                                                     |
| 9   | Const params: integers, `char`, `bool`; lifetimes first, then type/const intermixed                                                                                                                                                                                                                                          | Reference items/generics.html                                    |
| 10  | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context); item types `file`, `dir`, `divider`, `section-header`, `dir-section-header`, `custom-link`, bare string                                                                                            | Rspress auto-nav-sidebar                                         |
| 11  | Reference Destructors: two-phase; locals reverse declaration; struct/active-variant fields declaration order; tuple/array/owned-slice first-to-last; closure captures unspecified; params drop last, reverse order; `mem::forget` safe; non-unwinding exit skips destructors; **types may not rely on `Drop` for soundness** | Reference destructors.html                                       |
| 12  | Trait objects are DSTs behind a pointer; fat pointer = data + vtable; vtable per type                                                                                                                                                                                                                                        | Reference types/trait-object.html                                |
| 13  | `Error::source` is `fn source(&self) -> Option<&(dyn Error + 'static)>`; `description` deprecated 1.42, `cause` 1.33; `provide`/`sources` nightly; `impl Error for !` and for `AllocError` landed 1.100.0                                                                                                                    | std Error page                                                   |
| 14  | `Box<dyn Error>` blanket `From<E: Error + 'a>` plus `From<&str>`, `From<String>`, `From<Cow<str>>`; `Send + Sync` variants exist                                                                                                                                                                                             | std Error page                                                   |
| 15  | Book 15.1 E0072 "recursive type has infinite size"; Book 9.2 `main` may return `Result<(), Box<dyn Error>>`                                                                                                                                                                                                                  | Book ch15-01, ch09-02                                            |
| 16  | API Guidelines checklist IDs; C-CONV / C-COMMON-TRAITS / C-CONV-TRAITS / C-GOOD-ERR / C-SEND-SYNC / C-RW-VALUE rules                                                                                                                                                                                                         | api-guidelines                                                   |
| 17  | Cargo SemVer catalog; sealed-trait pattern; `non_exhaustive` breaking-change rule                                                                                                                                                                                                                                            | cargo/reference/semver.html; api-guidelines/future-proofing.html |
| 18  | `cargo bench`: `#[bench]` nightly-only; Criterion named; `harness = false` disables libtest; bench profile optimizes and disables debug info                                                                                                                                                                                 | cargo/commands/cargo-bench.html                                  |
| 19  | `cargo-audit`, `cargo-deny`, `cargo-auditable` exist; audit reads `Cargo.lock` against RustSec                                                                                                                                                                                                                               | rustsec.org; cargo-deny book                                     |
| 20  | `chrono` deprecated and unmaintained per its own docs; recommends `jiff` or `time`; advisory RUSTSEC-2026-0543                                                                                                                                                                                                               | docs.rs/chrono/latest                                            |
| 21  | std `thread`: native 1:1; main thread's return shuts the process down; default stack currently 2 MiB on Tier-1 (observation); `spawn` needs `FnOnce() -> T + Send + 'static`; `Builder::spawn` returns `io::Result`; `JoinHandle` non-`Clone`, `join` carries happens-before; dropping detaches                              | std thread pages                                                 |
| 22  | `io::stdout()` is a shared global buffer behind a mutex, line-buffered on a terminal                                                                                                                                                                                                                                         | std io::stdout page                                              |
| 23  | rayon 1.12.0 / MSRV 1.80; crossbeam 0.8.5 / MSRV 1.61 (`scope`, `Parker`, `WaitGroup`, `Backoff`, `CachePadded`, `AtomicCell`, epoch)                                                                                                                                                                                        | docs.rs crate pages                                              |
| 24  | Tokio 1.55.0 / MSRV 1.85 / MIT; feature list; three flavours; `join!`/`try_join!`/`select!` semantics; `sleep` ms granularity; `read` count/zero, `write_all` loops; port zero + `local_addr`                                                                                                                                | docs.rs/tokio/latest                                             |
| 25  | `Future::poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>`; futures inert; never poll after `Ready` (unspecified, never UB); `poll` must not block                                                                                                                                                     | std Future page                                                  |
| 26  | `Wake`: `fn wake(self: Arc<Self>)`, provided `wake_by_ref`; `Waker: From<Arc<W>>` where `W: Wake + Send + Sync + 'static`, no allocation or atomics; `Wake` not dyn compatible                                                                                                                                               | std Wake page                                                    |
| 27  | `Waker`: `Clone + Send + Sync`; each wake followed by ≥1 poll and happens-before it; wakeups may coalesce; `Waker::noop()` stable 1.85; `new`/`from_raw` unsafe; `from_fn_ptr` nightly                                                                                                                                       | std Waker page                                                   |
| 28  | `std::pin`: pinning is a **library contract**, no codegen change; `Unpin` consulted on the pointee; `PhantomPinned` opts out; drop guarantee; structural pinning's four obligations; `Pin<Box<T>>` and `Pin<&mut T>` always themselves `Unpin`; `repr(packed)` incompatible with pinning                                     | std pin module                                                   |
| 29  | AFIT + RPITIT stable 1.75.0; async closures + `AsyncFn*` in prelude stable 1.85.0; `gen` blocks/`gen fn` unstable                                                                                                                                                                                                            | releases.rs 1.75.0 / 1.85.0; unstable book                       |
| 30  | Reference async blocks: anonymous state machine, **data format unspecified**; `?`/`return` affect the future's output; `break`/`continue` cannot escape (E0267)                                                                                                                                                              | reference/expressions/block-expr.html                            |

Part 12 research (condensed; all fetched live 2026-12-22):

| #     | Fact                                                                                                                                                                                                                                                                                                                                                                            | Source                                                            |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 51–52 | `macro_rules!` grammar and delimiters; rules tried in written order, first match transcribed, **no backtracking**, **no lookahead**                                                                                                                                                                                                                                             | reference/macros-by-example.html                                  |
| 53–54 | Fifteen fragment specifiers; `ident` excludes `_`, raw identifiers, `$crate`; `vis` may match empty; edition-2024 `expr` also matches bare `_` and a const block; `expr_2021` narrower, stable in all editions since 1.83                                                                                                                                                       | reference/macros-by-example.html; releases.rs 1.83.0              |
| 55–57 | Repetition `*`/`+`/`?`, separator rules, transcriber nesting/kind must match, equal counts per layer; fixed follow sets per specifier; forwarded fragments become **opaque ASTs** except `ident`/`lifetime`/`tt`                                                                                                                                                                | reference/macros-by-example.html; macro-ambiguity.html            |
| 58–60 | **Mixed-site hygiene**: locals, loop labels, block labels at the definition site; other symbols at the invocation site. `$crate` names the defining crate, changes lookup not visibility. Textual scope starts after the definition; path-based scope earned by `#[macro_export]` or a `use` re-export                                                                          | reference/macros-by-example.html                                  |
| 61–65 | Proc macros: three kinds, root of a `proc-macro` crate, may not be used from it, `pub fn(TokenStream) -> TokenStream` Rust ABI; must return syntax, panic, or loop endlessly (**panics caught, endless loops hang the compiler**); two error doors; derives **append** items; **unhygienic**, use absolute paths; stable `proc_macro` surface listed, `Diagnostic` experimental | reference/procedural-macros.html; doc.rust-lang.org/proc_macro/   |
| 66–69 | syn 3.0.10 / quote 1.0.47 / proc-macro2 1.0.107, all edition 2021 / MSRV 1.71 / MIT OR Apache-2.0; feature lists; syn 3.0.0 breaking changes vs 2                                                                                                                                                                                                                               | docs.rs crate manifests; syn release notes                        |
| 70–73 | `build.rs` compiled for the **host**, run before the package; `cargo::` instruction channel; verified instruction names; `OUT_DIR` the only writable directory and not cleaned; `cfg!` in a script describes the host, read `CARGO_CFG_*`; `rustc-cfg` does not enable a Cargo feature; custom cfgs need `rustc-check-cfg`                                                      | cargo/reference/build-scripts.html                                |
| 74–77 | Configuration predicates; compiler-set options; `#[cfg]` removes an item unchecked, `cfg!` becomes a literal with both branches checked, `cfg_attr` conditional; `cfg_select!` stable since 1.95.0                                                                                                                                                                              | reference/conditional-compilation.html; std/macro.cfg_select.html |
| 78–80 | `compile_error!`, `stringify!` (rendering **may change**), `concat!`, `env!`, `option_env!`, `include_str!`, `include!` (unhygienic); `trace_macros!` nightly                                                                                                                                                                                                                   | std macro pages                                                   |
| 81    | `vec!`'s three rules; `vec![expr; 0]` still evaluates and drops `expr`; `format_args!` produces `fmt::Arguments`, avoids heap allocation                                                                                                                                                                                                                                        | std/macro.vec.html; format_args.html                              |
| 82–85 | Five const contexts; constant-expression forms (`for` excluded); always evaluated in a const context, **may** be elsewhere; overflow/out-of-bounds are compile errors in const contexts; a `const fn` body limited to constant expressions, evaluated in the **target** environment                                                                                             | reference/const_eval.html                                         |
| 86–88 | `#[track_caller]` rules (hint, lost across fn-pointer/trait-object coercion, forbidden on `main`, extern mismatch UB); inline `const {}` stable 1.79; 1.82 added float const arithmetic, `&raw const`/`&raw mut`, `unsafe extern`, unsafe-attribute opt-in, nested `offset_of!`                                                                                                 | reference/attributes/codegen.html; releases.rs 1.79.0 / 1.82.0    |
| 89–90 | 1.83 const-stable API list (`Result::unwrap` **not** in it); the Book's macro chapter is `ch20-05-macros.html` and pins stale syn 2                                                                                                                                                                                                                                             | releases.rs 1.83.0; Book                                          |

Part 13 research, fetched live 2026-12-23/24:

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Source fetched                                                                     |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 101 | The Reference's Unsafety chapter lists **eight** unsafe actions: deref a raw pointer; read/write a mutable or unsafe external static; access a `union` field other than to assign; call an unsafe fn; call a safe `target_feature` fn from one not enabling the same features; implement an unsafe trait; declare an `extern` block; apply an unsafe attribute. The Book's "five superpowers" is a subset                                                                                                | reference/unsafety.html                                                            |
| 102 | `unsafe` creates or discharges a proof obligation. Defining: `unsafe fn`, `unsafe static`, `unsafe trait`. Asserting: `unsafe {}`, `unsafe impl`, `unsafe fn` without the lint, `unsafe extern`, `#[unsafe(attr)]`. Blocks and functions are logical duals                                                                                                                                                                                                                                               | reference/unsafe-keyword.html                                                      |
| 103 | An `unsafe fn` body is implicitly an unsafe block by default; `unsafe_op_in_unsafe_fn` changes that. Edition 2024: **warn**, in the `rust-2024-compatibility` group                                                                                                                                                                                                                                                                                                                                      | reference/unsafe-keyword.html; edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html |
| 104 | Edition 2024: `static_mut_refs` **deny**. A reference to a `static mut` is instantaneous UB even if never used; implicit references (`NUMS.len()`, `println!`) trigger it; repair is `&raw const`/`&raw mut`                                                                                                                                                                                                                                                                                             | edition-guide/rust-2024/static-mut-references.html; rustc warn-by-default listing  |
| 105 | `unsafe extern` required in edition 2024; the declarer asserts the signatures. Unsafe attributes wrapped, e.g. `#[unsafe(no_mangle)]`                                                                                                                                                                                                                                                                                                                                                                    | reference/unsafe-keyword.html                                                      |
| 106 | Soundness defined: unsafe code is **sound** if no safe client can make it exhibit UB. The UB list is explicitly non-exhaustive and may grow or shrink                                                                                                                                                                                                                                                                                                                                                    | reference/behavior-considered-undefined.html                                       |
| 107 | UB list: data races; dangling/misaligned access; out-of-bounds offsetting place projection; breaking aliasing rules (`Box<T>` like `&'static mut T`); mutating immutable bytes; intrinsics; unsupported target features; wrong call ABI or unwinding past a non-unwinding frame; producing an invalid value; inline-assembly misuse; runtime-assumption violations. **UB in C affects the whole program**                                                                                                | reference/behavior-considered-undefined.html                                       |
| 108 | Invalid values: `bool` only 0/1; `fn` pointer non-null; `char` no surrogate and ≤ `char::MAX`; `!` never exists; integers/floats/raw pointers must be initialized; references and `Box` aligned, non-null, non-dangling, pointing at a valid value; wide metadata must match the unsized tail; `NonNull`/`NonZero` range restriction                                                                                                                                                                     | reference/behavior-considered-undefined.html                                       |
| 109 | Reading uninitialized memory is permitted **only** inside `union`s and in padding. A place "based on a misaligned pointer" is UB only when loaded or stored; `&raw` on it is allowed; the alignment requirement comes from the pointer dereferenced, not the field                                                                                                                                                                                                                                       | reference/behavior-considered-undefined.html                                       |
| 110 | Provenance has spatial, temporal and mutability components; every allocation has an Original Pointer; derivation may **shrink** permissions, never grow; two contiguous provenances cannot be recombined                                                                                                                                                                                                                                                                                                 | std/ptr/index.html                                                                 |
| 111 | **Strict and exposed provenance APIs are stable since 1.84.0**: `addr`, `with_addr`, `map_addr`, `expose_provenance` methods; `without_provenance`, `with_exposed_provenance`, `addr_eq` functions                                                                                                                                                                                                                                                                                                       | std/primitive.pointer.html; std/ptr/index.html                                     |
| 112 | Experimental on pointers: `from_raw_parts`, `metadata`, `to_raw_parts`, `Pointee`, `DynMetadata`, `with_metadata_of`, `try_cast_aligned`, `as_uninit_ref`, `as_uninit_slice`, `cast_uninit`, `cast_init`, `cast_slice`, `cast_array`, `array_ptr_get`, `slice_ptr_get`, `raw_slice_split`                                                                                                                                                                                                                | std/primitive.pointer.html                                                         |
| 113 | Stable pointer surface: `as_ref_unchecked` 1.95, raw-slice `len`/`is_empty` 1.79, `as_mut_array` 1.93, `cast_mut` 1.65, `byte_offset` 1.75, `Default` for thin pointers 1.88. Raw pointers are `Copy`, **neither `Send` nor `Sync`**                                                                                                                                                                                                                                                                     | std/primitive.pointer.html                                                         |
| 114 | `offset` safety: byte offset fits `isize`, result fits `usize`, non-zero offset stays inside one allocation. **One past the end is in bounds.** `wrapping_offset` always safe to call, never to dereference outside provenance                                                                                                                                                                                                                                                                           | std/primitive.pointer.html                                                         |
| 115 | `*ptr = data` **drops the old value**; `ptr::write` required for uninitialized or already-read memory                                                                                                                                                                                                                                                                                                                                                                                                    | std/primitive.pointer.html; reference assignment section                           |
| 116 | `Allocator` is a **stable unsafe trait since 1.100.0**, dyn compatible. Required `allocate`, `unsafe deallocate`; provided `allocate_zeroed`, `unsafe grow`, `unsafe grow_zeroed`, `unsafe shrink`. Implementors: `Global`, `System`, `&A`, `&mut A`, `Pin<P>`, `Box<T,A>`, `Rc<T,A>`, `Arc<T,A>`                                                                                                                                                                                                        | std/alloc/trait.Allocator.html                                                     |
| 117 | Allocator vocabulary is normative: equivalent allocators, currently allocated, invalidated, memory fitting. **No allocating method may unwind**; the allocator must not touch memory it handed out. `Allocator` permits zero-sized allocations, `GlobalAlloc` does not                                                                                                                                                                                                                                   | std/alloc/trait.Allocator.html                                                     |
| 118 | Experimental in `std::alloc`: `AllocatorClone`, `GlobalAllocator`, `StaticAllocator`, `set_alloc_error_hook`, `take_alloc_error_hook`. `LayoutErr` a deprecated alias                                                                                                                                                                                                                                                                                                                                    | std/alloc/index.html                                                               |
| 119 | The default global allocator is **unspecified**; `cdylib`/`staticlib` guaranteed `System`. `#[global_allocator]` once per crate graph. The module functions are **not** equivalent to calling the declared allocator's methods. `handle_alloc_error` recommended over a bare `panic!`                                                                                                                                                                                                                    | std/alloc/index.html; trait.Allocator.html                                         |
| 120 | `reference/unsafe-blocks.html`, `unsafe-functions.html`, `unsafe-traits.html` all serve `unsafe-keyword.html`. Cite the canonical page plus `unsafety.html`                                                                                                                                                                                                                                                                                                                                              | fetched directly                                                                   |
| 121 | Nomicon `meet-safe-and-unsafe.html` exists: Rust contains both a safe and an unsafe language                                                                                                                                                                                                                                                                                                                                                                                                             | nomicon                                                                            |
| 122 | rustc warn-by-default listing: `static_mut_refs` warn ≤2021 / **deny** 2024; `unused_unsafe` warn (part of `unused`); **`unnecessary_transmutes` exists and warns**. `invalid_reference_casting` not verified and never named                                                                                                                                                                                                                                                                            | rustc/lints/listing/warn-by-default.html                                           |
| 123 | `mem::zeroed` is `pub const unsafe fn zeroed<T>() -> T`; the all-zero pattern must be valid; invalid for reference types and fn pointers                                                                                                                                                                                                                                                                                                                                                                 | std/mem/fn.zeroed.html                                                             |
| 124 | `mem::forget` is **safe**; destructors are not guaranteed; any unsafe code must allow for it; you cannot expect a caller to run a value's destructor                                                                                                                                                                                                                                                                                                                                                     | std/mem/fn.forget.html                                                             |
| 125 | Book `ch20-01-unsafe-rust.html` exists: five superpowers; "`unsafe` doesn't turn off the borrow checker"; an E0133 example; `safe fn` inside `unsafe extern`; `#[unsafe(no_mangle)] pub extern "C" fn`; Miri commands; statics and unions framing                                                                                                                                                                                                                                                        | Book ch20-01                                                                       |
| 126 | Nomicon `what-unsafe-does.html`: the five abilities, the UB list, and "Rust considers it safe to deadlock, have a race condition, leak memory, overflow integers, abort the program, delete the production database"                                                                                                                                                                                                                                                                                     | nomicon                                                                            |
| 127 | `ptr::read` — `pub const unsafe fn read<T>(src: *const T) -> T` (const 1.71); bitwise copy regardless of `Copy`; source unchanged; assigning to `*src` counts as a use because it drops                                                                                                                                                                                                                                                                                                                  | std/ptr/fn.read.html                                                               |
| 128 | `ptr::write` — `pub const unsafe fn write<T>(dst: *mut T, src: T)` (const 1.83); no read or drop of the old value; does not drop `src` (moved); safe but may leak; for uninitialized or previously-read memory                                                                                                                                                                                                                                                                                           | std/ptr/fn.write.html                                                              |
| 129 | `ptr::replace` — `pub const unsafe fn replace<T>(dst: *mut T, src: T) -> T` (const 1.83); **neither value dropped**; requires an initialized destination                                                                                                                                                                                                                                                                                                                                                 | std/ptr/fn.replace.html                                                            |
| 130 | `ptr::copy_nonoverlapping(src, dst, count)` — regions must **not** overlap; both aligned even for zero bytes; bitwise copy regardless of `Copy`                                                                                                                                                                                                                                                                                                                                                          | std/ptr/fn.copy_nonoverlapping.html                                                |
| 131 | `ptr::swap_nonoverlapping(x, y, count)` — 1.27 (const 1.88); both valid for reads **and** writes, aligned, non-overlapping                                                                                                                                                                                                                                                                                                                                                                               | std/ptr/fn.swap_nonoverlapping.html                                                |
| 132 | `ptr::dangling` — `pub const fn dangling<T>() -> *const T`, stable **1.84.0**; non-null and well-aligned; **must not be used as a "not yet initialized" sentinel**                                                                                                                                                                                                                                                                                                                                       | std/ptr/fn.dangling.html                                                           |
| 133 | `addr_of!` is **soft-deprecated** in favour of `&raw const`; evaluates a place without loading; `addr_of!(*ptr)` defined even for null/dangling/misaligned; field projection must be in bounds; `Deref`/`Index` coercions inside still create references                                                                                                                                                                                                                                                 | std/ptr/macro.addr_of.html                                                         |
| 134 | Raw borrow operators: operand in place context, no intermediate reference; **must** be used when the place may be misaligned or hold an invalid value, or when a reference would introduce incorrect aliasing assumptions. Packed and `MaybeUninit` field examples                                                                                                                                                                                                                                       | reference/expressions/operator-expr.html                                           |
| 135 | Dereferencing a raw pointer requires `unsafe`; assignment through `*mut T` permitted                                                                                                                                                                                                                                                                                                                                                                                                                     | reference/expressions/operator-expr.html                                           |
| 136 | Assignment first drops the value at the assigned place, unless it is an uninitialized local or field                                                                                                                                                                                                                                                                                                                                                                                                     | reference/expressions/operator-expr.html                                           |
| 137 | Pointer casts: sized→sized unchanged; unsized→sized **discards metadata**; both unsized preserves metadata with compatibility rules (same principal trait, auto traits removable, trailing lifetimes shortenable, generics exact). Integer↔pointer casts carry a memory-model warning                                                                                                                                                                                                                    | reference/expressions/operator-expr.html                                           |
| 138 | Nomicon `working-with-unsafe.html`: soundness is **non-local**; the `<=` example; the `make_room` example; **privacy is the only bullet-proof scope boundary**                                                                                                                                                                                                                                                                                                                                           | nomicon                                                                            |
| 139 | `MaybeUninit<T>` is `#[repr(transparent)] pub union`, 1.36; **no validity requirements**; guaranteed same size, alignment and ABI as `T`; **dropping it never drops `T`**                                                                                                                                                                                                                                                                                                                                | std/mem/union.MaybeUninit.html                                                     |
| 140 | `MaybeUninit` methods: `new`/`uninit` safe const 1.36; `zeroed` **safe** const 1.75; `write` **safe** 1.55 (const 1.85) returning `&mut T`, overwrites without dropping, and assigning through that reference **does** drop; `assume_init` unsafe; `assume_init_read` unsafe 1.60 bitwise copy; `assume_init_drop` unsafe 1.60; `assume_init_ref` unsafe 1.55; `assume_init_mut` unsafe 1.55 and **cannot initialize**; `as_ptr` safe, and **writing through it is UB** except inside `UnsafeCell`       | std/mem/union.MaybeUninit.html                                                     |
| 141 | `assume_init` on uninit is UB **even for integers** — uninit has no fixed value; the docs call this a common mistake. Padding need not be initialized and is lost on copy                                                                                                                                                                                                                                                                                                                                | std/mem/union.MaybeUninit.html                                                     |
| 142 | `MaybeUninit` blocks niche optimization: the docs assert `size_of::<Option<bool>>() == 1` and `size_of::<Option<MaybeUninit<bool>>>() == 2`                                                                                                                                                                                                                                                                                                                                                              | std/mem/union.MaybeUninit.html                                                     |
| 143 | Stable array idioms: `[const { MaybeUninit::uninit() }; N]` plus `transmute`; `AsRef`/`AsMut<[MaybeUninit<T>]>` for `MaybeUninit<[T; N]>` stable **1.95**; `From` conversions both directions 1.95. `array_assume_init`, `transpose`, `as_bytes`/`as_bytes_mut` **nightly**                                                                                                                                                                                                                              | std/mem/union.MaybeUninit.html                                                     |
| 144 | `Box::<T>::new_uninit` stable 1.82; `Box<MaybeUninit<T>>::assume_init` unsafe 1.82; `Box::write` **safe** 1.87                                                                                                                                                                                                                                                                                                                                                                                           | std/mem/union.MaybeUninit.html                                                     |
| 145 | Transmuting `&mut T` to `&mut MaybeUninit<T>` and exposing it to safe code is **unsound**. Round trips through `MaybeUninit<U>` are sound only under the stated padding conditions                                                                                                                                                                                                                                                                                                                       | std/mem/union.MaybeUninit.html                                                     |
| 146 | `ManuallyDrop<T>` is `#[repr(transparent)]`, 1.20; same layout **and bit validity** as `T` — **not** an uninit tool; accessing contents is **safe**; `new`/`into_inner` safe const 1.32; `take` unsafe 1.42; `drop` unsafe 1.20, equivalent to `ptr::drop_in_place`, can drop pinned data; the "zombie" value must not reach safe code; deriving `Debug`/`Clone`/`PartialEq`/`Hash` over a possibly-dropped field is unsound; reorder declarations rather than use it for drop order                     | std/mem/struct.ManuallyDrop.html                                                   |
| 147 | `NonNull<T>` is explicitly **neither `Send` nor `Sync`** ("the data they reference may be aliased"); `Copy`, `Clone`, `Debug`, `Eq`, `Ord`, `Hash`, `Pointer`; `From<&T>`/`From<&mut T>` safe and infallible; `is_aligned` 1.79; `align_offset` 1.80 (panics if align is not a power of two); the pointer-method set 1.80; `slice_from_raw_parts` 1.70, `len` 1.63, `is_empty` 1.79; `cast_uninit`/`cast_init`/`cast_slice`/`as_non_null_ptr`/`as_mut_ptr`/`as_uninit_slice`/`get_unchecked_mut` nightly | std/ptr/struct.NonNull.html                                                        |
| 148 | `NonNull` described in the `ptr` module as "`*mut T` but non-zero and **covariant**"                                                                                                                                                                                                                                                                                                                                                                                                                     | std/ptr/index.html                                                                 |
| 149 | `std::alloc` module surface: `AllocError`, `Global`, `Layout`, `LayoutError`, `System`; `Allocator` and `GlobalAlloc`; `alloc`, `alloc_zeroed`, `dealloc`, `realloc`, `handle_alloc_error`; the `GlobalAlloc` forwarding example                                                                                                                                                                                                                                                                         | std/alloc/index.html                                                               |
| 150 | `LayoutError` is returned by `Layout::from_size_align` "or some other `Layout` constructor"; `Layout::new::<T>()` used in std examples                                                                                                                                                                                                                                                                                                                                                                   | std/alloc/index.html; std/ptr/struct.NonNull.html                                  |

FCP list re-checked 2026-12-23, still open and therefore excluded: `mpmc_channel`,
`Rng`/`SystemRng`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`,
`<[MaybeUninit<T>]>::write_filled`, `refcell_try_map`,
`core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`,
`doc_cfg`, `offset_of_slice`, `more_qualified_paths`, `derive(CoercePointee)`,
`supertrait_item_shadowing`, `Frontmatter`, `fn_align`, `breakpoint`,
`unchecked_disjoint_bitor`, `Duration::as_millis_f{32,64}`, `tcp_keepalive`,
`unix_kill_process_group`, `tcp_deferaccept`, `chroot`, `stack-protector`,
`outline-atomics`, `diagnostic::on_unknown`, **Polonius Alpha**, ThinLTO module ordering.
`once_cell_get_mut` absent again — status unverified, stays excluded.

### 3.2 URL corrections (carry these)

The Book's macros chapter is `book/ch20-05-macros.html`; its unsafe chapter is
`book/ch20-01-unsafe-rust.html` (both verified). `ch19-05-macros.html` and
`ch20-00-macros.html` 404.
`track_caller` is documented on `reference/attributes/codegen.html`.
The `proc_macro` crate docs live at `doc.rust-lang.org/proc_macro/`, not under `std/`.
`reference/hygiene.html` was never fetched and may not exist — do not cite it.
The 1.100.0 blog post 404s in both forms; the changelog is read at `releases.rs/docs/1.100.0/`.
The Reference trait-object page is `types/trait-object.html` — singular.
`std/macro.pin.html` 404s — the macro is at `std/pin/macro.pin.html`.
`ready!` is `std::task::ready!`. Async Book why-async is `02_why_async.html`.
The nightly unstable book has no `async-gen` page at that path.
**New:** `reference/unsafe-blocks.html`, `unsafe-functions.html` and `unsafe-traits.html`
serve `unsafe-keyword.html`; cite the canonical page.

**Never fetched in this project — name in prose, do not link until verified:**
`reference/type-layout.html`, `attributes/type-system.html`, `items/static-items.html`,
`items/unions.html`, `items/external-blocks.html`, `inline-assembly.html`, `runtime.html`;
std `mem::size_of`/`align_of`/`size_of_val`/`align_of_val`/`transmute`/`offset_of!` pages;
`std::cell::UnsafeCell`; `std::slice::from_raw_parts_mut`; `std::ffi::{CStr, CString,
c_char, c_void}`; `std::sync::atomic` and `Ordering`; `std::alloc::GlobalAlloc` and
`Layout`; the `no_std`/`no_main`/`panic_handler`/lang-item/prelude documentation.

### 3.3 Crate versions verified (snapshot — re-verify at writing time)

| Crate              | Version  | Verified   | Notes                                                                                                 |
| ------------------ | -------- | ---------- | ----------------------------------------------------------------------------------------------------- |
| thiserror          | 2.0.21   | 2026-12-19 | `#[error]`, `#[from]`, `#[source]`, `#[error(transparent)]`                                           |
| anyhow             | 1.0.105  | 2026-12-19 | `Context`, `chain()`, `bail!`, `ensure!`                                                              |
| serde              | 1.0.230  | 2026-12-19 | `derive` feature                                                                                      |
| serde_json         | 1.0.157  | 2026-12-19 | `Value`, `from_str`/`to_string`, `json!`                                                              |
| tracing            | 0.1.45   | 2026-12-19 | MSRV 1.71; `attributes`, `std` defaults                                                               |
| tracing-subscriber | 0.3.24   | 2026-12-19 | `env-filter`, `fmt`, `ansi`, `registry`, `json`                                                       |
| clap               | 4.6.10   | 2026-12-19 | metadata MSRV 1.85, edition 2024 (docs prose says 1.74 — stale)                                       |
| rand               | 0.10.5   | 2026-12-19 | `random()`, `random_range()`, `rng()`; `TryRng`, `Rng`, `SeedableRng`                                 |
| time               | 0.3.55   | 2026-12-19 | `Date`, `OffsetDateTime`, `SignedDuration`                                                            |
| rayon              | 1.12.0   | 2026-12-19 | MSRV 1.80                                                                                             |
| crossbeam          | 0.8.5    | 2026-12-19 | MSRV 1.61                                                                                             |
| tokio              | 1.55.0   | 2026-12-21 | MSRV 1.85; MIT                                                                                        |
| syn                | 3.0.10   | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                                                          |
| quote              | 1.0.47   | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                                                          |
| proc-macro2        | 1.0.107  | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                                                          |
| libc               | 0.2.192  | 2026-12-23 | edition 2021, MSRV 1.65, MIT OR Apache-2.0; default `std`; `extra_traits`, `const-extern-fn`, `align` |
| cc                 | 1.15.0   | 2026-12-23 | edition 2021, MSRV 1.65.0, MIT OR Apache-2.0; `parallel`, `jobserver`, `compile-commands`             |
| bytemuck           | 1.25.2   | 2026-12-23 | edition 2018, **no rust-version declared**, Zlib OR Apache-2.0 OR MIT                                 |
| zerocopy           | 0.8.66   | 2026-12-23 | edition 2021, MSRV 1.56.0, BSD-2-Clause OR Apache-2.0 OR MIT; `alloc`, `derive`, `simd`, `std`        |
| bumpalo            | 3.20.4   | 2026-12-23 | edition 2021, MSRV 1.71.1, MIT OR Apache-2.0                                                          |
| typed-arena        | 2.0.2    | 2026-12-23 | MIT; no edition or rust-version declared; default `std`                                               |
| slotmap            | 1.1.1    | 2026-12-23 | edition 2018, MSRV 1.58.0, Zlib; default `std`                                                        |
| arrayvec           | 0.7.9    | 2026-12-23 | edition 2018, MSRV 1.51, MIT OR Apache-2.0; default `std`                                             |
| smallvec           | 1.16.7   | 2026-12-23 | edition 2018, no rust-version, MIT OR Apache-2.0                                                      |
| loom               | 0.7.3    | 2026-12-23 | edition 2021, MSRV 1.73, MIT; `checkpoint`, `futures`                                                 |
| chrono             | not used | —          | deprecated                                                                                            |

**NOT verified, needed by Part 14:** `criterion`, `proptest`, `quickcheck`, `cargo-fuzz`,
`insta`, `mockall`, `cargo-nextest`, `cargo-audit`, `cargo-deny`, `cargo-auditable`,
`cargo-semver-checks`, `cargo-release`, `cross`, `perf`/`flamegraph` tooling.
`bindgen`, `cbindgen`, `trybuild`, `prettyplease`, `cargo-expand` named with no versions
asserted. `miri` is a rustup component, not a crate. Verify version, MSRV, feature names
and API shape at `STRUCTURE: 14`.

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
| 12   | 6     | 42                                   | 2 Mermaid + tables              | complete; awaiting review  |
| 13   | 10    | 78                                   | 6 Mermaid + tables              | complete; awaiting review  |

Total: **117 of 160 pages written.** Next unfinished page: 14.01.01 Performance Engineering
(requires `STRUCTURE: 14` first).

### Part 13 per-page record

| ID       | Title                | Folder                        | Tier     | Ex  | Visual discharge                                                   |
| -------- | -------------------- | ----------------------------- | -------- | --- | ------------------------------------------------------------------ |
| 13.01.01 | What unsafe Means    | 13-01-01-what-unsafe-means    | Advanced | 8   | tables only (7)                                                    |
| 13.02.01 | Raw Pointers         | 13-02-01-raw-pointers         | Advanced | 8   | provenance-operations table + reference/raw comparison             |
| 13.03.01 | Memory Layout        | 13-03-01-memory-layout        | Advanced | 8   | Mermaid repr-decision + padding + repr tables                      |
| 13.04.01 | Safe Abstractions    | 13-04-01-safe-abstractions    | Advanced | 8   | tables only (6)                                                    |
| 13.05.01 | Uninitialized Memory | 13-05-01-uninitialized-memory | Advanced | 7   | Mermaid init states + 4 tables                                     |
| 13.05.02 | Vec from Scratch     | 13-05-02-vec-from-scratch     | Advanced | 7   | Mermaid header/buffer/growth + 3 tables                            |
| 13.06.01 | FFI                  | 13-06-01-ffi                  | Advanced | 8   | Mermaid boundary + 5 tables                                        |
| 13.07.01 | Allocators           | 13-07-01-allocators           | Advanced | 8   | tables only (7)                                                    |
| 13.08.01 | Atomics II           | 13-08-01-atomics-ii           | Advanced | 8   | Mermaid happens-before + ordering + spinlock tables                |
| 13.09.01 | no_std               | 13-09-01-no-std               | Advanced | 8   | Mermaid crate stack + 5 tables (**Vis = 0 in the index** — D13-04) |

Exercise sum 8+8+8+8+7+7+8+8+8+8 = **78**, matching the index. Seven planned visuals
discharged as five Mermaid flowcharts plus the provenance and padding/repr tables; a sixth
Mermaid was emitted at 13.09.01 beyond the plan. **No asset requests, no source-register
rows** — reference-only throughout, and the Nomicon's `Vec` chapter was cited, not followed.

### Part 13 tree as built

```text
docs/en/part-13-unsafe-rust-and-systems-programming/   "Part 13 · Unsafe Rust and Systems Programming"
├── ch-01-unsafe-meaning/      "1 · unsafe meaning"
│   └── 13-01-01-what-unsafe-means/
├── ch-02-raw-pointers/        "2 · Raw pointers"
│   └── 13-02-01-raw-pointers/
├── ch-03-layout/              "3 · Layout"
│   └── 13-03-01-memory-layout/
├── ch-04-safe-abstractions/   "4 · Safe abstractions"
│   └── 13-04-01-safe-abstractions/
├── ch-05-uninit-vec/          "5 · Uninit/Vec"
│   ├── 13-05-01-uninitialized-memory/
│   └── 13-05-02-vec-from-scratch/
├── ch-06-ffi/                 "6 · FFI"
│   └── 13-06-01-ffi/
├── ch-07-allocators/          "7 · Allocators"
│   └── 13-07-01-allocators/
├── ch-08-atomics-ii/          "8 · Atomics II"
│   └── 13-08-01-atomics-ii/
└── ch-09-no-std/              "9 · no_std"
    └── 13-09-01-no-std/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name
`part-13-unsafe-rust-and-systems-programming`, label
`Part 13 · Unsafe Rust and Systems Programming`, `collapsible: true`, `collapsed: true`.
Confirm the repo's Part 13 folder name against the root `_meta.json` (D5-06 class).

Slug decisions recorded: `13.05 Uninit/Vec` → `ch-05-uninit-vec` (`/` becomes `-`);
`13.09 no_std` → `ch-09-no-std` (`_` dropped, same class as `macro_rules!`). Display labels
keep the approved text verbatim. Nothing in `page_index.md` changed.

Multi-file pages in Part 13: **13.05.02** (`v-scratch`: `Cargo.toml`, `rust-toolchain.toml`,
`src/lib.rs` in four numbered parts, `tests/vec.rs`), **13.06.01** (`f-demo`: `Cargo.toml`,
`rust-toolchain.toml`, `src/main.rs`, plus a C header labelled a reference sketch),
**13.09.01** (`n-demo`: `Cargo.toml`, `rust-toolchain.toml`, `src/lib.rs`, `src/main.rs`,
plus two labelled non-compiled sketches). The other seven are single-file.

### Earlier trees (unchanged, compact)

```text
part-12-macros-and-metaprogramming/
      ch-01-macro-rules/{12-01-01-macro-rules-basics, 12-01-02-hygiene-and-debugging-macros}
      ch-02-proc-macros/{12-02-01-derive-macros, 12-02-02-attribute-and-function-like-macros}
      ch-03-build-scripts-cfg/12-03-01-build-scripts-and-cfg
      ch-04-compile-time/12-04-01-compile-time-computation
part-11-asynchronous-programming/
      ch-01-why-async/11-01-01-why-async · ch-02-futures/11-02-01-futures-and-polling
      ch-03-executors/11-03-01-executors-and-wakers · ch-04-pin/11-04-01-pin-and-unpin
      ch-05-tokio/11-05-01-tokio-basics · ch-06-async-communication/11-06-01-async-communication
      ch-07-cancellation/11-07-01-cancellation
      ch-08-async-traits-pitfalls/11-08-01-async-traits-and-pitfalls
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

## 5. Standing author decisions

### Carried from Parts 03–04

S3-D1 named-field-only struct stopgap — lifted 04.01.01 · S3-D3 single sanctioned minimal
`impl` — lifted 04.01.01 · S3-D4 no `Drop` impls — lifted 08.03.01 (`mem::drop` from
08.01.01) · S4-D1 combinators-first, closure half lifted 06.04.01 · S4-D2 builders before
`Option` · S4-D3 `Excerpt` expanded in place · S4-D4 Part-04 closed list; P2 arrays lifted
06.01.01.

### Part 05 (S5-D1 … S5-D8)

S5-D1 narrow staged trait-impl lift (discharged 07.02.01) · S5-D2 superseded by S5-D7 ·
S5-D3 command allowance: `cargo test` only on named test-heavy pages; never `--bin`; never
`cargo add` as a step · S5-D4 concrete error enums in Parts 05–06, superseded for `dyn` by
S7-D6 and for `Box<dyn Error>` by S8-D3 (**scope note still to log in `BASELINE-v1.0.md`**) ·
S5-D5 testing before modules · S5-D6 framing, not condemnation — never "those pages were
wrong", always "here is when that was acceptable" · S5-D7 snippet-based: code in
`lesson.mdx`, solutions in `exercises.mdx`, no `exercise/` or `solution/` folders ·
S5-D8 self-contained examples; multi-file topics print every file inline plus a file tree;
within-page reuse allowed, cross-page project memory not; upgrades are mapping tables +
method-level before/after + standalone demo.

### Part 06 (S6-D1 … S6-D10) — all resolved

Snippet-based · closure ban held to 06.03.02, payoff 06.04.01 · first `impl Iterator` at
07.02.01, formalized 07.06.01 · deref coercion reading shape discharged 08.02.01 · owned
closure combinators · iterator invalidation at 06.01.01 and 06.05.01 · P4 reads stdin or its
`FIXTURE` · `cargo test` on 06.07.01 only · sidebar label form · **S6-D10 sparse
cross-references** (plain prose, no page-ID litter).

### Part 07 (S7-D1 … S7-D13) — all resolved

Snippet-based · `impl Trait for Type` opened 07.02.01 · associated-type split · generics
formalized 07.01.01 · standard-trait contracts 07.04.01 · `&dyn` only in Part 07 · P5
borrowed registry · no `Deref` impls in Part 07 · writing-time checks · `cargo test` on
07.11.01 only · GATs and HRTBs bounded intros · `Send`/`Sync` named only — lifted 10.03.01 ·
**S7-D13**: "Worked examples" means spread examples through the page inside the section
that explains them — never an isolated `## Worked examples` section. Shape: numbered H2
**topic** sections (why → mental model → topic sections carrying their own programs →
engineering notes → common misconceptions → summary + `### Self-check` →
`## N. 📚 Further reading`). **10–12 numbered H2 sections.** The author removed the two
isolated sections from 07.01.01 and 07.02.01 personally — do not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

Snippet-based · `mem::drop` from 08.01.01 · owned registry and `Box<dyn Error>` at 08.01.01 ·
deref coercion opened 08.02.01 (house policy: smart pointers coerce; domain newtypes keep
explicit accessors; prefer `as_slice`/`as_str` and `&*x`) · drop scope/order, `Copy` + `Drop`
E0184, move-out-of-`Drop` E0509, drop flags as implementation, `take`/`replace`/`swap`, RAII
guards · explicit `Rc::clone(&x)` house form, counts as inspection aids, cycles leak safely ·
`Cell` whole-value ops, `RefCell` guards and `try` doors, `UnsafeCell` named never used ·
`Cow`, `ToOwned`, `from_utf8_lossy` · list with `take`-based push/pop, three iterators,
iterative `Drop`; first adapted source with register row + visible attribution · P6 index
arena, `Handle<T>`, generation counters + free list · `cargo test` on 08.07.02 lesson only ·
`Send`/`Sync` named with reasons — lifted 10.03.01 · closed list with owners · V8 ·
**S8-D15**: glossary append rows are raw markdown inside a fenced code block (copyable),
never a rendered table in the review note. Manifest rows likewise.

### Part 09 (S9-D1 … S9-D16) — all resolved

Snippet-based; Capstone 1 printed entirely inline · concept lifts (I/O 09.05.01, logging
09.03.01, serde 09.04.01, clap 09.07.01) · `cargo test` single reminder on 09.02.01 and
09.09.01 only · ecosystem policy · API Guidelines reference-only · house form
`target/io-demo` · features/workspaces · Capstone 1 = `c1-core` + `c1-cli` under a virtual
root · one CI workflow + gates table · visuals Mermaid + tables · V9 ·
**S9-D15 MDX escaping**: wrap every lifetime, generic, attribute and any token containing
`< > { }` in backticks in prose; show intra-doc-link, attribute and fence syntax **only
inside fenced blocks**; close every inline code span; never a stray backtick ·
**S9-D16 chapter meta shape**: a page folder is a directory, so its chapter entry is
`type: "dir"`, `name: "PP-CC-NN-slug"`, `label: "Plain Page Title"`, `collapsible: true`,
`collapsed: true`. Never `type: "file"` for a page folder.

### Part 10 (S10-D1 … S10-D17) — all resolved

S10-D1 snippet-based continues; Capstone 2 printed entirely inline · S10-D2 concept lifts ·
S10-D3 `cargo test` single reminder on 10.05.01 and 10.08.01 only · **S10-D4 determinism**:
every transcript deterministic by construction or labelled one possible interleaving with
its invariants; tests assert invariants, never interleavings or timings; **no runnable
program may hang** · S10-D5 rayon used, crossbeam a reading shape · S10-D6 atomics depth
deferred to 13.08.01 (discharged) · S10-D7 Send/Sync scope · S10-D8 poisoning,
`catch_unwind` stays closed · S10-D9 channels, `mpmc_channel` excluded · S10-D10 hazards, no
real deadlock ever run · S10-D11 Capstone 2 shape · S10-D12 rayon depth · S10-D13 visuals +
THREAD-001 · S10-D14 → V10 · S10-D15 fixed small crews, **never hardcode a core count** ·
**S10-D16** glossary/manifest rows are single-line GFM inside the fenced block; the uploaded
glossary's wrapped multi-line form is an extraction artifact — never reproduce it ·
**S10-D17** path labels on every code block; multi-file topics label every manifest and
source file, appended parts numbered, excerpts named, traces/trees/diagrams labelled as such.

### Part 11 (S11-D1 … S11-D20) — all resolved

S11-D1 snippet-based; Capstone 3 a two-crate workspace printed entirely inline ·
S11-D2 concept lifts · S11-D3 `cargo test` on 11.09.01 only · **S11-D4 determinism
sharpened**: house forms are a single task, `join!` with a fixed print order,
collect-then-sort, explicit channel handshake; a current-thread runtime still interleaves at
every `.await`; `biased;` fixes poll order, not completion order; **no timing number ever
asserted** · S11-D5 Tokio the runtime, only the features each page uses · S11-D6 the
executor built on `std::task::Wake`, no `unsafe`; `RawWaker`/`RawWakerVTable`/`Waker::new`/
`from_raw` named, never written · S11-D7 Pin depth: three doors, `Unpin` on the pointee,
`PhantomPinned`, projection and structural pinning conceptually, the drop guarantee;
`Pin::new_unchecked`, `get_unchecked_mut`, `map_unchecked_mut` named never written ·
S11-D8 AFIT + async closures as ordinary stable Rust; the erasure door is
`Pin<Box<dyn Future<Output = T> + Send + 'a>>` · S11-D9 cancellation is ownership; cancel
safety is per-method · S11-D10 std has no stable async-iterator trait · S11-D11 locks across
await owned at 11.08.01 · S11-D12 Capstone 3 = `c3-service` (`c3-core` + `c3-server`) ·
S11-D13 three running-example upgrades · S11-D14 nine planned visuals · S11-D15 → V11 ·
S11-D16 `current_thread` for demos · S11-D17 `#[tokio::main]` the house form ·
S11-D18 tiers per index, 10–12 H2, numeric labels ·
**S11-D19** every code example carries a name or number above the fence, merged with the
path label: `src/main.rs` — Program A ·
**S11-D20** in exercises, do not annotate the block with the exercise number or "solution".
The path alone is enough.

### Part 12 (S12-D1 … S12-D20) — all resolved

S12-D1, S12-D3 and S12-D10 were flagged; the author confirmed by proceeding.
S12-D1 snippet-based; 12.02.01/12.02.02 two-crate workspaces (`m-describe`, `m-tools`);
12.03.01 one package `b-demo` · S12-D3 `cargo test` on 12.02.02 only · S12-D4 every expansion
a hand-derived trace; no fabricated tool transcript · S12-D5 syn 3 / quote 1 / proc-macro2 1
used with caret requirements; `trybuild`, `cargo-expand`, `prettyplease` named without
versions · S12-D6 thin entry points, pure helpers returning `proc_macro2` types; two error
doors; no proc macro may loop endlessly · S12-D7 one derive over named-field structs
generating an inherent impl · S12-D8 `#[announce]` and a function-like `readings!`; the
early-return limitation stated · S12-D9 `b-demo` build script emitting five instructions and
one generated table consumed by `include!` · S12-D10 `#[track_caller]` discharged at 12.03.01 ·
S12-D11 const depth including floats, `while`, mutable locals, the five contexts, a
const-generic buffer; `const_mut_refs` stable since 1.83 and taught · S12-D12 two Mermaid ·
S12-D13 never assert an `OUT_DIR` path, a build timestamp or a host triple · S12-D14 → V12 ·
S12-D15 never invent an error code · S12-D16 running-example upgrades · S12-D17 tiers,
10–12 H2, counts 7/6/7/6/8/8 · S12-D18 closed list with owners ·
**S12-D19 PATH LABELS GO OUTSIDE THE FENCE.** The exact path is on the line above the code
block, never as the first line inside the content box. Stated twice by the author, the
second time emphatically. 12.01.01 and 12.01.02 violated it (D12-04); corrected from 12.02.01
onward. **Never repeat.** ·
**S12-D20 state rows withheld mid-session.** Do not emit error-string registry rows,
verification-debt tables or defect tables in per-page review notes. They are collected here
at session end. Glossary append rows and manifest rows are still emitted per page.

### Part 13 (S13-D1 … S13-D22) — all resolved

Resolved in `planning/structure-13.md`. S13-D1, S13-D3, S13-D11 and S13-D15 were flagged;
the author confirmed by proceeding (the S6-D1 … S12-D1 precedent).

**S13-D1 — crate policy and the FFI toolchain.** Snippet-based continues. **Option 2
adopted**: no runnable program requires a host C compiler. 13.06.01 uses `libc` for the
platform-library direction plus a `#[unsafe(no_mangle)] pub extern "C" fn` declared in the
same crate's `unsafe extern "C"` block and called through it — a real trip through the C
calling convention with no C toolchain. `cc`, `bindgen`, `cbindgen` named in a reference
table only. Multi-file pages: 13.05.02, 13.06.01, 13.09.01.

**S13-D2 — concept lifts and discharges.** As §6 below.

**S13-D3 — command allowance.** `cargo test` is the single reminder on **13.05.02 only**.
Every other page: one plain `cargo run`. Miri, `cargo expand`, `--target`,
`rustup target add`, `RUSTFLAGS`, `objdump`, `nm` appear only in reference tables.

**S13-D4 — the UB rule (absolute).** No runnable program may exhibit undefined behaviour
and none may hang. Every `unsafe` block printed as runnable is sound and states its
obligation. Unsound code appears only as a labelled non-compiling or explicitly do-not-run
fragment naming the rule — never as a program the reader is told to run, and never as a
wrong version followed by a corrected one. A panic is defined; UB is not, and **UB has no
diagnostic**. No fabricated Miri transcript. Every spin loop bounded, every CAS retry capped.

**S13-D5 — ecosystem.** `libc` used; `cc`, `bindgen`, `cbindgen` named (bindgen/cbindgen
versions unasserted); `bytemuck`, `zerocopy` named as the checked-transmute doors; `bumpalo`,
`typed-arena`, `slotmap`, `arrayvec`, `smallvec` named; `loom` named with depth at 14.02.01;
`miri` named as a component. No page asserts an MSRV a crate does not declare.

**S13-D6 — 13.01.01 depth, corrected.** The Reference lists **eight** unsafe actions, not
five; the page teaches the Reference's list and presents the Book's five as the familiar
core. Also: the duality, soundness versus safety, `unsafe_op_in_unsafe_fn` **warn** in
edition 2024 with the house rule of writing the inner block anyway, one labelled do-not-run
unsound safe function, panic versus UB.

**S13-D7 — 13.02.01 depth, corrected.** Strict **and** exposed provenance APIs are stable
since 1.84, so they may be written; provenance stays conceptual. Creation doors, the three
defects, arithmetic and one-past-the-end, `read`/`write`/`copy`/`swap` obligations, casts,
`Copy` and the negative auto traits. Miri named, never run.

**S13-D8 — 13.03.01 depth.** Size/alignment/padding and the two invariants; every `repr`;
niche and fat-pointer width as observations; `static`/`const`/`static mut` with the
edition-2024 deny; unions as the layout tool. Every number a `repr` guarantee or a labelled
target-dependent observation.

**S13-D9 — 13.04.01 depth.** Invariants as the unit of reasoning; `# Safety` beside
`# Panics`/`# Errors`; privacy as the blast radius; `UnsafeCell` discharged; sealed unsafe
traits; manual `Send`/`Sync` arguments; **one small safe wrapper built here**
(disjoint halves), the full `Vec` at 13.05.02.

**S13-D10 — 13.05.01 depth.** `MaybeUninit`'s safe writing surface and four unsafe doors;
array patterns; `mem::zeroed` hazards with the accurate list; `ManuallyDrop`'s three doors
and its bit-validity distinction; `NonNull`; `transmute` and the checked crates.
`mem::DropGuard` and `UnsafeCell::replace` named in one line each.

**S13-D11 — Capstone 4a.** One package `v-scratch`, `src/lib.rs` plus `tests/vec.rs`,
printed inline with a tree. **`std::alloc::{alloc, dealloc, realloc, Layout}`** — the classic
rebuild; the stable `Allocator`/`Global` door named and cross-referenced to 13.07.01.
Zero capacity and ZSTs never allocate. The Nomicon's `Vec` chapter **cited, not followed**.

**S13-D12 — Capstone 4b.** Per S13-D1. `unsafe extern`, unsafe attributes, ABI versus calling
convention, `CString`/`CStr`, a `#[repr(C)]` record crossing, ownership and allocator pairing,
the unwinding rule.

**S13-D13 — 13.07.01 depth.** `GlobalAlloc` and the attribute; the stable `Allocator` API;
the four vocabulary terms; `Default type parameter` discharged through `Vec<T, A = Global>`;
a bump arena beside P6's index arena.

**S13-D14 — 13.08.01 depth.** The five orderings, happens-before, fences, a spinlock over
`AtomicBool` + `UnsafeCell` contrasted with `Mutex`, a Treiber-style stack **exercised on one
thread** with a raw-pointer marker and the reclamation problem named, ABA. Every spin
bounded, every retry capped.

**S13-D15 — 13.09.01 shape.** **Runnable host program**: one package `n-demo` with a
`#![no_std]` `src/lib.rs` and a `std` `src/main.rs` shell. Plain `cargo run`. A freestanding
skeleton and an `alloc`-using variant are labelled **reference sketches, not compiled, not
run**. No bootloader, no target install, no `cargo test` on this page.

**S13-D16 — visuals.** Seven planned, discharged as five Mermaid flowcharts plus the
provenance and padding/repr tables. No new asset requests; the eight pending rows stand.
(A sixth Mermaid appeared at 13.09.01 beyond the plan — D13-04.)

**S13-D17 — determinism and output.** No UB executed, no hang, no fabricated transcript, no
invented error code. Layout numbers are observations unless a `repr` guarantees them; never
assert an address, a host triple or a padding byte's value. Language guarantee, `repr`
guarantee, library contract and implementation choice separated in the page text.

**S13-D18 — writing-time verification → V13** (§10.6).

**S13-D19 — diagnostics.** UB has no diagnostic and the pages say so. Lint names and levels
verified before use. `# Safety` sections are contracts and enter the registry.

**S13-D20 — running-example upgrades.** As §7 below; every P3/P4/P5/C1/C2/C3 contract
preserved byte-for-byte.

**S13-D21 — tier and shape.** All ten pages Advanced; 10–12 numbered H2 (13.09.01 emitted
13 — D13-03); counts 8/8/8/8/7/7/8/8/8/8; numeric labels only.

**S13-D22 — what stays closed.** As §14's closed list below.

## 6. What Part 13 discharged (do not redo)

| #   | Promise                                                                                                                                                            | Discharged at |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------- |
| 1   | `unsafe` meaning, the unsafe actions, soundness vs safety, `unsafe_op_in_unsafe_fn`                                                                                | 13.01.01      |
| 2   | Raw pointers, `&raw const`/`&raw mut`, `addr_of!`, arithmetic, conceptual provenance, Miri named                                                                   | 13.02.01      |
| 3   | `Fat pointer` (03.07.01), `Static item` (02.01.01), `Unspecified field order` (02.03.01), `Niche optimization` (04.02.01), `Transparent representation` (07.09.01) | 13.03.01      |
| 4   | `UnsafeCell` (08.05.01); invariants, `# Safety` docs, unsafe traits, manual `Send`/`Sync`                                                                          | 13.04.01      |
| 5   | `MaybeUninit`, `ManuallyDrop`, `NonNull`                                                                                                                           | 13.05.01      |
| 6   | Capstone 4a — a safe `Vec` over an unsafe core                                                                                                                     | 13.05.02      |
| 7   | `C ABI` (01.01.02); FFI both directions; Capstone 4b                                                                                                               | 13.06.01      |
| 8   | `Default type parameter` (07.01.01); `GlobalAlloc`, the stable `Allocator` API, arenas                                                                             | 13.07.01      |
| 9   | 10.07.01's ordering, `fence` and `ABA problem` pointers; spinlock; lock-free introduction                                                                          | 13.08.01      |
| 10  | `no_std`, the `core`/`alloc` split, panic handler, freestanding basics                                                                                             | 13.09.01      |

All eight `(full: X)` glossary pointers listed in STATE-13 §11 are now discharged.

## 7. Running examples — reuse, never replace

### Canonical data

Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`, sum `51`. Sum after `push(12.0)`
= `37.5`. Two-element subset `[7.0, 21.5]` sums `28.5`.
Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
`68 C3 A9 6C 6C 6F`. (Deliberate UTF-8 test string; the English-only rule targets stray
non-English words, not this datum.)
P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available `5 → 12`
after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus `" reorder"`
when `needs_restock`. `LOW_STOCK = 5`.
P4/C1/C2 fixture: nine lines — TRACE auth, DEBUG cache, INFO auth, WARN disk, ERROR cache,
INFO db, blank, BOGUS db, WARN disk. Blank line 7 skipped silently; line 8 the only failure
(`unknown level`). 7 entries, 1 failure; levels TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1;
services auth 2, cache 2, db 1, disk 2. Text report 12 lines; JSON summary
`{"entries":7,"failures":1}`. Non-blank 1-based line numbers `[1,2,3,4,5,6,8,9]`; blank
count 1.
P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
`DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
`subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`.
Integer fan-out datum `1..=100`: quarters sum 325 / 950 / 1575 / 2200, total 5050; sum of
squares 338350; sum of squares to 10 = 385; first five squares `[1,4,9,16,25]` sum 55.
Three-worker five-increment counter total 15.

### Canonical shapes (reprint, do not reinvent)

```text
fn parse_reading(text: &str) -> Result<f64, &'static str>  // "empty input"; "not a number"
fn mean(readings: &[f64]) -> Option<f64>
fn total(readings: &[f64]) -> f64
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
`growth_events`, `bench-demo`; Part 11's `SumLater`, `Signal`/`QueueWaker`/`TaskSignal`,
`Executor`, `Staged`, `Record`, `Moveable`/`Pinned`, `Pause`, `Command` actor, `Fetch`/
`LocalFetch`, the boxed-erasure `Fetch`; Part 12's `sum_of!`, `total_fn!`, `total_of!`,
`zip_totals!`, `twice!`/`triple!`, `readings!`, `assert_total!`, `report!`, `temperature!`,
the `Describe` derive, `#[announce]`, `ReadingList`, `b-demo`'s generated table,
`const fn total`/`mean`, `FixedReadings<N>`, `Buffer<N>`.

Capstone 1 `c1-log-tool` = `c1-core` + `c1-cli` under a virtual root (resolver 3,
`workspace.package`, `workspace.dependencies`), `rust-toolchain.toml` pinned 1.100.1,
`c1-core`'s additive default-on `serde` feature, `#[tracing::instrument(skip(text))]`,
`c1-cli`'s `EnvFilter::try_from_default_env` → `info` fallback and `Box<dyn Error>` seam.
Capstone 2 `c2-pipeline` = `c2-core` + `c2-cli`. `Entry` gains a `line` field (the sort key);
`analyze_concurrent(text, workers)`, `Report::from_partials`, `WorkItem`, `Partial`, `Fetch`/
`LocalFetch` + `fetch_targets`; bounded `sync_channel(workers * 2)`, a `Mutex<Receiver>`
whose lock covers only the `recv`, scoped workers returning private partials, producer drops
the sender to terminate.
Capstone 3 `c3-service` = `c3-core` + `c3-server`. Core synchronous (`Level` with
`ALL`/`parse`/`tag`, `ParseError`, `Entry`, `Failure`, `parse_entry`, `FIXTURE`, `Report`
with `analyze`/`level_counts`/`service_counts`/`render_text`/`summary`/`render_json`,
`Summary`, `trait Fetch`, `LocalFetch::fixture`, `fetch_targets`); server owns the runtime
(`MAX_CONNECTIONS = 4`, `IDLE = 5s`, `Response`, `dispatch`, `write_response`, `handle_line`,
`handle_connection`, `serve`, `serve_addr`, `write_request`, `read_response`, `demo`,
`handle_http`, `write_http`), thin `main.rs` (`--serve`), `tests/service.rs`.

### New in Part 13 and reusable

13.01.01: `total(&[f64])` with a deliberate assert panic; the smallest `&raw const` block;
`total_unchecked` (bounded `get_unchecked` loop); `unsafe fn read_at` with a `# Safety`
section under `#![deny(unsafe_op_in_unsafe_fn)]`; `sum_of_first` (clamped, sound for every
input); `Box::leak` + `mem::forget`; `unsafe trait ZeroIsValid` + `fn zeroed<T>`;
`static mut TOTAL` via `&raw`. The unsound `fn nth` do-not-run exhibit.
13.02.01: four creation doors on `readings`; `Tag` with a `Drop` trace contrasting
assignment / `ptr::write` / `ptr::replace`; null/dangling/misaligned inspection;
`total` by `base.add(i)` plus a `cursor != end` walk and `offset_from`; a `map_addr` tagged
pointer; `copy_nonoverlapping`/`swap`/`swap_nonoverlapping`; `cast_const`/`cast_mut`.
Exercises: `reverse_in_place`, `Tagged<'a>` with `PhantomData<&'a f64>`.
13.03.01: `report::<T>`; `Declared`/`Regrouped`; `#[repr(C)] Record` with runtime offsets;
`#[repr(transparent)] Celsius` with a smart constructor; `#[repr(C, packed)] Packed`;
`#[repr(align(16))] Aligned`; niche and fat-pointer measurements; `const TOTAL`/`static SEED`/
`static mut RUNNING`; `#[repr(C)] union Reading`. Exercises: a portable `audit`.
13.04.01: `split_readings` (the disjoint-halves safe wrapper); `NonEmpty` with a private
buffer and an unchecked `first`; `SharedTotal` over `UnsafeCell`; a sealed `SplitPoint`
unsafe trait with `Halve` and `split_with::<P>`; `Owned` with `unsafe impl Send`.
Exercises: `try_set`, `two_mut`, `ReadingWindow<'a>`.
13.05.01: field-by-field `MaybeUninit<Reading>`; `assume_init_ref`/`assume_init_mut`;
`MaybeUninit<[f64; 3]>` via the safe `as_mut` slice conversion; the two zero doors;
`ManuallyDrop` take/into_inner; `NonNull`'s four constructors; a sound `transmute` round trip.
Exercises: `Fixed<N>` over `[MaybeUninit<f64>; N]` with `Drop`.
13.05.02: package `v-scratch`; `MyVec<T>` with the five-clause invariant, `new`/`with_capacity`/
`grow`/`push`/`pop`/`get`/`len`/`is_empty`/`capacity`/`as_slice`/`as_mut_slice`, `Deref`/
`DerefMut`/`Default`/`Drop`, `unsafe impl Send`/`Sync`; `tests/vec.rs` with nine tests
including two destructor-count tests. Exercises: `truncate`/`clear`, `insert`/`remove`.
13.06.01: package `f-demo`; `#[repr(C)] Record`, `record_value`, `record_count`,
`label_length`, the `unsafe extern "C"` block, `CString`/`CStr`; a C header reference sketch.
Exercises: `reading_magnitude`, `record_total`, `label_create`/`label_release`.
13.07.01: `Counting` global allocator with a `static` atomic; `Vec<f64, Global>`/`<f64, System>`
and `Box::new_in`; `Bump` (one 64-byte block, `alloc<T>(&mut self) -> Option<&mut T>`);
`IndexArena` with `subtree_size`. Exercises: `Counting` implementing `Allocator`, `Owner`.
13.08.01: a relaxed scoped counter; `Publication` (`AtomicBool` + `UnsafeCell`) with
`unsafe impl Sync`, in Acquire/Release and fence forms; `SpinLock<T>`/`SpinGuard<'a, T>`;
a `Mutex` contrast; `Stack` (Treiber shape, single-threaded, `PhantomData<*mut Node>`);
an `AtomicUsize` ABA demo. Exercises: `CasCell`.
13.09.01: package `n-demo`; `#![no_std]` `Level`/`ALL`/`Entry<'a>`/`Failure`/`parse_entry`/
`level_counts`/`service_count`/`FIXTURE`; the `std` shell. Two non-compiled sketches
(freestanding, `alloc`-using). Exercises: `mean`, `FixedBuf<N>` implementing
`core::fmt::Write`, `render`.

**Reconciliation flag** (extends D7-05/D8-06/D9-03/D10-08/D11-14/D12-07): every Part-08 …
Part-13 type above was defined self-contained from documented behaviour, not quoted from the
repo. Reconcile against the author's carried definitions — especially C2's `Entry.line`, the
fixture timestamps, the `String`-vs-`Cow` storage decision, C3's re-declaration of the whole
analyzer contract, Part 12's `Reading`/`Summary` field lists, and Part 13's `Record`, `MyVec`,
`Level`/`Entry`/`Failure`.

Not carried into P3 (deliberate): `Damaged(u32)`/`Event::Damage`/`"damaged is final"`;
`Store::counts`; `Script`/`run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Owner / status                                                                                       |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1   | empty input                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `ReadingError::Empty`; preserved through Part 13                                                     |
| 2   | not a number                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `ReadingError::NotANumber`; reused 13.09.01 Ex 6                                                     |
| 3   | could not read a value                                                                                                                                                                                                                                                                                                                                                                                                                                                 | retired at 05.02.01; old/new table shown                                                             |
| 4   | no readings                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `ReportError::NoReadings`; reused by `PluginError::NoReadings` and 12.03.01                          |
| 5   | sku is blank                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `InventoryError::BlankSku` / `SkuError::Blank`                                                       |
| 6   | unknown sku                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `InventoryError::UnknownSku`                                                                         |
| 7   | nothing to reserve                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `InventoryError::NothingToReserve`                                                                   |
| 8   | restock must be positive                                                                                                                                                                                                                                                                                                                                                                                                                                               | `InventoryError::RestockMustBePositive`                                                              |
| 9   | restock overflows the count                                                                                                                                                                                                                                                                                                                                                                                                                                            | `InventoryError::RestockOverflows`                                                                   |
| 10  | sold is final                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `InventoryError::SoldIsFinal`                                                                        |
| 11  | transition not allowed                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `InventoryError::TransitionNotAllowed`                                                               |
| 12  | damaged is final                                                                                                                                                                                                                                                                                                                                                                                                                                                       | not migrated                                                                                         |
| 13  | privileged port                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `PortError::PrivilegedPort`                                                                          |
| 14  | out of range                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `PortError::OutOfRange`                                                                              |
| 15  | need exactly three readings                                                                                                                                                                                                                                                                                                                                                                                                                                            | Part 05                                                                                              |
| 16  | unknown command, not a count, expected: `<command> <sku> [count]`                                                                                                                                                                                                                                                                                                                                                                                                      | P3 `CommandError`                                                                                    |
| 17  | duplicate sku                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Part 05; reused unchanged in Part 06                                                                 |
| 18  | negative reading, not finite                                                                                                                                                                                                                                                                                                                                                                                                                                           | Part 05/06 pipelines                                                                                 |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                                                                                                                                                                                                                                                                                                                                                                                   | P4 `ParseError`; reused 09.05.01, 09.09.01, 10.08.01, 11.09.01, **13.09.01**                         |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                                                                                                                                                                                                                                                                                                                                                                                             | `Summarize` / `Display` for `Stock`                                                                  |
| 21  | stage {name}: {cause}                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `StageError`                                                                                         |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                                                                                                                                                                                                                                                                                                                                                                                             | `Plugin::banner` default                                                                             |
| 23  | {name}: {summary}                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `Summarize::headline`                                                                                |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`                                                                                                                                                                                                                                                                                                                                                                       | asserted whole-text 07.11.01                                                                         |
| 25  | [scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57                                                                                                                                                                                                                                                                                                                                                                                           | 08.01.01 owned-registry demo                                                                         |
| 26  | drop {name} / dropping {name} / session end / holder end / buffer closed / reclaim {name} / {label}: {n}                                                                                                                                                                                                                                                                                                                                                               | Part 08 guard and destructor traces; `drop {}` reused 13.01.01, 13.02.01, 13.05.01, 13.05.02         |
| 27  | already borrowed: BorrowMutError                                                                                                                                                                                                                                                                                                                                                                                                                                       | 08.05.01 conflict panic — paraphrased and flagged                                                    |
| 28  | child sees parent {bool} / parent strong {n} / root strong {n}                                                                                                                                                                                                                                                                                                                                                                                                         | 08.04.01 / 08.05.01 / 08.07.02                                                                       |
| 29  | bad reading                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 09.01.01 source-chain wrapper                                                                        |
| 30  | blank host                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 09.01.01 Ex 8 `ConfigError::BlankHost`                                                               |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                                                                                                                                                                                                                                                                                                                                                                                    | 09.09.01 `render_text`; reused byte-for-byte 10.08.01, 11.09.01, **13.09.01**                        |
| 32  | worker panicked / worker failed / A panicked / B panicked / worker gone / receiver gone / sender gone / stage gone / workers gone / receiver lock poisoned / lock poisoned / poisoned                                                                                                                                                                                                                                                                                  | Part 10 `expect` messages; `worker failed` reused 13.01.01/13.04.01, `lock poisoned` reused 13.08.01 |
| 33  | worker failed mid-update / scoped worker failed / negative reading                                                                                                                                                                                                                                                                                                                                                                                                     | Part 10 deliberate panic messages                                                                    |
| 34  | String writes are infallible / summary cannot fail to serialize                                                                                                                                                                                                                                                                                                                                                                                                        | 10.08.01 `expect` messages                                                                           |
| 35  | total {n} / successes {n} total {v} / worker {i}: ok / worker {i}: panicked / poisoned: {bool} / recovered value {n} / recovered total {v} / timed out / flag is {bool} / init runs {n} / owners {n} / owners after {n}                                                                                                                                                                                                                                                | Part 10 observation lines                                                                            |
| 36  | signal lock poisoned / counter lock poisoned / task set poisoned / a live task must have a pending wake / waker sender dropped / every task finished / semaphore closed                                                                                                                                                                                                                                                                                                | 11.03.01, 11.09.01                                                                                   |
| 37  | task failed / blocking task failed / server task failed / collector failed / producer failed / doubler failed / filter failed / processor failed / watcher failed / actor failed / actor replied / count reported / receiver alive / processor alive / actor alive / watcher alive / server alive / sender sent                                                                                                                                                        | Part 11 `expect` messages                                                                            |
| 38  | deliberate task failure                                                                                                                                                                                                                                                                                                                                                                                                                                                | 11.05.01                                                                                             |
| 39  | runtime build failed / bind failed / local addr failed / accept failed / connect failed / server read failed / server write failed / client read failed / client write failed / not utf-8 / no response / bad count / short response / bad response                                                                                                                                                                                                                    | 11.05.01, 11.09.01 I/O strings                                                                       |
| 40  | ok {n} / err {message} / absent / missing target / unknown command / unknown level                                                                                                                                                                                                                                                                                                                                                                                     | 11.09.01 protocol surface — a contract                                                               |
| 41  | unknown argument {other} / server stopped                                                                                                                                                                                                                                                                                                                                                                                                                              | 11.09.01                                                                                             |
| 42  | auth: done / cache: done / done done / winner {value} / done / timer / got {value} / stopped / gave up / initial {v} / latest {v} / latest again {v} / first poll / second poll / attempt {n} / poll {n} / call {n} / counter {n} / sum / pending / ready {v} / after one poll / after calling greet / greet ran / after awaiting / built {n} / nothing ran / relocated / contents / wake fired / aborted / slow timed out / fast ok / total {v} / count {n} / elapsed | Part 11 observation and acceptance lines                                                             |
| 43  | b.log: cache document / a.log: auth document / missing: absent                                                                                                                                                                                                                                                                                                                                                                                                         | 11.08.01 crawl demo                                                                                  |
| 44  | total mismatch                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 12.01.01/12.01.02 `assert_total!`, `check_total!` — a contract                                       |
| 45  | reading() ran / tick / matched / both totals matched / all totals matched / empty len {n} / caller temp {n} / macro total {v} / outer total {v} / inner total {v} / expected / slice -> {v} / subset -> {v} / readings -> {v}                                                                                                                                                                                                                                          | 12.01.01–12.01.02                                                                                    |
| 46  | unsupported unit: use celsius or fahrenheit                                                                                                                                                                                                                                                                                                                                                                                                                            | 12.01.02 `temperature!` `compile_error!` — a contract                                                |
| 47  | celsius {n} / fahrenheit {n}                                                                                                                                                                                                                                                                                                                                                                                                                                           | 12.01.02                                                                                             |
| 48  | Describe supports named-field structs only                                                                                                                                                                                                                                                                                                                                                                                                                             | 12.02.01 derive rejection — a contract                                                               |
| 49  | `Reading { label: String, value: f64 }` / `Summary { entries: usize, failures: usize }` / `Filter { minimum: u32 }` / `Empty {  }`                                                                                                                                                                                                                                                                                                                                     | 12.02.01 `describe()` renderings; `Empty { }` has a deliberate double space                          |
| 50  | announce takes no arguments / twice takes no arguments                                                                                                                                                                                                                                                                                                                                                                                                                 | 12.02.02 attribute-argument panics                                                                   |
| 51  | enter {name} / leave {name} / hello world                                                                                                                                                                                                                                                                                                                                                                                                                              | 12.02.02 `#[announce]` output                                                                        |
| 52  | fixture is readable / OUT_DIR is set / generated table is writable                                                                                                                                                                                                                                                                                                                                                                                                     | 12.03.01 build-script `expect`s                                                                      |
| 53  | fixture lines {n} / non-blank {n} / blank {n} / extra feature on / extra feature off / source generated / debug assertions {bool} / count unknown / tracked reports its caller: {bool} / two call sites differ: {bool} / kept / conjunction                                                                                                                                                                                                                            | 12.03.01                                                                                             |
| 54  | compile time {v} / run time {v} / same {bool} / agree {bool} / wrapping {n} / checked {Option} / saturating {n} / pointer bits {n} / pointer bytes {n} / consistent {bool} / empty / small / large / zero                                                                                                                                                                                                                                                              | 12.04.01                                                                                             |

New in Part 13 (collected at session end per S12-D20):

| #   | String                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Owner                                                                                         |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 55  | index {i} is out of range / index {index} is out of range                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 13.01.01 Programs A and D — contracts                                                         |
| 56  | finite reading                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 13.03.01 `Celsius::new` `expect`                                                              |
| 57  | split point is out of range                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 13.04.01 `split_readings` assert — a contract                                                 |
| 58  | raw borrow is never null                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 13.05.01 Program F `expect`                                                                   |
| 59  | capacity overflows the layout / capacity was valid / capacity overflow                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 13.05.02 `MyVec` — contracts                                                                  |
| 60  | index out of bounds                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 13.05.02 Ex 7 `insert`/`remove` assert (same text as the library's index panic, deliberately) |
| 61  | literal has no interior NUL / no interior NUL / ASCII is valid UTF-8                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 13.06.01 `expect` messages                                                                    |
| 62  | capacity is a valid layout / valid layout / room for the first reading / room for the second reading / room for the third reading / root exists / room / wrapper compiles                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 13.07.01 `expect` messages and one acceptance line                                            |
| 63  | spin budget exhausted / publication did not arrive / push retry budget exhausted / pop retry budget exhausted / budget                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 13.08.01 bounded-retry failures — contracts                                                   |
| 64  | writer only receives valid UTF-8 / valid UTF-8                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 13.09.01 `FixedBuf::as_str` `expect`                                                          |
| 65  | Part 13 observation and acceptance lines (see §10.7 for the numeric anchors): total 25.5 / empty 0 / same true / left 14 / right [43.0, -6.0] / after push 37.5 / owned 37.5 / value offset 8 / flag offset 16 / size 24 / align 8 / size 9 / align 1 / offset 1 / thin 8 slice 16 object 16 / view bytes 24 / nonzero bytes 3 / audit true / portable true / option bool 1 / option maybe 2 / borrowed 21.5 / owned 33.5 / staged 0 / round trip true / agrees with to_bits true / total 51 / span 3 / walked 3 / allocations 1 / header cost 0 / subtree 4 / handles 4 / total 15 / observed 25.5 / held true / released true / spin total 25.5 / mutex total 25.5 / cas ok true / now 99 / abs 3 / len 8 / total 64.5 / label length 8 / bytes 6 / chars 5 / released / entries 7 / failures 1 / info 2 / warn 2 / disk 2 | 13.01.01–13.09.01                                                                             |

## 9. Facts already stated — do not contradict

Parts 01–12 are condensed here; Part 13 additions follow.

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
method `next`; `for` desugars through `IntoIterator`; adaptors are lazy; permanent exhaustion
is not a trait promise. `sort` stable, `sort_unstable` in place; derived `Ord` compares in
declaration order; `binary_search` on unsorted input is unspecified; `dedup` removes
consecutive only.

**Part 07.** Monomorphization is a strategy, not a guarantee; the guarantee is static
per-type checking. Bounds assumed in the body, proved at each call site. Coherence: at most
one impl per trait per type; orphan rule; no specialization on stable. Trait ladder
`Copy: Clone`, `Eq: PartialEq`, `Ord: Eq + PartialOrd`, `Error: Debug + Display`. `f64` is
`PartialEq`/`PartialOrd`/`Hash`/`Copy`/`Default` — not `Eq`, not `Ord`. `Hash`/`Eq` agreement
is one-directional. `Display` never derivable; never implement `ToString`. `From` → `Into`,
`TryFrom` → `TryInto` blankets. Associated types are outputs; parameters are inputs.
Associated consts and GATs make a trait not dyn compatible; `where Self: Sized` escapes.
Trait objects are DSTs behind a fat pointer; vtable layout is an implementation detail.
Every generic parameter has an implicit `Sized` bound; `?Sized` opts out.
`repr(transparent)` makes layout equivalence a guarantee; a type alias introduces no new
type. `!` is stable in general position, uninhabited, coerces to any type; `Infallible` is an
alias. HRTB `for<'a>` late-binds; `Fn(&str)` elides to `for<'a> Fn(&'a str)`.

**Part 08.** `Box<T>` uniquely owns one allocation; moving a box copies the pointer.
Move-out-of-deref is a `Box`-only special case (E0507 otherwise). Recursive types need
indirection (E0072). `Box::leak` yields an unbounded-lifetime reference; leaking is safe.
`Deref` powers three mechanisms; array-to-slice is unsizing, not deref coercion; nearer
levels win; inherent before trait. Destructors are two phases; locals reverse declaration;
struct fields declaration order; closure captures and `Vec` element order unspecified.
`Copy` + `Drop` E0184; move-out-of-`Drop` E0509; explicit `.drop()` E0040. `let _ = guard`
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
structurally; `&T: Send` iff `T: Sync`; `MutexGuard` is **not** `Send`; a bare `dyn Trait`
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

**Part 11.** Async is different, not better. A thread is preempted by the OS anywhere; a task
yields to a library scheduler only at an `.await`. The four I/O models are blocking,
non-blocking with busy polling, readiness notification and completion; runtimes build on the
last two, the language on none. std ships no runtime. Futures are inert; dropping cancels.
`poll` returns `Ready`/`Pending`, never blocks; `Pending` obliges a wakeup; do not poll after
`Ready` (unspecified, never UB); only the most recent waker should be scheduled; wakeups may
coalesce. An async body compiles to an anonymous state machine whose **data format is
unspecified**; `?`/`return` affect the future's output; `break`/`continue` cannot escape.
`Wake` is the safe door; `RawWaker`/`RawWakerVTable` are the `unsafe` door. An executor's
no-hang invariant: every live task is queued or has a wake in flight. Pinning is a **library
contract**, not compiler magic; `Unpin` is consulted on the pointee; `PhantomPinned` opts out
but **prevents nothing by itself** — the prevention is private fields plus a pinned-only
API; `Pin<Box<T>>` and `Pin<&mut T>` are always themselves `Unpin`; three doors; structural
pinning brings four obligations; the drop guarantee forbids reusing storage before the
destructor runs; leaking is sound, inhibiting a destructor is not. Tokio: three flavours;
the entry attribute expands to a builder plus `block_on`; `spawn` needs `Send + 'static`;
`join!` waits for all in written order; `try_join!` returns early; `select!` takes the first
and cancels the rest; none spawns anything. `sleep` has ms granularity, cancelled by
dropping, needs an enabled timer and polling inside the runtime. Async channels keep Part
10's semantics; async guards **are `Send`**. std has no stable async-iterator trait.
Cancellation is ownership; cancel safety is per-method; `abort` schedules cancellation at
the next suspension and the task may finish first; `spawn_blocking` cannot be aborted. AFIT
makes a trait not dyn compatible; the erasure door is
`Pin<Box<dyn Future<Output = T> + Send + 'a>>`. A std guard across an await makes the future
non-`Send`. Async is for waiting, a thread pool is for computing.

**Part 12.** A declarative macro matches **token structure**, not values, and expands before
type checking. Rules are tried in written order, first match transcribed, **no backtracking**,
**no lookahead**. Fifteen fragment specifiers with fixed follow sets; a forwarded capture
becomes an **opaque AST** except `ident`/`lifetime`/`tt`. **Mixed-site hygiene**: locals and
labels at the definition site, items and paths at the invocation site; `$crate` changes
lookup, not visibility. Textual scope begins after the definition; path-based scope is earned
by `#[macro_export]` or a `use` re-export. `stringify!`'s rendering **may change**;
`compile_error!` fails compilation with your message. A procedural macro must live in the
root of a `proc-macro` crate, cannot be used from it, and its entry point is a `pub fn` over
token streams with the Rust ABI. It must return syntax, panic, or loop endlessly — **panics
are caught, endless loops hang the compiler**. A derive **appends** items; an attribute macro
**replaces** its item; a function-like macro has no matcher and no follow sets. Output is
**unhygienic**: use absolute paths. Testing is two-layered. Body wrapping does not capture
`return`. A package with a build script is compiled twice — script for the **host**, package
for the target; `OUT_DIR` is its only writable directory and is not cleaned; `cfg!` in a
script describes the host; `rustc-cfg` does not enable a Cargo feature; custom cfgs need
`rustc-check-cfg`. Empty `all()` is true, empty `any()` is false. `#[cfg]` removes an item
unchecked; `cfg!` becomes a literal with both branches checked; `cfg_select!` takes the first
true arm. `#[track_caller]` reports the nearest unattributed caller — a **hint**, lost across
fn-pointer and trait-object coercion, forbidden on `main`. A **const context** must be
evaluated at compile time; `for`, trait methods, capturing closures and `async` are out;
overflow and out-of-bounds are **compile errors in const contexts, in every profile**. A
const fn called elsewhere behaves exactly as if not `const`. `const` names a value with no
promised address; `static` names one place for the whole program.

**Part 13 additions (new — do not contradict).**

`unsafe` is a **proof obligation**, not a permission switch. It unlocks a short list of
operations and disables **no** other check — types, lifetimes, ownership, moves, destructors
and every borrow of a reference are checked as before. The Reference lists **eight** unsafe
actions; the Book's five superpowers are a subset that omits the `target_feature` call rule,
declaring an `extern` block and applying an unsafe attribute. `unsafe fn`/`unsafe trait`/
`unsafe static` **define** conditions; `unsafe {}`/`unsafe impl`/`unsafe extern`/wrapped
attributes **discharge** them. `unsafe_op_in_unsafe_fn` **warns** in edition 2024;
`static_mut_refs` **denies**; `unused_unsafe` and `unnecessary_transmutes` warn.
**Safe** describes a signature; **sound** describes an implementation no safe caller can
break, quantified over _all_ safe inputs. A panic is defined and testable; **UB has no
diagnostic** and no required symptom. Safe code may leak, forget, abort and never call your
methods; **types may not rely on `Drop` for soundness**.

A raw pointer is an **address plus provenance**. It may be null, misaligned or dangling,
carries no lifetime, is `Copy`, and is **neither `Send` nor `Sync`**. Creating one is safe;
using one is not. The raw borrow operators create no intermediate reference and **must** be
used where a reference would be invalid or would introduce an aliasing assumption you cannot
honour; `addr_of!` is the older, soft-deprecated spelling. A read needs non-null, aligned,
dereferenceable, initialized and aliasing-compatible; a reference conversion additionally
needs the reference's discipline for its whole life. `*ptr = value` **drops** the old value;
`ptr::write` does not; `ptr::replace` moves it out; `ptr::read` bitwise-copies it.
`add`/`sub`/`offset` must stay inside one allocation; **one past the end is legal to hold and
compare, never to load**. The `wrapping_` forms are always safe to call and never safe to
dereference outside their provenance. Provenance has spatial, temporal and mutability
components; derivation **shrinks, never grows**. `addr`/`with_addr`/`map_addr` change
addresses while keeping permission; `expose_provenance`/`with_exposed_provenance` are the
weaker opt-out. Both sets are **stable**. Copy and swap functions differ on **overlap**;
prove distinctness or use the overlapping form.

Alignment is a power of two; size is a multiple of alignment. The default representation
promises **nothing** about field order or offsets, and comparing two permuted structs will
not reveal reordering. `repr(C)` gives declaration order and computable offsets — compute
them from the target's alignments, never from literals. `repr(transparent)` makes a
single-field wrapper's layout equivalence a guarantee. `repr(packed)` removes padding **and**
the alignment guarantee together, so references to its fields are illegal; `repr(align(N))`
buys an address boundary with tail padding. Niche optimization and fat-pointer **width** are
observations; the guarantees are that `Option<&T>` can hold a reference and that a wide
pointer carries metadata. `const` names a value with no promised address; `static` names one
place; `static mut` adds a **global** exclusivity obligation and edition 2024 denies
references to it. A union is one storage with several views: writing is safe, reading is
unsafe, and a read is sound only for the field written or when every stored pattern is valid
for the field read.

Build safe surfaces, not audited call sites. Reason about **invariants** and ask who could
break each one; a private field has a finite readable answer, a public field has none.
`# Safety` publishes an obligation; `SAFETY:` comments discharge one at a specific block;
`# Panics` and `# Errors` are separate safe-side contracts. A safe wrapper is sound when the
check lives **inside** it. Soundness is **non-local**: a safe method can break an invariant
an unsafe block relies on, so **privacy is the boundary**. `UnsafeCell` is the only legal
exception to shared-reference immutability; it enforces nothing, is **never `Sync`**, and is
`Send` when its contents are. An `unsafe trait` lets a safe generic function rest on
implementors' promises; sealing with a private supertrait keeps the set readable. `Send`
needs uniqueness and `T: Send`; `Sync` needs a read-only shared surface and `T: Sync`. A
marker records an intent and **enforces nothing**.

The compiler assumes every value is valid for its type. `MaybeUninit<T>` removes that
assumption at the same size, alignment and ABI. **Uninitialized memory has no fixed value**,
so assuming initialization even for an integer is UB; padding is the exception. `write` is
**safe**; the four `assume_init*` doors are unsafe and differ by ownership; none can
initialize. **Dropping a wrapper never drops its contents.** `mem::zeroed` is unsafe because
it claims validity immediately; `MaybeUninit::zeroed` is safe and defers the claim.
References, boxes, fn pointers, `NonNull`, non-zero integers, uninhabited types and
zero-skipping enums have **no valid zero**; **`bool` and `char` do**. `ManuallyDrop` inhibits
a destructor and **keeps `T`'s bit validity** — it is not an uninit tool; `into_inner` is
safe, `take` and `drop` are unsafe and make the wrapper unusable. `NonNull` promises non-null
and nothing else, is covariant, and is neither `Send` nor `Sync`; `dangling` supplies an
aligned placeholder, **not a sentinel**. `transmute` checks size and nothing else.

A growable buffer is a header owning one allocation with an invariant stating which slots
are initialized. `Layout::array` rejects oversized requests; `alloc` needs a non-zero size;
`realloc`/`dealloc` need the matching layout and a live block. Zero capacity and zero-sized
elements **never allocate**. `push` writes then increments; `pop` decrements then reads.
`Drop` drops the live prefix, then frees the block once. Test **properties and destructor
counts**; the capacity trace is your policy, not a library promise.

An ABI is the agreement letting separately compiled code call each other; `"C"` is the
platform's convention and Rust's own is unspecified. `unsafe extern` asserts the signatures;
**the linker matches names, not types**, so a mismatch is UB rather than a build failure.
Functions in an external block are implicitly unsafe; marking one `safe` moves the whole
obligation to the marker's author. Exporting needs a C-ABI body plus an unmangled name
asserted with a wrapped attribute. A `#[repr(C)]` record has computable offsets; use
fixed-width integers, layout-compatible fields and pointers rather than references.
`CString` owns and terminates, `CStr` borrows and requires a terminator; interior NUL is a
value-shaped failure, and the pointer from a `CString` **borrows its owner**. State who
allocates, reads, writes and frees for every crossing pointer, and **pair each allocator with
its own deallocator**. A panic must not unwind into a `"C"` frame. **UB on the foreign side is
UB for your whole program.**

A layout is a size and an alignment; the block must be freed with the layout it was allocated
with. `GlobalAlloc` has two required methods; install it with an attribute on a `static`,
**once per crate graph** — an application's decision, not a library's. The default global
allocator is unspecified; `cdylib`/`staticlib` default to `System`; the module functions are
**not** direct calls on the declared allocator. `Allocator` returns
`Result<NonNull<[u8]>, AllocError>`, permits zero-sized layouts, and its contract is written
in **equivalence, currently-allocated, invalidated and fitting**. No allocating method may
unwind, and the allocator must not touch memory it handed out. `Vec<T, A = Global>` is why
nobody types the allocator parameter; the `_in` constructors supply a different one and the
allocator is part of the type — a slice view forgets it. A bump arena owns one block and moves
an offset: allocation is a comparison and an addition, there is **no per-object free**, and
usage is the **high-water mark**. An index arena trades a stale-handle hazard for stable
`Copy` handles; a bump arena trades handle stability for no hazard at all.

Atomicity is a property of one location; visibility comes from **happens-before**, established
by program order, a Release/Acquire pair, or thread creation and joining. **An atomic flag
does not make its payload atomic** — without the edge the payload accesses are a data race.
`Relaxed` gives atomicity only; `Release` publishes prior writes on a store; `Acquire` consumes
them on a load; `AcqRel` does both for a read-modify-write; `SeqCst` adds one total order. A
fence orders memory around a relaxed access; a **compiler fence orders the compiler only**. A
spinlock is `AtomicBool` plus `UnsafeCell`, Acquire on acquire and Release on release, with a
guard whose drop releases; its `Sync` impl is a written argument, it is **not reentrant**, and
**`Mutex` is the right default**. A Treiber stack's compare-exchange logic is short; its
**reclamation problem** is the real work, answered by hazard pointers or epoch-based
reclamation. **ABA** is a compare-exchange succeeding on a value that returned to its
original: tagging detects it, delayed reclamation makes the dereference safe, and a correct
structure usually needs both. **Lock-free is not wait-free**, and neither is faster by
default.

`#![no_std]` removes the `std` dependency and swaps the prelude to `core`; **the language is
unchanged**. `core` assumes nothing, `alloc` assumes a global allocator, `std` assumes an
operating system, and `std` re-exports the two below. Sorting code by assumption extracts a
core: parsing and counting are `core`, collecting is `alloc`, printing and files are `std`.
`HashMap` is `std` because its default hasher draws an OS seed. `alloc` requires an allocator
the **binary** supplies; a library states the requirement and never installs one. A
freestanding binary supplies a panic handler (`fn(&PanicInfo) -> !`, exactly one per program,
never returning), an entry point, and an allocator if it uses `alloc`. Without an unwinder a
panic halts and destructors do not run on that path. Formatting into a supplied buffer is
`core`; `println!` is not.

## 10. Verification debt

Nothing in Parts 03–13 was compiled. Compiler, Clippy, libtest and panic output shown in
pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not. Never
invent an error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
Author action: paste it here when available. Known shape: several compiler-behaviour claims
plus hand-derived numeric output.

### 10.2 Parts 04–09 (carried, still open)

The full V4 … V9 tables lived in `PROJECT-STATE-11.md` §10.2–§10.7 and remain open. Summary:
V4 `Option`/`Result` `Copy`, range exhaustiveness, pattern rejections, `let`-chain
temporaries, derive-bypasses-constructor; V5 panic transcripts, `?`/`From` mechanics, `Error`
supertraits, thiserror/anyhow mappings, libtest behaviours, doc-test rules, privacy and Cargo
resolution, `dbg!`/backtrace/`track_caller`; V6 capacity traces, E0502 wording, UTF-8
boundaries, map/set ordering, closure capture and coercion, iterator contracts, sort/search
behaviours; V7 monomorphization, resolution order, `use<>` captures, APIT/RPIT restrictions,
`f64` trait set, conversion reflexivity, GATs, trait-object widths, never-type and ZST sizes,
HRTB elision; V8 deref-move, size observations, `Box::leak`, blanket `From` bounds,
E0072/E0507/E0040/E0184/E0509 wording, `Rc`/`Weak` counts, `RefCell` guard timing, `Cow`
forwarding, list drop and arena handles; V9 API-guideline mappings, doc-test counts, tracing
builder names, serde attribute semantics, I/O contracts, feature syntax, everyday-crate
signatures, profile switches, Capstone 1 wiring.

### 10.3 Part 10 — V10 (still open)

V10-01 scoped-thread signatures and auto-join · V10-02 `Arc`/`Mutex`/`RwLock` surfaces and
guard auto traits · V10-03 `Condvar`/`Once`/`OnceLock` surfaces · V10-04 `Send`/`Sync`
derivation and the standard-type matrix · V10-05 `mpsc` surfaces and error renderings ·
V10-06 `Barrier` and `try_lock` · V10-07 rayon method-level APIs · V10-08 atomic surfaces and
ordering · V10-09 Capstone 2 wiring · V10-10 every Part-10 doc URL not actually fetched.

### 10.4 Part 11 — V11 (still open)

| ID     | Claim                                                                                                                                                                                                                                                                                                                             | Page     |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V11-01 | Tokio three-feature manifest; the attribute expansion; `join!` tuple order and rotation; `sleep` granularity; Program D's determinism argument                                                                                                                                                                                    | 11.01.01 |
| V11-02 | `Context::from_waker`/`Context::waker` signatures; `Poll` variant docs and `Debug`; `poll_fn`/`IntoFuture` bounds; `Pin::new`'s `Unpin` requirement; the Reference `await` section; poll counts across await chains                                                                                                               | 11.02.01 |
| V11-03 | `Wake` dyn-compatibility wording; `Waker::from` bounds; happens-before and coalescing; the channel executor's no-hang argument; `Pin<Box<dyn Future>>` construction                                                                                                                                                               | 11.03.01 |
| V11-04 | `Pin` method surface (`Pin::as_ref` used in Ex 7 — highest risk); `Box::into_pin` version unasserted; `PhantomPinned` auto impls beyond `!Unpin`; whether a specific generated future is `Unpin` (never asserted)                                                                                                                 | 11.04.01 |
| V11-05 | `runtime::Builder` methods and `Runtime::block_on` receiver; `spawn`'s where-clause; `select!` and `timeout` **not demonstrated here** (D11-11); `TcpListener::local_addr`; `AsyncBufReadExt::lines`, `interval`, `sleep_until`, `io::split`, `JoinSet`, `spawn_blocking` named only; `catch_unwind` around a `Sleep` constructor | 11.05.01 |
| V11-06 | `tokio::sync::Mutex::new` and `.lock().await` used from established behaviour; `watch::changed()` return type deliberately unasserted; broadcast lagging variants unasserted; `Semaphore`/`Notify`/`RwLock`/`Barrier`/`OnceCell` roles only; the four `sync/*` URLs                                                               | 11.06.01 |
| V11-07 | `tokio::time::timeout` exact return/error type — only `Ok`/`Err` asserted; `select!` full syntax beyond the fetched branch shape; `RecvError` rendering; `JoinSet` surface. **Largest outstanding debt in Part 11**                                                                                                               | 11.07.01 |
| V11-08 | Async-closure bound syntax deliberately not asserted; the Reference's AFIT dyn-compatibility wording; boxed-future lifetime elision avoided by an explicit `'a`; `async-trait` version unasserted                                                                                                                                 | 11.08.01 |
| V11-09 | `BufReader::read_line` signature and newline behaviour; `BufReader::get_mut`; `Semaphore::new`/`acquire_owned` on `Arc<Semaphore>`; `TcpListener::local_addr`; `#[tokio::test]` default flavour; `io::Error::new` with `ErrorKind::Other`; the HTTP subset's header rendering; the whole `c3-service` workspace and its two tests | 11.09.01 |
| V11-10 | Every Part-11 doc URL not in the fetched set; `tokio-stream`/`futures`/`async-stream` versions if ever asserted; `once_cell_get_mut` status                                                                                                                                                                                       | all      |

### 10.5 Part 12 — V12 (still open)

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                      | Page               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| V12-01 | Every hand-derived expansion trace; the `readings!`/`assert_total!`/`total_of!`/`zip_totals!` transcriptions; trailing-comma handling; the empty-array inference case; typed-`let` coercions; `to_vec` on an array; `product_of!`'s matcher-`+` with transcriber-`*`; the three macro-rejection wordings; the recursion-limit default (deliberately never given a number)                  | 12.01.01           |
| V12-02 | The mixed-site hygiene table's outcomes; `pub use crate::{...}` re-export of exported macros and the `use mac::{...}` facade; `$crate::total_of!` forwarding with preserved repetition depth; array-temporary lifetime in `check_total!`; `stringify!` rendering of a single identifier                                                                                                    | 12.01.02           |
| V12-03 | Exact `syn` field names — **highest risk in Part 12**: `DeriveInput.ident`/`.data`, `Data::Struct`, `Fields::Named`, `FieldsNamed.named`, `Field.ident`/`.ty`, `Punctuated::iter`; importing `parse_macro_input`; `Vec<TokenStream>` interpolation in `#(#entries),*`; `[String]::join`; the whole `m-describe` workspace building; the `Empty { }` double space; the `Vec<f64>` rendering | 12.02.01           |
| V12-04 | `ItemFn.attrs`/`.sig`/`.block`; `Signature.ident`; `LitFloat`; `Token![,]` and `Token![=>]`; `ParseStream::is_empty`/`parse`; `syn::parse_str`; `syn::Result`; `TokenStream::is_empty`; `proc_macro2::TokenStream::to_string` exact spacing; both crates' tests passing                                                                                                                    | 12.02.02           |
| V12-05 | `Location::caller().line()` return type; `env::var("CARGO_CFG_TARGET_OS")` with `as_deref`; `env!("OUT_DIR")` availability; `include!` inside a module body; `str::lines` counting the blank line; `fs::write` with `&PathBuf`; Cargo auto-declaring manifest features for check-cfg                                                                                                       | 12.03.01           |
| V12-06 | `&READINGS` promotion inside a const initializer; `&mut self` const methods on a local in a const block; `[0.0; N]` with a bare const parameter; `Some`/`None` as const constructors; `N as f64`; a mutable parameter `mut n`; `usize::BITS` as a const initializer; const `panic!`/`assert!`; `<[T]>::len` deliberately avoided in const bodies                                           | 12.04.01           |
| V12-07 | The syn/quote/proc-macro2 **crate front pages were never fetched** (D12-13). Their API-shape claims — the canonical `parse_macro_input!` → `quote!` → `TokenStream::from` shape, `#var` interpolation and `ToTokens`, `#(...),*` repetition, `Span::call_site()` defaults, `format_ident!`, `quote_spanned!`, proc-macro2's unit-testability rationale — are **unverified**                | 12.02.01, 12.02.02 |
| V12-08 | Every Part-12 doc URL not in the fetched set; `trybuild`/`prettyplease`/`cargo-expand` versions if ever asserted; `once_cell_get_mut` status; whether `reference/hygiene.html` exists                                                                                                                                                                                                      | all                |
| V12-09 | The whole V11 table, plus V4–V10 as carried                                                                                                                                                                                                                                                                                                                                                | earlier Parts      |

### 10.6 Part 13 — V13 (new, all open)

13.03.01, 13.04.01 and 13.05.02–13.09.01 were written **without browsing**. Everything below
must be re-verified when tools return, or kept unasserted.

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Page     |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V13-01 | The eight-action list's currency; the four lint levels (fetched); `invalid_reference_casting` never verified and never named; E0133 cited from the Book's own example; every program compiling; every hand-derived output                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 13.01.01 |
| V13-02 | `get_unchecked`'s exact generic signature not re-fetched — only its documented usage form is used; every program compiling; the `Tag` destructor trace; the tagged-pointer relationships                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | 13.02.01 |
| V13-03 | **Written without browsing.** `reference/type-layout.html`, `items/static-items.html`, `items/unions.html`, `attributes/type-system.html` **never fetched in this project**. Power-of-two alignment, size as a multiple of alignment, the `repr(C)` algorithm, transparent equivalence, packed removing padding and alignment, `repr(align)` raising it — stated from established behaviour. `size_of`/`align_of`/`size_of_val`/`align_of_val` doc pages never fetched. The union's nonzero-byte count 3 is hand-derived from the binary64 encoding of 21.5                                                                                                                  | 13.03.01 |
| V13-04 | **Without browsing.** `std::cell::UnsafeCell` and `std::slice::from_raw_parts_mut` doc pages never fetched; `get`/`get_mut`/`into_inner` surface and the `!Sync`/`Send`-when-`T` claim stated from established behaviour; the manual `Send` argument; every program compiling                                                                                                                                                                                                                                                                                                                                                                                                | 13.04.01 |
| V13-05 | Fetched in full — **lowest debt in Part 13**. Remaining: the whole program set compiling; the `as_mut` conversion disambiguated by the type annotation; the two niche size values (docs-asserted)                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 13.05.01 |
| V13-06 | **Without browsing.** `alloc`/`dealloc`/`realloc` signatures and `# Safety` sections; `Layout::array`; **whether `handle_alloc_error` diverges** (the `let … else` blocks depend on it); the whole `v-scratch` package and its nine tests; the growth traces `[4,4,4,4,8,8,8,8,16]` and `[3,3,3,6,6,6,12]`                                                                                                                                                                                                                                                                                                                                                                   | 13.05.02 |
| V13-07 | **Without browsing.** `std::ffi::{CStr, CString, c_char, c_void}` pages; `reference/items/external-blocks.html` and the ABI page; `libc::abs` and `libc::strlen` exact signatures; **the self-export round trip linking in a binary crate — highest risk on the page**; the whole `f-demo` package; Ex 4's offset arithmetic                                                                                                                                                                                                                                                                                                                                                 | 13.06.01 |
| V13-08 | **Without browsing.** `GlobalAlloc`'s own page (the provided methods' exact defaults); `Layout::array`/`from_size_align`; `handle_alloc_error`; `Box::new_in`/`Vec::new_in`/`with_capacity_in`/`allocator()` signatures; **the bump arena's soundness argument** (the `&mut self`-tied borrow proving disjointness, all arithmetic derived from the stored base); `div_ceil` on `usize`; Ex 7's allocation count of 1                                                                                                                                                                                                                                                        | 13.07.01 |
| V13-09 | **Without browsing. The entire `std::sync::atomic` surface has never been fetched in this project** — `Ordering`, `AtomicBool`/`AtomicPtr`/`AtomicUsize`, `fence`, `compiler_fence`, `std::hint::spin_loop`. The happens-before arguments in Programs B–E and Ex 3/5/8; `SpinLock`'s `unsafe impl Sync` and the guard's `Deref`/`DerefMut`; whether `AtomicPtr<T>` is unconditionally `Sync` (the `PhantomData<*mut Node>` marker makes the stack safe either way); `compare_exchange_weak`'s argument order and `Result` shape; the claim that `load` rejects `Release`, phrased as "not permitted" without asserting the mechanism. **Largest unverified area in Part 13** | 13.08.01 |
| V13-10 | **Without browsing.** The `no_std`/`no_main` attributes, the `core`/`alloc`/`std` split docs, `#[panic_handler]`'s signature and uniqueness rule, lang items, preludes — none fetched. Whether the two-target `n-demo` package builds with plain `cargo run`; `str::trim`/`split_whitespace`/`parse::<f64>`/`is_empty` being `core`; `core::fmt::Write`'s `write_str` and `write!` routing; `core::str::from_utf8`                                                                                                                                                                                                                                                           | 13.09.01 |
| V13-11 | Every Part-13 doc URL not in the fetched set (see §3.2's never-fetched list); the whole V11 and V12 tables; V4–V10                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | all      |

### 10.7 Numeric spot-checks — Parts 04–12 (carried, hand-derived)

Load-bearing anchors: Part 04 `21.5` / `-999` / `25.5` / `8.5`, totals `5→12`; Part 05 `8.5`,
test counts `7+2+3+2 = 14`; Part 06 capacity `0,4,4,4,4,8,8,8,8,16`, Store total 5/9,
`[14.0, 43.0, -6.0]`, P4 7 entries and `line 8: unknown level`, 12 tests; Part 07 F `51`, P5
report five lines, 8 tests; Part 08 `37.5`, memo `12586269025`, built 100000, P6 summary
3/2/1; Part 09 fixture 7/1, report 12 lines, JSON `{"entries":7,"failures":1}`, filtered WARN
count 3; Part 10 `5050`, `338350`, `total 15`, `[14.0, 43.0]` / `total 57`, CAS `total 25`,
Capstone 2 baseline 12-line report; Part 11 `25.5`, `51`, `338350`, `5050`,
`325/950/1575/2200`, `[14.0, 43.0]` / `total 57`, the 12-line report and
`{"entries":7,"failures":1}`; Part 12 A `total 25.5`, B `reading() ran`/`14`, C `0`/`7`/`28.5`,
E `0`/`7`/`25.5`/`25.5`, F `[(7.0, 14.0), (21.5, 43.0)]`, `338350`/`385`, `64`/`8` (last two
target-dependent), `fixture lines 9`/`non-blank 8`/`[1,2,3,4,5,6,8,9]`.

### 10.8 Numeric spot-checks — Part 13 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13.01.01 | A `total 25.5` then a panic `index 3 is out of range`; B `21.5` / `same true`; C `total 25.5` / `empty 0`; D `21.5`; E `28.5` / `25.5` / `25.5` / `0`; F `total 25.5` / `still running`; G `0 0`; H `total 25.5`. Ex 2 `21.5`/`same true`; Ex 3 `57`/`51`/`51`/`0`; Ex 4 `21.5`; Ex 5 `Some(21.5)`/`None` and `21.5`; Ex 6 `28.5`/`25.5`/`25.5`/`0`; Ex 7 `Some(18.5)`/`Some(25.5)`/`None`/`None`/`Some(0.0)`; Ex 8 `25.5`/`51`/`0`                                                                                                                                                                                                                                                                                                                             |
| 13.02.01 | A `first 7`/`third -3`/`also first 7`/`[7.0, 43.0, -3.0]`/`owned 12`/`back 12`; B `drop old`/`after assignment`/`after write`/`previous written`/`drop written`/`end of main`/`drop replaced`; C five boolean lines; D `total 25.5`/`span 3`/`walked 3`; E four lines; F four array lines; G `round trip true`/`copies agree true`/`-3`. Ex 2 `21.5`×3/`same true`; Ex 3 `total 25.5`/`span 3`/`one past is null false`; Ex 4 `written`/`drop second`/`assigned`/`drop third`; Ex 5 `21.5`; Ex 6 `total 25.5`/`reclaimed 7`; Ex 7 four arrays; Ex 8 `false 21.5`/`true 21.5`                                                                                                                                                                                    |
| 13.03.01 | A six size/align lines (**align column an observation**); B `declared 16 regrouped 16`/`same true`; C `value offset 8`/`flag offset 16`/`size 24`/`align 8` (alt 4/12/16/4); D `21.5`/`same size true`/`same align true`; E `size 9`/`align 1`/`offset 1`/`value 21.5`; F `size 16`/`align 16`/`padded true`; G `thin 8 slice 16 object 16`/`reference 8 optional 8 same true`/`view bytes 24 align 8`/`first 7`; H `total 25.5`/`static is one place true`/`running 7`; I `size 8`/`value 21.5`/`nonzero bytes 3`. Ex 2 four `true` lines; Ex 3 offsets 0/4/8 size 16 (alt 0/4/8 size 12); Ex 4 five lines; Ex 5 `21.5`; Ex 6 `reference 8 optional 8`/`niche used true`; Ex 7 `audit true`×3; Ex 8 `size 24`/`value offset 8`/`portable true` (alt 16/4/true) |
| 13.04.01 | A `left 14`/`right [43.0, -6.0]`/`[14.0, 43.0, -6.0]`; B `[14.0, 21.5, 0.0]`/`[15.0, 21.5, 1.0]`; C `first 7`/`len 3`/`Some(-3.0)`/`Some(21.5)`/`None`/`len 1`/`first 7`; D `total 25.5`/`after push 37.5`/`owned 37.5`; E `left [7.0, 21.5]`/`right [-3.0, 12.0]`; F `51`. Ex 2 `true`/`false`/`[7.0, 43.0, -3.0]`; Ex 3 `left [7.0]`/`right [21.5, -3.0]`/`[14.0, 24.5, -3.0]`; Ex 4 `21`/`21`; Ex 5 `[14.0, 43.0, -3.0]`; Ex 6 `first 7`/`[7.0, 21.5]`; Ex 7 `[14.0, 21.5, -6.0]`/`true`×3; Ex 8 `len 3`/`Some(21.5)`/`None`                                                                                                                                                                                                                                 |
| 13.05.01 | A `21.5 true`/`option bool 1`/`option maybe 2`; B `borrowed 21.5`/`owned 33.5`; C `[14.0, 43.0, -6.0]`/`total 51`/`same size true`; D `0 false 0`/`staged 0`/`same size true`; E `read held`/`took held`/`drop held`/`owned returned`/`end of main`/`drop returned`; F `aligned true`/`-3`/`new none true`/`from a reference true`/`placeholder null false`/`placeholder aligned true`; G `round trip true`/`agrees with to_bits true`. Ex 2 `[7.0, 21.5]`/`total 28.5`; Ex 3 `converted`/`taken`/`drop inner`/`drop outer`/`end`; Ex 4 `held second`/`drop second`; Ex 5 `21.5`; Ex 6 `21.5`; Ex 7 `true`×3/`false`/`[7.0, 21.5, -3.0]`/`len 3 total 25.5`                                                                                                     |
| 13.05.02 | Nine tests pass; growth `[4,4,4,4,8,8,8,8,16]`. Ex 2 `[3,3,3,6,6,6,12]`/`len 7`; Ex 3 `after pushes 0`/`after pop 0`/`after dropping the popped value 1`/`after dropping the vector 5`; Ex 4 `7`/`[7.0, 21.5]`×2; Ex 5 `len 3`/`drops 0` → `len 3`/`drops 3`; Ex 6 `len 2 drops 3`/`len 2 drops 3`/`len 0 drops 5 cap 8`; Ex 7 `[7.0, 12.0, 21.5, -3.0]`/`7`/`[12.0, 21.5, -3.0]`/`len 3`                                                                                                                                                                                                                                                                                                                                                                       |
| 13.06.01 | A `abs 3`/`len 8`/`same true`; B `43`; C `value size 8`/`count offset 8`/`offset is the alignment true`/`value 21.5`; D `bytes 8`/`round trip readings`/`interior nul rejected true`; package `count offset is the alignment true`/`total 64.5`/`count 3`/`label length 8`/`agree true`/`round trip readings`/`interior nul rejected true`. Ex 2 `3`/`3`; Ex 3 `bytes 6`/`chars 5`/`round trip héllo`/`rejected true`/`empty ok true`; Ex 5 `21.5`; Ex 6 `8`; Ex 7 `25.5`/`64.5`; Ex 8 `label readings`/`bytes 8`/`released`                                                                                                                                                                                                                                    |
| 13.07.01 | A `[7.0, 21.5, -3.0]`/`total 25.5`/`allocated at least once true`; B `global total 25.5`/`system total 25.5`/`boxed 21.5`/`same length true`/`allocators are zero-sized true`; C `total 25.5`/`filled more slots true`/`full true`/`zero-sized always fits true`; D `subtree 4`/`root value 7`/`handles 4`. Ex 2 as A; Ex 3 `same values true`/`b never grew true`/`header cost 0`/`total 25.5`; Ex 4 `total 25.5`/`boxed 21.5`/`len 3`; Ex 5 `wrapper compiles`; Ex 6 `total 25.5`; Ex 7 `total 25.5`/`allocations 1`/`after drop 1`; Ex 8 `total 25.5`/`zero-sized fits true`                                                                                                                                                                                 |
| 13.08.01 | A `total 15`; B `observed 25.5`; C `observed 25.5`; D `held true`/`released true`/`total 21.5`; E `spin total 25.5`/`mutex total 25.5`; F `Some(-3.0)`/`Some(21.5)`/`Some(7.0)`/`None`; G `observed 7`/`cas ok true`/`now 99`. Ex 2 `total 15`; Ex 3 `observed 21.5`/`done`; Ex 4 `free true`/`busy true`/`second attempt true`/`free again true`/`total 21`; Ex 5 `added`; Ex 6 `forgotten`/`reacquired false` → `released`/`total 25.5`; Ex 7 `7`/`28`/`25`/`25`; Ex 8 `observed 25.5`                                                                                                                                                                                                                                                                        |
| 13.09.01 | Shell `entries 7`/`failures 1`/`line 8: unknown level`/`level TRACE 1`/`level DEBUG 1`/`level INFO 2`/`level WARN 2`/`level ERROR 1`/`service auth 2`/`service cache 2`/`service db 1`/`service disk 2`. Ex 2 `Some(8.5)`/`None`; Ex 3 `entries 7`/`failures 1`/`info 2`/`warn 2`/`disk 2`; Ex 6 `total: 25.5`; Ex 7 `total 25.5`/`true`; Ex 8 `entries 7`/`failures 1`/`line 8: unknown level`                                                                                                                                                                                                                                                                                                                                                                 |

`Debug` keeps the trailing `.0`; `Display` omits it. `Empty { }`'s double space (12.02.01) and
`Ready(51.0)`/`Ready(21.0)` (11.02.01) are deliberate, not typos. All elapsed-millisecond
figures in Part 11, all target-dependent widths in Parts 12–13, and every alignment column in
13.03.01 are labelled observations.

## 11. Glossary

`GLOSSARY.md` is extended per page: append-only single-line GFM rows inside a fenced
markdown block (S8-D15 + S10-D16), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` ends at `Runtime equivalence` (12.04.01) —
**Part 12's rows ARE now merged**. Part 13's rows (179, listed below) are **NOT merged**.
Append only genuinely new Part 14 terms; do not re-emit Part 13 rows blindly.

**Duplicates to reconcile before appending Part 14:**

| Term                      | Rows                                                        | Resolution                                                          |
| ------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------- |
| Pinned receiver           | 11.02.01 and 11.04.01                                       | keep one; preserve the later `(full: X)` pointer                    |
| join! (tokio)             | 11.01.01 and 11.05.01                                       | keep one                                                            |
| select! / select! (tokio) | 11.05.01 and 11.07.01                                       | keep one, preserving `(full: 11.07)`                                |
| Ephemeral port            | two rows, one plain and one with `(full: 11.09)`            | keep the pointer form                                               |
| **Safe abstraction**      | 13.01.01 `(full: 13.04.01)` and 13.04.01 plain              | keep one; 13.04.01 owns the full treatment                          |
| **UnsafeCell**            | existing 08.05.01 `(full: 13.04.01)` and a new 13.04.01 row | **update the existing row's definition**, do not append a duplicate |

**Part 13 rows emitted, by page** (term names only, for the author's merge):

| Page     | Rows | Terms                                                                                                                                                                                                                                                                                                                                                                     |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13.01.01 | 20   | Unsafe block; Unsafe function; Unsafe action; Extra safety condition; Proof obligation; Soundness; Unsound; Safety contract; Safety comment; Unsafe op in unsafe fn; Unsafe trait; Unsafe impl; Unsafe attribute; Unsafe extern block; Raw pointer; Raw borrow operator; Invalid value; Mutable static; static_mut_refs; Safe abstraction                                 |
| 13.02.01 | 18   | Provenance; Original pointer; Allocation; Dereferenceable; Strict provenance; Exposed provenance; Address (pointer); Pointer arithmetic; One-past-the-end; Wrapping pointer arithmetic; Null raw pointer; Dangling placeholder; Pointer cast; Thin pointer; Bitwise copy (ptr::read); Drop-on-assignment; Miri; addr_of macro                                             |
| 13.03.01 | 17   | Size (of a type); Alignment; Padding; Tail padding; Layout; Representation hint; Default representation; repr(C); repr(packed); repr(align); Field offset; Unaligned access; Pointer metadata; Dynamic size measurement; Union; Union field read; Layout observation                                                                                                      |
| 13.04.01 | 15   | Safe abstraction; Safety documentation; Panics section; Invariant preservation; Non-local soundness; Privacy boundary; Sealed unsafe trait; Disjointness proof; UnsafeCell; UnsafeCell get; UnsafeCell get_mut; Manual Send impl; Manual Sync impl; Soundness checklist; Marker enforcement                                                                               |
| 13.05.01 | 19   | Uninitialized memory; MaybeUninit; Assume init; Assume init ref; Initialization obligation; Write without dropping; Never-dropping wrapper; Array initialization pattern; Partial initialization; Valid zero pattern; Two zero doors; ManuallyDrop; Inhibited destructor; ManuallyDrop take; Zombie value; NonNull; Non-null guarantee; transmute; Checked transmute door |
| 13.05.02 | 16   | Raw buffer; Header invariant; Initialized prefix; Layout (alloc); Layout constructor; Allocation failure door; Matching-layout rule; Growth strategy; Dangling header; ZST capacity sentinel; Write-before-count; Read-after-count; Drop-then-dealloc; Destructor-count test; Overlapping shift; Allocator API door                                                       |
| 13.06.01 | 18   | ABI; Calling convention; Foreign declaration; safe fn (extern); Name mangling; Unmangled export; Export name attribute; FFI boundary; C string; CString; CStr; Interior NUL; c_char; c_void; Ownership handoff; Allocator pairing; Unwind boundary; Declaration generator                                                                                                 |
| 13.07.01 | 18   | Global allocator; GlobalAlloc; global_allocator attribute; System allocator; Global (allocator); Allocator trait; AllocError; Equivalent allocators; Currently allocated; Invalidated block; Memory fitting; No-unwind rule; In constructors; Allocator accessor; Bump allocation; Arena allocator; High-water-mark memory; Allocation strategy choice                    |
| 13.08.01 | 18   | Happens-before; Memory model; AcqRel; Release store; Acquire load; Publication; Ordering fence; Compiler fence; Spin loop hint; Spinlock; Spin budget; Non-reentrant spinlock; Lock-free; Wait-free; Treiber stack; Reclamation problem; Epoch-based reclamation; Guard leak                                                                                              |
| 13.09.01 | 16   | no_std; core; alloc; std; Prelude swap; extern crate alloc; Panic handler; no_main; Freestanding; Entry point (freestanding); core::fmt::Write; Fixed-buffer formatting; Borrowed entry; Core/shell split (no_std); HashMap placement; Panic without unwinding                                                                                                            |

**Naming caution for Part 14.** Collisions already in the glossary — reuse, never redefine:
`opt-level`, `Link-time optimization (LTO)`, `Codegen unit`, `Panic strategy`, `black_box`,
`Optimizer elimination`, `Warm-up`, `Measurement noise`, `Sampling profiler`,
`Instrumentation profiler`, `Custom bench harness` (all 09.08.01); `Monomorphization`,
`Instantiation`, `Static dispatch`, `Dynamic dispatch` (07.01.01, 07.07.01); `Coherence`,
`Orphan rule`, `Sealed trait`, `Breaking change`, `API surface`, `Panic contract`,
`Conversion naming convention`, `Common-trait eagerness` (07.02.01, 09.01.01); `Error layering`,
`Typed-to-opaque seam`, `Message-preserving migration` (05.03.01, 05.03.02); `Core library`,
`CLI shell`, `Workspace root`, `Feature gate`, `Report contract`, `Acceptance trace`
(09.09.01); `Plugin`, `Host`, `Plugin contract`, `Borrowed registry`, `Owned registry`
(07.11.01); `Fetch boundary`, `Local fixture fetcher` (10.08.01); `Service architecture`,
`Sync core, async shell`, `Blocking boundary` (11.08.01, 11.09.01); `Advisory database`,
`cargo-deny policy`, `Vendoring`, `MSRV-aware resolver`, `Lockfile policy`, `Feature graph`,
`Additive feature` (09.06.01); `MSRV`, `rust-version`, `Target triple`, `Edition`, `Resolver`
(01.02.02, 01.02.01); `Semver`, `Caret requirement`, `Version requirement`, `Workspace`,
`Virtual manifest`, `Path dependency`, `dev-dependency` (05.07.01); `CI gate`, `Scoped
suppression`, `Lint group` (02.07.01); `Unit test`, `Integration test`, `Doc test`,
`Test independence`, `Test harness`, `Fixture`, `should_panic`, `Result test`, `#[ignore]`,
`Three-layer test suite`, `Contract test`, `Invariant test` (05.04.01, 05.05.01, 05.09.01,
10.05.01, 10.08.01); `Miri` (13.02.01, full 14.02.01); `Alignment`, `Padding`, `Layout`,
`Layout observation`, `Field offset`, `repr(C)` (13.03.01); `Bump allocation`,
`Arena allocator`, `High-water-mark memory`, `Allocation strategy choice`, `Global allocator`
(13.07.01); `Happens-before`, `Memory model`, `Spinlock`, `Lock-free` (13.08.01);
`Soundness`, `Safety contract`, `Safety documentation`, `Soundness checklist`,
`Privacy boundary`, `Non-local soundness` (13.01.01, 13.04.01); `Data-race freedom`,
`Logic hazard` (10.03.01, 10.05.01); `Memory leak`, `Undefined behavior (UB)`, `Memory safety`
(01.01.01).

**Qualify new Part 14 rows:** `Cache line`, `False sharing`, `Locality`, `AoS vs SoA`,
`Allocation cost`, `Working set`, `Branch prediction`, `Inlining`, `Profile-guided
optimization`, `Flame graph`, `Property-based test`, `Shrinking`, `Generator`, `Fuzzing`,
`Coverage-guided fuzzing`, `Corpus`, `Snapshot test`, `Test double`, `Mocking trade-off`,
`Miri in practice`, `loom`, `HIR`, `MIR`, `LLVM IR`, `Borrow-checker model`, `Polonius`,
`Two-phase borrow (model)`, `Monomorphization cost`, `Codegen unit (revisit)`, `Hexagonal
architecture`, `Port`, `Adapter`, `Dependency inversion`, `Module boundary`, `Error layer`,
`Plugin system (scale)`, `Safety limits`, `Side channel`, `Supply-chain attack`, `Advisory`,
`Constant-time`, `Input validation`, `Untrusted boundary`, `CI pipeline`, `MSRV policy`,
`Cross-compilation`, `Target install`, `Publishing`, `Yank`, `Semver enforcement`,
`Reproducible build`.

**Rows with a `(full: X)` pointer still open**

| Row  | Introduced | Full treatment | Status         |
| ---- | ---------- | -------------- | -------------- |
| Miri | 13.02.01   | 14.02.01       | opens 14.02.01 |

Every Part-13 `(full: 13.xx)` pointer is discharged. `Allocator API door` (13.05.02) points
at 13.07.01, also discharged.

## 12. Manifests and assets

`manifest/source_register.md` — **two rows**

Schema: `| # | Source | URL | What was used | Page | Attribution wording | Date |`.

| #   | Source                                              | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | --------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists      | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |
| 2   | Tokio crate documentation — TCP echo server example | https://docs.rs/tokio/latest/tokio/               | Program G's read-and-echo shape, restructured into a bounded single-connection loopback exchange. MIT-licensed. Credited in Further reading.                                                                                       | 11.05.01 | "Program G's read-and-echo shape follows the Tokio crate documentation's TCP echo example, restructured into a bounded loopback exchange; that example is MIT-licensed."                                | 2026-12-21 |

**D11-15 still outstanding:** row 2 was emitted in session with a five-column schema. The row
above is the corrected seven-column form. **Author action: append it.**

Parts 09, 10, the rest of 11, all of 12 and **all of Part 13** added none — reference-only
throughout. Part 13's Nomicon `Vec` chapter was **cited, not followed**; the FFI page's C
header is an original reference sketch.

**Part 14 recommendation:** reference-only again. Criterion, proptest, cargo-fuzz, insta and
loom documentation are references, not sources to adapt. Decide at structure time; if any
page adapts a permitted source, add a seven-column row and a visible 📚 attribution note.

`manifest/asset_manifest.md` — **eight pending rows**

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

Parts 04, 05, 07, 09, 12 and 13 added none. **Part 14 plans 3 visuals** — decide the split at
structure time (S14-D12). Never create or claim to create image files.

## 13. Known defects awaiting author decision

### Carried (unchanged)

| ID       | Page                                   | Issue                                                                                                                              | Suggested fix                                                                                                                    |
| -------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D4-01…05 | Part 04                                | see the Part 04 review notes                                                                                                       | author decides                                                                                                                   |
| D5-01    | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                                                         | delete it; English-only violation. Reported eight times                                                                          |
| D5-02    | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                                                     | reconcile against 04.06.01                                                                                                       |
| D5-04    | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                                                      | log the scope note in `BASELINE-v1.0.md`                                                                                         |
| D5-05    | 05.01.01                               | four crate files emitted then withdrawn                                                                                            | confirm deleted from the repo                                                                                                    |
| D5-06    | Parts 05/07/08/09/10/11/12/13 roots    | folder names may have been shortened                                                                                               | confirm root `_meta.json` matches each part folder                                                                               |
| D5-08    | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                                                        | reconcile with the author's P2                                                                                                   |
| D6-01    | 06.03.02 §3                            | `BTreeSet` example printed twice                                                                                                   | delete the first block and the sentence                                                                                          |
| D6-02    | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                                                              | confirm this reading of S5-D8                                                                                                    |
| D6-03    | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                                                             | reconcile; 06.06.01 states the contract                                                                                          |
| D7-01    | 07.08.01 Ex 7                          | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                                                  | make `Audited` a supertrait of `Publish`, or drop the marker                                                                     |
| D7-02    | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                                                               | correct the block, or switch to `{}`                                                                                             |
| D7-03    | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}`                                                                        | pick one form                                                                                                                    |
| D7-04    | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                                                                 | use a data set that does                                                                                                         |
| D7-05    | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                                                             | reconcile against the repo                                                                                                       |
| D7-06    | 07.11.01 doc test                      | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                                                  | confirm, or revisit                                                                                                              |
| D7-07    | 07.01.01, 07.02.01                     | isolated `## Worked examples` section                                                                                              | author removed these personally; do not re-emit                                                                                  |
| D8-01    | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer                                                                           | compute the sum from the returned box                                                                                            |
| D8-02    | 08.01.01 Ex 6 note 3                   | muddled self-correcting sentence about `Box::leak`                                                                                 | rewrite                                                                                                                          |
| D8-03    | 08.07.01 Further reading               | mandated opener literally untrue on an adapted page; kept plus a `:::note Attribution`                                             | author confirms wording or supplies a rule                                                                                       |
| D8-04    | 08.07.01 Ex 7 note 2                   | awkward tail-pointer phrasing                                                                                                      | trim                                                                                                                             |
| D8-05    | 08.07.02 §7 `tests/tree.rs`            | `assert_eq!(g.neighbors(0).len(), 0)` on an empty `Graph` panics — the test as written fails                                       | delete those lines or build a node first. **Outright error; fix before shipping**                                                |
| D8-06    | 08.07.02                               | `Handle<T>` marker parameter is the value type                                                                                     | reconcile with 07.09.01                                                                                                          |
| D9-01    | `ch-01-api-design/_meta.json`          | still `type: "file"` for the page folder                                                                                           | apply S9-D16: one `dir` entry named `09-01-01-api-design`, label `API Design`, collapsible and collapsed true. **Author action** |
| D9-02    | `ch-02-docs/_meta.json`                | wrong type and a page under the wrong chapter                                                                                      | author corrected personally; do not re-emit                                                                                      |
| D9-03    | 09.09.01 §4                            | capstone owns entry fields as `String`, not the `Cow` shape                                                                        | author confirms, or requests the `Cow` upgrade                                                                                   |
| D9-04    | 09.09.01 §9                            | CI action versions and `rustup toolchain install` flags unverified; deny gate named but not enabled                                | verify at `UPDATE REFERENCES`                                                                                                    |
| D9-05    | 09.02.01 Further reading               | only the rustdoc Book root cited; deep chapter URLs omitted as unverified                                                          | add once verified                                                                                                                |
| D9-06    | 09.04.01 §6                            | whether an `Option` field tolerates absence without `#[serde(default)]` deliberately not asserted                                  | verify and state, or keep the always-pair house form                                                                             |
| D9-07    | 09.07.01                               | clap MSRV discrepancy: metadata 1.85 vs docs prose 1.74                                                                            | page asserts neither; resolve at `UPDATE REFERENCES`                                                                             |
| D9-08    | 09.03.01, 09.05.01, 09.07.01, 09.08.01 | illustrative timing/formatting values, flagged in-page                                                                             | verify by running                                                                                                                |
| D10-01   | 10.04.01–10.08.01 notes                | notes said "today 2026-12-20"; the session date was 2026-12-19                                                                     | notes only; corrected                                                                                                            |
| D10-02   | 10.01.01 note                          | glossary rows in wrapped multi-line form                                                                                           | corrected; now S10-D16                                                                                                           |
| D10-03   | 10.08.01 blocks                        | code blocks without path labels                                                                                                    | corrected; now S10-D17                                                                                                           |
| D10-04   | 10.05.01, 10.08.01 notes               | a second command reminder in spirit                                                                                                | trimmed; fixed pre-emptively in Parts 11–13                                                                                      |
| D10-05   | 10.02.01, 10.03.01, 10.07.01           | 13–14 numbered H2 sections instead of 10–12                                                                                        | author confirms or merges; recurred at 12.02.02 (D12-06) and 13.09.01 (D13-03)                                                   |
| D10-06   | 10.02.02 §4                            | "code-to-read" label implies a hang that cannot occur                                                                              | reword to "may print a wrong value"                                                                                              |
| D10-07   | 10.06.01                               | rayon method-level APIs used without re-verification                                                                               | V10-07                                                                                                                           |
| D10-08   | 10.08.01                               | `Entry.line` added; fixture timestamps invented                                                                                    | reconcile against C1                                                                                                             |
| D10-09   | GLOSSARY                               | Part 10's 104 rows unmerged                                                                                                        | **RESOLVED** — merged                                                                                                            |
| D10-10   | 10.02.01 §9, 10.07.01 §9               | `clear_poison` stability and `RwLock` guard bounds unasserted                                                                      | verify or keep as reading shapes                                                                                                 |
| D11-01   | state §12/§14 vs index                 | state said Part 11 plans 11 visuals; the index sums to 9                                                                           | index wins; 9 planned and discharged. Note only                                                                                  |
| D11-02   | state §14 research list                | named `std::future::ready!`; the macro is `std::task::ready!`                                                                      | corrected path used throughout                                                                                                   |
| D11-03   | state §14 research list                | `std/macro.pin.html` 404s                                                                                                          | cite `std/pin/macro.pin.html`                                                                                                    |
| D11-04   | carried FCP list                       | `once_cell_get_mut` absent from the 2026-12-21/22/23 lists                                                                         | status unverified; stays excluded                                                                                                |
| D11-05   | Part 11 folder name                    | the author may shorten it                                                                                                          | confirm against the root `_meta.json` before shipping                                                                            |
| D11-06   | 11.03.01 `exercises.mdx`               | nine exercises; the index fixes the count at eight                                                                                 | delete Exercise 4 and renumber 5→4 … 9→8. **Fix before shipping**                                                                |
| D11-07   | 11.03.01 Ex 9                          | the `Runtime::run` loop has a shutdown gap — with `Spawner` handles alive the final `recv` blocks; the program as printed may hang | rewrite `run` to break on an explicit live-task count, or drop every sender before the final `recv`. **Fix before shipping**     |
| D11-08   | 11.04.01 §3                            | a deliberately broken Program B printed followed by a corrected one — violates the no-self-corrections rule                        | delete the first block and its two paragraphs. **Fix before shipping**                                                           |
| D11-09   | 11.04.01 Ex 8                          | requirement 3 closes with a stray backtick instead of `**`; note 1 has a misspelling ("oblege")                                    | fix the emphasis and the word                                                                                                    |
| D11-10   | 11.05.01 Program F                     | the first printed line (`false`) restates inertness rather than demonstrating the timer panic                                      | replace with the builder-without-`enable_all` case once verified                                                                 |
| D11-11   | 11.05.01                               | `select!` and `timeout` named, not demonstrated — a scope deviation forced by unavailable browsing                                 | acknowledge, or re-emit §5/§6 with verified syntax after `UPDATE REFERENCES`                                                     |
| D11-12   | 11.06.01 §10                           | the third misconception opens with `::warning` (two colons)                                                                        | add the third colon. **Fix before shipping**                                                                                     |
| D11-13   | 11.07.01                               | `timeout`'s return/error type and `select!`'s full syntax unverified                                                               | V11-07; verify before shipping                                                                                                   |
| D11-14   | 11.09.01                               | fixture timestamps are teaching values; the core re-declares the whole C1/C2 contract                                              | reconcile against the repo's C1/C2                                                                                               |
| D11-15   | `manifest/source_register.md`          | the Tokio row was emitted with a five-column schema                                                                                | append the corrected seven-column row (§12)                                                                                      |
| D11-16   | GLOSSARY                               | Part 11's rows unmerged; four duplicate term names                                                                                 | merge half **RESOLVED**; duplicates carried below                                                                                |
| D11-17   | 11.01.01–11.07.01 exercises            | code blocks annotated with "Exercise N solution"                                                                                   | superseded by S11-D20; the author may re-annotate                                                                                |
| D12-01   | The Book ch20-05 vs verified syn       | the Book pins `syn = "2.0"`; the verified current major is 3                                                                       | pages assert syn 3 and never cite the Book's pin. Note only                                                                      |
| D12-02   | STATE-12 §14                           | said Part 12 plans 44 exercises; the index sums to 42                                                                              | index wins: **42**. Note only                                                                                                    |
| D12-03   | STATE-12 §3                            | expected that session to be past 2026-12-24                                                                                        | it was 2026-12-22. Note only                                                                                                     |
| D12-04   | 12.01.01 and 12.01.02, both files      | the file path was placed **inside** the fenced content box as its first line                                                       | strip that first line from all four blocks. Corrected from 12.02.01 onward; now S12-D19. **Fix before shipping**                 |
| D12-05   | 12.01.02 `exercises.mdx`               | the first emission was truncated mid-file; re-emitted complete on "continue"                                                       | confirm the repo holds the **complete** version. **Fix before shipping**                                                         |
| D12-06   | 12.02.02 lesson                        | 13 numbered H2 sections, one over target                                                                                           | merge §5 into §4, or author accepts                                                                                              |
| D12-07   | 12.02.01                               | `Reading`/`Summary`/`Filter` defined self-contained                                                                                | reconcile against the repo                                                                                                       |
| D12-08   | 12.03.01                               | fixture timestamps are teaching values; the build script computes counts only                                                      | reconcile; keep the division of labour                                                                                           |
| D12-09   | 12.02.02 §8                            | the `tokens.to_string()` exact-text assertion is an observation, flagged with a count-based fallback                               | verify by running, or replace with the count assertion                                                                           |
| D12-10   | 12.02.01, 12.02.02                     | `syn` field names used without re-verification — highest risk in Part 12                                                           | V12-03, V12-04                                                                                                                   |
| D12-11   | 12.02.01 Ex 4                          | `Empty { }` has a deliberate double space from the empty join                                                                      | confirm by running; if ugly, add a conditional in the generated code                                                             |
| D12-12   | 12.04.01                               | `<[T]>::len` avoided in const bodies by taking `&[f64; N]`; `Result::unwrap` avoided because it is not const-stable                | confirm both; decide whether the narrower parameter stays the house form                                                         |
| D12-13   | 12.02.01, 12.02.02 review notes        | the notes cited the syn/quote/proc-macro2 **crate front pages**; only the manifests and the syn 3.0.0 release notes were fetched   | the API-shape claims are unverified — V12-07. Honesty correction, notes only                                                     |
| D12-14   | GLOSSARY                               | four duplicate Part 11 term names                                                                                                  | keep one row per duplicate, preserving the later `(full: X)` pointer (§11)                                                       |
| D12-15   | GLOSSARY                               | Part 12's 86 rows unmerged                                                                                                         | **RESOLVED** — merged                                                                                                            |

### New from Part 13

| ID     | Page                                                                       | Issue                                                                                                                                                                                                                                                                                                                                         | Suggested fix                                                                                                                                                                                                                                                     |
| ------ | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D13-01 | 13.01.01 Program G                                                         | the `ZeroIsValid` doc comment lists **`bool` and `char`** among types that must not implement the trait. Both **do** have valid all-zero patterns (`false`, U+0000), confirmed by the `MaybeUninit::zeroed` documentation's own `(u8, bool)` example fetched before 13.05.01. The prohibition is over-broad and factually wrong (not unsound) | trim `bool` and `char` from that comment. The accurate list is references, `Box`, fn pointers, `NonNull`, non-zero integers, uninhabited types and enums with no zero discriminant. 13.05.01 states it correctly. **Outright factual error; fix before shipping** |
| D13-02 | 13.06.01 Ex 4 solution part 3                                              | a self-answered rhetorical stumble: "size 13, which is already a multiple of 4? No — 13 is not, so the size rounds to 16." Meta-commentary inside a file (D11-08 class)                                                                                                                                                                       | replace with the plain statement: "offsets 0, 8, 12; alignment 4; size 16, with three tail bytes." **Fix before shipping**                                                                                                                                        |
| D13-03 | 13.09.01 lesson                                                            | **13** numbered H2 sections, one over the 10–12 target                                                                                                                                                                                                                                                                                        | merge §9 (panic without unwinding) into §8 (freestanding), or author accepts. D10-05/D12-06 class                                                                                                                                                                 |
| D13-04 | 13.09.01 lesson                                                            | emits a Mermaid crate-stack flowchart although the index plans **Vis = 0**                                                                                                                                                                                                                                                                    | author keeps it as a useful extra or removes it; the seven planned visuals were already discharged elsewhere. Note only                                                                                                                                           |
| D13-05 | STRUCTURE: 13, 13.01.01, 13.02.01 review notes                             | the notes said "today is 2026-12-23"; the session's stated date was 2026-12-24                                                                                                                                                                                                                                                                | notes only (D10-01/D12-03 class). The pin conclusion is unaffected: the blog index's newest announcement was 1.100.1                                                                                                                                              |
| D13-06 | 13.03.01, 13.04.01, 13.05.02–13.09.01                                      | written **without browsing**; layout, `UnsafeCell`, allocator-function, atomics and `no_std` surfaces stated from established behaviour and flagged in-page                                                                                                                                                                                   | V13-03, V13-04, V13-06 … V13-10. Re-verify before shipping                                                                                                                                                                                                        |
| D13-07 | Part 13                                                                    | `MyVec`, `Record`, `Bump`, `IndexArena`, `SpinLock`, `Stack`, `Level`/`Entry`/`Failure`/`FixedBuf` defined self-contained                                                                                                                                                                                                                     | reconcile against the repo (extends D7-05/D10-08/D11-14/D12-07)                                                                                                                                                                                                   |
| D13-08 | 13.09.01 §6                                                                | the shell prints the canonical counts and the established per-level/per-service/failure lines but does **not** re-derive the full 12-line report layout, which is not fully specified in the carried state. The page states the full report and JSON stay in the shell byte-for-byte                                                          | author confirms, or supplies the exact 12-line layout so the page can assert it whole-text                                                                                                                                                                        |
| D13-09 | 13.09.01 Ex 8                                                              | `render` discards overflow with `let _ = write!(...)`, flagged in-page with the production alternative named                                                                                                                                                                                                                                  | author may prefer the `Result`-returning form                                                                                                                                                                                                                     |
| D13-10 | 13.03.01, 13.04.01, 13.06.01, 13.07.01, 13.08.01, 13.09.01 Further reading | deep URLs never fetched are named in prose and **not linked** (§3.2's list)                                                                                                                                                                                                                                                                   | add once verified. D9-05 precedent                                                                                                                                                                                                                                |
| D13-11 | GLOSSARY                                                                   | Part 13's **179 rows** unmerged; two new duplicate names (`Safe abstraction`, `UnsafeCell`) plus the four carried Part 11 duplicates                                                                                                                                                                                                          | author merges (§11) as single-line rows; update the existing `UnsafeCell` row rather than appending                                                                                                                                                               |
| D13-12 | 13.08.01 Program F                                                         | the Treiber stack runs **single-threaded** with a `PhantomData<*mut Node>` marker; the reclamation problem is named, not solved                                                                                                                                                                                                               | deliberate teaching scope, safe under either answer about `AtomicPtr`'s auto traits. Author confirms the shape                                                                                                                                                    |

**Outright errors to fix before those Parts ship:** D8-05, D7-01, D7-02, D5-01, D6-01,
D11-06, D11-07, D11-08, D11-12, D12-04, D12-05, **D13-01, D13-02**, plus the navigation fix
D9-01.

## 14. Part 14 plan

**Part 14 — Advanced Engineering [A].** 6 pages, 48 exercises, 3 planned visuals.
Progress after this Part: **123 of 160**.

Chapters (labels verbatim from `page_index.md`):
14.01 Performance · 14.02 Testing · 14.03 Compiler · 14.04 Architecture · 14.05 Security ·
14.06 Release.

| ID       | Title                   | Scope                                                               | Tier | Ex  | Vis                  | XPrereq            |
| -------- | ----------------------- | ------------------------------------------------------------------- | ---- | --- | -------------------- | ------------------ |
| 14.01.01 | Performance Engineering | Cache behavior; allocation costs; profiling; data layout            | A    | 8   | 1 (cache lines)      | 09.08.01, 13.03.01 |
| 14.02.01 | Advanced Testing        | Property-based; fuzzing; snapshot; mocking trade-offs; Miri; loom   | A    | 8   | 0                    | —                  |
| 14.03.01 | Compiler Pipeline       | HIR/MIR/LLVM; borrow-checker model; monomorphization                | A    | 8   | 1 (pipeline)         | —                  |
| 14.04.01 | Architecture at Scale   | Modularity; error layering; ports/adapters; plugin systems          | A    | 8   | 1 (hexagonal layout) | —                  |
| 14.05.01 | Security                | Safety limits; supply chain; cryptography caveats; input validation | A    | 8   | 0                    | —                  |
| 14.06.01 | Release Engineering     | CI; MSRV policy; cross-compilation; publishing to crates.io         | A    | 8   | 0                    | —                  |

Exercise sum 8×6 = **48**. Visual sum 1+0+1+1+0+0 = **3**. Tier: every page Advanced.

The index lists **14.04.01 and 14.05.01 as conceptual pages (no crates)**. Under the
snippet-based policy that designation only means no crate is required; decide at structure
time whether they carry runnable programs (S14-D19).

**Proposed slugs** (derive at structure time from the approved titles, never invent):
part `part-14-advanced-engineering`; chapters `ch-01-performance`, `ch-02-testing`,
`ch-03-compiler`, `ch-04-architecture`, `ch-05-security`, `ch-06-release`; pages
`14-01-01-performance-engineering`, `14-02-01-advanced-testing`,
`14-03-01-compiler-pipeline`, `14-04-01-architecture-at-scale`, `14-05-01-security`,
`14-06-01-release-engineering`. Display labels `1 · Performance` … `6 · Release`; part label
`Part 14 · Advanced Engineering`. No slug needs a special-character decision this time.

### Open tensions — resolve as S14-D1 … S14-D20 in `planning/structure-14.md`

**S14-D1 — crate policy.** Continue snippet-based (recommended). Which pages are multi-file?
14.04.01 (a ports/adapters workspace) and 14.06.01 (a release-ready package with CI) are the
natural candidates; 14.02.01 may want a package with `tests/`. **Author confirmation
recommended.**

**S14-D2 — concept lifts and discharges.** Cache behaviour, allocation cost, data layout and
profiling at 14.01.01; property-based testing, fuzzing, snapshot testing, mocking trade-offs,
**Miri and loom in practice** at 14.02.01 — discharging the `Miri` pointer from 13.02.01;
HIR/MIR/LLVM, the borrow-checker model and monomorphization revisited at 14.03.01;
modularity, error layering, ports/adapters and plugin systems at scale at 14.04.01; the
limits of memory safety, supply chain, cryptography caveats and input validation at 14.05.01;
CI, MSRV policy, cross-compilation and publishing at 14.06.01.

**S14-D3 — command allowance.** `cargo test` as the single reminder on which pages?
Recommendation: **14.02.01 only**. `cargo bench`, `cargo +nightly miri`, `cargo fuzz`,
`cargo insta review`, `cargo nextest`, `cargo audit`, `cargo deny`, `cargo semver-checks`,
`cargo publish --dry-run`, `--target`, `RUSTFLAGS`, `-Zunpretty`, `cargo rustc -- --emit`
belong in **reference tables, never as steps**. **Author confirmation recommended.**

**S14-D4 — the measurement rule (absolute).** **No timing number is ever asserted.** No
benchmark result, no cache-miss count, no instruction count, no allocation count presented
as a contract. Every measurement shown is a labelled observation about one machine on one
run, or a **relationship** (A is slower than B on this workload, allocation count grows
linearly). Cache-line size, page size and core count are target-dependent; never hardcode
them. This is S10-D4 → S11-D4 → S12-D13 → S13-D17 carried forward and sharpened.

**S14-D5 — ecosystem policy.** `criterion`, `proptest`, `quickcheck`, `cargo-fuzz`, `insta`,
`mockall`, `cargo-nextest`, `cargo-audit`, `cargo-deny`, `cargo-auditable`,
`cargo-semver-checks`, `cargo-release`, `cross` were **NOT verified**. Verify version, MSRV,
feature names and API shape at `STRUCTURE: 14`. Recommendation: `proptest` and `criterion`
**used**; `insta` used or named per S14-D1; `cargo-fuzz`, `mockall`, `nextest`, `loom`, Miri
**named** with their invocation in reference tables; `cargo-audit`/`deny`/`semver-checks`
named at 14.05/14.06 with versions unasserted unless fetched.

**S14-D6 — 14.01.01 depth.** Cache lines and locality; false sharing (tying back to 13.08's
atomics); allocation cost and how to count allocations (13.07's counting allocator revisited);
AoS versus SoA and `repr` consequences (13.03 revisited); branch prediction and inlining as
implementation behaviour, not guarantees; profiling tools named; `black_box` and optimizer
elimination revisited from 09.08.01. Decide whether a Criterion benchmark is **written** or
only shown as a manifest plus a reference table.

**S14-D7 — 14.02.01 depth.** Property-based testing with `proptest` (generators, shrinking,
the round-trip and invariant properties); fuzzing with `cargo-fuzz` named and its target
shape shown; snapshot testing with `insta`; mocking trade-offs and the `Fetch` seam already
built in C2/C3; **Miri in practice** — what it catches, what it cannot, the component
invocation in a reference table; **loom** — permutation testing of a small concurrent cell.
Decide how much is runnable without nightly.

**S14-D8 — 14.03.01 depth.** The pipeline AST → HIR → THIR → MIR → LLVM IR → machine code;
what each stage is for; the borrow-checker model (regions, liveness, two-phase borrows,
Polonius **named and in FCP**); monomorphization revisited with its cost; how to dump IR
(reference table only, nightly flags never a step). Decide whether any IR excerpt is shown
and how it is labelled (a hand-derived sketch, never a fabricated tool transcript).

**S14-D9 — 14.04.01 depth.** Modularity and module boundaries; error layering across a
workspace; ports and adapters (the `Fetch` trait generalized); plugin systems at scale (P5
revisited); dependency inversion; workspace topology and feature unification at scale.
Decide the shape: one workspace printed inline, or a conceptual page with small programs.

**S14-D10 — 14.05.01 depth.** What memory safety does **not** buy you (logic bugs, leaks,
deadlock, side channels, secret zeroing); supply chain (advisories, `cargo-deny` policy,
vendoring, auditable builds); cryptography caveats (**never roll your own**, constant-time
as a property crates provide); input validation at untrusted boundaries; auditing `unsafe`.
Decide whether any crypto crate is named and with what version claim.

**S14-D11 — 14.06.01 depth.** CI gates and a workflow; MSRV policy and the resolver;
cross-compilation and target installation (**reference table, never a step**); publishing to
crates.io, `cargo publish --dry-run`, yanking, semver enforcement. Decide whether a second
CI workflow is printed (C1 already has one) or the page upgrades C1's.

**S14-D12 — visuals.** Three planned: 14.01 cache lines, 14.03 pipeline, 14.04 hexagonal
layout. Recommendation: **14.03 and 14.04 as Mermaid flowcharts; 14.01 as a table** (a
cache-line occupancy table is clearer than an animation), or one new asset request if the
author wants the cache-line animation. Decide; the eight pending rows stay pending.

**S14-D13 — running-example upgrades.** Recommendation: the readings datum through an
AoS/SoA comparison and an allocation-count measurement at 14.01; a `proptest` round-trip over
`parse_reading`/`total` and a loom cell beside 13.08's spinlock at 14.02; the analyzer's
monomorphization cost at 14.03; C1/C2/C3's `Fetch` seam generalized into a ports/adapters
workspace at 14.04; the fixture as untrusted input with a validation boundary at 14.05; C1's
CI and manifest turned into a publishable crate at 14.06. Mapping table + method-level
before/after + standalone demo. **Every P3/P4/P5/C1/C2/C3 contract preserved byte-for-byte.**

**S14-D14 — what stays closed.** Networking fundamentals [15.04.01]; HTTP frameworks and
database access [15.08.01–15.08.03]; inline assembly in practice, custom targets and
bootloaders [15.03.01, 15.02.02]; WebAssembly [15.01]; graphics [15.07]; language
implementation [15.06]; storage engines [15.05]. Appendix A written last. Unstable and
excluded: Polonius Alpha, `generic_const_exprs`, `adt_const_params`, `const_trait_impl`,
`doc_cfg`, `proc_macro_value`, `offset_of_slice`, `more_qualified_paths`,
`derive(CoercePointee)`, `asm`/`naked_asm` in practice, the unstable `alloc` and pointer
surfaces listed in §3.1, plus the carried FCP list.

**S14-D15 — writing-time verification list → V14.** Verify before citing: current stable;
the rustc book's dev guide links for HIR/MIR (note: the **rustc dev guide** is a separate
book at `rustc-dev-guide.rust-lang.org` — verify it is in the permitted set or cite the
Reference/rustc book instead); the Reference's inline-assembly, runtime and linkage chapters;
std `hint::black_box`, `alloc::System`, `sync::atomic`; the Cargo Book's profiles, CI,
publishing, cross-compilation and `rust-version` pages; the API Guidelines' checklist;
docs.rs for every crate used; every doc URL. If browsing is unavailable, say so and mark
every one a spot-check.

**S14-D16 — tier and page shape.** All six pages Advanced. **10–12 numbered H2 sections** —
D10-05's drift, D12-06's and D13-03's recurrences are not repeated. Exercise counts 8 each.
Numeric labels only. S11-D19, S11-D20 and S12-D19 in force.

**S14-D17 — diagnostics and transcripts.** Never invent an error code. Compiler, Clippy,
libtest, Miri, loom, Criterion and profiler output shown must be a real run or a labelled
paraphrase — and there is no toolchain here, so it is a paraphrase. `# Safety` sections remain
contracts. No fabricated benchmark table.

**S14-D18 — the no-hang and no-UB rule carries forward.** No runnable program may exhibit
undefined behaviour or hang. Every spin bounded, every retry capped, every fuzz/property
loop bounded by a case count. Unsound code only as a labelled do-not-run fragment.

**S14-D19 — the two conceptual pages.** 14.04.01 and 14.05.01 are listed conceptual in the
index. Recommendation: **both carry small runnable programs anyway** (a ports/adapters demo;
an input-validation boundary), because the snippet policy makes the crate distinction moot
and a page with no code is weaker. Author confirms.

**S14-D20 — author confirmation flags.** Flag **S14-D1** (multi-file shape), **S14-D3**
(command allowance), **S14-D7** (how much testing tooling is runnable versus named) and
**S14-D12** (visuals) for explicit confirmation. The S6-D1 … S13-D1 precedent is that
proceeding confirms.

### What Part 14 must discharge

| #   | Promise                                                                                                          | Owning page |
| --- | ---------------------------------------------------------------------------------------------------------------- | ----------- |
| 1   | Performance engineering at depth — cache behaviour, allocation cost, data layout, profiling                      | 14.01.01    |
| 2   | Advanced testing in practice — property-based, fuzzing, snapshot, mocking, **Miri** (13.02.01 pointer), **loom** | 14.02.01    |
| 3   | The compiler pipeline — HIR/MIR/LLVM, the borrow-checker model, monomorphization cost                            | 14.03.01    |
| 4   | Architecture at scale — modularity, error layering, ports/adapters, plugin systems                               | 14.04.01    |
| 5   | Security at depth — safety limits, supply chain, cryptography caveats, input validation                          | 14.05.01    |
| 6   | Release engineering — CI, MSRV policy, cross-compilation, publishing                                             | 14.06.01    |

### Still closed during Part 14 (owners)

Networking fundamentals [15.04.01] · TCP/UDP in Rust [15.04.02] · protocols and framing
[15.04.03] · distributed patterns [15.04.04] · HTTP and axum [15.08.01] · extractors and
middleware [15.08.02] · database access [15.08.03] · service capstone [15.08.04] ·
WebAssembly [15.01] · embedded [15.02] · boot and bare metal [15.03] · storage engines
[15.05] · language implementation [15.06] · graphics and games [15.07] · Appendix A (last).

Part 15 and Appendix A splits are **PROVISIONAL** — re-split and re-approve before writing.

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, **outside** the block (S12-D19). Four-backtick fence around MDX containing
code. Every code block gets its path or label on the line above it (S10-D17), with a
Program/Example name or number in lesson files (S11-D19) and the path alone in exercise files
(S11-D20).

Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, single-line rows), next page ID.
State rows — error-string registry, V-tables, defects — are withheld per S12-D20 and
collected into the next `PROJECT-STATE-NN.md` at session end. Then stop and wait for review.
Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead →
"Learning objectives. After this page and its exercises you can:" (numbered) →
`:::note What you will run` → 10–12 numbered H2 topic sections carrying their own programs →
engineering notes → common misconceptions (`:::warning`, false belief as the title) →
summary with `### Self-check` (6 questions, each with its own `:::details Solution`) →
`## N. 📚 Further reading` (mandated opener, about five official links).

Exercises: heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution`
(reasoning → code → numbered notes), closing `## Done? Check yourself` GFM task list.

## 16. Next actions

1. Author reviews Part 13 (10 pages) and decides D13-01 … D13-12.
2. Author fixes the outright errors before shipping: **D13-01** (`bool`/`char` in the
   `ZeroIsValid` comment), **D13-02** (the rhetorical stumble in 13.06.01 Ex 4), plus the
   carried D12-04, D12-05, D11-06, D11-07, D11-08, D11-12, D8-05, D7-01, D7-02, D5-01, D6-01
   and the navigation fix D9-01.
3. Author merges Part 13's **179 glossary rows** (§11) as single-line rows, updates the
   existing `UnsafeCell` row rather than appending a duplicate, resolves the `Safe abstraction`
   duplicate, and reconciles the four carried Part 11 duplicates (D12-14).
4. Author appends the corrected source-register row (§12, D11-15) and the PIN-001 asset row,
   then produces PIN-001.
5. Author confirms the Part 13 folder name against the root `_meta.json` (D5-06 class).
6. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
7. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24 and had not been announced
   as of the last live check that day. If it has shipped, run `UPDATE REFERENCES`, record the
   new pin here, and re-check the unsafe/raw-pointer/layout/allocator/atomics/FFI/`no_std`
   surface plus the whole V11, V12 and V13 tables before writing.
8. `STRUCTURE: 14` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-14.md` resolving S14-D1 … S14-D20.
   Flag S14-D1, S14-D3, S14-D7 and S14-D12 for explicit author confirmation.
9. `WRITE NEXT PAGE` → **14.01.01 Performance Engineering** (8 exercises, Vis = 1,
   tier Advanced).
