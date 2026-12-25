# STRUCTURE: 13 — Unsafe Rust and Systems Programming

Status date: 2026-12-23. Resolves S13-D1 … S13-D22 from `PROJECT-STATE-13.md` §14.
Read with `writing_rules.md`, `page_index.md`, `GLOSSARY.md`, `STYLE-ANCHOR.md`,
`PROJECT-STATE-13.md`. No page ID, title, order, Part or chapter changed.

## 1. Scope

Part 13 — Unsafe Rust and Systems Programming. Ten pages, 78 exercises, seven planned
visuals, every page tier **Advanced**. Progress after this Part: 117 of 160.

| ID       | Title                | Folder                        | Ex  | Vis |
| -------- | -------------------- | ----------------------------- | --- | --- |
| 13.01.01 | What unsafe Means    | 13-01-01-what-unsafe-means    | 8   | 0   |
| 13.02.01 | Raw Pointers         | 13-02-01-raw-pointers         | 8   | 1   |
| 13.03.01 | Memory Layout        | 13-03-01-memory-layout        | 8   | 2   |
| 13.04.01 | Safe Abstractions    | 13-04-01-safe-abstractions    | 8   | 0   |
| 13.05.01 | Uninitialized Memory | 13-05-01-uninitialized-memory | 7   | 1   |
| 13.05.02 | Vec from Scratch     | 13-05-02-vec-from-scratch     | 7   | 1   |
| 13.06.01 | FFI                  | 13-06-01-ffi                  | 8   | 1   |
| 13.07.01 | Allocators           | 13-07-01-allocators           | 8   | 0   |
| 13.08.01 | Atomics II           | 13-08-01-atomics-ii           | 8   | 1   |
| 13.09.01 | no_std               | 13-09-01-no-std               | 8   | 0   |

Exercise sum 8+8+8+8+7+7+8+8+8+8 = 78. Visual sum 0+1+2+0+1+1+1+0+1+0 = 7.

## 2. Slugs, labels and the two slug decisions

Part folder `part-13-unsafe-rust-and-systems-programming`, label
`Part 13 · Unsafe Rust and Systems Programming`.

| Chapter | Approved label    | Folder                  | Display label         |
| ------- | ----------------- | ----------------------- | --------------------- |
| 13.01   | unsafe meaning    | ch-01-unsafe-meaning    | 1 · unsafe meaning    |
| 13.02   | Raw pointers      | ch-02-raw-pointers      | 2 · Raw pointers      |
| 13.03   | Layout            | ch-03-layout            | 3 · Layout            |
| 13.04   | Safe abstractions | ch-04-safe-abstractions | 4 · Safe abstractions |
| 13.05   | Uninit/Vec        | ch-05-uninit-vec        | 5 · Uninit/Vec        |
| 13.06   | FFI               | ch-06-ffi               | 6 · FFI               |
| 13.07   | Allocators        | ch-07-allocators        | 7 · Allocators        |
| 13.08   | Atomics II        | ch-08-atomics-ii        | 8 · Atomics II        |
| 13.09   | no_std            | ch-09-no-std            | 9 · no_std            |

Slug decision 1 — `13.05 Uninit/Vec`: the `/` becomes `-`, giving `ch-05-uninit-vec`.
Same treatment as `Build scripts/cfg` in Part 12. The display label keeps the approved
text `5 · Uninit/Vec` verbatim.

Slug decision 2 — `13.09 no_std`: the `_` is dropped for kebab-case ASCII, giving
`ch-09-no-std` and page folder `13-09-01-no-std`. Same class as `macro_rules!` →
`ch-01-macro-rules` in Part 12. The display label keeps `9 · no_std` and the page title
keeps `no_std` verbatim. Nothing in `page_index.md` changed.

Navigation shape (S9-D16): a page folder is a directory, so its chapter entry is
`type: "dir"`, `name: "PP-CC-NN-slug"`, `label` = the plain page title,
`collapsible: true`, `collapsed: true`. A chapter lists only its own pages. Chapter
metas are `[]` until a page exists. The root entry is emitted once as an append-only
snippet; `_nav.json` is untouched.

Tree as it will stand when Part 13 is complete:

```text
docs/en/part-13-unsafe-rust-and-systems-programming/
├── ch-01-unsafe-meaning/13-01-01-what-unsafe-means/
├── ch-02-raw-pointers/13-02-01-raw-pointers/
├── ch-03-layout/13-03-01-memory-layout/
├── ch-04-safe-abstractions/13-04-01-safe-abstractions/
├── ch-05-uninit-vec/{13-05-01-uninitialized-memory, 13-05-02-vec-from-scratch}/
├── ch-06-ffi/13-06-01-ffi/
├── ch-07-allocators/13-07-01-allocators/
├── ch-08-atomics-ii/13-08-01-atomics-ii/
└── ch-09-no-std/13-09-01-no-std/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Confirm the repo's Part 13 folder name against the root `_meta.json` before shipping
(D5-06 class).

## 3. Toolchain and browsing

Pin unchanged: **1.100.1 / edition 2024**. Re-verified live 2026-12-23 at
`STRUCTURE: 13`: releases.rs (snapshot generated 2026-12-22 06:18:58) reports Stable
1.100.1, Beta 1.101.0 due 2026-12-24 ("2 days left"), Nightly 1.102.0 due 2027-02-04.
The release-blog index's newest announcement is 1.100.1 (2026-11-27). Today is
2026-12-23 — one day before the 1.101.0 date, so it has not shipped and no
`UPDATE REFERENCES` is triggered. `PROJECT-STATE-13.md` §3 expected otherwise; that
expectation was a day early. Re-check at the start of the next session: if a session
runs on or after 2026-12-24 and 1.101.0 has shipped, run `UPDATE REFERENCES` first.

Browsing **available** at this structure step. No Rust toolchain in the sandbox:
`rustc`, `cargo`, `rustup`, `rustfmt`, `clippy-driver`, `cargo-expand`, `node`, `pnpm`
all absent. `cc` and `gcc` are present, which does not help without `rustc`.
**Nothing in Parts 03–13 has ever been compiled.** Every numeric output remains a
spot-check item.

## 4. Facts verified by actual fetch at this step

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                      | Source fetched                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| 101 | The Reference's Unsafety chapter lists **eight** unsafe actions: dereference a raw pointer; read or write a mutable or unsafe external static; access a `union` field other than to assign to it; call an unsafe function; call a safe `target_feature` function from one not enabling the same features; implement an unsafe trait; declare an `extern` block; apply an unsafe attribute | reference/unsafety.html                                                            |
| 102 | `unsafe` creates or discharges a proof obligation. Defining side: `unsafe fn`, `unsafe static`, `unsafe trait`. Asserting side: `unsafe {}`, `unsafe impl`, `unsafe fn` without the lint, `unsafe extern`, `#[unsafe(attr)]`. Blocks and functions are logical duals                                                                                                                      | reference/unsafe-keyword.html                                                      |
| 103 | By default an `unsafe fn` body is itself an unsafe block; enabling `unsafe_op_in_unsafe_fn` changes that. Edition 2024: the lint **warns** by default and is in the `rust-2024-compatibility` group                                                                                                                                                                                       | reference/unsafe-keyword.html; edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html |
| 104 | Edition 2024: `static_mut_refs` is **deny** by default. Taking a shared or mutable reference to a `static mut` is instantaneous UB even if never read or written; implicit references (`NUMS.len()`, `println!`) also trigger it; the repair is `&raw const` / `&raw mut`                                                                                                                 | edition-guide/rust-2024/static-mut-references.html                                 |
| 105 | `unsafe extern` is required in edition 2024; the declarer asserts the signatures are correct. Unsafe attributes must be wrapped, e.g. `#[unsafe(no_mangle)]`                                                                                                                                                                                                                              | reference/unsafe-keyword.html                                                      |
| 106 | Soundness defined by the Reference: unsafe code is **sound** if no safe client can make it exhibit UB, **unsound** otherwise. The UB list is explicitly non-exhaustive and may grow or shrink; `unsafe` does not relax it                                                                                                                                                                 | reference/behavior-considered-undefined.html                                       |
| 107 | UB list includes data races; dangling or misaligned access; out-of-bounds offsetting place projection; breaking aliasing rules (`Box<T>` treated like `&'static mut T`); mutating immutable bytes; wrong call ABI or unwinding past a non-unwinding frame; producing an invalid value; inline-assembly misuse; violating runtime assumptions                                              | reference/behavior-considered-undefined.html                                       |
| 108 | Invalid values: `bool` only 0/1; `fn` pointer non-null; `char` no surrogate and at most `char::MAX`; `!` never exists; integers, floats and raw pointers must be initialized; references and `Box` aligned, non-null, non-dangling; `NonNull`/`NonZero` range restriction; wide metadata must match the unsized tail                                                                      | reference/behavior-considered-undefined.html                                       |
| 109 | Reading uninitialized memory is permitted only inside `union`s and in padding. A place "based on a misaligned pointer" is UB only when loaded or stored; `&raw const`/`&raw mut` on it is allowed                                                                                                                                                                                         | reference/behavior-considered-undefined.html                                       |
| 110 | Provenance has spatial, temporal and mutability components; every allocation has an Original Pointer; derivation may shrink permissions, never grow them; two contiguous provenances cannot be recombined                                                                                                                                                                                 | std/ptr/index.html                                                                 |
| 111 | **Strict and exposed provenance APIs are stable since 1.84.0**: `addr`, `with_addr`, `map_addr`, `expose_provenance` methods; `without_provenance`, `without_provenance_mut`, `with_exposed_provenance`, `with_exposed_provenance_mut`, `addr_eq` functions                                                                                                                               | std/primitive.pointer.html; std/ptr/index.html                                     |
| 112 | Still experimental on pointers: `from_raw_parts`, `metadata`, `to_raw_parts`, `Pointee`, `DynMetadata`, `with_metadata_of`, `try_cast_aligned`, `as_uninit_ref`, `as_uninit_slice`, `cast_uninit`, `cast_init`, `cast_slice`, `cast_array`, `array_ptr_get`, `slice_ptr_get`, `raw_slice_split`                                                                                           | std/primitive.pointer.html; std/ptr/index.html                                     |
| 113 | Stable pointer surface worth using: `as_ref_unchecked` 1.95, raw-slice `len`/`is_empty` 1.79, `as_mut_array` 1.93, `cast_mut` 1.65, `byte_offset` 1.75, `Default` for thin pointers 1.88. Raw pointers are `!Send` and `!Sync`, and `Copy`                                                                                                                                                | std/primitive.pointer.html                                                         |
| 114 | `offset` safety: byte offset fits `isize`, result fits `usize`, and if non-zero the whole range stays inside one allocation; one-past-the-end is in bounds. `wrapping_offset` is always safe to call, never to dereference outside provenance                                                                                                                                             | std/primitive.pointer.html                                                         |
| 115 | `*ptr = data` drops the old value — `ptr::write` is required when the destination is uninitialized or has drop glue                                                                                                                                                                                                                                                                       | std/primitive.pointer.html                                                         |
| 116 | `Allocator` is a **stable unsafe trait since 1.100.0** and is dyn compatible. Required `allocate`, `unsafe deallocate`; provided `allocate_zeroed`, `unsafe grow`, `unsafe grow_zeroed`, `unsafe shrink`. Implementors include `Global`, `System`, `&A`, `&mut A`, `Pin<P>`, `Box<T,A>`, `Rc<T,A>`, `Arc<T,A>`                                                                            | std/alloc/trait.Allocator.html                                                     |
| 117 | Allocator vocabulary is normative: equivalent allocators, currently allocated, invalidated, memory fitting. No allocating method may unwind. `Allocator` permits zero-sized allocations, unlike `GlobalAlloc`                                                                                                                                                                             | std/alloc/trait.Allocator.html                                                     |
| 118 | Still experimental in `std::alloc`: `AllocatorClone`, `GlobalAllocator`, `StaticAllocator`, `set_alloc_error_hook`, `take_alloc_error_hook`. `LayoutErr` is a deprecated alias                                                                                                                                                                                                            | std/alloc/index.html                                                               |
| 119 | The default global allocator is **unspecified**; `cdylib` and `staticlib` are guaranteed to use `System` by default. `#[global_allocator]` may appear only once in a crate or its recursive dependencies; the module functions are not equivalent to calling the declared allocator's methods directly                                                                                    | std/alloc/index.html                                                               |
| 120 | `reference/unsafe-blocks.html`, `unsafe-functions.html` and `unsafe-traits.html` all serve the `unsafe-keyword.html` page. Cite the canonical `unsafe-keyword.html` plus `unsafety.html`                                                                                                                                                                                                  | fetched directly                                                                   |
| 121 | Nomicon `meet-safe-and-unsafe.html` exists: Rust contains both a safe and an unsafe language; unsafe Rust has the same rules plus extra abilities                                                                                                                                                                                                                                         | nomicon/meet-safe-and-unsafe.html                                                  |

