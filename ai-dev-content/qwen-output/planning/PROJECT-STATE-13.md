# PROJECT-STATE-13 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-12.md`. Self-contained: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.
Status date: 2026-12-22 (close of Part 12).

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

Author corrections in force: S7-D13 (no isolated "Worked examples" section), S8-D15
(copyable glossary/manifest rows), S9-D15 (MDX escaping), S9-D16 (chapter meta `dir`
shape), S10-D16 (single-line GFM rows), S10-D17 (path labels), S11-D19 (name/number every
example), S11-D20 (exercise blocks: path only), **S12-D19 (path label OUTSIDE the fence)**,
**S12-D20 (state rows withheld until session end)**.

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**.

Verified live 2026-12-22 at `STRUCTURE: 12` and again before 12.01.01: releases.rs
(snapshot generated 2026-12-22 06:18:58) reported Stable 1.100.1, Beta 1.101.0 due
2026-12-24 ("2 days left"), Nightly 1.102.0 due 2027-02-04 ("44 days left"). The
release-blog index's newest announcement was 1.100.1 (2026-11-27).

**1.101.0 had NOT shipped on 2026-12-22.** `PROJECT-STATE-12.md` §3 expected that session to
be past 2026-12-24; it was two days before it (defect D12-03). No `UPDATE REFERENCES` was
run in Part 12.

**The next session is very likely past 2026-12-24.** Re-verify before writing anything. If
1.101.0 or later shipped, run `UPDATE REFERENCES`, record the new pin here, and re-check
every version-sensitive claim touching `unsafe`, raw pointers, layout and `repr`,
`MaybeUninit`, the `Allocator` API, atomics, FFI and `no_std` — plus the whole V11 and V12
tables. If browsing is unavailable, say so in the review note and state the assumption.

**Browsing availability in Part 12.** Live at `STRUCTURE: 12` and before 12.01.01.
**Absent from 12.01.02 onward** — `web_extractor`, `web_search` and `code_interpreter` all
left the toolset mid-session. Pages 12.01.02–12.04.01 state the assumption in their review
notes and assert no verbatim signature they could not re-verify.

**No toolchain in the sandbox.** Re-checked 2026-12-22: `rustc`, `cargo`, `rustup`,
`rustfmt`, `clippy-driver`, `cargo-expand`, `node`, `pnpm` all absent. **Nothing in Parts
03–12 has ever been compiled.**

### 3.1 Facts verified by actual fetch — do not re-litigate

Carried from earlier Parts (condensed; full tables lived in `PROJECT-STATE-11.md` §3.1 and
`PROJECT-STATE-12.md` §3.1):

| #   | Fact                                                                                                                                                                                                                                                                                                                         | Source                                                           |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                  | releases.rs; blog release index                                  |
| 2   | Never type `!` stabilized 1.100.0 in general type position; `Infallible` is an alias of `!`; never-type fallback is `!` on all editions                                                                                                                                                                                      | releases.rs/docs/1.100.0/                                        |
| 3   | **Custom allocators stabilized 1.100.0: `Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`**                                                                                                                                                         | 1.100.0 changelog                                                |
| 4   | Also new 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, **`mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`**                                                                                                                               | 1.100.0 changelog                                                |
| 5   | 1.100.0 compatibility: next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                      | 1.100.0 changelog                                                |
| 6   | Current term is **dyn compatibility**; trait-object page is `types/trait-object.html` (singular)                                                                                                                                                                                                                             | Reference                                                        |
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
| 27  | `Waker`: `Clone + Send + Sync`; each wake followed by ≥1 poll and happens-before it; wakeups may coalesce; `Waker::noop()` stable 1.85; **`new`/`from_raw` unsafe**; `from_fn_ptr` nightly                                                                                                                                   | std Waker page                                                   |
| 28  | `std::pin`: pinning is a **library contract**, no codegen change; `Unpin` consulted on the pointee; `PhantomPinned` opts out; drop guarantee; structural pinning's four obligations; `Pin<Box<T>>` and `Pin<&mut T>` always themselves `Unpin`; **`repr(packed)` incompatible with pinning**                                 | std pin module                                                   |
| 29  | AFIT + RPITIT stable 1.75.0; async closures + `AsyncFn*` in prelude stable 1.85.0; `gen` blocks/`gen fn` unstable                                                                                                                                                                                                            | releases.rs 1.75.0 / 1.85.0; unstable book                       |
| 30  | Reference async blocks: anonymous state machine, **data format unspecified**; `?`/`return` affect the future's output; `break`/`continue` cannot escape (E0267)                                                                                                                                                              | reference/expressions/block-expr.html                            |

Part 12 research, fetched live 2026-12-22:

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Source fetched                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 51  | `macro_rules!` grammar: `MacroRulesDef` may be `{..}`, `(..);` or `[..];`; a semicolon separates rules, optional after the last; matcher and transcriber both delimited; **outer matcher delimiters match any pair** (`(())` matches `{()}`); `$` cannot be matched or transcribed literally                                                                                                                                                                                                                                          | reference/macros-by-example.html                                 |
| 52  | Rules tried in written order, first match transcribed, **no backtracking** if that expansion errors; **no lookahead** — `$($i:ident)* $j:ident` invoked with one ident is a local ambiguity                                                                                                                                                                                                                                                                                                                                           | reference/macros-by-example.html                                 |
| 53  | Fifteen fragment specifiers: `block`, `expr`, `expr_2021`, `ident`, `item`, `lifetime`, `literal`, `meta`, `pat`, `pat_param`, `path`, `stmt`, `tt`, `ty`, `vis`. `ident` excludes `_`, raw identifiers, `$crate`; `literal` matches optional leading `-`; `vis` may match empty                                                                                                                                                                                                                                                      | reference/macros-by-example.html                                 |
| 54  | Edition 2024 `expr` also matches a bare `_` and a const block at top level; `expr_2021` is the narrower specifier, stable in all editions since 1.83                                                                                                                                                                                                                                                                                                                                                                                  | reference/macros-by-example.html; releases.rs/docs/1.83.0/       |
| 55  | Repetition `*`, `+`, `?`; separator any token except a delimiter or repetition operator; `?` takes no separator; transcriber nesting/kind/operator must match the matcher; every transcriber repetition needs ≥1 metavariable; metavariables sharing a repetition must bind equal counts at every layer                                                                                                                                                                                                                               | reference/macros-by-example.html                                 |
| 56  | Follow sets: `expr`/`stmt` → `=>` `,` `;`; `pat` → `=>` `,` `=` `if` `in`; `pat_param` adds `\|`; `ty`/`path` → `=>` `,` `=` `\|` `;` `:` `>` `>>` `[` `{` `as` `where` or a `block` metavariable; `vis` → `,` an identifier other than non-raw `priv`, any type-starting token, or an `ident`/`ty`/`path` metavariable; all others unrestricted. Repetition rules apply to every expansion count                                                                                                                                     | reference/macros-by-example.html; reference/macro-ambiguity.html |
| 57  | Forwarded fragments become **opaque ASTs**; only the same specifier matches them. `ident`, `lifetime`, `tt` are the exceptions                                                                                                                                                                                                                                                                                                                                                                                                        | reference/macros-by-example.html                                 |
| 58  | **Mixed-site hygiene**: loop labels, block labels and local variables resolve at the **definition site**; other symbols at the **invocation site**. Labels/locals are not shared between invocations                                                                                                                                                                                                                                                                                                                                  | reference/macros-by-example.html                                 |
| 59  | `$crate` names the defining crate; needs a fully qualified module path for non-macro items; **no effect on visibility**. `local_inner_macros` discouraged in new code                                                                                                                                                                                                                                                                                                                                                                 | reference/macros-by-example.html                                 |
| 60  | Textual scope starts after the definition, flows into child modules and across files, shadowable; path-based scope earned by `#[macro_export]` (crate root, `pub`) or a `use` re-export; implicit macro visibility `pub(crate)`; unqualified lookup textual-then-path, qualified path-only; `#[macro_use]` on modules and `extern crate`                                                                                                                                                                                              | reference/macros-by-example.html                                 |
| 61  | Procedural macros: three kinds; **must be in the root of a `proc-macro` crate**; **may not be used from that crate**; `[lib] proc-macro = true`; entry point `pub fn(TokenStream) -> TokenStream`, Rust ABI, no other qualifiers; attribute kind takes two streams                                                                                                                                                                                                                                                                    | reference/procedural-macros.html                                 |
| 62  | A proc macro must return syntax, panic, or loop endlessly. **Panics are caught and become compiler errors; endless loops are not caught and hang the compiler.** Two error doors: panic, or emit `compile_error!`                                                                                                                                                                                                                                                                                                                     | reference/procedural-macros.html                                 |
| 63  | Derives receive a struct/enum/union and **append new items after it** — they cannot edit the item. Helper-attribute syntax `proc_macro_derive(Name, attributes(a, b))`. Function-like macros may be invoked in statement, expression, pattern, type and item positions, impls and trait definitions — **expression position is stable, no gate**                                                                                                                                                                                      | reference/procedural-macros.html                                 |
| 64  | Procedural macros are **unhygienic**; use absolute paths (`::std::option::Option`) and clash-resistant names. `TokenStream` ≈ `Vec<TokenTree>`, cheap to clone; every token has a `Span` — opaque, not modifiable, but manufacturable and re-associable                                                                                                                                                                                                                                                                               | reference/procedural-macros.html                                 |
| 65  | `proc_macro` stable surface: `TokenStream`, `TokenTree`, `Group`, `Ident`, `Punct`, `Literal`, `Span`, `LexError`, `Delimiter`, `Spacing`, `is_available`. **Experimental, excluded:** `Diagnostic`, `Level`, `MultiSpan`, `ToTokens`, `quote!`, `quote_span!`, `tracked`, `ExpandError`, `ConversionErrorKind`, `EscapeError`                                                                                                                                                                                                        | doc.rust-lang.org/proc_macro/index.html                          |
| 66  | **syn 3.0.10**, edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`. Default features `derive`, `parsing`, `printing`, `clone-impls`, `proc-macro`; optional `full`, `extra-traits`, `fold`, `visit`, `visit-mut`, `test`. Depends on proc-macro2 ^1.0.91, optional quote ^1.0.35                                                                                                                                                                                                                                              | docs.rs/crate/syn/latest/source/Cargo.toml                       |
| 67  | **quote 1.0.47**, edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`; default feature `proc-macro`; depends on proc-macro2 ^1.0.80                                                                                                                                                                                                                                                                                                                                                                                            | docs.rs/crate/quote/latest/source/Cargo.toml                     |
| 68  | **proc-macro2 1.0.107**, edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`; features default `proc-macro`, plus `nightly`, `span-locations`; `procmacro2_semver_exempt` is a docs.rs cfg outside semver                                                                                                                                                                                                                                                                                                                      | docs.rs/crate/proc-macro2/latest/source/Cargo.toml               |
| 69  | syn 3.0.0 (2026-07-18) breaking changes vs 2: `Type::BareFn` → `Type::FnPtr`; `Arm.guard` → `Pat::Guard`; `Signature.unsafety` → 3-way `Safety`; `Receiver` fields split into `ReceiverKind`; `Punctuated::pop` returns `Option<T>` (old behaviour `pop_pair`); `LitInt`/`LitFloat` lose `From<proc_macro2::Literal>`; `StrStyle` deleted; ten new non-exhaustive `*Modifiers` structs with `require_empty()`; `Speculative`/`AnyDelimiter` sealed. **The `DeriveInput`/`Data`/`Fields`/`Field` surface is not in the breaking list** | github.com/dtolnay/syn/releases/tag/3.0.0                        |
| 70  | `build.rs` at the package root is compiled for the **host** and run before the package; `package.build` renames/disables it; instructions are stdout lines prefixed `cargo::` (MSRV 1.77; single-colon is the older form); all other lines ignored; output hidden unless `-vv`; non-zero exit stops the build and shows output                                                                                                                                                                                                        | cargo/reference/build-scripts.html                               |
| 71  | Verified instruction names: `rerun-if-changed`, `rerun-if-env-changed`, `rustc-cfg`, `rustc-check-cfg` (MSRV 1.80), `rustc-env`, `rustc-flags`, `rustc-link-lib`, `rustc-link-search`, the `rustc-link-arg*` family, `error` (MSRV 1.84), `warning`, `metadata`                                                                                                                                                                                                                                                                       | cargo/reference/build-scripts.html                               |
| 72  | **`OUT_DIR` is the only directory a script may write to, and Cargo does not clean it between builds.** The script's working directory is its package root. **`cfg!`/`#[cfg]` in a build script describe the HOST, not the target — read `CARGO_CFG_*` instead.** `[build-dependencies]` is separate; `[dependencies]` are not built yet                                                                                                                                                                                               | cargo/reference/build-scripts.html                               |
| 73  | `rustc-env` is read by `env!`; `rustc-cfg` does **not** affect Cargo feature/dependency resolution; custom cfgs need `rustc-check-cfg` or the `unexpected_cfgs` lint fires. Default change detection re-runs on any package change; any `rerun-if` narrows it; mtime-based, directories scanned recursively. Since 1.46 `env!`/`option_env!` in source trigger rebuilds automatically                                                                                                                                                 | cargo/reference/build-scripts.html                               |
| 74  | Configuration predicates: option (name or `key = "string"`), `all()` (**true when empty**), `any()` (**false when empty**), `not()`, `true`/`false`. Options cannot be set from inside the crate's own source                                                                                                                                                                                                                                                                                                                         | reference/conditional-compilation.html                           |
| 75  | Compiler-set options include `target_arch`, `target_feature`, `target_os`, `target_family`, `unix`, `windows`, `target_env`, `target_abi`, `target_endian`, `target_pointer_width`, `target_vendor`, `target_has_atomic`, `test`, `debug_assertions`, `proc_macro`, `panic`. `feature` is a Cargo convention                                                                                                                                                                                                                          | reference/conditional-compilation.html                           |
| 76  | `#[cfg]` removes the form when any predicate is false (a removed item is not type-checked); `cfg_attr(pred, attrs...)` expands to the listed attributes, may nest, may not carry `crate_type`/`crate_name`; `cfg!` becomes a boolean literal with **both branches still checked**                                                                                                                                                                                                                                                     | reference/conditional-compilation.html                           |
| 77  | **`cfg_select!` stable since 1.95.0**: first true arm wins, surrounding braces stripped, `_` is an always-true wildcard, compile error if no arm matches; item and expression positions                                                                                                                                                                                                                                                                                                                                               | std/macro.cfg_select.html                                        |
| 78  | `compile_error!` fails compilation with its message — the compiler-level `panic!`. `stringify!` yields `&'static str`, no syntax restriction, **expanded rendering may change in future**. `concat!` concatenates literals left to right, stringifying numeric literals                                                                                                                                                                                                                                                               | std macro pages                                                  |
| 79  | `env!` yields `&'static str` and **errors at compile time** if absent or non-Unicode; optional custom message. `option_env!` yields `Option<&'static str>`, errors only on non-Unicode. `include_str!` yields `&'static str`, path relative to the current file. `include!` parses items or an expression by context, is **unhygienic**, intended for doc inclusion and build artifacts                                                                                                                                               | std macro pages                                                  |
| 80  | **`trace_macros!` is nightly-only** (`trace_macros`, issue 29598)                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | std/macro.trace_macros.html                                      |
| 81  | `vec!`'s three real rules: `()`, `($elem:expr; $n:expr)`, `($($x:expr),+ $(,)?)`. `vec![expr; 0]` still **evaluates** `expr` and drops it. `format_args!` produces `fmt::Arguments`, every formatting macro proxies through it, and it **avoids heap allocation**                                                                                                                                                                                                                                                                     | std/macro.vec.html; std/macro.format_args.html                   |
| 82  | Const contexts (five): array type length, array repeat count, initializers of constants/statics/enum discriminants, a const generic argument, a `const` block. Array-length/repeat/const-generic-argument expressions must be **a bare const parameter or reference no generics**                                                                                                                                                                                                                                                     | reference/const_eval.html                                        |
| 83  | Constant expressions include blocks with `let`, mutable bindings, assignment and compound assignment; `loop`, `while`, `if`, `match`; array/slice indexing with a `usize` index; ranges; field access; dereferences; borrows; numeric casts (**except pointer-to-address and fn-pointer-to-address**); non-capturing closures; calls of const fns/methods incl. tuple-struct and variant constructors. **`for` is not a listed form. No `Drop::drop` may run. Recursive constants rejected**                                          | reference/const_eval.html                                        |
| 84  | In a const context expressions are **always** evaluated at compile time; outside, **may** be but not guaranteed. **Overflow and out-of-bounds are compile errors in const contexts**, warnings elsewhere                                                                                                                                                                                                                                                                                                                              | reference/const_eval.html                                        |
| 85  | A const fn's body may only use constant expressions; **may not be `async`**; parameter/return types must be const-compatible; called outside a const context it behaves exactly as if not `const`; interpretation happens in the **target** environment, not the host's                                                                                                                                                                                                                                                               | reference/const_eval.html                                        |
| 86  | `#[track_caller]`: any Rust-ABI fn except `main`; on a trait declaration applies to all impls (and to overrides of an attributed default); an `extern`-block mismatch is **UB**; the location is a **hint** — walk up to the nearest unattributed frame; **coercion to a fn pointer or trait object builds a shim reporting the definition site**                                                                                                                                                                                     | reference/attributes/codegen.html                                |
| 87  | Inline `const {}` stable **1.79.0**; `panic::Location::caller`/`file`/`line`/`column` const-stable 1.79.0; `#[collapse_debuginfo]` and `-C collapse-macro-debuginfo` stable 1.79.0                                                                                                                                                                                                                                                                                                                                                    | releases.rs/docs/1.79.0/                                         |
| 88  | **1.82.0: floating-point arithmetic in `const fn`; `&raw const` and `&raw mut` operators (RFC 2582); unsafe `extern` blocks (RFC 3484); explicit opt-in to unsafe attributes; `const` operands in inline assembly; nested field access in `offset_of!`; `+ use<'lt>` precise capturing; `{integer}::from_str_radix` const-stable**                                                                                                                                                                                                    | releases.rs/docs/1.82.0/                                         |
| 89  | **1.83.0: `&mut`, `*mut`, `&Cell`, `*const Cell` in const; references to statics in `const` initializers; `expr_2021` in all editions.** Const-stable APIs include `Option::take`/`unwrap`/`expect`/`replace`, `mem::replace`, `<[_]>::split_at_mut`, `{float}::is_nan`/`classify`/`to_bits`, `UnsafeCell::get_mut`/`into_inner`, `Cell::into_inner`, `RefCell::into_inner`. **`Result::unwrap` is NOT in that list**                                                                                                                 | releases.rs/docs/1.83.0/                                         |
| 90  | The Book's macro chapter is **`book/ch20-05-macros.html`**; its derive example pins `syn = "2.0"`, stale against verified syn 3                                                                                                                                                                                                                                                                                                                                                                                                       | book/ch20-05-macros.html                                         |