FCP list re-checked 2026-12-23, still open and therefore excluded: `mpmc_channel`,
`Rng`/`SystemRng`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`,
`<[MaybeUninit<T>]>::write_filled`, `refcell_try_map`,
`core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`,
`doc_cfg`, `offset_of_slice`, `more_qualified_paths`, `derive(CoercePointee)`,
`supertrait_item_shadowing`, `Frontmatter`, `fn_align`, `breakpoint`,
`unchecked_disjoint_bitor`, `Duration::as_millis_f{32,64}`, `tcp_keepalive`,
`unix_kill_process_group`, `tcp_deferaccept`, `chroot`, `stack-protector`,
`outline-atomics`, `diagnostic::on_unknown`, Polonius Alpha.
`once_cell_get_mut` absent again — status unverified, stays excluded.

## 5. Crate versions verified 2026-12-23

Manifests fetched from `docs.rs/crate/<name>/latest/source/Cargo.toml`.

| Crate       | Version | Edition      | MSRV         | Licence                           | Features relevant here                                    |
| ----------- | ------- | ------------ | ------------ | --------------------------------- | --------------------------------------------------------- |
| libc        | 0.2.192 | 2021         | 1.65         | MIT OR Apache-2.0                 | default `std`; `extra_traits`, `const-extern-fn`, `align` |
| cc          | 1.15.0  | 2021         | 1.65.0       | MIT OR Apache-2.0                 | `parallel`, `jobserver`, `compile-commands`               |
| bytemuck    | 1.25.2  | 2018         | not declared | Zlib OR Apache-2.0 OR MIT         | `derive`, `extern_crate_alloc`, `extern_crate_std`        |
| zerocopy    | 0.8.66  | 2021         | 1.56.0       | BSD-2-Clause OR Apache-2.0 OR MIT | `alloc`, `derive`, `simd`, `std`                          |
| bumpalo     | 3.20.4  | 2021         | 1.71.1       | MIT OR Apache-2.0                 | `boxed`, `collections`, `allocator_api`, `std`            |
| typed-arena | 2.0.2   | not declared | not declared | MIT                               | default `std`                                             |
| slotmap     | 1.1.1   | 2018         | 1.58.0       | Zlib                              | default `std`; optional `serde`                           |
| arrayvec    | 0.7.9   | 2018         | 1.51         | MIT OR Apache-2.0                 | default `std`                                             |
| smallvec    | 1.16.7  | 2018         | not declared | MIT OR Apache-2.0                 | `union`, `write`, `const_new`                             |
| loom        | 0.7.3   | 2021         | 1.73         | MIT                               | `checkpoint`, `futures`                                   |

`bindgen` and `cbindgen` remain **named only, versions unasserted**. `miri` is a rustup
component, not a crate. Where a crate declares no `rust-version`, assert no MSRV.

## 6. Decisions

### S13-D1 — crate policy and the FFI toolchain — AUTHOR CONFIRMATION REQUESTED

Snippet-based continues (the S6-D1 … S12-D1 precedent). No `exercise/` or `solution/`
folders. **Option 2 adopted**: no host C compiler is required by any runnable program.

13.06.01 is one package printing every file inline with a tree: `Cargo.toml` (a caret
requirement on `libc = "0.2"`), `src/main.rs`. Two directions are shown:

1. Rust calls the platform C library through `libc`'s already-declared functions, plus
   one hand-written `unsafe extern "C"` block so the declaration syntax and its
   obligation are taught, not just imported.
2. Rust exports `#[unsafe(no_mangle)] pub extern "C" fn` and calls that same symbol
   through its own `unsafe extern "C"` declaration — a real trip through the C calling
   convention with no C toolchain, plain `cargo run`.