**FCP list re-checked 2026-12-22, still open and therefore excluded:** `mpmc_channel`,
`Rng`/`SystemRng`, `Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`,
**`<[MaybeUninit<T>]>::write_filled`**, `refcell_try_map`,
`core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`, `proc_macro_value`,
`doc_cfg`, **`offset_of_slice`**, `more_qualified_paths`, `derive(CoercePointee)`,
`supertrait_item_shadowing`, `Frontmatter`, `fn_align`, `breakpoint`, `unchecked_disjoint_bitor`,
`Duration::as_millis_f{32,64}`, `tcp_keepalive`, `unix_kill_process_group`, `tcp_deferaccept`,
`chroot`, `stack-protector`, `outline-atomics`, `diagnostic::on_unknown`, Polonius Alpha.
`once_cell_get_mut` absent again — status unverified, stays excluded.

### 3.2 URL corrections (carry these)

- The Book's macros chapter is `book/ch20-05-macros.html`. Both `ch19-05-macros.html` and
  `ch20-00-macros.html` 404.
- `track_caller` is documented on `reference/attributes/codegen.html`, not a page of its own.
- The `proc_macro` crate docs live at `doc.rust-lang.org/proc_macro/`, not under `std/`.
- **`reference/hygiene.html` was never fetched and may not exist.** Hygiene is documented
  inside `macros-by-example.html` and `procedural-macros.html`. Do not cite it.
- The 1.100.0 blog post 404s in both `/2026-11-12/Rust-1.100.0/` and `.html` forms; the
  changelog is read at `releases.rs/docs/1.100.0/`.
- The Reference trait-object page is `types/trait-object.html` — singular.
- `std/macro.pin.html` 404s — the macro is at `std/pin/macro.pin.html`.
- `ready!` is `std::task::ready!`, not `std::future::ready!`.
- Async Book why-async is `02_why_async.html`; primer `04_async_await_primer.html`.
- The nightly unstable book has no `async-gen` page at that path.

### 3.3 Crate versions verified (snapshot — re-verify at writing time)

| Crate              | Version  | Verified   | Notes                                                                 |
| ------------------ | -------- | ---------- | --------------------------------------------------------------------- |
| thiserror          | 2.0.21   | 2026-12-19 | `#[error]`, `#[from]`, `#[source]`, `#[error(transparent)]`           |
| anyhow             | 1.0.105  | 2026-12-19 | `Context`, `chain()`, `bail!`, `ensure!`                              |
| serde              | 1.0.230  | 2026-12-19 | `derive` feature                                                      |
| serde_json         | 1.0.157  | 2026-12-19 | `Value`, `from_str`/`to_string`, `json!`                              |
| tracing            | 0.1.45   | 2026-12-19 | MSRV 1.71; `attributes`, `std` defaults                               |
| tracing-subscriber | 0.3.24   | 2026-12-19 | `env-filter`, `fmt`, `ansi`, `registry`, `json`                       |
| clap               | 4.6.10   | 2026-12-19 | metadata MSRV 1.85, edition 2024 (docs prose says 1.74 — stale)       |
| rand               | 0.10.5   | 2026-12-19 | `random()`, `random_range()`, `rng()`; `TryRng`, `Rng`, `SeedableRng` |
| time               | 0.3.55   | 2026-12-19 | `Date`, `OffsetDateTime`, `SignedDuration`                            |
| rayon              | 1.12.0   | 2026-12-19 | MSRV 1.80                                                             |
| crossbeam          | 0.8.5    | 2026-12-19 | MSRV 1.61                                                             |
| tokio              | 1.55.0   | 2026-12-21 | MSRV 1.85; MIT                                                        |
| syn                | 3.0.10   | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0; features per fact 66                    |
| quote              | 1.0.47   | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                          |
| proc-macro2        | 1.0.107  | 2026-12-22 | MSRV 1.71; MIT OR Apache-2.0                                          |
| chrono             | not used | —          | deprecated                                                            |

**NOT verified, needed by Part 13:** `libc`, `cc`, `bindgen`, `cbindgen`, `bytemuck`,
`zerocopy`, `bumpalo`, `typed-arena`, `slotmap`, `arrayvec`, `smallvec`, `loom`, `miri`
(a rustup component, not a crate). Verify version, MSRV, feature names and API shape at
`STRUCTURE: 13`. `trybuild`, `prettyplease`, `cargo-expand` named in Part 12 with no
versions asserted. `tokio-stream`, `futures`, `async-stream`, `reqwest`, `hyper`, `axum`,
`tower`, `tonic` remain unverified and unused.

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
| 12   | 6     | **42**                               | 2 Mermaid + tables              | complete; awaiting review  |

Total: **107 of 160 pages written.** Next unfinished page: 13.01.01 What unsafe Means
(requires `STRUCTURE: 13` first).

### Part 12 per-page record

| ID       | Title                              | Folder                                      | Tier         | Ex  | Visual discharge        |
| -------- | ---------------------------------- | ------------------------------------------- | ------------ | --- | ----------------------- |
| 12.01.01 | macro_rules! Basics                | 12-01-01-macro-rules-basics                 | Intermediate | 7   | Mermaid expansion steps |
| 12.01.02 | Hygiene and Debugging Macros       | 12-01-02-hygiene-and-debugging-macros       | Intermediate | 6   | tables only             |
| 12.02.01 | Derive Macros                      | 12-02-01-derive-macros                      | Advanced     | 7   | Mermaid token pipeline  |
| 12.02.02 | Attribute and Function-like Macros | 12-02-02-attribute-and-function-like-macros | Advanced     | 6   | tables only             |
| 12.03.01 | Build Scripts and cfg              | 12-03-01-build-scripts-and-cfg              | Intermediate | 8   | tables only             |
| 12.04.01 | Compile-time Computation           | 12-04-01-compile-time-computation           | Advanced     | 8   | tables only             |

### Part 12 tree as built

```text
docs/en/part-12-macros-and-metaprogramming/    "Part 12 · Macros and Metaprogramming"
├── ch-01-macro-rules/          "1 · macro_rules!"
│   ├── 12-01-01-macro-rules-basics/
│   └── 12-01-02-hygiene-and-debugging-macros/
├── ch-02-proc-macros/          "2 · Proc macros"
│   ├── 12-02-01-derive-macros/
│   └── 12-02-02-attribute-and-function-like-macros/
├── ch-03-build-scripts-cfg/    "3 · Build scripts/cfg"
│   └── 12-03-01-build-scripts-and-cfg/
└── ch-04-compile-time/         "4 · Compile-time"
    └── 12-04-01-compile-time-computation/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name
`part-12-macros-and-metaprogramming`, label `Part 12 · Macros and Metaprogramming`,
`collapsible: true`, `collapsed: true`. Confirm the repo's Part 12 folder name against the
root `_meta.json` (D5-06 / D11-05 class).

**Slug decision recorded:** the approved chapter label `12.01 macro_rules!` became the
folder `ch-01-macro-rules` — `!` and `_` dropped for kebab-case ASCII. The display label
keeps the exact approved text `1 · macro_rules!`; the page title keeps
`macro_rules! Basics` verbatim. Same treatment as `/` in `Build scripts/cfg` →
`ch-03-build-scripts-cfg`. Nothing in `page_index.md` changed.

### Earlier trees (unchanged, compact)

```text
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
`FIXTURE` · `cargo test` on 06.07.01 only · sidebar label form · S6-D10 sparse
cross-references (plain prose, no page-ID litter).

### Part 07 (S7-D1 … S7-D13) — all resolved

Snippet-based · `impl Trait for Type` opened 07.02.01 · associated-type split · generics
formalized 07.01.01 · standard-trait contracts 07.04.01 · `&dyn` only in Part 07 · P5
borrowed registry · no `Deref` impls in Part 07 · writing-time checks · `cargo test` on
07.11.01 only · GATs and HRTBs bounded intros · `Send`/`Sync` named only — lifted 10.03.01 ·
**S7-D13 (author instruction):** "Worked examples" means spread examples through the page
inside the section that explains them — never an isolated `## Worked examples` section.
Shape: numbered H2 **topic** sections (why → mental model → topic sections carrying their
own programs → engineering notes → common misconceptions → summary + `### Self-check` →
`## N. 📚 Further reading`). **10–12 numbered H2 sections.** The author removed the two
isolated sections from 07.01.01 and 07.02.01 personally — do not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

Snippet-based · `mem::drop` from 08.01.01 · owned registry and `Box<dyn Error>` at 08.01.01 ·
deref coercion opened 08.02.01 (house policy: smart pointers coerce; domain newtypes keep
explicit accessors; prefer `as_slice`/`as_str` and `&*x`) · drop scope/order, `Copy` + `Drop`
E0184, move-out-of-`Drop` E0509, drop flags as implementation, `take`/`replace`/`swap`, RAII
guards · explicit `Rc::clone(&x)` house form, counts as inspection aids, cycles leak safely ·
`Cell` whole-value ops, `RefCell` guards and `try` doors, **`UnsafeCell` named never used** ·
`Cow`, `ToOwned`, `from_utf8_lossy` · list with `take`-based push/pop, three iterators,
iterative `Drop`; first adapted source with register row + visible attribution · P6 index
arena, `Handle<T>`, generation counters + free list · `cargo test` on 08.07.02 lesson only ·
`Send`/`Sync` named with reasons — lifted 10.03.01 · closed list with owners · V8 ·
**S8-D15 (author instruction):** glossary append rows are raw markdown inside a fenced code
block (copyable), never a rendered table in the review note. Manifest rows likewise.

### Part 09 (S9-D1 … S9-D16) — all resolved

Snippet-based; Capstone 1 printed entirely inline · concept lifts (I/O 09.05.01, logging
09.03.01, serde 09.04.01, clap 09.07.01) · `cargo test` single reminder on 09.02.01 and
09.09.01 only · ecosystem policy · API Guidelines reference-only · house form
`target/io-demo` · features/workspaces · Capstone 1 = `c1-core` + `c1-cli` under a virtual
root · one CI workflow + gates table · visuals Mermaid + tables · V9 ·
**S9-D15 (author instruction) MDX escaping:** wrap every lifetime, generic, attribute and
any token containing `< > { }` in backticks in prose; show intra-doc-link, attribute and
fence syntax **only inside fenced blocks**; close every inline code span; never a stray
backtick · **S9-D16 (author correction) chapter meta shape:** a page folder is a directory,
so its chapter entry is `type: "dir"`, `name: "PP-CC-NN-slug"`,
`label: "Plain Page Title"`, `collapsible: true`, `collapsed: true`. Never `type: "file"`
for a page folder.

### Part 10 (S10-D1 … S10-D17) — all resolved