A `#[repr(C)]` reading record crosses the boundary, tying back to 13.03.01. `cc`,
`bindgen` and `cbindgen` appear in a reference table only, never as a step. Option 1
(require a C toolchain) and option 3 (a Rust `staticlib` as the foreign side) are
rejected: option 1 adds an unstated prerequisite, option 3 teaches a Rust-to-Rust
boundary and hides the ABI. Exact function set fixed at writing time after verifying
signatures; the self-export round trip is a V13 spot-check because nothing is compiled.

Multi-file pages: **13.05.02, 13.06.01 and 13.09.01** (the third added by S13-D15).
The other seven stay single-file. Exactly one binary target per package, so plain
`cargo run` is unambiguous.

### S13-D2 — concept lifts and discharges

See §7. Every lift is opened at its owning page and nowhere earlier.

### S13-D3 — command allowance — AUTHOR CONFIRMATION REQUESTED

`cargo test` is the single reminder on **13.05.02 only** — Capstone 4a's invariant suite
is its stated scope. Every other page gets one plain `cargo run`, with no "also run
with…" clause (D10-04). 13.04.01 stays on `cargo run`: its wrapper is demonstrated by a
program, and its safety argument is prose plus a do-not-run fragment.

Reference tables only, never steps: `cargo +nightly miri`, `cargo expand`,
`-Zunpretty=expanded`, `RUSTFLAGS`, `--target`, `rustup target add`, `rustup component add`,
`objdump`, `nm`, `cargo build --release`. Miri is named on 13.02.01 and 13.05.02 and
owned in practice by 14.02.01.

### S13-D4 — the UB rule (absolute)

**No runnable program in this book may exhibit undefined behaviour, and none may hang.**
Every `unsafe` block printed as runnable is sound and states its obligation in prose
next to it. Unsound code appears only as a labelled non-compiling or explicitly
do-not-run fragment naming the rule it breaks — never as a program the reader is told
to run, and never as a wrong version followed by a corrected one (D11-08).

A panic is a defined channel; UB is not, and **UB has no diagnostic**. That sentence
belongs on 13.01.01. No fabricated Miri transcript anywhere. No invented error code —
describe the rule in prose. Every spin loop bounded, every CAS retry capped.

### S13-D5 — ecosystem policy

`libc` **used** at 13.06.01, caret on the verified 0.2 major. `cc`, `bindgen`,
`cbindgen` **named** in a reference table; `cc`'s version may be stated (verified),
`bindgen`/`cbindgen` versions unasserted. `bytemuck` and `zerocopy` named at 13.03.01
and 13.05.01 as the safe-transmute doors — the pages teach why the obligation exists,
then point at the crates that discharge it mechanically. `bumpalo`, `typed-arena`,
`slotmap` named at 13.07.01 beside P6's index arena; `arrayvec` and `smallvec` named
where fixed-capacity and inline storage are the alternative. `loom` named at 13.08.01,
depth owned by 14.02.01. `miri` named as a component. No page asserts an MSRV a crate
does not declare.

### S13-D6 — 13.01.01 depth (corrected against the Reference)

**Correction to the plan.** `PROJECT-STATE-13.md` said "the five superpowers". The
Reference's Unsafety chapter currently lists **eight** unsafe actions (fact 101). The
page teaches the Reference's list as the authority and presents the Book's classic five
as the familiar core, with the three the older framing omits: the `target_feature`
call rule, declaring an `extern` block, and applying an unsafe attribute. The last two
are why edition 2024 writes `unsafe extern` and `#[unsafe(no_mangle)]`. No scope, ID or
title change — this is an accuracy correction inside the approved scope.

Also on this page: `unsafe` as a proof obligation, not a permission switch; the
defining/asserting duality; soundness versus safety with the Reference's own criterion
(a safe function must be sound for **every** safe input, an `unsafe fn` shifts an
obligation to the caller); `unsafe_op_in_unsafe_fn` **warn** in edition 2024 and the
house rule of writing the inner block anyway; `unsafe` does not turn off any other
check; an unsound safe function shown once as a labelled do-not-run fragment; the
panic-versus-UB distinction; what `unsafe` does **not** buy you (no faster code by
itself, no escape from the aliasing model).

### S13-D7 — 13.02.01 depth (corrected: provenance APIs are stable)

`*const T` / `*mut T`; creating with `&raw const` / `&raw mut` (stable 1.82) and
`addr_of!` / `addr_of_mut!`; coercion from references and `Box::into_raw` /
`Box::from_raw`; null, dangling and unaligned as three distinct defects;
`offset` / `add` / `sub` and the in-bounds one-past-the-end rule; `wrapping_offset` as
always-safe-to-call, never-safe-to-dereference-outside; `read` / `write` /
`copy_nonoverlapping` / `swap` obligations, including that `*ptr = value` drops the old
value; `is_null`, `cast`, `cast_mut`, `cast_const`; raw pointers are `Copy`, `!Send` and
`!Sync`.