S10-D1 snippet-based continues; Capstone 2 printed entirely inline · S10-D2 concept lifts
(threads 10.01.01; scoped 10.01.02; `Arc`/`Mutex`/`RwLock` 10.02.01; `Condvar`/`Once`/
`OnceLock` 10.02.02; `Send`/`Sync` full 10.03.01; `mpsc` 10.04.01; `Barrier` + concurrent
testing 10.05.01; rayon 10.06.01; atomics/CAS 10.07.01; Capstone 2 10.08.01) ·
S10-D3 `cargo test` single reminder on 10.05.01 and 10.08.01 only · S10-D4 determinism:
every transcript deterministic by construction or labelled one possible interleaving with
its invariants; tests assert invariants, never interleavings or timings; **no runnable
program may hang** · S10-D5 rayon used, crossbeam a reading shape · S10-D6 atomics depth
deferred to 13.08.01 · S10-D7 Send/Sync scope · S10-D8 poisoning, `catch_unwind` stays
closed · S10-D9 channels, `mpmc_channel` excluded · S10-D10 hazards, no real deadlock ever
run · S10-D11 Capstone 2 shape · S10-D12 rayon depth · S10-D13 visuals + THREAD-001 ·
S10-D14 → V10 · S10-D15 fixed small crews, never hardcode a core count ·
**S10-D16** glossary/manifest rows are single-line GFM inside the fenced block; the uploaded
glossary's wrapped multi-line form is an extraction artifact — never reproduce it ·
**S10-D17** path labels on every code block; multi-file topics label every manifest and
source file, appended parts numbered, excerpts named, traces/trees/diagrams labelled as such.

### Part 11 (S11-D1 … S11-D20) — all resolved

Resolved in `planning/structure-11.md`. Highlights still in force:

S11-D1 snippet-based; Capstone 3 a two-crate workspace printed entirely inline ·
S11-D2 concept lifts (async/futures/executors/Pin/Tokio/channels/cancellation/AFIT/Capstone 3) ·
S11-D3 `cargo test` on 11.09.01 only · S11-D4 determinism sharpened: house forms are a
single task, `join!` with a fixed print order, collect-then-sort, explicit channel handshake;
a current-thread runtime still interleaves at every `.await`; `biased;` fixes poll order,
not completion order; no timing number ever asserted · S11-D5 Tokio the runtime, only the
features each page uses · S11-D6 the executor built on `std::task::Wake`, **no `unsafe`**;
`RawWaker`/`RawWakerVTable`/`Waker::new`/`from_raw` named, never written ·
S11-D7 Pin depth: three doors, `Unpin` on the pointee, `PhantomPinned`, projection and
structural pinning conceptually, the drop guarantee; `Pin::new_unchecked`,
`get_unchecked_mut`, `map_unchecked_mut` named never written · S11-D8 AFIT + async closures
as ordinary stable Rust; the erasure door is
`Pin<Box<dyn Future<Output = T> + Send + 'a>>` · S11-D9 cancellation is ownership; cancel
safety is per-method · S11-D10 std has no stable async-iterator trait · S11-D11 locks across
await owned at 11.08.01 · S11-D12 Capstone 3 = `c3-service` (`c3-core` + `c3-server`) ·
S11-D13 three running-example upgrades · S11-D14 nine planned visuals · S11-D15 → V11 ·
S11-D16 `current_thread` for demos · S11-D17 `#[tokio::main]` the house form ·
S11-D18 tiers per index, 10–12 H2, numeric labels ·
**S11-D19 (author instruction)** every code example carries a name or number above the
fence, merged with the path label: `src/main.rs` — Program A ·
**S11-D20 (author instruction)** in exercises, do not annotate the block with the exercise
number or "solution". The path alone is enough.

### Part 12 (S12-D1 … S12-D20) — all resolved

Resolved in `planning/structure-12.md`. S12-D1, S12-D3 and S12-D10 were flagged; the author
confirmed by proceeding (the S6-D1/S7-D1/S8-D1/S9-D1/S10-D1/S11-D1 precedent).

**S12-D1 — crate policy: snippet-based continues.** No `exercise/` or `solution/` folders.
12.02.01 and 12.02.02 each print a complete **two-crate workspace** inline with a file tree
and a path label on every block: `m-describe` = `m-describe-macros` (proc-macro lib) +
`m-describe-app` (bin); `m-tools` = `m-tools-macros` + `m-tools-app` (bin + `tests/`).
12.01.01, 12.01.02 and 12.04.01 stay single-file. 12.03.01 is one package printing
`Cargo.toml`, `build.rs`, `data/fixture.log`, `src/main.rs`. **Exactly one binary target per
workspace** so plain `cargo run` is unambiguous.

**S12-D2 — concept lifts.** As listed in §6 below.

**S12-D3 — `cargo test` is the single reminder on 12.02.02 only.** Every other page: one
plain `cargo run`. `cargo expand`, `-Zunpretty=expanded`, `RUSTFLAGS`, `OUT_DIR` inspection
and `-vv` appear only in reference tables.

**S12-D4 — expansion accuracy.** Every expansion is a **hand-derived trace**, labelled as
such. `cargo expand` is third-party and not installed; `-Zunpretty=expanded` is
nightly-only; `trace_macros!` is nightly-only and named in one `:::warning`, never written.
No fabricated tool transcript anywhere.

**S12-D5 — ecosystem.** syn 3.0.10 / quote 1.0.47 / proc-macro2 1.0.107 used, caret
requirements on verified majors, only the features each page uses (`syn = "3"` for the
derive page; `syn = { version = "3", features = ["full"] }` plus `proc-macro2 = "1"` for the
attribute page). `trybuild`, `cargo-expand`, `prettyplease` named with no versions
asserted. `paste`, `macrotest` excluded. **syn 3, not the Book's stale syn 2 pin.**

**S12-D6 — proc-macro mechanics.** Entry points thin, helpers pure and returning
`proc_macro2` types so they are unit-testable. Two error doors only. `proc_macro::Diagnostic`
experimental and excluded. No proc macro may loop endlessly.

**S12-D7 — derive depth.** One derive over **named-field structs only**, generating an
**inherent impl** (`describe_entries` private helper + `pub fn describe() -> String`).
An inherent impl keeps the workspace at two crates; a trait-based derive would need a third
crate holding the trait, and is named in engineering notes with the absolute-path rule.
Generics, enums, unions and helper attributes named as the next step; the helper-attribute
declaration syntax shown once, not built.

**S12-D8 — attribute and function-like depth.** `#[announce]` wraps a function body with
enter/leave lines (deterministic, no timing); `readings!` reimplemented as a function-like
proc macro with a custom parser. `#[tracing::instrument]` named as the real-world example,
not copied. The early-return limitation stated and shown as a trace; a closure named as
**not** a free fix.

**S12-D9 — build scripts and cfg.** `b-demo` emits `rerun-if-changed`, `rustc-check-cfg`,
`rustc-env=FIXTURE_LINES`, `rustc-cfg=has_fixture`, and writes one generated table into
`OUT_DIR` consumed by `include!` inside a module. `cfg!` vs `#[cfg]` vs `cfg_select!`,
`cfg_attr`, features, `unexpected_cfgs`, the host-vs-target trap.

**S12-D10 — `#[track_caller]` discharged at 12.03.01** in a labelled attributes-and-diagnostics
section, keeping the glossary pointer `05.08.01 (full: 12.03.01)` intact. No page scope, ID,
title or order changed.

**S12-D11 — const depth.** `const fn` arithmetic including floats, `while` loops and mutable
locals, `const` items vs `static`, `const` blocks, the five const contexts, compile-time
overflow/out-of-bounds as compile errors, a const-generic fixed buffer. Evaluation limits
named without a number. `const_trait_impl`, `adt_const_params`, `generic_const_exprs` named
in one `:::warning`, never written. `const_mut_refs` is **stable since 1.83** and taught.

**S12-D12 — visuals.** Two, both Mermaid flowcharts (12.01.01 expansion steps; 12.02.01 token
pipeline). Hygiene taught by a definition-site/call-site table, not an animation. **No new
asset requests in Part 12.**

**S12-D13 — determinism.** Never assert an `OUT_DIR` path, a build timestamp or a host
triple; assert generated **content**. `env!` values our script sets are contracts; anything
the host supplies is an observation. No timing number asserted. `stringify!` rendering
flagged as not promised.

**S12-D14 — writing-time verification → V12 (§10.5).**

**S12-D15 — diagnostics.** Never invent an error code; describe the rule in prose. Macro
diagnostics trimmed, paraphrased, flagged. `compile_error!` messages are our strings and
enter the registry.

**S12-D16 — running-example upgrades.** `readings!` and `assert_total!`; a `Describe` derive
over `Reading`/`Summary`; a build script generating the fixture's line count and non-blank
table; a `const fn` readings sum and mean. Mapping table + before/after + standalone demo.
Every P3/P4/P5/C1/C2/C3 contract preserved byte-for-byte.

**S12-D17 — tiers per index; 10–12 numbered H2; counts 7/6/7/6/8/8; numeric labels only.**

**S12-D18 — what stayed closed.** `unsafe`, raw pointers, `MaybeUninit`, `NonNull`,
`ManuallyDrop`, `unsafe impl Send`/`Sync`, `Pin::new_unchecked` [Part 13]; custom allocators
[13.07.01]; `no_std` [13.09.01]; full memory ordering, spinlocks, lock-free [13.08.01];
advanced testing depth [14.02.01]; compiler pipeline [14.03.01]; performance depth
[14.01.01]; security depth [14.05.01]; release engineering [14.06.01]. **Proc-macro crates
are safe Rust — nothing in Part 12 used `unsafe`.**

**S12-D19 (author instruction, after 12.01.02) — PATH LABELS GO OUTSIDE THE FENCE.**
The exact path is on the line **above** the code block, never as the first line **inside**
the content box. Stated twice by the author, the second time emphatically. 12.01.01 and
12.01.02 violated it (defect D12-04); corrected from 12.02.01 onward. **Never repeat.**

**S12-D20 (author instruction, after 12.01.02) — state rows withheld mid-session.** Do not
emit error-string registry rows, verification-debt tables or defect tables in per-page
review notes. They are collected here at session end. Glossary append rows and manifest
rows are still emitted per page, because they target repo files.

## 6. What Part 12 discharged (do not redo)

| #   | Promise                                                                            | Discharged at                              |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------ |
| 1   | `Macro` (01.03.01), `vec!` (06.01.01), `format_args!` (02.06.01) — full treatment  | 12.01.01                                   |
| 2   | `Attribute` (02.04.01) — full treatment                                            | 12.01.01 (selector) + 12.02.02 (authoring) |
| 3   | Macro hygiene, `$crate`, debugging expansions                                      | 12.01.02                                   |
| 4   | Proc-macro authoring — closed since Part 11, opened here                           | 12.02.01                                   |
| 5   | Attribute and function-like macros; macro testing                                  | 12.02.02                                   |
| 6   | `#[track_caller]` (05.08.01 → 12.03.01)                                            | 12.03.01                                   |
| 7   | Build scripts, `cfg`, `cfg_attr`, features, conditional compilation                | 12.03.01                                   |
| 8   | `const fn` (02.04.01), `Const generic parameter` (07.01.01), `Constant evaluation` | 12.04.01                                   |

## 7. Running examples — reuse, never replace

### Canonical data

Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`, sum `51`. Sum after `push(12.0)`
= `37.5`. Two-element subset `[7.0, 21.5]` sums `28.5`.

Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
`68 C3 A9 6C 6C 6F`. (Deliberate UTF-8 test string; the English-only rule targets stray
non-English words, not this datum.)

P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
`5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
`" reorder"` when `needs_restock`. `LOW_STOCK = 5`.

P4/C1/C2 fixture: nine lines — TRACE auth, DEBUG cache, INFO auth, WARN disk, ERROR cache,
INFO db, blank, BOGUS db, WARN disk. Blank line 7 skipped silently; line 8 the only failure
(`unknown level`). 7 entries, 1 failure; levels TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1;
services auth 2, cache 2, db 1, disk 2. Text report 12 lines; JSON summary
`{"entries":7,"failures":1}`. Non-blank 1-based line numbers `[1,2,3,4,5,6,8,9]`; blank
count 1 (new in Part 12).

P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
`DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.

P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
`subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`.

Integer fan-out datum `1..=100`: quarters sum 325 / 950 / 1575 / 2200, total 5050; sum of
squares 338350; sum of squares to 10 = 385; first five squares `[1,4,9,16,25]` sum 55.
Three-worker five-increment counter total 15.

### Canonical shapes (reprint, do not reinvent)

```rust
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
`LocalFetch`, the boxed-erasure `Fetch`.

Capstone 1 `c1-log-tool` = `c1-core` + `c1-cli` under a virtual root (resolver 3,
`workspace.package`, `workspace.dependencies`), `rust-toolchain.toml` pinned 1.100.1,
`c1-core`'s additive default-on `serde` feature, `#[tracing::instrument(skip(text))]`,
`c1-cli`'s `EnvFilter::try_from_default_env` → `info` fallback and `Box<dyn Error>` seam.

Capstone 2 `c2-pipeline` = `c2-core` + `c2-cli`. `Entry` gains a `line` field (the sort key);
`analyze_concurrent(text, workers)`, `Report::from_partials`, `WorkItem`, `Partial`, `Fetch`

- `LocalFetch` + `fetch_targets`; bounded `sync_channel(workers * 2)`, a `Mutex<Receiver>`
  whose lock covers only the `recv`, scoped workers returning private partials, producer drops
  the sender to terminate.

Capstone 3 `c3-service` = `c3-core` + `c3-server`. Core synchronous (`Level` with
`ALL`/`parse`/`tag`, `ParseError`, `Entry`, `Failure`, `parse_entry`, `FIXTURE`, `Report`
with `analyze`/`level_counts`/`service_counts`/`render_text`/`summary`/`render_json`,
`Summary`, `trait Fetch`, `LocalFetch::fixture`, `fetch_targets`); server owns the runtime
(`MAX_CONNECTIONS = 4`, `IDLE = 5s`, `Response`, `dispatch`, `write_response`, `handle_line`,
`handle_connection`, `serve`, `serve_addr`, `write_request`, `read_response`, `demo`,
`handle_http`, `write_http`), thin `main.rs` (`--serve`), `tests/service.rs`.

### New in Part 12 and reusable

**12.01.01:** `sum_of!` (three fixed-arity arms); `total_fn!` (`ident` → a generated `fn`
item); `total_of!` (repetition fold, `*` plus `$(,)?`); `zip_totals!` (two repetitions, equal
counts); `twice!`/`triple!` (textual and path-based scope); `double_value` vs `double_expr!`
(the multiple-evaluation contrast); **`readings!`** (array literal + `to_vec`, `*` plus
optional trailing comma); **`assert_total!`** (typed `let values: &[f64]`, `assert_eq!` with
`total mismatch`).

**12.01.02:** `total_of!` with a macro-local `temp` beside a caller `temp`; `bump!` and
`stash!` (rejected fragments, two repairs each); `report!` with two same-named `label()`
functions in different modules; `pub fn total` + `mod mac` holding
`#[macro_export] total_of_readings!` using `$crate::total`; the exported facade
(`readings!`, `assert_total!`, `pub use crate::{assert_total, readings};`,
`use mac::{assert_total, readings};`); `trace_total!` (bound-name label);
`temperature!` with `celsius`/`fahrenheit` arms and a `compile_error!` catch-all.

**12.02.01:** workspace `m-describe`; `#[proc_macro_derive(Describe)]` →
`expand(&DeriveInput) -> Option<proc_macro2::TokenStream>`; generated
`fn describe_entries() -> Vec<String>` + `pub fn describe() -> String`; `Reading { label:
String, value: f64 }`, `Summary { entries: usize, failures: usize }`,
`Filter { minimum: u32 }`; `TypeName` derive (Ex 3); `FirstField` (Ex 2); `field_count`
(Ex 6).

**12.02.02:** workspace `m-tools` with `m-tools-app/tests/macros.rs`;
`#[proc_macro_attribute] announce` → `expand_announce(&ItemFn)`; `ReadingList` + its `Parse`
impl + `expand_readings`; `readings!` as a function-like proc macro (float literals only);
`twice` attribute (Ex 2); `arrows!` with `Token![=>]` (Ex 5); helper unit tests via
`syn::parse_str`.

**12.03.01:** package `b-demo` (`Cargo.toml` with `[features] extra`,
`rust-toolchain.toml`, `build.rs`, `data/fixture.log`, `src/main.rs`);
`mod generated { include!(concat!(env!("OUT_DIR"), "/fixture_table.rs")) }`; generated
`pub const NON_BLANK: [usize; 8]` and `pub const BLANK_COUNT: usize`; `FIXTURE_LINES` env;
`has_fixture` cfg + check-cfg; the `extra_note` feature pair;
`#[cfg_attr(not(debug_assertions), inline)]`; `kept`/`removed` cfg demo;
`tracked`/`untracked`/`helper` Location demo; `require_readings` with `#[track_caller]`.

**12.04.01:** `const READINGS: [f64; 3]`; `const fn total<const N: usize>(&[f64; N]) -> f64`;
`const fn mean<const N: usize>(&[f64; N]) -> Option<f64>`; `const TOTAL`/`const MEAN`;
`runtime_total(&[f64])` kept beside them; `square`/`sum_of_squares`/`classify`;
**`FixedReadings<const N: usize>`** with const `new`/`push`/`total`/`is_full` and
`const CANONICAL`; `Buffer<const N: usize>` (Ex 6, the `<=` defect); `squares::<N>()` and
`sum::<N>()` (Ex 7); `power` (Ex 3); `digit_sum`/`label` (Ex 4);
`POINTER_BITS`/`POINTER_BYTES`.

**Reconciliation flag** (extends D7-05/D8-06/D9-03/D10-08/D11-14): every Part-08 … Part-12
type above was defined self-contained from documented behaviour, not quoted from the repo.
Reconcile against the author's carried definitions — especially C2's `Entry.line`, the
fixture timestamps, the `String`-vs-`Cow` storage decision, C3's re-declaration of the whole
analyzer contract, and Part 12's `Reading`/`Summary` field lists.