**Correction to the plan.** Strict _and_ exposed provenance APIs are **stable since
1.84.0** (fact 111), so the "if unstable, confine to a warning" branch does not apply.
Provenance stays **conceptual** — spatial, temporal, mutability; derivation shrinks,
never grows — but `addr`, `with_addr`, `map_addr` may be written as the strict door and
`expose_provenance` / `with_exposed_provenance` named as the opt-out with its weaker
semantics stated. The unstable pointer surface (fact 112) is named in one
`:::warning`, never written. Miri named, never run; no transcript.

### S13-D8 — 13.03.01 depth

`size_of`, `align_of`, `size_of_val`, `align_of_val`; padding and why field reordering
exists; `repr(Rust)`'s unspecified layout; `repr(C)`'s guarantee; `repr(transparent)`'s
single-non-zero-sized-field guarantee; `repr(packed)` and unaligned-reference UB, with
`&raw` plus `read_unaligned` as the repair; `repr(align)`; niche optimization as an
implementation detail; fat-pointer layout (data plus length or vtable); `static` versus
`const` versus `static mut`, with edition 2024's `static_mut_refs` **deny** and the
`&raw` repair. `union` introduced here as the layout tool and named as an unsafe read.
Every number is either a `repr` guarantee or a labelled target-dependent observation;
no address, host triple or padding byte value is ever asserted.

### S13-D9 — 13.04.01 depth

Invariants as the unit of reasoning; the `# Safety` doc section as a published contract
(and `# Errors` / `# Panics` beside it, carried from Part 09); `unsafe trait` and
`unsafe impl`; manual `Send` / `Sync` with a written justification, using the fact that
raw pointers are neither; `UnsafeCell` as the only legal interior-mutation primitive,
discharging the Part 08 pointer; why `PhantomPinned` alone prevents nothing (carried
from Part 11); the soundness checklist.

**One small safe wrapper is built here** — a `split_at_mut`-shaped function handing out
two disjoint `&mut [f64]` from one raw pointer, with its invariant stated and its
`unsafe` block justified line by line. The full `Vec` is 13.05.02. This keeps the
abstraction lesson separate from the allocation lesson.

### S13-D10 — 13.05.01 depth

`MaybeUninit<T>` and the `assume_init` obligation, `assume_init_ref` / `assume_init_mut`,
`write`, `as_ptr` / `as_mut_ptr`; `ManuallyDrop` and inhibited destruction, `take` and
`into_inner`; `NonNull`'s non-null guarantee and `dangling` for zero-sized access;
`mem::zeroed`'s hazards with the types that have no valid all-zero pattern (references,
`Box`, `fn`, `NonNull`, `bool`, `char`, `!`); array initialization patterns;
`mem::transmute` and its obligation, with `bytemuck` / `zerocopy` named as the checked
doors. `Pin::new_unchecked`, `get_unchecked_mut`, `map_unchecked_mut` named, never
written. `<[MaybeUninit<T>]>::write_filled` is in FCP — excluded. `mem::DropGuard` and
`UnsafeCell::replace` (new in 1.100.0) named in one line each, not built on.

### S13-D11 — Capstone 4a shape — AUTHOR CONFIRMATION REQUESTED

**One package**, `src/lib.rs` plus `tests/vec.rs`, printed entirely inline with a file
tree. A two-crate workspace is rejected: it adds a manifest without adding a lesson.

Allocator choice: **`std::alloc::{alloc, dealloc, realloc, Layout}`** — the classic
rebuild, so every obligation is visible at the call site. The stable `Allocator` /
`Global` door is named, contrasted in a table, and cross-referenced to 13.07.01; it is
not used here, because hiding the layout arithmetic behind `grow` would remove the very
thing this page teaches.

`MyVec<T>`: a private raw buffer owning one allocation, `len` and `cap`, `new`,
`with_capacity`, `push`, `pop`, `get`, `len`, `is_empty`, `as_slice`,
`Deref<Target = [T]>`, and a `Drop` that drops the initialized elements then frees the
buffer. Growth by `realloc` with a documented doubling strategy labelled an
implementation choice, matching Part 06's guarantee-versus-choice split. **Zero
capacity and ZSTs never allocate**; `NonNull::dangling` supplies the aligned non-null
header pointer. `Layout::array` overflow is a checked failure, not a wrap. The Nomicon's
`Vec` chapter is **cited, not followed** — see §12.

### S13-D12 — Capstone 4b shape

Per S13-D1. `unsafe extern "C"` blocks; `#[unsafe(no_mangle)]` and
`#[unsafe(export_name)]`; ABI versus calling convention and why `"C"` is the universal
one; `CString` / `CStr`, `c_char`, `c_void`, the interior-NUL and non-null rules;
ownership across the boundary and who frees; a `#[repr(C)]` struct crossing it;
`bindgen` / `cbindgen` named. Unwinding across a `"C"` frame is UB — stated, with
`"C-unwind"` named as the boundary the page does not build.

### S13-D13 — 13.07.01 depth

`GlobalAlloc` and `#[global_allocator]` (once per crate graph; module functions are not
direct calls); the **stable** `Allocator` API verified at 1.100.0 — `Allocator`,
`Global`, `System`, `allocate`, `deallocate`, `allocate_zeroed`, `grow`, `grow_zeroed`,
`shrink`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`,
`Vec::allocator`; `AllocError`, `Layout`, `LayoutError`, `handle_alloc_error`;
`Default type parameter` discharged through `Vec<T, A = Global>`. Equivalence,
currently-allocated, invalidation and fitting as the four vocabulary terms an
implementor must honour; no allocating method may unwind. Arenas: bump allocation
beside P6's index arena, with `bumpalo`, `typed-arena` and `slotmap` named. The unstable
remainder (fact 118) named in one `:::warning`, never written. The default global
allocator is unspecified; `cdylib`/`staticlib` default to `System`.

### S13-D14 — 13.08.01 depth

The full ordering set (Relaxed, Acquire, Release, AcqRel, SeqCst); happens-before as the
relation that carries visibility; what fences do and do not order; a spinlock over
`AtomicBool` plus `UnsafeCell` with its contention cost stated and `Mutex` as the
default recommendation; a lock-free introduction through a Treiber-style stack; ABA.
Discharges 10.07.01's ordering, `fence` and `ABA problem` pointers. Every spin loop
bounded and every CAS retry capped, so no program can hang; `loom` named, not used.

### S13-D15 — 13.09.01 shape — AUTHOR CONFIRMATION REQUESTED

**Runnable host program**, in the form that needs no target install and no test
harness: one package, `src/lib.rs` carrying `#![no_std]` (the extracted analyzer core)
and `src/main.rs` a `std` shell that exercises it. Plain `cargo run` runs the shell;
the library really is `no_std`. `core` versus `alloc` versus `std` as a table;
`extern crate alloc` and the global-allocator requirement shown in the library behind a
documented feature.

A freestanding skeleton — `#![no_main]`, `#[panic_handler]`, a global allocator, an
entry symbol — is printed as a clearly labelled **not compiled, do not run** file that
is not part of the package. No bootloader, no `rustup target add` step, no custom
target JSON. A freestanding binary is rejected: it would make the page unrunnable for
most readers and push the lesson into Part 15's territory.

This makes 13.09.01 the third multi-file page (S13-D1). `cargo test` is **not** used
here, keeping S13-D3 intact.

### S13-D16 — visuals: seven planned, all text-native, no new asset requests

| Page     | Planned            | Discharged as                                                                               |
| -------- | ------------------ | ------------------------------------------------------------------------------------------- |
| 13.02.01 | 1 (provenance)     | Table: operation versus what it preserves, address versus provenance                        |
| 13.03.01 | 2 (padding, reprs) | One Mermaid repr-decision flowchart plus a padding/offset table and a repr-comparison table |
| 13.05.01 | 1 (init states)    | Mermaid flowchart: uninitialized, written, initialized, assumed, dropped                    |
| 13.05.02 | 1 (Vec internals)  | Mermaid flowchart: header, buffer, growth and relocation                                    |
| 13.06.01 | 1 (FFI boundary)   | Mermaid flowchart: Rust owner, CString, C frame, returned pointer, who frees                |
| 13.08.01 | 1 (reordering)     | Mermaid flowchart: release publication and acquire observation, plus an ordering table      |

Five Mermaid flowcharts and two tables-as-visuals. Provenance and the `repr` comparison
are taught by tables because they are enumerations, not motion. **No new asset
requests**; the eight pending rows stay pending. Mermaid rules: no `%%{init}%%`, no
`<br/>`, quoted labels, no `<`, `>` or `&` inside labels, flowchart only.

### S13-D17 — determinism and output

No UB ever executed. No hang. No fabricated Miri, compiler, Clippy or libtest
transcript; any diagnostic shown is trimmed, paraphrased and flagged, and no error code
is invented. `size_of` / `align_of` values are target-dependent observations unless a
`repr` guarantees them: assert relationships (`size_of::<T>() >= align_of::<T>()` style,
`repr(C)` field order, `repr(transparent)` equivalence) or supply per-target
expectations clearly labelled. Never assert an address, a host triple or a padding
byte's value. Layout claims are separated in the page text into language guarantee,
`repr` guarantee, library contract and implementation choice — Part 13's analogue of
S10-D4 → S11-D4 → S12-D13.

### S13-D18 — writing-time verification

Browsing was available at this step; §4 and §5 are fetched facts, not assumptions.
Each page still re-verifies its own surface before writing. Checklist:

| ID     | Verify before asserting                                                                                                                                                                                                                         | Page     |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V13-01 | Current stable at writing time; the eight-action list still current; `unsafe_op_in_unsafe_fn` and `static_mut_refs` levels; `unused_unsafe` behaviour; whether `unnecessary_transmutes` and `invalid_reference_casting` exist and at what level | 13.01.01 |
| V13-02 | `ptr` free-function signatures actually used; `offset`/`add`/`sub` bounds wording; `read`/`write`/`copy_nonoverlapping` obligations; `addr_of!` spelling; the provenance-method set; Miri component name and invocation                         | 13.02.01 |
| V13-03 | `type-layout.html` and `attributes/type-system.html` for every `repr` claim; `items/static-items.html`; `items/unions.html`; `offset_of!` scope; niche wording; fat-pointer layout guarantees versus choices                                    | 13.03.01 |
| V13-04 | `cell::UnsafeCell` surface (`get`, `get_mut`, `raw_get`, `replace`); `Send`/`Sync` manual-impl rules; API Guidelines safety-documentation IDs; `# Safety` heading conventions                                                                   | 13.04.01 |
| V13-05 | `MaybeUninit` method set and which are const; `ManuallyDrop` surface; `NonNull` surface; `mem::zeroed` validity wording; `transmute` obligations; `mem::DropGuard` shape                                                                        | 13.05.01 |
| V13-06 | `alloc`/`dealloc`/`realloc` signatures and safety sections; `Layout::array` and `LayoutError`; `handle_alloc_error`; the whole `MyVec` package and its test suite; every hand-derived capacity number                                           | 13.05.02 |
| V13-07 | `libc` signatures used; `CStr`/`CString` constructors and their error types; `c_char` signedness per target; `unsafe extern` and unsafe-attribute syntax; the self-export round trip actually linking; `#[repr(C)]` crossing                    | 13.06.01 |
| V13-08 | The exact stable `Allocator` boundary again at writing time; `Box::new_in`/`Vec::new_in` signatures; `GlobalAlloc` required and provided methods; `System` versus `Global`; arena crate API shapes if any is asserted                           | 13.07.01 |
| V13-09 | `Ordering` variants and their documented guarantees; `fence`/`compiler_fence`; `AtomicBool`/`AtomicPtr` surfaces; `compare_exchange_weak` spurious-failure wording; the capped spin and CAS loops terminating                                   | 13.08.01 |
| V13-10 | `no_std`/`no_main` attribute semantics; `panic_handler` signature and uniqueness; `alloc` crate requirements; what `std` adds; the two-target package building with plain `cargo run`                                                           | 13.09.01 |
| V13-11 | Every doc URL cited in Part 13; the Nomicon chapter URLs; the carried V11 and V12 tables and V4–V10                                                                                                                                             | all      |