**Not carried into P3 (deliberate):** `Damaged(u32)`/`Event::Damage`/`"damaged is final"`;
`Store::counts`; `Script`/`run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Owner / status                                                                                   |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1   | empty input                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `ReadingError::Empty`; preserved through Part 12                                                 |
| 2   | not a number                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `ReadingError::NotANumber`                                                                       |
| 3   | could not read a value                                                                                                                                                                                                                                                                                                                                                                                                                                                 | retired at 05.02.01; old/new table shown                                                         |
| 4   | no readings                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `ReportError::NoReadings`; reused by `PluginError::NoReadings` and 12.03.01's `require_readings` |
| 5   | sku is blank                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `InventoryError::BlankSku` / `SkuError::Blank`                                                   |
| 6   | unknown sku                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `InventoryError::UnknownSku`                                                                     |
| 7   | nothing to reserve                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `InventoryError::NothingToReserve`                                                               |
| 8   | restock must be positive                                                                                                                                                                                                                                                                                                                                                                                                                                               | `InventoryError::RestockMustBePositive`                                                          |
| 9   | restock overflows the count                                                                                                                                                                                                                                                                                                                                                                                                                                            | `InventoryError::RestockOverflows`                                                               |
| 10  | sold is final                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `InventoryError::SoldIsFinal`                                                                    |
| 11  | transition not allowed                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `InventoryError::TransitionNotAllowed`                                                           |
| 12  | damaged is final                                                                                                                                                                                                                                                                                                                                                                                                                                                       | not migrated                                                                                     |
| 13  | privileged port                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `PortError::PrivilegedPort`                                                                      |
| 14  | out of range                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `PortError::OutOfRange`                                                                          |
| 15  | need exactly three readings                                                                                                                                                                                                                                                                                                                                                                                                                                            | Part 05                                                                                          |
| 16  | unknown command, not a count, expected: `<command> <sku> [count]`                                                                                                                                                                                                                                                                                                                                                                                                      | P3 `CommandError`                                                                                |
| 17  | duplicate sku                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Part 05; reused unchanged in Part 06                                                             |
| 18  | negative reading, not finite                                                                                                                                                                                                                                                                                                                                                                                                                                           | Part 05/06 pipelines                                                                             |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                                                                                                                                                                                                                                                                                                                                                                                   | P4 `ParseError`; reused 09.05.01, 09.09.01, 10.08.01, 11.09.01                                   |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                                                                                                                                                                                                                                                                                                                                                                                             | `Summarize` / `Display` for `Stock`                                                              |
| 21  | stage {name}: {cause}                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `StageError`                                                                                     |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                                                                                                                                                                                                                                                                                                                                                                                             | `Plugin::banner` default                                                                         |
| 23  | {name}: {summary}                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `Summarize::headline`                                                                            |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`                                                                                                                                                                                                                                                                                                                                                                       | asserted whole-text 07.11.01                                                                     |
| 25  | [scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57                                                                                                                                                                                                                                                                                                                                                                                           | 08.01.01 owned-registry demo                                                                     |
| 26  | drop {name} / dropping {name} / session end / holder end / buffer closed / reclaim {name} / {label}: {n}                                                                                                                                                                                                                                                                                                                                                               | Part 08 guard and destructor traces                                                              |
| 27  | already borrowed: BorrowMutError                                                                                                                                                                                                                                                                                                                                                                                                                                       | 08.05.01 conflict panic — paraphrased and flagged                                                |
| 28  | child sees parent {bool} / parent strong {n} / root strong {n}                                                                                                                                                                                                                                                                                                                                                                                                         | 08.04.01 / 08.05.01 / 08.07.02                                                                   |
| 29  | bad reading                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 09.01.01 source-chain wrapper                                                                    |
| 30  | blank host                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 09.01.01 Ex 8 `ConfigError::BlankHost`                                                           |
| 31  | entries {n} / failures {n} / line {n}: {msg} / level {TAG} {n} / service {name} {n}                                                                                                                                                                                                                                                                                                                                                                                    | 09.09.01 `render_text`; reused byte-for-byte 10.08.01, 11.09.01                                  |
| 32  | worker panicked / worker failed / A panicked / B panicked / worker gone / receiver gone / sender gone / stage gone / workers gone / receiver lock poisoned / lock poisoned / poisoned                                                                                                                                                                                                                                                                                  | Part 10 `expect` messages                                                                        |
| 33  | worker failed mid-update / scoped worker failed / negative reading                                                                                                                                                                                                                                                                                                                                                                                                     | Part 10 deliberate panic messages                                                                |
| 34  | String writes are infallible / summary cannot fail to serialize                                                                                                                                                                                                                                                                                                                                                                                                        | 10.08.01 `expect` messages                                                                       |
| 35  | total {n} / successes {n} total {v} / worker {i}: ok / worker {i}: panicked / poisoned: {bool} / recovered value {n} / recovered total {v} / timed out / flag is {bool} / init runs {n} / owners {n} / owners after {n}                                                                                                                                                                                                                                                | Part 10 observation lines                                                                        |
| 36  | signal lock poisoned / counter lock poisoned / task set poisoned / a live task must have a pending wake / waker sender dropped / every task finished / semaphore closed                                                                                                                                                                                                                                                                                                | 11.03.01, 11.09.01 `expect` messages                                                             |
| 37  | task failed / blocking task failed / server task failed / collector failed / producer failed / doubler failed / filter failed / processor failed / watcher failed / actor failed / a ctor replied / count reported / receiver alive / processor alive / actor alive / watcher alive / server alive / sender sent                                                                                                                                                       | Part 11 `expect` messages                                                                        |
| 38  | deliberate task failure                                                                                                                                                                                                                                                                                                                                                                                                                                                | 11.05.01 deliberate panic message                                                                |
| 39  | runtime build failed / bind failed / local addr failed / accept failed / connect failed / server read failed / server write failed / client read failed / client write failed / not utf-8 / no response / bad count / short response / bad response                                                                                                                                                                                                                    | 11.05.01, 11.09.01 I/O strings                                                                   |
| 40  | ok {n} / err {message} / absent / missing target / unknown command / unknown level                                                                                                                                                                                                                                                                                                                                                                                     | 11.09.01 protocol surface — a contract                                                           |
| 41  | unknown argument {other} / server stopped                                                                                                                                                                                                                                                                                                                                                                                                                              | 11.09.01 `main` and `serve_addr`                                                                 |
| 42  | auth: done / cache: done / done done / winner {value} / done / timer / got {value} / stopped / gave up / initial {v} / latest {v} / latest again {v} / first poll / second poll / attempt {n} / poll {n} / call {n} / counter {n} / sum / pending / ready {v} / after one poll / after calling greet / greet ran / after awaiting / built {n} / nothing ran / relocated / contents / wake fired / aborted / slow timed out / fast ok / total {v} / count {n} / elapsed | Part 11 observation and acceptance lines                                                         |
| 43  | b.log: cache document / a.log: auth document / missing: absent                                                                                                                                                                                                                                                                                                                                                                                                         | 11.08.01 `crawl` demo                                                                            |

New in Part 12 (collected at session end per S12-D20):

| #   | String                                                                                                                                                                                                                                      | Owner                                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44  | total mismatch                                                                                                                                                                                                                              | 12.01.01 `assert_total!`; 12.01.02 `assert_total!` and `check_total!` — a contract                                                                                                                            |
| 45  | reading() ran / tick / matched / both totals matched / all totals matched / empty len {n} / caller temp {n} / macro total {v} / outer total {v} / inner total {v} / expected / slice -> {v} / subset -> {v} / readings -> {v}               | 12.01.01–12.01.02 observation and acceptance lines                                                                                                                                                            |
| 46  | unsupported unit: use celsius or fahrenheit                                                                                                                                                                                                 | 12.01.02 `temperature!` catch-all `compile_error!` — a contract                                                                                                                                               |
| 47  | celsius {n} / fahrenheit {n}                                                                                                                                                                                                                | 12.01.02 observation lines                                                                                                                                                                                    |
| 48  | Describe supports named-field structs only                                                                                                                                                                                                  | 12.02.01 derive rejection message — a contract                                                                                                                                                                |
| 49  | Reading { label: String, value: f64 } / Summary { entries: usize, failures: usize } / Filter { minimum: u32 } / Empty {  }                                                                                                                  | 12.02.01 `describe()` renderings. Contracts for single-segment field types; a compound type's rendering is an observation. **`Empty {  }` has a deliberate double space** (empty join inside `"{} {{ {} }}"`) |
| 50  | announce takes no arguments / twice takes no arguments                                                                                                                                                                                      | 12.02.02 attribute-argument panic messages                                                                                                                                                                    |
| 51  | enter {name} / leave {name} / hello world                                                                                                                                                                                                   | 12.02.02 `#[announce]` output                                                                                                                                                                                 |
| 52  | fixture is readable / OUT_DIR is set / generated table is writable                                                                                                                                                                          | 12.03.01 build-script `expect` messages                                                                                                                                                                       |
| 53  | fixture lines {n} / non-blank {n} / blank {n} / extra feature on / extra feature off / source generated / debug assertions {bool} / count unknown / tracked reports its caller: {bool} / two call sites differ: {bool} / kept / conjunction | 12.03.01 observation and acceptance lines                                                                                                                                                                     |
| 54  | compile time {v} / run time {v} / same {bool} / agree {bool} / wrapping {n} / checked {Option} / saturating {n} / pointer bits {n} / pointer bytes {n} / consistent {bool} / empty / small / large / zero                                   | 12.04.01 observation and acceptance lines                                                                                                                                                                     |

## 9. Facts already stated — do not contradict

Parts 01–10 are condensed in `PROJECT-STATE-11.md` §9; the load-bearing rules are carried
here in brief, with Part 11 and Part 12 additions.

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
is one-directional. `Display` never derivable; never implement `ToString`. `From` → `Into`,
`TryFrom` → `TryInto` blankets. Associated types are outputs; parameters are inputs.
Associated consts and GATs make a trait not dyn compatible; `where Self: Sized` escapes.
Trait objects are DSTs behind a fat pointer; vtable layout is an implementation detail.
Every generic parameter has an implicit `Sized` bound; `?Sized` opts out.
`repr(transparent)` makes layout equivalence a guarantee; a type alias introduces no new
type. `!` is stable in general position, uninhabited, coerces to any type; `Infallible` is
an alias. HRTB `for<'a>` late-binds; `Fn(&str)` elides to `for<'a> Fn(&'a str)`.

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
`Wake` is the safe door; `RawWaker`/`RawWakerVTable` are the `unsafe` door (Part 13). An
executor's no-hang invariant: every live task is queued or has a wake in flight. Pinning is a
**library contract**, not compiler magic; `Unpin` is consulted on the pointee;
`PhantomPinned` opts out but **prevents nothing by itself** — the prevention is private
fields plus a pinned-only API; `Pin<Box<T>>` and `Pin<&mut T>` are always themselves `Unpin`;
three doors (`pin!` local and cannot escape its block, `Box::pin` returnable, `Pin::new`
move-happy only); structural pinning brings four obligations; the drop guarantee forbids
reusing storage before the destructor runs; leaking is sound, inhibiting a destructor is not.
Tokio: three flavours; the entry attribute expands to a builder plus `block_on`; `spawn`
needs `Send + 'static`; `join!` waits for all in written order; `try_join!` returns early;
`select!` takes the first and cancels the rest; none spawns anything. `sleep` has ms
granularity, cancelled by dropping, needs an enabled timer and polling inside the runtime.
Async channels keep Part 10's semantics; async guards **are** `Send`. std has no stable
async-iterator trait. Cancellation is ownership; cancel safety is per-method; `abort`
schedules cancellation at the next suspension and the task may finish first;
`spawn_blocking` cannot be aborted. AFIT makes a trait not dyn compatible; the erasure door
is `Pin<Box<dyn Future<Output = T> + Send + 'a>>`. A std guard across an await makes the
future non-`Send`. Async is for waiting, a thread pool is for computing.

**Part 12 additions (new — do not contradict).**

A declarative macro matches **token structure**, not values, and expands before type
checking. It can emit expressions, statements, items (including traits, impls and foreign
items), types and patterns. Rules are tried in written order, the first match is
transcribed, and **there is no backtracking** if that expansion errors. The macro parser
performs **no lookahead**. Fifteen fragment specifiers; `vis` may match empty; `ident`
excludes `_`, raw identifiers and `$crate`; edition 2024's `expr` includes a bare `_` and a
const block, `expr_2021` is narrower. Restricted specifiers have fixed follow sets, and with
repetition the rules hold for every expansion count. Transcriber nesting/kind/operator must
match the matcher; every repetition needs a metavariable; metavariables sharing a repetition
must bind equal counts. A forwarded capture becomes an **opaque AST** except `ident`,
`lifetime`, `tt`.

**Mixed-site hygiene**: locals, loop labels and block labels resolve at the definition site;
items, paths and macro names at the invocation site. A macro cannot read a caller's local,
and two invocations cannot share one. `$crate` names the defining crate, needs a full module
path for non-macro items, and **changes lookup, not visibility**. Textual scope begins after
the definition and flows into child modules; path-based scope is earned by `#[macro_export]`
(crate root, `pub`) or a `use` re-export. `stringify!`'s rendering **may change**;
`compile_error!` fails compilation, at compile time, with your message.

A procedural macro is your code run by the compiler. It must live in the root of a
`proc-macro` crate, **cannot be used from that crate**, and its entry point is a `pub fn`
over token streams with the Rust ABI and no other qualifiers. It must return syntax, panic,
or loop endlessly — **panics are caught, endless loops hang the compiler**. Two error doors:
panic, or emit `compile_error!`. A derive **appends** items and cannot edit its input; an
attribute macro **replaces** its item and receives two streams; a function-like macro
replaces its invocation, may be used in expression position, and **has no matcher and no
follow sets** — its grammar is whatever its parser accepts. Procedural-macro output is
**unhygienic**: every path to an item you do not control must be absolute, and there is no
crate-root metavariable. Testing is two-layered: pure helpers on `proc_macro2` types inside
the macro crate, generated-code tests in the consumer. Body wrapping does not capture
`return`, and a closure would change `?`, `break` and capture semantics.

A package with a build script is compiled twice — the script for the **host**, then the
package for the target. The script prints `cargo::` lines; `OUT_DIR` is its only writable
directory and **Cargo does not clean it**. `cfg!` inside a script describes the host; read
`CARGO_CFG_*` for the target. `rustc-cfg` does not enable a Cargo feature. Custom cfgs need
`rustc-check-cfg` or `unexpected_cfgs` warns. Empty `all()` is **true**, empty `any()` is
**false**. `#[cfg]` removes an item (unchecked); `cfg!` becomes a literal (both branches
checked); `cfg_select!` takes the first true arm and errors if none matches; `cfg_attr`
conditionally applies attributes. `env!` yields text and errors at compile time when absent;
`option_env!` yields an `Option`; `include!` parses in place and is unhygienic.
`#[track_caller]` reports the nearest unattributed caller's location — a **hint**, lost
across fn-pointer and trait-object coercion, forbidden on `main`.

A **const context** must be evaluated at compile time; a **constant expression** is a form
the evaluator accepts. `for`, trait methods, capturing closures and `async` are out;
`while`, `loop`, `if`, `match`, mutable locals, assignment, indexing and numeric casts are
in. No destructor may run. Overflow and out-of-bounds are **compile errors in const
contexts, in every profile**. A const fn called elsewhere behaves exactly as if not `const`;
outside a const context folding is permitted but not promised. `const` names a value with no
promised address; `static` names one place for the whole program; a `const` block forces
evaluation at an expression position. A const parameter may be an integer, `char` or `bool`;
an array length or const generic argument must be a **bare const parameter or reference no
generics**. Evaluation happens in the **target** environment; the work limit exists but its
value is an implementation detail.

## 10. Verification debt

Nothing in Parts 03–12 was compiled. Compiler, Clippy, libtest and panic output shown in
pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not. Never
invent an error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
Author action: paste it here when available. Known shape: several compiler-behaviour claims
plus hand-derived numeric output.

### 10.2 Parts 04–09 (carried, still open)

The full V4 … V9 tables live in `PROJECT-STATE-11.md` §10.2–§10.7 and remain open. Summary:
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

| ID     | Claim                                                                                                                                                                                                                                                                                                                                 | Page     |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| V11-01 | Tokio three-feature manifest; the attribute expansion; `join!` tuple order and rotation; `sleep` granularity; Program D's determinism argument                                                                                                                                                                                        | 11.01.01 |
| V11-02 | `Context::from_waker`/`Context::waker` signatures; `Poll` variant docs and `Debug`; `poll_fn`/`IntoFuture` bounds; `Pin::new`'s `Unpin` requirement; the Reference `await` section; poll counts across await chains                                                                                                                   | 11.02.01 |
| V11-03 | `Wake` dyn-compatibility wording; `Waker::from` bounds; happens-before and coalescing; the channel executor's no-hang argument; `Pin<Box<dyn Future>>` construction                                                                                                                                                                   | 11.03.01 |
| V11-04 | `Pin` method surface (**`Pin::as_ref` used in Ex 7 — highest risk**); `Box::into_pin` version unasserted; `PhantomPinned` auto impls beyond `!Unpin`; whether a specific generated future is `Unpin` (never asserted)                                                                                                                 | 11.04.01 |
| V11-05 | `runtime::Builder` methods and `Runtime::block_on` receiver; `spawn`'s where-clause; **`select!` and `timeout` not demonstrated here** (D11-11); **`TcpListener::local_addr`**; `AsyncBufReadExt::lines`, `interval`, `sleep_until`, `io::split`, `JoinSet`, `spawn_blocking` named only; `catch_unwind` around a `Sleep` constructor | 11.05.01 |
| V11-06 | **`tokio::sync::Mutex::new` and `.lock().await`** used from established behaviour; `watch::changed()` return type deliberately unasserted; broadcast lagging variants unasserted; `Semaphore`/`Notify`/`RwLock`/`Barrier`/`OnceCell` roles only; the four `sync/*` URLs                                                               | 11.06.01 |
| V11-07 | **`tokio::time::timeout` exact return/error type — only `Ok`/`Err` asserted**; `select!` full syntax beyond the fetched branch shape; `RecvError` rendering; `JoinSet` surface. **Largest outstanding debt in Part 11**                                                                                                               | 11.07.01 |
| V11-08 | Async-closure bound syntax deliberately not asserted; the Reference's AFIT dyn-compatibility wording; boxed-future lifetime elision avoided by an explicit `'a`; `async-trait` version unasserted                                                                                                                                     | 11.08.01 |
| V11-09 | `BufReader::read_line` signature and newline behaviour; `BufReader::get_mut`; `Semaphore::new`/`acquire_owned` on `Arc<Semaphore>`; `TcpListener::local_addr`; `#[tokio::test]` default flavour; `io::Error::new` with `ErrorKind::Other`; the HTTP subset's header rendering; the whole `c3-service` workspace and its two tests     | 11.09.01 |
| V11-10 | Every Part-11 doc URL not in the fetched set; `tokio-stream`/`futures`/`async-stream` versions if ever asserted; `once_cell_get_mut` status                                                                                                                                                                                           | all      |

### 10.5 Part 12 — V12 (new, all open)

Pages 12.01.02 onward were written without browsing. Everything below must be re-verified
when tools return, or kept unasserted.

| ID     | Claim                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Page               |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| V12-01 | Every hand-derived expansion trace; the `readings!`/`assert_total!`/`total_of!`/`zip_totals!` transcriptions; trailing-comma handling; the empty-array inference case; typed-`let` coercions; `to_vec` on an array; `product_of!`'s matcher-`+` with transcriber-`*`; the three macro-rejection wordings (described in prose, no code invented); the macro recursion-limit default (deliberately never given a number)                                                                                                        | 12.01.01           |
| V12-02 | The mixed-site hygiene table's outcomes; `pub use crate::{...}` re-export of exported macros and the `use mac::{...}` facade; `$crate::total_of!` forwarding with preserved repetition depth; array-temporary lifetime in `check_total!(&[7.0, 21.5], 28.5)`; `stringify!` rendering of a single identifier                                                                                                                                                                                                                   | 12.01.02           |
| V12-03 | **Exact `syn` field names — highest risk in Part 12:** `DeriveInput.ident`/`.data`, `Data::Struct`, `Fields::Named`, `FieldsNamed.named`, `Field.ident`/`.ty`, `Punctuated::iter`; importing `parse_macro_input` by `use`; `Vec<TokenStream>` interpolation in `#(#entries),*`; `[String]::join`; the whole `m-describe` workspace building; the `Empty {  }` double space; the `Vec<f64>` rendering (flagged as an observation)                                                                                              | 12.02.01           |
| V12-04 | `ItemFn.attrs`/`.sig`/`.block`; `Signature.ident`; `LitFloat`; `Token![,]` and `Token![=>]`; `ParseStream::is_empty`/`parse`; `syn::parse_str`; `syn::Result`; `TokenStream::is_empty`; **`proc_macro2::TokenStream::to_string` exact spacing** (§8's assertion is flagged in-page with a count-based fallback); both crates' tests passing                                                                                                                                                                                   | 12.02.02           |
| V12-05 | `Location::caller().line()` return type (the `as usize` cast is width-agnostic); `env::var("CARGO_CFG_TARGET_OS")` with `as_deref`; `env!("OUT_DIR")` availability to the crate; `include!` inside a module body; `str::lines` counting the blank line as one item; `fs::write` with `&PathBuf`; Cargo auto-declaring manifest features for check-cfg                                                                                                                                                                         | 12.03.01           |
| V12-06 | `&READINGS` promotion inside a const initializer; `&mut self` const methods called on a local in a const block; `[0.0; N]` with a bare const parameter; `Some`/`None` as const constructors; `N as f64`; a mutable parameter `mut n`; `usize::BITS` as a const initializer; const `panic!`/`assert!` (stabilization version deliberately never asserted); **`<[T]>::len` deliberately avoided in const bodies** — confirm whether it is const-callable and whether the narrower array parameter is still the right house form | 12.04.01           |
| V12-07 | **The syn/quote/proc-macro2 crate front pages were never fetched** (D12-13). Their API-shape claims — the canonical `parse_macro_input!` → `quote!` → `TokenStream::from` shape, `#var` interpolation and `ToTokens`, `#(...),*` and `#(... ,)*` repetition, `Span::call_site()` defaults, `format_ident!`, `quote_spanned!`, proc-macro2's unit-testability rationale — are **unverified**. Only the published manifests and the syn 3.0.0 release notes were fetched                                                        | 12.02.01, 12.02.02 |
| V12-08 | Every Part-12 doc URL not in the fetched set; `trybuild`/`prettyplease`/`cargo-expand` versions if ever asserted; `once_cell_get_mut` status; whether `reference/hygiene.html` exists (never cite it unverified)                                                                                                                                                                                                                                                                                                              | all                |
| V12-09 | The whole V11 table, plus V4–V10 as carried                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | earlier Parts      |

### 10.6 Numeric spot-checks — Parts 04–10 (carried, hand-derived)

Full tables in `PROJECT-STATE-11.md` §10.9–§10.11. Load-bearing anchors: Part 04 `21.5` /
`-999` / `25.5` / `8.5`, totals `5→12`; Part 05 `8.5`, test counts `7+2+3+2 = 14`; Part 06
capacity `0,4,4,4,4,8,8,8,8,16`, Store total 5/9, `[14.0, 43.0, -6.0]`, P4 7 entries and
`line 8: unknown level`, 12 tests; Part 07 F `51`, P5 report five lines, 8 tests; Part 08
`37.5`, memo `12586269025`, built 100000, P6 summary 3/2/1; Part 09 fixture 7/1, report 12
lines, JSON `{"entries":7,"failures":1}`, filtered WARN count 3; Part 10 `5050`, `338350`,
`total 15`, `[14.0, 43.0]` / `total 57`, CAS `total 25`, Capstone 2 baseline 12-line report.
Part 11's per-page table lives in `PROJECT-STATE-12.md` §10.6 and is carried by reference;
its anchors are `25.5`, `51`, `338350`, `5050`, `325/950/1575/2200`, `[14.0, 43.0]` /
`total 57`, the 12-line report and `{"entries":7,"failures":1}`.

### 10.7 Numeric spot-checks — Part 12 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.01.01 | A `[7.0, 21.5, -3.0]` / `total 25.5`; B `reading() ran` / `14` / `reading() ran` ×2 / `14`; C `0` / `7` / `28.5`; D `25.5`; E `0` / `7` / `25.5` / `25.5`; F `[(7.0, 14.0), (21.5, 43.0)]`; G `14` / `43`; H `21`; I datum / `total 25.5` / `empty len 0` / `[7.0, 21.5]`; J `both totals matched`. Ex 2 `2` / `6` / `24`; Ex 3 `alpha 1 7` / `beta 3 25.5`; Ex 4 `(1, [7.0])` / `(2, [7.0, 21.5])` / `(0, [])`; Ex 5 `28.5` / `matched` / `25.5`; Ex 6 `tick` / `(2, 28.5)` / `(3, 25.5)`; Ex 7 six lines                                                                                                       |
| 12.01.02 | A `caller temp 7` / `macro total 25.5`; D `outer total 25.5` / `inner total 28.5`; E `total 25.5`; F datum / `total 25.5` / `all totals matched`; G four stringify lines (1 and 3 observations); H `slice -> 25.5` / `subset -> 28.5`; I `celsius 100` / `fahrenheit 100`. Ex 2 `99 1` / `3 25.5` / `(2, 28.5)` / `99 1`; Ex 3 `total 25.5` ×2; Ex 4 `7` / `21.5` both repairs; Ex 5 `expected` / `both totals matched`; Ex 6 three lines                                                                                                                                                                        |
| 12.02.01 | B `Reading { label: String, value: f64 }` / `Summary { entries: usize, failures: usize }`; Ex 2 `entries`; Ex 3 `Reading` / `Marker`; Ex 4 four describe lines (**`Empty {  }` double space**, `Vec<f64>` an observation); Ex 6 `Summary { … }` / `2` / `Empty {  }` / `0`; Ex 7 six lines                                                                                                                                                                                                                                                                                                                       |
| 12.02.02 | C datum / `enter total` / `leave total` / `25.5` / `enter greet` / `leave greet` / `hello world` / `enter total` / `leave total` / `28.5`; Ex 2 `tick` ×2 / `7`; Ex 5 `[7.0, 21.5, -3.0]` / `total 25.5` / `[7.0]`; Ex 6 six lines; three macro-crate unit tests and three consumer tests passing                                                                                                                                                                                                                                                                                                                |
| 12.03.01 | A `fixture lines 9` / `non-blank 8` / `[1, 2, 3, 4, 5, 6, 8, 9]` / `extra feature off` / `source generated` / `debug assertions true` (last line profile-dependent); C `kept` / `all() true any() false` / `conjunction`; D two `true` relationship lines; Ex 2 `true false false true`; Ex 3 `fixture lines 9`; Ex 4 four lines; Ex 5 `count 9` or `count unknown`; Ex 6 count 10 after appending; Ex 8 six lines                                                                                                                                                                                               |
| 12.04.01 | A `compile time 25.5` / `run time 25.5` / `same true`; B `338350` / `large` / `385` / `small`; C `100 readings` / `200` / `101` / `101` / `same true`; D `wrapping 4` / `checked None` / `saturating 255`; E `25.5` / `true` / `true` / `true` / `false` / `28.5`; F `25.5` / `Some(8.5)` / `agree true` / `None` / `0`; G `64` / `8` / `true` (first two target-dependent). Ex 2 `wrapping 4` / `checked None`; Ex 3 `1024` / `1` / `125` / `1024`; Ex 4 `10` / `small` / `0` / `large`; Ex 5 `42` / `25.5` / `true` / `0`; Ex 6 five lines; Ex 7 `[1, 4, 9, 16, 25]` / `55` / `[]` / `0` / `9`; Ex 8 six lines |

`Debug` keeps the trailing `.0`; `Display` omits it. `Empty {  }`'s double space and
`Ready(51.0)`/`Ready(21.0)` in 11.02.01 are deliberate, not typos. All elapsed-millisecond
figures in Part 11 and all target-dependent widths in Part 12 are labelled observations.

## 11. Glossary

`GLOSSARY.md` is extended per page: append-only single-line GFM rows inside a fenced
markdown block (S8-D15 + S10-D16), never a replacement file.

**Merge status.** The uploaded `GLOSSARY.md` now ends at `Ephemeral port`
(`11.05.01 (full: 11.09)`) — **Part 11's rows ARE merged** (D11-16's merge half resolved).
**Part 12's 86 rows are NOT merged.** Append only genuinely new Part 13 terms; do not re-emit
Part 12 rows blindly.

**Duplicates still to reconcile** (D12-14, carries D11-16's second half): `Pinned receiver`
(11.02.01 and 11.04.01); `join! (tokio)` (11.01.01 and 11.05.01); `select!` (11.05.01) vs
`select! (tokio)` (11.07.01); `Ephemeral port` (two rows, one plain and one with the full
pointer). Keep one row each; the later page's `(full: X)` pointer is the one to preserve.

### Part 12 rows emitted, by page (term names only, for the author's merge)

| Page     | Rows | Terms                                                                                                                                                                                                                                                                           |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.01.01 | 17   | Macro expansion; Declarative macro; Token; Token tree; Matcher; Transcriber; Metavariable; Fragment specifier; Repetition; Separator token; Follow set; Macro rule order; No lookahead; Opaque fragment; Multiple evaluation; Textual scope; Path-based scope                   |
| 12.01.02 | 13   | Macro hygiene; Mixed-site hygiene; Syntax context; Definition site; Invocation site; $crate; macro_export; Macro facade; stringify!; Unpromised rendering; Hand-derived expansion trace; compile_error!; Catch-all arm                                                          |
| 12.02.01 | 14   | Procedural macro; Proc-macro crate; Proc-macro entry point; Derive macro; Append-only expansion; Token stream; Span (proc_macro); Call-site span; Unhygienic macro; Quasi-quoting; Interpolation (quote); Syntax tree (syn); Helper attribute; Testable seam                    |
| 12.02.02 | 12   | Attribute macro; Function-like macro; Attribute argument stream; Item parsing; Custom grammar; Parse trait (syn); Parse stream; Separator token (parser); Early-return leak; Two-layer macro testing; Generated-code test; Token rendering                                      |
| 12.03.01 | 19   | Build script; OUT_DIR; cargo instruction; rerun-if-changed; Host/target split; CARGO_CFG variables; Generated code; include!; include_str!; env!; option_env!; cfg predicate; Conditional compilation; cfg!; cfg_select!; cfg_attr; check-cfg; unexpected_cfgs; Caller location |
| 12.04.01 | 11   | Const context; Constant expression; Const block; Compile-time failure; Const-capable API; Const generic argument; Outer-parameter restriction; Target-environment evaluation; Const evaluation limit; Const generic buffer; Runtime equivalence                                 |

**Naming caution for Part 13.** Collisions already in the glossary — reuse, never redefine:
`Undefined behavior (UB)`, `Memory safety`, `Use-after-free`, `Double free`,
`Dangling pointer`, `Buffer over-read / overflow`, `Data race`, `Memory leak` (all 01.01.01);
`Bitwise duplication` (03.04.01); `Fat pointer` (03.07.01, **full 13.03**);
`Unspecified field order` (02.03.01, **full 13.03**); `Static item` (02.01.01, **full 13.03**);
`Niche optimization` (04.02.01, **full 13.03**); `Transparent representation` (07.09.01,
**full 13.03.01**); `UnsafeCell` (08.05.01, **full 13.04.01**); `Zero-sized type (ZST)`
(02.03.01, full 07.09); `PhantomData` (07.09.01); `Default type parameter` (07.01.01,
**full 13.07.01**); `Send`/`Sync`/`Auto trait`/`Negative impl`/`Structural derivation`
(10.03.01, 07.08.01); `Memory ordering`/`SeqCst`/`Relaxed ordering`/`Acquire / Release`/
`fence`/`ABA problem`/`CAS loop`/`compare_exchange_weak` (10.07.01, **full 13.08.01**);
`Pinning`/`Unpin`/`PhantomPinned`/`Structural pinning`/`Pin projection`/`Drop guarantee`
(11.04.01); `Deref`/`DerefMut`/`Coercion site`/`Unsizing coercion` (08.02.01);
`Destructor`/`Drop order`/`Drop flag`/`Take`/`Replace`/`Swap` (08.03.01); `Vec`/`Capacity`/
`Reallocation (growth)`/`Amortized O(1)` (06.01.01); `Arena (index arena)`/`Typed handle`/
`Generation counter`/`Free list` (08.07.02); `C ABI` (01.01.02, **full 13.06**);
`Target triple` (01.02.01); `Panic strategy` (09.08.01); `Invariant`/`Smart constructor`
(04.05.01); `Panic contract` (09.01.01); `Recursive drop glue`/`Iterative drop` (08.07.01).

Qualify new Part 13 rows: `Unsafe block`, `Unsafe function`, `Unsafe superpowers`,
`Soundness`, `Safety contract`, `Unsafe op in unsafe fn`, `Raw pointer`, `Provenance`,
`Strict provenance`, `Exposed provenance`, `Pointer arithmetic`, `Alignment`, `Padding`,
`Layout`, `repr(C)`, `repr(packed)`, `repr(align)`, `MaybeUninit`, `ManuallyDrop`, `NonNull`,
`Assume init`, `Safety documentation`, `Unsafe trait`, `Global allocator`, `Allocator API`,
`Layout (alloc)`, `Arena allocator`, `Spinlock`, `Lock-free`, `Happens-before`,
`Memory model`, `no_std`, `Panic handler`, `Freestanding`, `FFI boundary`, `CString`,
`C string`, `ABI`.

### Rows with a `(full: X)` pointer still open

| Row                        | Introduced | Full treatment | Status         |
| -------------------------- | ---------- | -------------- | -------------- |
| C ABI                      | 01.01.02   | 13.06          | opens 13.06.01 |
| Static item                | 02.01.01   | 13.03          | opens 13.03.01 |
| Unspecified field order    | 02.03.01   | 13.03          | opens 13.03.01 |
| Niche optimization         | 04.02.01   | 13.03          | opens 13.03.01 |
| Fat pointer                | 03.07.01   | 13.03          | opens 13.03.01 |
| Transparent representation | 07.09.01   | 13.03.01       | opens 13.03.01 |
| UnsafeCell                 | 08.05.01   | 13.04.01       | opens 13.04.01 |
| Default type parameter     | 07.01.01   | 13.07.01       | opens 13.07.01 |

Fully discharged already: `Self-referential struct` (03.09.01 → 08.07 ✔, 11.04 ✔);
`Macro`, `vec!`, `format_args!`, `Attribute`, `#[track_caller]`, `const fn`,
`Const generic parameter`, `Constant evaluation` (all Part 12 ✔).

## 12. Manifests and assets

### `manifest/source_register.md` — two rows

Schema: `| # | Source | URL | What was used | Page | Attribution wording | Date |`.

| #   | Source                                              | URL                                               | What was used                                                                                                                                                                                                                      | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | --------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists      | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: `Option<Box<Node>>` singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |
| 2   | Tokio crate documentation — TCP echo server example | https://docs.rs/tokio/latest/tokio/               | Program G's read-and-echo shape, restructured into a bounded single-connection loopback exchange. MIT-licensed. Credited in Further reading.                                                                                       | 11.05.01 | "Program G's read-and-echo shape follows the Tokio crate documentation's TCP echo example, restructured into a bounded loopback exchange; that example is MIT-licensed."                                | 2026-12-21 |

**D11-15 still outstanding:** row 2 was emitted in session with a five-column schema. The row
above is the corrected seven-column form. **Author action: append it.**

Parts 09, 10, the rest of 11 and **all of Part 12** added none — reference-only throughout.
Part 12's `readings!` deliberately differs from the Book's simplified push-based `vec!`,
which is described in prose and cited, not adapted.

**Part 13 recommendation:** the Nomicon is a permitted source and is the natural reference
for 13.02–13.05. Decide at structure time whether any page **adapts** it (adding a row and a
visible 📚 attribution) or stays reference-only. Recommendation: **reference-only**, with
original invariants, examples and exercises — the Nomicon's `Vec` chapter is the obvious
temptation at 13.05.02 and must be cited, not followed.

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

Parts 04, 05, 07, 09 and **12** added none. **Part 13 plans 7 visuals** — decide the split at
structure time (S13-D16). Never create or claim to create image files.

## 13. Known defects awaiting author decision

### Carried (unchanged)

| ID       | Page                                   | Issue                                                                                                                                    | Suggested fix                                                                                                                    |
| -------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D4-01…05 | Part 04                                | see the Part 04 review notes                                                                                                             | author decides                                                                                                                   |
| D5-01    | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                                                               | delete it; English-only violation. Reported eight times                                                                          |
| D5-02    | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                                                           | reconcile against 04.06.01                                                                                                       |
| D5-04    | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                                                            | log the scope note in `BASELINE-v1.0.md`                                                                                         |
| D5-05    | 05.01.01                               | four crate files emitted then withdrawn                                                                                                  | confirm deleted from the repo                                                                                                    |
| D5-06    | Part 05/07/08/09/10/11/12 roots        | folder names may have been shortened                                                                                                     | confirm root `_meta.json` matches each part folder                                                                               |
| D5-08    | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                                                              | reconcile with the author's P2                                                                                                   |
| D6-01    | 06.03.02 §3                            | `BTreeSet` example printed twice                                                                                                         | delete the first block and the sentence                                                                                          |
| D6-02    | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                                                                    | confirm this reading of S5-D8                                                                                                    |
| D6-03    | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                                                                   | reconcile; 06.06.01 states the contract                                                                                          |
| D7-01    | 07.08.01 Ex 7                          | `dyn Publish: Audited` does not hold — exercise not runnable to its stated output                                                        | make `Audited` a supertrait of `Publish`, or drop the marker                                                                     |
| D7-02    | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)`                                                                     | correct the block, or switch to `{}`                                                                                             |
| D7-03    | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}`                                                                              | pick one form                                                                                                                    |
| D7-04    | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                                                                       | use a data set that does                                                                                                         |
| D7-05    | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                                                                   | reconcile against the repo                                                                                                       |
| D7-06    | 07.11.01 doc test                      | uses `unwrap()` rather than the `Ok::<(), E>(())` tail convention                                                                        | confirm, or revisit                                                                                                              |
| D7-07    | 07.01.01, 07.02.01                     | isolated `## Worked examples` section                                                                                                    | author removed these personally; do not re-emit                                                                                  |
| D8-01    | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer                                                                                 | compute the sum from the returned box                                                                                            |
| D8-02    | 08.01.01 Ex 6 note 3                   | muddled self-correcting sentence about `Box::leak`                                                                                       | rewrite                                                                                                                          |
| D8-03    | 08.07.01 Further reading               | mandated opener literally untrue on an adapted page; kept plus a `:::note Attribution`                                                   | author confirms wording or supplies a rule                                                                                       |
| D8-04    | 08.07.01 Ex 7 note 2                   | awkward tail-pointer phrasing                                                                                                            | trim                                                                                                                             |
| D8-05    | 08.07.02 §7 `tests/tree.rs`            | `assert_eq!(g.neighbors(0).len(), 0)` on an empty `Graph` panics — the test as written fails                                             | delete those lines or build a node first. **Outright error; fix before shipping**                                                |
| D8-06    | 08.07.02                               | `Handle<T>` marker parameter is the value type                                                                                           | reconcile with 07.09.01                                                                                                          |
| D9-01    | `ch-01-api-design/_meta.json`          | still `type: "file"` for the page folder                                                                                                 | apply S9-D16: one `dir` entry named `09-01-01-api-design`, label `API Design`, collapsible and collapsed true. **Author action** |
| D9-02    | `ch-02-docs/_meta.json`                | wrong type and a page under the wrong chapter                                                                                            | author corrected personally; do not re-emit                                                                                      |
| D9-03    | 09.09.01 §4                            | capstone owns entry fields as `String`, not the `Cow` shape                                                                              | author confirms, or requests the `Cow` upgrade                                                                                   |
| D9-04    | 09.09.01 §9                            | CI action versions and `rustup toolchain install` flags unverified; deny gate named but not enabled                                      | verify at `UPDATE REFERENCES`                                                                                                    |
| D9-05    | 09.02.01 Further reading               | only the rustdoc Book root cited; deep chapter URLs omitted as unverified                                                                | add once verified                                                                                                                |
| D9-06    | 09.04.01 §6                            | whether an `Option` field tolerates absence without `#[serde(default)]` deliberately not asserted                                        | verify and state, or keep the always-pair house form                                                                             |
| D9-07    | 09.07.01                               | clap MSRV discrepancy: metadata 1.85 vs docs prose 1.74                                                                                  | page asserts neither; resolve at `UPDATE REFERENCES`                                                                             |
| D9-08    | 09.03.01, 09.05.01, 09.07.01, 09.08.01 | illustrative timing/formatting values, flagged in-page                                                                                   | verify by running                                                                                                                |
| D10-01   | 10.04.01–10.08.01 notes                | notes said "today 2026-12-20"; the session date was 2026-12-19                                                                           | notes only; corrected                                                                                                            |
| D10-02   | 10.01.01 note                          | glossary rows in wrapped multi-line form                                                                                                 | corrected; now S10-D16                                                                                                           |
| D10-03   | 10.08.01 blocks                        | code blocks without path labels                                                                                                          | corrected; now S10-D17                                                                                                           |
| D10-04   | 10.05.01, 10.08.01 notes               | a second command reminder in spirit                                                                                                      | trimmed; fixed pre-emptively in Parts 11–12                                                                                      |
| D10-05   | 10.02.01, 10.03.01, 10.07.01           | 13–14 numbered H2 sections instead of 10–12                                                                                              | author confirms or merges; not repeated in Part 11; **recurred once at 12.02.02 (D12-06)**                                       |
| D10-06   | 10.02.02 §4                            | "code-to-read" label implies a hang that cannot occur                                                                                    | reword to "may print a wrong value"                                                                                              |
| D10-07   | 10.06.01                               | rayon method-level APIs used without re-verification                                                                                     | V10-07                                                                                                                           |
| D10-08   | 10.08.01                               | `Entry.line` added; fixture timestamps invented                                                                                          | reconcile against C1                                                                                                             |
| D10-09   | GLOSSARY                               | Part 10's 104 rows unmerged                                                                                                              | **RESOLVED** — merged                                                                                                            |
| D10-10   | 10.02.01 §9, 10.07.01 §9               | `clear_poison` stability and `RwLock` guard bounds unasserted                                                                            | verify or keep as reading shapes                                                                                                 |
| D11-01   | state §12/§14 vs index                 | state said Part 11 plans 11 visuals; the index sums to 9                                                                                 | index wins; 9 planned and discharged. Note only                                                                                  |
| D11-02   | state §14 research list                | named `std::future::ready!`; the macro is `std::task::ready!`                                                                            | corrected path used throughout                                                                                                   |
| D11-03   | state §14 research list                | `std/macro.pin.html` 404s                                                                                                                | cite `std/pin/macro.pin.html`                                                                                                    |
| D11-04   | carried FCP list                       | `once_cell_get_mut` absent from the 2026-12-21 and 2026-12-22 lists                                                                      | status unverified; stays excluded                                                                                                |
| D11-05   | Part 11 folder name                    | the author may shorten it                                                                                                                | confirm against the root `_meta.json` before shipping                                                                            |
| D11-06   | 11.03.01 `exercises.mdx`               | nine exercises; the index fixes the count at eight                                                                                       | delete Exercise 4 (code reading, overlaps Ex 8) and renumber 5→4 … 9→8. **Fix before shipping**                                  |
| D11-07   | 11.03.01 Ex 9                          | the `Runtime::run` loop has a known shutdown gap — with `Spawner` handles alive the final `recv` blocks; the program as printed may hang | rewrite `run` to break on an explicit live-task count, or drop every sender before the final `recv`. **Fix before shipping**     |
| D11-08   | 11.04.01 §3                            | a deliberately broken Program B printed followed by a corrected one — violates the no-self-corrections rule                              | delete the first block and its two paragraphs. **Fix before shipping**                                                           |
| D11-09   | 11.04.01 Ex 8                          | requirement 3 closes with a stray backtick instead of `**`; note 1 has a misspelling ("oblege")                                          | fix the emphasis and the word                                                                                                    |
| D11-10   | 11.05.01 Program F                     | the first printed line (`false`) restates inertness rather than demonstrating the timer panic                                            | replace with the builder-without-`enable_all` case once verified                                                                 |
| D11-11   | 11.05.01                               | `select!` and `timeout` named, not demonstrated — a scope deviation forced by unavailable browsing                                       | acknowledge, or re-emit §5/§6 with verified syntax after `UPDATE REFERENCES`                                                     |
| D11-12   | 11.06.01 §10                           | the third misconception opens with `::warning` (two colons)                                                                              | add the third colon. **Fix before shipping**                                                                                     |
| D11-13   | 11.07.01                               | `timeout`'s return/error type and `select!`'s full syntax unverified                                                                     | V11-07; verify before shipping                                                                                                   |
| D11-14   | 11.09.01                               | fixture timestamps are teaching values; the core re-declares the whole C1/C2 contract                                                    | reconcile against the repo's C1/C2 (extends D10-08)                                                                              |
| D11-15   | `manifest/source_register.md`          | the Tokio row was emitted with a five-column schema                                                                                      | append the corrected seven-column row (§12)                                                                                      |
| D11-16   | GLOSSARY                               | Part 11's rows unmerged; four duplicate term names                                                                                       | **merge half RESOLVED**; duplicates carried as D12-14                                                                            |
| D11-17   | 11.01.01–11.07.01 exercises            | code blocks annotated with "Exercise N solution"                                                                                         | superseded by S11-D20; the author may re-annotate                                                                                |

### New from Part 12

| ID     | Page                                                        | Issue                                                                                                                                               | Suggested fix                                                                                                                                       |
| ------ | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| D12-01 | The Book ch20-05 vs verified syn                            | the Book pins `syn = "2.0"`; the verified current major is 3                                                                                        | pages assert syn 3 and never cite the Book's pin. Note only                                                                                         |
| D12-02 | `PROJECT-STATE-12.md` §14                                   | said Part 12 plans 44 exercises; the index sums to 42                                                                                               | index wins: **42**. Note only                                                                                                                       |
| D12-03 | `PROJECT-STATE-12.md` §3                                    | expected that session to be past 2026-12-24                                                                                                         | it was 2026-12-22; 1.101.0 unshipped, pin stayed 1.100.1. Note only                                                                                 |
| D12-04 | **12.01.01 and 12.01.02, `lesson.mdx` and `exercises.mdx`** | the file path was placed **inside** the fenced content box as its first line, violating §15 and S10-D17                                             | strip that first line from all four blocks (the path belongs above the fence). Corrected from 12.02.01 onward; now S12-D19. **Fix before shipping** |
| D12-05 | 12.01.02 `exercises.mdx`                                    | the first emission was truncated mid-file by an output limit; re-emitted complete on "continue"                                                     | confirm the repo holds the **complete** version and the partial was never saved. **Fix before shipping**                                            |
| D12-06 | 12.02.02 lesson                                             | **13** numbered H2 sections, one over the 10–12 target                                                                                              | merge §5 (signature limits) into §4, or author accepts. Not repeated at 12.03.01/12.04.01 (both 12)                                                 |
| D12-07 | 12.02.01                                                    | `Reading`/`Summary`/`Filter` defined self-contained                                                                                                 | reconcile against the repo (extends D7-05/D10-08/D11-14)                                                                                            |
| D12-08 | 12.03.01                                                    | fixture timestamps are teaching values; the build script computes counts only, deliberately not reimplementing the analyzer                         | reconcile; keep the division of labour                                                                                                              |
| D12-09 | 12.02.02 §8                                                 | the `tokens.to_string()` exact-text assertion is an observation, flagged in-page with a count-based fallback                                        | verify by running, or replace with the count assertion                                                                                              |
| D12-10 | 12.02.01, 12.02.02                                          | `syn` field names used without re-verification — highest risk in Part 12                                                                            | V12-03, V12-04                                                                                                                                      |
| D12-11 | 12.02.01 Ex 4                                               | `Empty {  }` has a deliberate double space from the empty join                                                                                      | confirm by running; if ugly, add a conditional in the generated code, not a different assertion                                                     |
| D12-12 | 12.04.01                                                    | `<[T]>::len` avoided in const bodies by taking `&[f64; N]`; `Result::unwrap` avoided because it is not const-stable                                 | confirm both; decide whether the narrower parameter stays the house form                                                                            |
| D12-13 | 12.02.01, 12.02.02 review notes                             | the notes cited the syn/quote/proc-macro2 **crate front pages**; only the published manifests and the syn 3.0.0 release notes were actually fetched | the API-shape claims are unverified — V12-07. Honesty correction, notes only                                                                        |
| D12-14 | GLOSSARY                                                    | Part 11's rows are now merged, but four duplicate term names remain                                                                                 | keep one row per duplicate, preserving the later `(full: X)` pointer (§11)                                                                          |
| D12-15 | GLOSSARY                                                    | Part 12's **86 rows** unmerged                                                                                                                      | author merges (§11) as single-line rows                                                                                                             |

**Outright errors to fix before those Parts ship:** D8-05, D7-01, D7-02, D5-01, D6-01,
D11-06, D11-07, D11-08, D11-12, **D12-04, D12-05**, plus the navigation fix D9-01.

## 14. Part 13 plan

**Part 13 — Unsafe Rust and Systems Programming [A].** 10 pages, **78 exercises**,
**7 planned visuals**. Progress after this Part: 117 of 160.

Chapters (labels verbatim from `page_index.md`):
13.01 unsafe meaning · 13.02 Raw pointers · 13.03 Layout · 13.04 Safe abstractions ·
13.05 Uninit/Vec · 13.06 FFI · 13.07 Allocators · 13.08 Atomics II · 13.09 no_std.

| ID       | Title                | Scope                                                                   | Tier | Ex  | Vis                | XPrereq           |
| -------- | -------------------- | ----------------------------------------------------------------------- | ---- | --- | ------------------ | ----------------- |
| 13.01.01 | What unsafe Means    | Superpowers; soundness vs safety; `unsafe_op_in_unsafe_fn`              | A    | 8   | 0                  | 03, 07, 08, 10.07 |
| 13.02.01 | Raw Pointers         | Aliasing; provenance (conceptual); Miri                                 | A    | 8   | 1 (provenance)     | —                 |
| 13.03.01 | Memory Layout        | Size/alignment/padding; `repr(Rust/C/transparent/packed)`               | A    | 8   | 2 (padding, reprs) | —                 |
| 13.04.01 | Safe Abstractions    | Invariants; `# Safety` docs; unsafe traits                              | A    | 8   | 0                  | —                 |
| 13.05.01 | Uninitialized Memory | `MaybeUninit`; `ManuallyDrop`; `NonNull`                                | A    | 7   | 1 (init states)    | —                 |
| 13.05.02 | Vec from Scratch     | Capstone 4a: safe Vec over an unsafe core                               | A    | 7   | 1 (Vec internals)  | —                 |
| 13.06.01 | FFI                  | `extern "C"`; unsafe extern blocks; ABI; bindgen/cbindgen (Capstone 4b) | A    | 8   | 1 (FFI boundary)   | —                 |
| 13.07.01 | Allocators           | `GlobalAlloc`; Allocator API (verify stable scope); arenas              | A    | 8   | 0                  | —                 |
| 13.08.01 | Atomics II           | Memory ordering; spinlock; lock-free intro                              | A    | 8   | 1 (reordering)     | 10.07.01          |
| 13.09.01 | no_std               | core/alloc split; freestanding basics                                   | A    | 8   | 0                  | —                 |

Exercise sum: 8+8+8+8+7+7+8+8+8+8 = **78**. Visual sum: 0+1+2+0+1+1+1+0+1+0 = **7**.
Tier: **every page Advanced**.

**Proposed slugs** (derive at structure time from the approved titles, never invent):
part `part-13-unsafe-rust-and-systems-programming`; chapters `ch-01-unsafe-meaning`,
`ch-02-raw-pointers`, `ch-03-layout`, `ch-04-safe-abstractions`, `ch-05-uninit-vec`,
`ch-06-ffi`, `ch-07-allocators`, `ch-08-atomics-ii`, `ch-09-no-std`; pages
`13-01-01-what-unsafe-means`, `13-02-01-raw-pointers`, `13-03-01-memory-layout`,
`13-04-01-safe-abstractions`, `13-05-01-uninitialized-memory`, `13-05-02-vec-from-scratch`,
`13-06-01-ffi`, `13-07-01-allocators`, `13-08-01-atomics-ii`, `13-09-01-no-std`.

Display labels `1 · unsafe meaning` … `9 · no_std`; part label
`Part 13 · Unsafe Rust and Systems Programming`. Two slug decisions needed:
`13.05 Uninit/Vec` → `/` becomes `-`; `13.09 no_std` → `_` dropped (same class as
`macro_rules!`). Confirm at structure time.

### Open tensions — resolve as S13-D1 … S13-D22 in `planning/structure-13.md`

**S13-D1 — crate policy and the FFI toolchain.** Continue snippet-based (recommended).
13.05.02 and 13.06.01 are the multi-file pages. **FFI is the hard instance:** a real C
library needs a host C compiler, which the book cannot silently require and which is absent
from the authoring sandbox. Options: (1) require a C toolchain explicitly and use `cc`
(verify version/MSRV); (2) demonstrate `extern "C"` against functions the platform C library
already provides, plus the Rust→C direction via `#[unsafe(no_mangle)] pub extern "C" fn`,
with `bindgen`/`cbindgen` named; (3) a two-crate workspace whose "foreign" side is a Rust
`staticlib`. **Recommendation: option 2** — no extra toolchain, the ABI lesson intact, one
package printing every file inline. **Author confirmation required.**

**S13-D2 — concept lifts and discharges.** `unsafe` blocks/fns, the five superpowers,
soundness vs safety, `unsafe_op_in_unsafe_fn` at 13.01.01; raw pointers, `&raw const`/
`&raw mut`, `addr_of!`, pointer arithmetic, provenance conceptually, Miri named at 13.02.01;
`size_of`/`align_of`, padding, all `repr`s, fat-pointer layout and `static`/`static mut` at
13.03.01 — **discharging `Fat pointer`, `Static item`, `Unspecified field order`,
`Niche optimization`, `Transparent representation`**; invariants, `# Safety` docs,
`unsafe trait`, manual `Send`/`Sync`, `UnsafeCell` at 13.04.01 — **discharging `UnsafeCell`**;
`MaybeUninit`/`ManuallyDrop`/`NonNull` at 13.05.01; Capstone 4a at 13.05.02; `extern "C"`,
unsafe extern blocks, unsafe attributes, `CString`/`CStr`, Capstone 4b at 13.06.01 —
**discharging `C ABI`**; `GlobalAlloc`, the stable `Allocator` API, arenas at 13.07.01 —
**discharging `Default type parameter`**; the full memory model, fences, a spinlock,
lock-free intro at 13.08.01 — **discharging 10.07.01's `ABA problem`, `fence` and ordering
pointers**; `no_std`, `core`/`alloc`, panic handler, freestanding at 13.09.01.

**S13-D3 — command allowance.** `cargo test` as the single reminder on which pages?
Recommendation: **13.05.02 only** (Capstone 4a's invariant suite is its stated scope),
possibly also 13.04.01. All others: one plain `cargo run`. **Miri is a nightly component**
(`cargo +nightly miri`) — reference table only, never a step. Same for `cargo expand`,
`RUSTFLAGS`, `--target`, `rustup target add`, `objdump`, `nm`. **Author confirmation required.**

**S13-D4 — the UB rule.** **No runnable program in this book may exhibit undefined
behaviour.** Every `unsafe` block printed as runnable must be sound, with its obligation
stated. Unsound code appears only as a labelled non-compiling or explicitly **do-not-run**
fragment naming the rule — never as a program the reader is told to run. No fabricated Miri
transcript. Panic and UB are different channels: a panic is defined, UB is not.

**S13-D5 — ecosystem policy.** `libc`, `cc`, `bindgen`, `cbindgen`, `bytemuck`, `zerocopy`,
`bumpalo`, `typed-arena`, `slotmap`, `arrayvec`, `smallvec`, `loom` were **NOT verified**.
Verify version, MSRV, feature names and API shape at structure time. Recommendation:
`libc` used (the FFI page's declarations); `cc` named or used per S13-D1; `bindgen`/
`cbindgen` named, versions unasserted; `bytemuck`/`zerocopy` named as the safe-transmute
doors; `bumpalo`/`typed-arena`/`slotmap` named for arenas; `loom` named (14.02.01 owns
depth); `miri` named as a component. Manifests are snippets with caret requirements on
verified majors.

**S13-D6 — 13.01.01 depth.** The five superpowers (dereference a raw pointer, call an
`unsafe` fn, access/modify a mutable static, implement an `unsafe` trait, access a `union`
field). Soundness vs safety: a safe fn must be sound for every safe input; an `unsafe` fn
shifts an obligation to the caller. `unsafe_op_in_unsafe_fn` — verify its edition-2024
lint level. Decide whether an unsound function is shown at all (recommendation: yes, as a
labelled do-not-run fragment). `unsafe` is a proof obligation, not a permission switch.

**S13-D7 — 13.02.01 depth.** `*const T`/`*mut T`, creating with `&raw const`/`&raw mut`
(stable 1.82, verified) and `addr_of!`/`addr_of_mut!`, null/dangling/unaligned,
`offset`/`add`/`sub` and the in-bounds-one-past-the-end rule, `read`/`write`/`copy`
obligations, `is_null`, `cast`. Provenance **conceptual only**; verify the current strict-vs-
exposed terminology and whether `expose_provenance`/`with_exposed_provenance` are stable —
if unstable, name in a `:::warning` and never write. Miri named, never run.

**S13-D8 — 13.03.01 depth.** `size_of`/`align_of`/`size_of_val`, padding and why field
reordering exists, `repr(Rust)`'s unspecified layout, `repr(C)`'s guarantee,
`repr(transparent)`'s single-field guarantee, `repr(packed)` and **unaligned-reference UB**,
`repr(align)`, niche optimization as an implementation detail, fat-pointer layout,
`static` vs `const` vs `static mut` (edition 2024's `static_mut_refs` lint — verify).
Two visuals: decide padding table + repr table, or one Mermaid + one table.

**S13-D9 — 13.04.01 depth.** Invariants, the `# Safety` doc section as a contract,
`unsafe trait` and manual `Send`/`Sync` with a justification, `UnsafeCell` as the only
legal interior-mutation primitive, the soundness checklist, and why `PhantomPinned` alone
prevents nothing (carried from 11.04). Decide whether a small safe wrapper over an unsafe
core is built here or left to 13.05.02 (recommendation: one small wrapper here, the full
`Vec` there).

**S13-D10 — 13.05.01 depth.** `MaybeUninit` and the `assume_init` obligation,
`ManuallyDrop` and inhibited destruction, `NonNull`'s non-null guarantee, `mem::zeroed`'s
hazards (which types have no valid all-zero bit pattern), array init patterns.
`Pin::new_unchecked`/`get_unchecked_mut`/`map_unchecked_mut` named. **`<[MaybeUninit<T>]>::write_filled`
is in FCP — excluded.** `mem::DropGuard` and `UnsafeCell::replace` are new in 1.100.0 —
decide whether to name them.

**S13-D11 — 13.05.02 shape (Capstone 4a).** Recommendation: one package, `src/lib.rs` plus
`tests/vec.rs`, printed inline with a tree. A private raw buffer owning one allocation,
`MyVec<T>` with len/cap, `new`/`with_capacity`/`push`/`pop`/`get`/`len`/`as_slice`,
`Deref<Target = [T]>`, `Drop`, growth by `realloc` or alloc-copy-dealloc. **Allocator
choice:** `std::alloc::{alloc, dealloc, realloc, Layout}` for the classic shape, with the
stable `Allocator` API named and cross-referenced to 13.07.01 — or build directly on
`Allocator`/`Global`. ZSTs and zero-capacity must not allocate. **Author confirmation
required.** The Nomicon's `Vec` chapter is cited, **not adapted**.

**S13-D12 — 13.06.01 shape (Capstone 4b).** Per S13-D1. `extern "C"` blocks,
`unsafe extern` (stable 1.82), `#[unsafe(no_mangle)]` (unsafe attributes stable 1.82),
`#[unsafe(export_name)]`, ABI vs calling convention, `CString`/`CStr` and the null/interior-NUL
rules, ownership across the boundary, who frees, `bindgen`/`cbindgen` named. Decide whether
a `#[repr(C)]` struct crosses the boundary (recommended: yes, tying back to 13.03.01).

**S13-D13 — 13.07.01 depth.** `GlobalAlloc` and `#[global_allocator]`, the **stable
`Allocator` API** (`Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`,
`Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator` — verified 1.100.0),
`AllocError`, `Layout`, arenas (bump and index — P6's index arena revisited),
`Default type parameter` discharged. Verify the exact stable surface at writing time;
`allocator_api` was the unstable gate and parts are now stable — **do not assert the
boundary without checking**.

**S13-D14 — 13.08.01 depth.** The full ordering set (Relaxed, Acquire, Release, AcqRel,
SeqCst), happens-before, what fences do and do not order, a spinlock over `AtomicBool` +
`UnsafeCell`, a lock-free intro (Treiber stack), ABA. Discharges 10.07.01. **No runnable
program may hang:** every spin loop bounded, every CAS retry capped. The spinlock is a
teaching shape with its contention cost stated, contrasted with `Mutex`.

**S13-D15 — 13.09.01 depth.** `#![no_std]`, the `core`/`alloc` split, `#![no_main]`,
`#[panic_handler]`, `alloc` requiring a global allocator, what `std` adds. Decide whether
the page produces a **runnable host program** (a `no_std` library exercised by a `std` test
harness) plus a labelled freestanding skeleton that is not run — **recommended** — or a
freestanding binary requiring a target install. No bootloader, no `rustup target add` as a
step. **Author confirmation required.**

**S13-D16 — visuals.** Seven planned. Recommendation: 13.02.01 provenance → a table of
operations and what each preserves (clearer than a diagram); 13.03.01 (2) → a padding table
plus a repr-comparison table, or one Mermaid layout + one table; 13.05.01 init states →
Mermaid; 13.05.02 Vec internals → Mermaid; 13.06.01 FFI boundary → Mermaid; 13.08.01
reordering → Mermaid plus an ordering table. Decide whether any genuinely needs an
animation (recommendation: **no new asset requests**; the eight pending rows stay).

**S13-D17 — determinism and output.** No UB ever executed. No fabricated Miri output.
`size_of`/`align_of` values are **target-dependent observations** unless a `repr` guarantees
them; never assert an address, a host triple or a padding byte's value. No runnable program
may hang. Layout claims separated into language guarantee, `repr` guarantee and
implementation choice, in the page text.

**S13-D18 — writing-time verification list → V13.** Verify before citing: current stable;
the Reference's `unsafe-blocks.html`, `unsafe-functions.html`, `unsafe-traits.html`,
`unsafe-keyword.html`, `attributes/codegen.html`, `attributes/type-system.html`,
`type-layout.html`, `items/static-items.html`, `items/external-blocks.html`,
`items/unions.html`, `expressions/operator-expr.html` (raw borrows, casts),
`inline-assembly.html` (named only), `runtime.html`; std `ptr` module and `*const`/`*mut`
primitive pages, `mem` (`size_of`, `align_of`, `transmute`, `zeroed`, `forget`,
`ManuallyDrop`), `MaybeUninit`, `NonNull`, `alloc` module (`Layout`, `GlobalAlloc`,
`Allocator`, `alloc`/`dealloc`/`realloc`), `ffi` (`CStr`, `CString`, `c_char`, `c_void`),
`cell::UnsafeCell`, `sync::atomic` and `Ordering`, `panic::Location`; the **Nomicon** in full
for 13.02–13.05; the Cargo Book for `no_std` and build scripts; the API Guidelines' safety
documentation section; every doc URL. If browsing is unavailable, say so and mark every
one a spot-check.

**S13-D19 — error-string and diagnostic policy.** **UB has no diagnostic** — that is the
whole point, and the page must say so. Never invent an error code; describe the rule in
prose. Verify the lint names and levels at writing time: `unsafe_op_in_unsafe_fn`,
`static_mut_refs`, `unused_unsafe`, `unnecessary_transmutes` (if it exists),
`invalid_reference_casting`. `# Safety` sections are contracts and enter the registry as
such. Miri output, if ever shown, must be a real run or a labelled paraphrase.

**S13-D20 — running-example upgrades.** Recommendation: the readings datum through the
hand-built `MyVec` at 13.05.02 (`[7.0, 21.5, -3.0]`, sum `25.5`, mean `8.5`, capacity trace
labelled as implementation); a `#[repr(C)]` reading record crossing the FFI boundary at
13.06.01; P6's index arena revisited beside a bump allocator at 13.07.01; a spinlock
contrasted with `Mutex` over the readings total at 13.08.01; a `no_std` core extracted from
the analyzer at 13.09.01 with the report contract untouched. Mapping table + method-level
before/after + standalone demo. **Every P3/P4/P5/C1/C2/C3 contract preserved
byte-for-byte.**

**S13-D21 — tier and page shape.** All ten pages **Advanced**. **10–12 numbered H2
sections** — D10-05's drift and D12-06's single recurrence are not repeated. Exercise counts
8/8/8/8/7/7/8/8/8/8 exactly. Numeric labels only. S11-D19, S11-D20 and **S12-D19** in force.

**S13-D22 — what stays closed.** Advanced testing at depth — property-based, fuzzing,
snapshot, mocking, Miri and loom in practice [14.02.01]; the compiler pipeline in depth —
HIR/MIR/LLVM, the borrow-checker model [14.03.01]; performance engineering at depth — cache
lines, allocation cost measurement, data layout tuning [14.01.01]; security at depth —
supply chain, cryptography, input validation [14.05.01]; release engineering — CI, MSRV
policy, cross-compilation, publishing [14.06.01]; networking fundamentals [15.04.01]; HTTP
frameworks and database access [15.08.01–15.08.03]; inline assembly (named, never written);
custom targets and bootloaders [15.03.01]. Unstable and excluded: `allocator_api` remnants
not yet stable, `strict_provenance` APIs if unstable, `exposed_provenance` if unstable,
`<[MaybeUninit<T>]>::write_filled`, `Box::new_uninit_in`/`new_zeroed_in`, `offset_of_slice`,
`more_qualified_paths`, `derive(CoercePointee)`, `const_trait_impl`, `adt_const_params`,
`generic_const_exprs`, `decl_macro`, `macro_metavar_expr`, `proc_macro_value`, `doc_cfg`,
`asm`/`naked_asm` in practice, plus the carried FCP list.

### What Part 13 must discharge

| #   | Promise                                                                                                                                                            | Owning page |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 1   | `unsafe` meaning, superpowers, soundness vs safety, `unsafe_op_in_unsafe_fn`                                                                                       | 13.01.01    |
| 2   | Raw pointers, aliasing, provenance conceptually, Miri named                                                                                                        | 13.02.01    |
| 3   | `Fat pointer` (03.07.01), `Static item` (02.01.01), `Unspecified field order` (02.03.01), `Niche optimization` (04.02.01), `Transparent representation` (07.09.01) | 13.03.01    |
| 4   | `UnsafeCell` (08.05.01); invariants, `# Safety`, unsafe traits                                                                                                     | 13.04.01    |
| 5   | `MaybeUninit`, `ManuallyDrop`, `NonNull`                                                                                                                           | 13.05.01    |
| 6   | Capstone 4a — a safe `Vec` over an unsafe core                                                                                                                     | 13.05.02    |
| 7   | `C ABI` (01.01.02); FFI both directions; Capstone 4b                                                                                                               | 13.06.01    |
| 8   | `Default type parameter` (07.01.01); `GlobalAlloc` and the Allocator API; arenas                                                                                   | 13.07.01    |
| 9   | 10.07.01's ordering, `fence` and `ABA problem` pointers; spinlock; lock-free intro                                                                                 | 13.08.01    |
| 10  | `no_std`, `core`/`alloc`, freestanding basics                                                                                                                      | 13.09.01    |

### Still closed during Part 13 (owners)

Advanced testing in practice [14.02.01] · compiler pipeline [14.03.01] · performance
engineering at depth [14.01.01] · architecture at scale [14.04.01] · security at depth
[14.05.01] · release engineering [14.06.01] · networking fundamentals [15.04.01] · HTTP
frameworks and database access [15.08.01–15.08.03] · inline assembly in practice, custom
targets, bootloaders [15.03.01, 15.02.02].

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
**immediately above, outside the block** (S12-D19). Four-backtick fence around MDX containing
code. Every code block gets its path or label on the line above it (S10-D17), with a
Program/Example name or number in lesson files (S11-D19) and the path alone in exercise
files (S11-D20).

Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (copyable markdown block, single-line rows), next page ID.
**State rows — error-string registry, V-tables, defects — are withheld per S12-D20 and
collected into the next `PROJECT-STATE-NN.md` at session end.** Then stop and wait for
review. Ask at most one precise question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

**Page shape in force** (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead →
"Learning objectives. After this page and its exercises you can:" (numbered) →
`:::note What you will run` → 10–12 numbered H2 topic sections carrying their own programs →
engineering notes → common misconceptions (`:::warning`, false belief as the title) →
summary with `### Self-check` (6 questions, each with its own `:::details Solution`) →
`## N. 📚 Further reading` (mandated opener, ~5 official links).

Exercises: heading `## Exercise N ★ — Title (category)`, one difficulty line after the
opening note, optional `:::details Hint`, mandatory `:::details Solution`
(reasoning → code → numbered notes), closing `## Done? Check yourself` GFM task list.

## 16. Next actions

1. Author reviews Part 12 (6 pages) and decides D12-01 … D12-15.
2. Author fixes the outright errors before shipping: **D12-04** (path inside the fence, four
   blocks), **D12-05** (confirm the complete 12.01.02 exercises file), plus the carried
   D11-06, D11-07, D11-08, D11-12, D8-05, D7-01, D7-02, D5-01, D6-01 and the navigation fix
   D9-01.
3. Author merges Part 12's **86 glossary rows** (§11) as single-line rows, and reconciles the
   four remaining Part 11 duplicates (D12-14).
4. Author appends the corrected source-register row (§12, D11-15) and the PIN-001 asset row,
   then produces PIN-001.
5. Author confirms the Part 12 folder name against the root `_meta.json` (D5-06 class).
6. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
7. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24 and has very likely shipped
   by the next session. If it has, run `UPDATE REFERENCES`, record the new pin here, and
   re-check the unsafe/raw-pointer/layout/allocator/atomics/FFI/no_std surface plus the
   whole V11 and V12 tables before writing.
8. `STRUCTURE: 13` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-13.md` resolving S13-D1 … S13-D22.
   **Flag S13-D1, S13-D3, S13-D11 and S13-D15 for explicit author confirmation.**
9. `WRITE NEXT PAGE` → 13.01.01 What unsafe Means (8 exercises, Vis = 0, tier Advanced).