### S13-D19 — error-string and diagnostic policy

UB has no diagnostic, and the page says so. Never invent an error code; describe the
rule in prose. Lint names and levels are verified before use, not remembered.
`# Safety` sections are contracts and enter the registry as such. Any compiler or Miri
output is a real run or a labelled paraphrase — and there is no toolchain here, so it
is a paraphrase. Registry, verification-debt and defect rows are withheld from per-page
review notes (S12-D20) and collected into `PROJECT-STATE-14.md` at session end.

### S13-D20 — running examples upgraded, never replaced

| Datum or project                                     | Upgrade                                                                                  | Page     |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------- |
| Readings `[7.0, 21.5, -3.0]`, sum `25.5`, mean `8.5` | Carried through the hand-built `MyVec`; capacity trace labelled an implementation choice | 13.05.02 |
| A reading record                                     | A `#[repr(C)]` record crossing the FFI boundary, layout tied back to the layout page     | 13.06.01 |
| P6's index arena, `Handle<T>`, generation counters   | Revisited beside a bump allocator: same handles, different allocation strategy           | 13.07.01 |
| The readings total under a lock                      | A spinlock contrasted with `Mutex` over the same total, contention cost stated           | 13.08.01 |
| The analyzer core                                    | Extracted as a `no_std` library with the report contract untouched                       | 13.09.01 |

Each upgrade is a mapping table plus method-level before/after plus a standalone demo —
never a replacement, never "that was wrong" (S5-D6). Every P3/P4/P5/C1/C2/C3 contract is
preserved byte-for-byte: the fixture's nine lines, 7 entries and 1 failure, blank line 7
skipped silently, `line 8: unknown level`, the 12-line text report and
`{"entries":7,"failures":1}`. The readings datum, the roster totals `5 → 12`, the P5
report and `total 57` are unchanged. Reconcile against the author's repo definitions
(extends D7-05 / D8-06 / D9-03 / D10-08 / D11-14 / D12-07).

### S13-D21 — tier, shape and counts

All ten pages `tier: Advanced`. **10–12 numbered H2 topic sections**, examples spread
inside the section that explains them (S7-D13) — never an isolated `## Worked examples`
section. D10-05's drift and D12-06's single recurrence are not repeated. Exercise counts
exactly 8/8/8/8/7/7/8/8/8/8. Numeric labels only, never `(a)(b)(c)`.

Lesson shape: H1 → lead → "Learning objectives. After this page and its exercises you
can:" (numbered) → `:::note What you will run` → topic sections → engineering notes →
common misconceptions (`:::warning`, false belief as the title) → summary with
`### Self-check` (six questions, each its own `:::details Solution`) →
`## N. 📚 Further reading` with the mandated opener and about five official links.

Exercises: `## Exercise N ★ — Title (category)`, one difficulty line after the opening
note, optional `:::details Hint`, mandatory `:::details Solution` (reasoning → code →
numbered notes), closing `## Done? Check yourself` GFM task list.

S10-D17, S11-D19, S11-D20 and S12-D19 in force: every block carries its exact path on
the line **above** the fence, never inside it; lesson labels merge a Program name;
exercise blocks carry the path alone.

### S13-D22 — what stays closed, with owners

Advanced testing in practice — property-based, fuzzing, snapshot, mocking, Miri and
loom [14.02.01]. The compiler pipeline — HIR/MIR/LLVM, the borrow-checker model
[14.03.01]. Performance engineering at depth — cache lines, allocation-cost
measurement, data-layout tuning [14.01.01]. Architecture at scale [14.04.01]. Security
at depth — supply chain, cryptography, input validation [14.05.01]. Release
engineering — CI, MSRV policy, cross-compilation, publishing [14.06.01]. Networking
fundamentals [15.04.01]. HTTP frameworks and database access [15.08.01–15.08.03].
Inline assembly in practice, custom targets and bootloaders [15.03.01, 15.02.02].

Unstable or in FCP, named at most in one `:::warning` and never written: the unstable
`alloc` remainder (`AllocatorClone`, `GlobalAllocator`, `StaticAllocator`, the alloc
error hooks), the unstable pointer surface (`from_raw_parts`, `metadata`,
`with_metadata_of`, `ptr_as_uninit`, `cast_maybe_uninit`, `slice_ptr_get`,
`array_ptr_get`, `raw_slice_split`, `try_cast_aligned`),
`<[MaybeUninit<T>]>::write_filled`, `Box::new_uninit_in`/`new_zeroed_in`,
`offset_of_slice`, `more_qualified_paths`, `derive(CoercePointee)`, `const_trait_impl`,
`adt_const_params`, `generic_const_exprs`, `decl_macro`, `macro_metavar_expr`,
`proc_macro_value`, `doc_cfg`, `asm`/`naked_asm` in practice, plus the carried FCP list.

## 7. What Part 13 discharges

| #   | Promise                                                                                                                                                            | Owning page |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 1   | `unsafe` meaning, the unsafe actions, soundness versus safety, `unsafe_op_in_unsafe_fn`                                                                            | 13.01.01    |
| 2   | Raw pointers, raw borrow operators, pointer arithmetic, conceptual provenance, Miri named                                                                          | 13.02.01    |
| 3   | `Fat pointer` (03.07.01), `Static item` (02.01.01), `Unspecified field order` (02.03.01), `Niche optimization` (04.02.01), `Transparent representation` (07.09.01) | 13.03.01    |
| 4   | `UnsafeCell` (08.05.01); invariants, `# Safety` documentation, unsafe traits, manual `Send`/`Sync`                                                                 | 13.04.01    |
| 5   | `MaybeUninit`, `ManuallyDrop`, `NonNull`                                                                                                                           | 13.05.01    |
| 6   | Capstone 4a — a safe `Vec` over an unsafe core                                                                                                                     | 13.05.02    |
| 7   | `C ABI` (01.01.02); FFI both directions; Capstone 4b                                                                                                               | 13.06.01    |
| 8   | `Default type parameter` (07.01.01); `GlobalAlloc`, the stable `Allocator` API, arenas                                                                             | 13.07.01    |
| 9   | 10.07.01's ordering, `fence` and `ABA problem` pointers; spinlock; lock-free introduction                                                                          | 13.08.01    |
| 10  | `no_std`, the `core`/`alloc` split, panic handler, freestanding basics                                                                                             | 13.09.01    |

## 8. Glossary policy

Append-only, single-line GFM rows inside a fenced markdown block, emitted per page.
Part 12's 86 rows are still unmerged — append only genuinely new Part 13 terms, never
re-emit them. Four Part 11 duplicates still need reconciling (D12-14), keeping the
later `(full: X)` pointer.

Reuse, never redefine: `Undefined behavior (UB)`, `Memory safety`, `Use-after-free`,
`Double free`, `Dangling pointer`, `Buffer over-read / overflow`, `Data race`,
`Memory leak`, `Bitwise duplication`, `Fat pointer`, `Unspecified field order`,
`Static item`, `Niche optimization`, `Transparent representation`, `UnsafeCell`,
`Zero-sized type (ZST)`, `PhantomData`, `Default type parameter`, `Send`, `Sync`,
`Auto trait`, `Negative impl`, `Structural derivation`, `Memory ordering`, `SeqCst`,
`Relaxed ordering`, `Acquire / Release`, `fence`, `ABA problem`, `CAS loop`,
`compare_exchange_weak`, `Pinning`, `Unpin`, `PhantomPinned`, `Structural pinning`,
`Pin projection`, `Drop guarantee`, `Deref`, `DerefMut`, `Coercion site`,
`Unsizing coercion`, `Destructor`, `Drop order`, `Drop flag`, `Take`, `Replace`, `Swap`,
`Vec`, `Capacity`, `Reallocation (growth)`, `Amortized O(1)`, `Arena (index arena)`,
`Typed handle`, `Generation counter`, `Free list`, `C ABI`, `Target triple`,
`Panic strategy`, `Invariant`, `Smart constructor`, `Panic contract`,
`Recursive drop glue`, `Iterative drop`.

New rows to qualify per page: `Unsafe block`, `Unsafe function`, `Unsafe action`,
`Soundness`, `Safety contract`, `Unsafe op in unsafe fn`, `Raw pointer`,
`Raw borrow operator`, `Provenance`, `Strict provenance`, `Exposed provenance`,
`Pointer arithmetic`, `Alignment`, `Padding`, `Layout`, `repr(C)`, `repr(packed)`,
`repr(align)`, `MaybeUninit`, `ManuallyDrop`, `NonNull`, `Assume init`,
`Safety documentation`, `Unsafe trait`, `Global allocator`, `Allocator API`,
`Layout (alloc)`, `Arena allocator`, `Spinlock`, `Lock-free`, `Happens-before`,
`Memory model`, `no_std`, `Panic handler`, `Freestanding`, `FFI boundary`, `CString`,
`C string`, `ABI`.

## 9. Manifests

`manifest/source_register.md` — **no new rows planned**. Part 13 is reference-only
throughout: the Nomicon is cited as a reference, not adapted, and its `Vec` chapter is
explicitly not followed at 13.05.02. If any page ends up adapting a permitted source,
add a seven-column row and a visible attribution note at that time. The two existing
rows stand; the corrected seven-column Tokio row (D11-15) is still an author action.

`manifest/asset_manifest.md` — **no new rows**. The eight pending rows stand.

## 10. Next action

Author confirms S13-D1, S13-D3, S13-D11 and S13-D15 (or proceeds, which is the
S6-D1 … S12-D1 precedent for confirmation by proceeding).

Then `WRITE NEXT PAGE` → **13.01.01 What unsafe Means** — 8 exercises, Vis = 0,
tier Advanced, single file, one plain `cargo run` reminder.
