# STRUCTURE: 12 — Macros and Metaprogramming

Structure record for Part 12. Resolves S12-D1 … S12-D18 from `PROJECT-STATE-12.md` §14.
Read with `writing_rules.md` (static contract), `page_index.md` (IDs, titles, order —
never change), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.
Status date: 2026-12-22. Nothing after 11.09.01 exists; this record creates no page.

## 1. Precedence and standing decisions

An explicit author instruction in session overrides every written file. The author's repo
version of any page is authoritative. This record is mutable state for Part 12 and is
subordinate to `writing_rules.md` and `page_index.md`.

Carried and still in force: S5-D7/S5-D8 (snippet-based, self-contained), S6-D10 (sparse
cross-references), S7-D13 (no isolated "Worked examples" section), S8-D15 + S10-D16
(copyable single-line GFM manifest and glossary rows), S9-D15 (MDX escaping), S9-D16
(chapter meta `dir` shape), S10-D17 + S11-D19 (path label plus example name in lessons),
S11-D20 (exercise blocks carry the path only).

## 2. Toolchain pin and version verification

Pin: **1.100.1 / edition 2024**. Re-verified live 2026-12-22 at `STRUCTURE: 12`.

| #   | Fact                                                                                        | Source                                              |
| --- | ------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| 1   | Stable 1.100.1; Beta 1.101.0 due 2026-12-24 ("2 days left"); Nightly 1.102.0 due 2027-02-04 | releases.rs, snapshot generated 12/22/2026 06:18:58 |
| 2   | Newest release announcement is 1.100.1 (2026-11-27); 1.100.0 (2026-11-12) before it         | blog.rust-lang.org/releases/                        |

**1.101.0 has not shipped.** `PROJECT-STATE-12.md` §3 expected the next session to be past
2026-12-24; it is not. No `UPDATE REFERENCES` run. The whole V11 table and every Part-03–11
verification debt item remain open exactly as recorded. Re-verify again before 12.01.01 and
before each later page; if 1.101.0 ships mid-Part, run `UPDATE REFERENCES`, record the new
pin in the state file, and re-check the macro/`const`/`cfg` surface plus V11.

Sandbox check 2026-12-22: `rustc`, `cargo`, `rustup`, `rustfmt`, `clippy-driver`,
`cargo-expand`, `node`, `pnpm` all absent. **Nothing in Part 12 is compiled.** Every
expansion shown is a hand-derived trace.

## 3. Scope, identity and navigation

Part 12 — Macros and Metaprogramming. 6 pages, **42 exercises**, 2 visuals.
Progress after this Part: 107 of 160 pages.

| ID       | Title (verbatim from page_index)   | Folder                                      | Tier         | Ex  | Vis |
| -------- | ---------------------------------- | ------------------------------------------- | ------------ | --- | --- |
| 12.01.01 | macro_rules! Basics                | 12-01-01-macro-rules-basics                 | Intermediate | 7   | 1   |
| 12.01.02 | Hygiene and Debugging Macros       | 12-01-02-hygiene-and-debugging-macros       | Intermediate | 6   | 0   |
| 12.02.01 | Derive Macros                      | 12-02-01-derive-macros                      | Advanced     | 7   | 1   |
| 12.02.02 | Attribute and Function-like Macros | 12-02-02-attribute-and-function-like-macros | Advanced     | 6   | 0   |
| 12.03.01 | Build Scripts and cfg              | 12-03-01-build-scripts-and-cfg              | Intermediate | 8   | 0   |
| 12.04.01 | Compile-time Computation           | 12-04-01-compile-time-computation           | Advanced     | 8   | 0   |

Exercise sum: 7 + 6 + 7 + 6 + 8 + 8 = **42**. `PROJECT-STATE-12.md` §14 says 44; the index
wins (defect D12-02, notes only — same class as D11-01).

Slugs derived from the approved titles and chapter labels, kebab-case, ASCII:

| Scope | Approved label                       | Slug                               | Derivation                                             |
| ----- | ------------------------------------ | ---------------------------------- | ------------------------------------------------------ |
| Part  | Part 12 — Macros and Metaprogramming | part-12-macros-and-metaprogramming | direct                                                 |
| 12.01 | macro_rules!                         | ch-01-macro-rules                  | `!` and `_` dropped — **explicit decision, see below** |
| 12.02 | Proc macros                          | ch-02-proc-macros                  | direct                                                 |
| 12.03 | Build scripts/cfg                    | ch-03-build-scripts-cfg            | `/` becomes `-`                                        |
| 12.04 | Compile-time                         | ch-04-compile-time                 | hyphen kept                                            |

**Chapter 12.01 slug decision.** The approved label is `macro_rules!`. A folder name
carrying `!` and `_` would break the kebab-case rule and put a shell-significant character
in every path and URL. The slug is `ch-01-macro-rules`; the **display label keeps the exact
approved text `1 · macro_rules!`**, and the page title keeps `macro_rules! Basics`
verbatim. Nothing in `page_index.md` changes: IDs, titles and order are untouched, only the
filesystem spelling of the chapter folder is fixed here. Same treatment as the `/` in
`Build scripts/cfg`.

Display labels: part `Part 12 · Macros and Metaprogramming`; chapters `1 · macro_rules!`,
`2 · Proc macros`, `3 · Build scripts/cfg`, `4 · Compile-time`.

Navigation emitted at this STRUCTURE: the new part `_meta.json`, four chapter `_meta.json`
files (`[]` until pages exist), and the one-time root entry as a clearly marked append-only
snippet. `_nav.json` untouched (`activeMatch: "^/part-"` already covers `^/part-12`).
Chapter folders are pure groups — no `index.mdx`. Page folders will hold `lesson.mdx`,
`exercises.mdx`, `_meta.json` and nothing else. During each page write, emit only that
page's `_meta.json` and its immediate chapter `_meta.json`, whose page entries are
`type: "dir"` with the plain page title as `label` (S9-D16). All groups `collapsible: true`,
`collapsed: true`.

Rspress `DirSideMeta` re-confirmed: `type`, `name`, `label`, `collapsible`, `collapsed`
(plus optional `icon`, `tag`, `overviewHeaders`, `context`).

## 4. Facts verified by live fetch on 2026-12-22

Do not re-litigate these. Anything not in this table is a V12 spot-check.

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Source fetched                                                    |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| F1  | Fragment specifiers: `block`, `expr`, `expr_2021`, `ident`, `item`, `lifetime`, `literal`, `meta`, `pat`, `pat_param`, `path`, `stmt`, `tt`, `ty`, `vis`. `ident` excludes `_`, raw identifiers and `$crate`; `literal` matches an optional leading `-`; `vis` may match empty                                                                                                                                                                                                                                                                                   | reference/macros-by-example.html                                  |
| F2  | Edition 2024: `expr` also matches an underscore expression and a const block at the top level; `expr_2021` is the narrower specifier and exists for compatibility. `expr_2021` stable in all editions since 1.83.0                                                                                                                                                                                                                                                                                                                                               | reference/macros-by-example.html; releases.rs/docs/1.83.0/        |
| F3  | Repetition operators `*`, `+`, `?`. Separator may be any token except a delimiter or a repetition operator; `;` and `,` are the common ones. `?` cannot take a separator. Nested repetitions permitted                                                                                                                                                                                                                                                                                                                                                           | reference/macros-by-example.html                                  |
| F4  | Transcriber rules: a metavariable must appear in exactly the same number, kind and nesting order of repetitions as in the matcher; every transcriber repetition needs at least one metavariable; several metavariables in one repetition must bind equal counts, at every nesting layer                                                                                                                                                                                                                                                                          | reference/macros-by-example.html                                  |
| F5  | Follow sets: `expr`/`stmt` may be followed only by `=>`, `,`, `;`. `pat` by `=>`, `,`, `=`, `if`, `in`. `pat_param` adds `\|`. `ty`/`path` by `=>`, `,`, `=`, `\|`, `;`, `:`, `>`, `>>`, `[`, `{`, `as`, `where`, or a `block` metavariable. `vis` by `,`, an identifier other than non-raw `priv`, any token that can begin a type, or an `ident`/`ty`/`path` metavariable. All other specifiers unrestricted                                                                                                                                                   | reference/macros-by-example.html                                  |
| F6  | Repetition follow rules apply to every possible expansion count: the separator must be able to follow the contents; for `*`/`+` the contents must be able to follow themselves; whatever follows must be able to follow the contents; for `*`/`?` whatever follows must be able to follow whatever precedes                                                                                                                                                                                                                                                      | reference/macros-by-example.html; reference/macro-ambiguity.html  |
| F7  | Forwarding a matched fragment to another macro-by-example passes an opaque AST: the second matcher cannot match it with literal tokens, only with the same specifier. `ident`, `lifetime` and `tt` are the exceptions                                                                                                                                                                                                                                                                                                                                            | reference/macros-by-example.html                                  |
| F8  | Macros by example have **mixed-site hygiene**: loop labels, block labels and local variables resolve at the **definition site**; every other symbol resolves at the **invocation site**. Labels and locals introduced by an expansion are not shared between invocations                                                                                                                                                                                                                                                                                         | reference/macros-by-example.html                                  |
| F9  | `$crate` refers to the crate defining the macro; it needs a fully qualified module path for non-macro items; it has **no effect on visibility** — the item must still be visible from the invocation site. `local_inner_macros` is discouraged in new code                                                                                                                                                                                                                                                                                                       | reference/macros-by-example.html                                  |
| F10 | Two scopes: textual (default, order-dependent, enters child modules and spans files, shadowable) and path-based. Unqualified names look in textual scope first, then path-based; qualified names only path-based. Implicit macro visibility is `pub(crate)`; `#[macro_export]` makes it `pub` and puts it at the crate root. `pub(crate) use m;` re-exports for path-based scope. `#[macro_use]` on a module extends textual scope past the module; on `extern crate` it imports into the `macro_use` prelude                                                    | reference/macros-by-example.html                                  |
| F11 | Procedural macros come in three kinds (function-like, derive, attribute) and **must be defined in the root of a crate whose crate type is `proc-macro`**; they **may not be used from the crate that defines them**. Cargo spelling: `[lib] proc-macro = true`                                                                                                                                                                                                                                                                                                   | reference/procedural-macros.html                                  |
| F12 | A proc-macro entry point must be a `pub fn` of type `fn(TokenStream) -> TokenStream` using `proc_macro::TokenStream`, with the "Rust" ABI, no other function qualifiers, located at the crate root. `#[proc_macro]` uses MetaWord syntax and may appear once per function                                                                                                                                                                                                                                                                                        | reference/procedural-macros.html                                  |
| F13 | A proc macro must return syntax, panic, or loop endlessly. **Panics are caught and turned into a compiler error; endless loops are not caught and hang the compiler.** Two error-reporting doors: panic, or emit a `compile_error!` invocation                                                                                                                                                                                                                                                                                                                   | reference/procedural-macros.html                                  |
| F14 | Procedural macros are **unhygienic** — output behaves as if written inline at the call site. Authors should use absolute paths (`::std::option::Option`) and clash-resistant names                                                                                                                                                                                                                                                                                                                                                                               | reference/procedural-macros.html                                  |
| F15 | Function-like procedural macros may be invoked in statement, expression, pattern, type and item positions, including `extern` blocks, inherent and trait impls, and trait definitions — **expression position is stable, no feature gate**                                                                                                                                                                                                                                                                                                                       | reference/procedural-macros.html                                  |
| F16 | Derive macros receive the token stream of a struct, enum or union and **emit new items after it**; they may declare helper attributes. Syntax `proc_macro_derive(Name, attributes(a, b))`                                                                                                                                                                                                                                                                                                                                                                        | reference/procedural-macros.html                                  |
| F17 | `proc_macro` stable surface: `TokenStream`, `TokenTree`, `Group`, `Ident`, `Punct`, `Literal`, `Span`, `LexError`, `Delimiter`, `Spacing`, `is_available`. **Experimental, therefore excluded:** `Diagnostic`, `Level`, `MultiSpan`, `ToTokens`, `quote!`, `quote_span!`, `tracked`, `ExpandError`, `ConversionErrorKind`, `EscapeError`                                                                                                                                                                                                                         | doc.rust-lang.org/proc_macro/index.html                           |
| F18 | `TokenStream` is roughly `Vec<TokenTree>` and is cheap to clone; every token carries a `Span`, which is opaque, cannot be modified, but can be manufactured and re-associated                                                                                                                                                                                                                                                                                                                                                                                    | reference/procedural-macros.html                                  |
| F19 | **syn 3.0.10** (2026-11-09). edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`. Default features `derive`, `parsing`, `printing`, `clone-impls`, `proc-macro`; optional `full`, `extra-traits`, `fold`, `visit`, `visit-mut`, `test`. Depends on proc-macro2 ^1.0.91 and optional quote ^1.0.35                                                                                                                                                                                                                                                         | docs.rs/crate/syn/latest and its published Cargo.toml             |
| F20 | syn's canonical derive shape: `parse_macro_input!(input as DeriveInput)` then `quote!` then `TokenStream::from`. Parsing is built on parser functions `fn(ParseStream) -> Result<T>`; every node is individually parsable. syn operates on proc-macro2 types so it runs outside a proc macro (unit tests, build.rs)                                                                                                                                                                                                                                              | docs.rs/crate/syn/latest                                          |
| F21 | syn 3.0.0 (2026-07-18) breaking changes vs syn 2: `Type::BareFn` → `Type::FnPtr`; `Arm.guard` → `Pat::Guard`; `Signature.unsafety` → 3-way `Safety`; `Receiver` fields split into `ReceiverKind`; `Punctuated::pop` returns `Option<T>` (old behaviour is `pop_pair`); `LitInt`/`LitFloat` lose `From<proc_macro2::Literal>`; `StrStyle` deleted; ten new non-exhaustive `*Modifiers` structs with `require_empty()`; `Speculative`/`AnyDelimiter` sealed                                                                                                        | github.com/dtolnay/syn/releases/tag/3.0.0                         |
| F22 | **quote 1.0.47** (2026-07-19). edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`. Default feature `proc-macro`. Interpolation `#var` for any `ToTokens`; repetition `#(...)*` / `#(...),*` over `Vec`, slice, `BTreeSet` or any `Iterator`; `#(#var ,)*` keeps a trailing separator, `#(#var),*` does not; `format_ident!` builds identifiers; `quote_spanned!` overrides spans; tokens originating in `quote!` use `Span::call_site()`; `<#ty>::new()` is the safe method-call form; `From` conversions both directions with `proc_macro::TokenStream` | docs.rs/crate/quote/latest and its published Cargo.toml           |
| F23 | **proc-macro2 1.0.107** (2026-07-19). edition 2021, `rust-version = "1.71"`, `MIT OR Apache-2.0`. Features: default `proc-macro`, plus `nightly` and `span-locations`. Its two stated purposes: bring proc-macro-like functionality to non-macro contexts, and **make procedural macros unit testable** — nothing using `proc_macro` can run from a unit test. `procmacro2_semver_exempt` is outside semver and excluded                                                                                                                                         | docs.rs/crate/proc-macro2/latest and its published Cargo.toml     |
| F24 | `build.rs` at the package root is compiled and run just before the package builds; `package.build` can rename or disable it. Instructions are stdout lines prefixed `cargo::` (MSRV 1.77; the single-colon `cargo:` form is the older spelling). All other lines ignored. Output hidden unless `-vv`                                                                                                                                                                                                                                                             | cargo/reference/build-scripts.html                                |
| F25 | Verified instruction names: `rerun-if-changed`, `rerun-if-env-changed`, `rustc-cfg`, `rustc-check-cfg` (MSRV 1.80), `rustc-env`, `rustc-flags`, `rustc-link-lib`, `rustc-link-search`, the `rustc-link-arg*` family, `error` (MSRV 1.84), `warning`, `metadata`                                                                                                                                                                                                                                                                                                  | cargo/reference/build-scripts.html                                |
| F26 | `OUT_DIR` is the only directory a build script may write to, and **Cargo does not clean it between builds** — never assume it is empty. The script's current directory is its package root                                                                                                                                                                                                                                                                                                                                                                       | cargo/reference/build-scripts.html                                |
| F27 | **In a build script, `cfg!` and `#[cfg]` describe the HOST, not the target.** Read `CARGO_CFG_*` environment variables instead                                                                                                                                                                                                                                                                                                                                                                                                                                   | cargo/reference/build-scripts.html                                |
| F28 | `cargo::rustc-env=VAR=VALUE` is read by `env!` in the compiled crate. `cargo::rustc-cfg=KEY[="VALUE"]` enables a `cfg` and does **not** affect Cargo feature or dependency resolution; custom cfgs must be declared with `cargo::rustc-check-cfg` or the `unexpected_cfgs` lint fires                                                                                                                                                                                                                                                                            | cargo/reference/build-scripts.html                                |
| F29 | Default change detection re-runs the script if any package file changes; emitting any `rerun-if` narrows it. `rerun-if-changed` uses mtime and scans directories recursively. Since 1.46, `env!`/`option_env!` in source trigger rebuilds automatically, so `rerun-if-env-changed` is unnecessary for those                                                                                                                                                                                                                                                      | cargo/reference/build-scripts.html                                |
| F30 | `build-dependencies` is separate: a build script cannot see `[dependencies]` or `[dev-dependencies]`                                                                                                                                                                                                                                                                                                                                                                                                                                                             | cargo/reference/build-scripts.html                                |
| F31 | Configuration predicates: an option (name or `key = "string"`), `all()` (true when empty), `any()` (false when empty), `not()`, and the literals `true`/`false`. Options cannot be set from inside the crate's own source                                                                                                                                                                                                                                                                                                                                        | reference/conditional-compilation.html                            |
| F32 | Compiler-set options include `target_arch`, `target_feature`, `target_os`, `target_family`, `unix`, `windows`, `target_env`, `target_abi`, `target_endian`, `target_pointer_width`, `target_vendor`, `target_has_atomic`, `test`, `debug_assertions`, `proc_macro`, `panic`. `feature` is a Cargo convention, not a compiler-set key                                                                                                                                                                                                                             | reference/conditional-compilation.html                            |
| F33 | `#[cfg]` removes the form when any predicate is false; `cfg_attr(pred, attrs...)` expands to the listed attributes when true, may nest, and may not carry `crate_type` or `crate_name`. `cfg!` evaluates to a `true`/`false` literal                                                                                                                                                                                                                                                                                                                             | reference/conditional-compilation.html                            |
| F34 | **`cfg_select!` is stable since 1.95.0**: expands the first arm whose predicate is true, strips surrounding braces from the payload, `_` is an always-true wildcard, and it is a compile error if no arm matches. Usable in item and expression position                                                                                                                                                                                                                                                                                                         | std/macro.cfg_select.html; reference/conditional-compilation.html |
| F35 | `compile_error!` fails compilation with its message; the compiler-level counterpart of `panic!`, intended for better diagnostics in macros and `cfg` fallbacks                                                                                                                                                                                                                                                                                                                                                                                                   | std/macro.compile_error.html                                      |
| F36 | `stringify!` yields `&'static str` of its tokens with no syntax restriction, and **the expanded rendering may change in future — do not rely on it**. `concat!` concatenates literals left to right, stringifying integer and float literals                                                                                                                                                                                                                                                                                                                     | std/macro.stringify.html; std/macro.concat.html                   |
| F37 | `env!` yields `&'static str` and **errors at compile time** if the variable is absent or not valid Unicode; `option_env!` yields `Option<&'static str>` and only errors on invalid Unicode. `env!` takes an optional custom message                                                                                                                                                                                                                                                                                                                              | std/macro.env.html; std/macro.option_env.html                     |
| F38 | `include_str!` yields `&'static str`, path relative to the current file, interpreted platform-specifically at compile time. `include!` parses a file as an expression or item by context, is **unhygienic**, and is intended for doc inclusion and `build.rs` artifacts — not for multi-file projects, which use modules                                                                                                                                                                                                                                         | std/macro.include_str.html; std/macro.include.html                |
| F39 | **`trace_macros!` is nightly-only** (`trace_macros`, issue 29598)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | std/macro.trace_macros.html                                       |
| F40 | Const contexts: array type length, array repeat length, initializers of constants/statics/enum discriminants, a const generic argument, and a const block. Array-length, repeat-length and const-generic-argument expressions must be either a single const generic parameter or reference no generic parameters at all                                                                                                                                                                                                                                          | reference/const_eval.html                                         |
| F41 | In a const context expressions are **always** evaluated at compile time; outside one, constant expressions **may** be but are not guaranteed to be. Out-of-bounds indexing and overflow are **compile errors** in const contexts, warnings elsewhere                                                                                                                                                                                                                                                                                                             | reference/const_eval.html                                         |
| F42 | Constant expressions include blocks with `let`, mutable bindings, assignment and compound assignment; `loop` and `while`; `if` and `match`; array/slice indexing with a `usize` index; non-capturing closures; calls of const functions and methods; casts except pointer-to-address and fn-pointer-to-address. No `Drop::drop` may run                                                                                                                                                                                                                          | reference/const_eval.html                                         |
| F43 | A const function's body may only use constant expressions; it may not be `async`; its parameter and return types are restricted to const-compatible ones. Called outside a const context it behaves exactly as if not `const`. Interpretation happens in the **target** environment, not the host                                                                                                                                                                                                                                                                | reference/const_eval.html                                         |
| F44 | `#[track_caller]` applies to any "Rust"-ABI function except `main`; on a trait declaration it applies to all impls (and to overrides of an attributed default); an `extern`-block mismatch is UB. The observed `Location` is a **hint**: the implementation walks up to the nearest unattributed frame, and coercing to a function pointer (including a trait object) creates a shim that loses the real caller                                                                                                                                                  | reference/attributes/codegen.html                                 |
| F45 | Inline `const {}` expressions stabilized **1.79.0**; `panic::Location::caller`/`file`/`line`/`column` const-stable in 1.79.0; `#[collapse_debuginfo]` and `-C collapse-macro-debuginfo` stable 1.79.0                                                                                                                                                                                                                                                                                                                                                            | releases.rs/docs/1.79.0/                                          |
| F46 | **Floating-point arithmetic in `const fn` stabilized 1.82.0**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | releases.rs/docs/1.82.0/                                          |
| F47 | 1.83.0: `&mut`, `*mut`, `&Cell`, `*const Cell` in const; references to statics in `const` initializers; `expr_2021` in all editions. Const-stable APIs include `Option::take`/`unwrap`/`expect`/`replace`, `mem::replace`, `<[_]>::split_at_mut`, `{float}::is_nan`/`classify`/`to_bits`                                                                                                                                                                                                                                                                         | releases.rs/docs/1.83.0/                                          |
| F48 | Rspress `DirSideMeta` = `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional `icon`, `tag`, `overviewHeaders`, `context`); item types `file`, `dir`, `divider`, `section-header`, `dir-section-header`, `custom-link`, or a bare string                                                                                                                                                                                                                                                                                                               | rspress.rs/guide/basic/auto-nav-sidebar                           |
| F49 | The Book's macro material is **ch20-05-macros.html**. Its derive example pins `syn = "2.0"`, which is stale against the verified syn 3                                                                                                                                                                                                                                                                                                                                                                                                                           | doc.rust-lang.org/book/ch20-05-macros.html                        |

## 5. URL corrections (carry these)

1. The Book's macros chapter is `book/ch20-05-macros.html`. Both `ch19-05-macros.html` and
   `ch20-00-macros.html` 404.
2. `track_caller` is documented on `reference/attributes/codegen.html`, not on a page of
   its own.
3. The `proc_macro` crate docs live at `doc.rust-lang.org/proc_macro/`, not under `std/`.
4. Carried from earlier Parts and still true: the Reference trait-object page is
   `types/trait-object.html` (singular); the 1.100.0 blog post 404s in both forms, so that
   changelog is read at `releases.rs/docs/1.100.0/`; `std/macro.pin.html` 404s (the macro is
   at `std/pin/macro.pin.html`); `ready!` is `std::task::ready!`; the Async Book why-async
   page is `02_why_async.html`; the nightly unstable book has no `async-gen` page.

## 6. Decisions

### S12-D1 — crate policy (FLAGGED for author confirmation)

**Continue snippet-based.** No `exercise/` or `solution/` folders anywhere in Part 12.
This is the hardest instance yet, because a procedural macro must live in its own
`proc-macro = true` crate and cannot be used from that crate (F11), so a consumer crate is
mandatory. Resolution: 12.02.01 and 12.02.02 each print a **complete two-crate workspace
inline**, with a file tree and a path label on every block, exactly as the capstones did.

| Page     | Workspace  | Members                                                    | Shape                            |
| -------- | ---------- | ---------------------------------------------------------- | -------------------------------- |
| 12.02.01 | m-describe | m-describe-macros (proc-macro lib), m-describe-app (bin)   | derive macro                     |
| 12.02.02 | m-tools    | m-tools-macros (proc-macro lib), m-tools-app (bin + tests) | attribute + function-like macros |

12.01.01, 12.01.02 and 12.04.01 stay single-file (`src/main.rs`). 12.03.01 is inherently
multi-file — one package printing `Cargo.toml`, `build.rs`, `data/fixture.log` and
`src/main.rs` inline with a tree.

**Exactly one binary target per workspace**, so plain `cargo run` from the root is
unambiguous. `--bin`, `-p` and `cargo add` are never steps.

File trees printed at writing time:

- 12.02.01: root `Cargo.toml` (virtual) + `rust-toolchain.toml`, `m-describe-macros/Cargo.toml`
  - `src/lib.rs`, `m-describe-app/Cargo.toml` + `src/main.rs`.
- 12.02.02: the same shape plus `m-tools-app/tests/macros.rs`.
- 12.03.01: `b-demo/Cargo.toml`, `b-demo/build.rs`, `b-demo/data/fixture.log`,
  `b-demo/src/main.rs`.

### S12-D2 — concept lifts and discharges

| Concept                                                                                                                                            | Opens at | Discharges                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| `macro_rules!` matchers, fragment specifiers, repetition, expansion, scoping, `#[macro_export]`                                                    | 12.01.01 | `Macro` (01.03.01 → Part 12), `vec!` (06.01.01 → Part 12), `format_args!` (02.06.01 → Part 12)                   |
| Mixed-site hygiene, `$crate`, textual vs path scope, debugging expansions, `compile_error!`                                                        | 12.01.02 | the hygiene half of the `Macro` pointer                                                                          |
| Proc-macro crates, `proc_macro::TokenStream`, `syn`, `quote`, derive authoring                                                                     | 12.02.01 | **proc-macro authoring, closed since Part 11, finally opens**                                                    |
| Attribute macros, function-like macros, helper unit tests, consumer-side tests                                                                     | 12.02.02 | `Attribute` (02.04.01 → Part 12), second half                                                                    |
| `build.rs`, `cargo::` instructions, `OUT_DIR`, `env!`/`option_env!`/`include!`, `cfg`/`cfg_attr`/`cfg!`/`cfg_select!`, features, `#[track_caller]` | 12.03.01 | `#[track_caller]` (05.08.01 → 12.03.01)                                                                          |
| `const fn`, `const` items vs `static`, `const` blocks, const generics, const contexts, evaluation limits                                           | 12.04.01 | `const fn` (02.04.01 → 12.04), `Const generic parameter` (07.01.01 → 12.04.01), `Constant evaluation` (02.04.01) |

Macros are not introduced cold: `println!`, `vec!`, `matches!`, `assert_eq!`, `dbg!`,
`todo!`, `format!` have been in use since Parts 01–06. 12.01.01 opens by naming that debt
and paying it, in the "here is when that was acceptable" framing (S5-D6), never "those
pages were wrong".

`Attribute` is discharged across two pages: 12.01.01 covers attributes as the syntax that
selects a macro (`#[macro_export]`, `#[derive(...)]`), 12.02.02 covers authoring one.

### S12-D3 — command allowance (FLAGGED for author confirmation)

**`cargo test` is the single reminder on 12.02.02 only.** Macro testing is that page's
stated scope: helper unit tests inside the proc-macro crate plus generated-code tests in
the consumer. Every other page gets exactly one plain `cargo run`, with no "also run
with…" clause (D10-04).

12.01.02 is a debugging page but needs no harness: it teaches hand-traced expansions,
`stringify!`, `compile_error!` and reading macro diagnostics. It therefore keeps
`cargo run`. If the author prefers `cargo test` there too, say so and this record changes.

`cargo expand`, `cargo rustc -- -Zunpretty=expanded`, `RUSTFLAGS`, `OUT_DIR` inspection and
`-vv` appear **only in reference tables**, never as steps.

### S12-D4 — expansion accuracy

Macro expansion is deterministic, but it cannot be observed here: `cargo expand` is a
third-party subcommand and is not installed, and `-Zunpretty=expanded` is nightly-only.
**Every expansion shown is a hand-derived trace**, presented as a numbered step table
(match → capture → transcribe → re-parse) and labelled as hand-derived, never as tool
output. No fabricated `cargo expand` transcript anywhere. `trace_macros!` and `log_syntax!`
are nightly-only (F39): named once in a `:::warning` at 12.01.02, never written.
`stringify!` output is explicitly not a stability promise (F36) — the page says so where it
is used.

### S12-D5 — ecosystem policy

| Crate            | Version      | MSRV | Licence           | Use                                                         |
| ---------------- | ------------ | ---- | ----------------- | ----------------------------------------------------------- |
| syn              | 3.0.10       | 1.71 | MIT OR Apache-2.0 | used at 12.02.01 and 12.02.02                               |
| quote            | 1.0.47       | 1.71 | MIT OR Apache-2.0 | used at 12.02.01 and 12.02.02                               |
| proc-macro2      | 1.0.107      | 1.71 | MIT OR Apache-2.0 | named at 12.02.01; used in one helper unit test at 12.02.02 |
| trybuild         | not asserted | —    | —                 | named as the compile-fail door; depth belongs to 14.02.01   |
| cargo-expand     | not asserted | —    | —                 | named as a tool, never a step                               |
| prettyplease     | not asserted | —    | —                 | named at 12.03.01 as the formatting door for generated code |
| paste, macrotest | —            | —    | —                 | excluded                                                    |

Manifest forms (caret requirements on verified majors, only the features each page uses):

- 12.02.01 macro crate: `syn = "3"`, `quote = "1"` — the defaults already carry `derive`,
  `parsing`, `printing`, `clone-impls`, `proc-macro` (F19).
- 12.02.02 macro crate: `syn = { version = "3", features = ["full"] }`, `quote = "1"`,
  `proc-macro2 = "1"` — `full` is required to parse `ItemFn` (F19).
- Reused unchanged from earlier Parts where touched: thiserror, anyhow, serde, serde_json,
  tracing, clap, rayon, tokio. No new ecosystem crate is introduced beyond the three above.

**syn 3, not syn 2.** The Book's example pins `syn = "2.0"` (F49); the verified current
major is 3. The pages assert syn 3 and never cite the Book's pin. Only the surface that is
stable across the 2→3 boundary is used: `DeriveInput`, `Data`, `DataStruct`, `Fields`,
`FieldsNamed`, `Field`, `Ident`, `Type`, `ItemFn`, `parse_macro_input!`, `syn::Error`,
`Punctuated`, `Token!`. The 3.0 breaking list (F21) is recorded so a later page does not
reach for `Type::BareFn`, `Arm.guard`, `Signature.unsafety` or the old `Punctuated::pop`.
Exact field names remain V12 spot-checks because nothing compiles.

### S12-D6 — proc-macro crate mechanics

Entry points are `pub fn(TokenStream) -> TokenStream` at the crate root, "Rust" ABI, no
other qualifiers (F12). A proc-macro crate cannot use its own macros (F11), so the testing
story is two-layered:

1. **Inside the macro crate:** unit-test pure helper functions that take and return
   `proc_macro2::TokenStream` or `syn` types. This is exactly why proc-macro2 exists (F23).
2. **Inside the consumer crate:** test the generated code's behaviour — integration tests
   under `m-tools-app/tests/`.

Error reporting has two doors only: panic (caught and turned into a compiler error) or an
emitted `compile_error!` (F13). House form: `syn::Error::new(span, message)` collected and
returned via `to_compile_error()`, so the diagnostic points at the user's tokens;
`parse_macro_input!` for the parse step. `proc_macro::Diagnostic` is experimental (F17) and
excluded. **No proc macro in this book may loop endlessly** — the Reference says the
compiler will hang (F13), which is the Part-12 face of the no-hang rule.

### S12-D7 — derive depth

One derive: `#[derive(Describe)]` over **named-field structs only**, generating an
**inherent impl** with `pub fn describe() -> String` listing the type name and each field's
name and type as strings.

Why an inherent impl rather than a trait impl: a shared trait would have to live in a
normal library crate, because the proc-macro crate is built as a compiler plugin and its
ordinary items are not what consumers link. That would make this a three-crate example.
Two crates plus an inherent impl keeps the page honest and self-contained. The trait-impl
shape is **named** in engineering notes together with the rule that makes it work —
proc macros are unhygienic (F14), so the generated path must be absolute, and `$crate` has
no proc-macro equivalent.

Generics, enums, unions and helper attributes are named as the next complexity step, not
built. The helper-attribute declaration syntax is shown once in a fenced block (F16) with
the note that using it requires parsing the item's attributes. `#[derive(Debug)]` is
discussed conceptually — what shape of impl it must produce — never by fabricating its
expansion.

### S12-D8 — attribute and function-like depth

- **Attribute macro `#[announce]`** on a function: parses `ItemFn`, keeps the signature,
  wraps the body so it prints `enter <name>`, runs the original body, prints
  `leave <name>`, and returns the body's value. Deterministic, no timing.
  `#[tracing::instrument]` is named as the real-world example the reader already uses
  (09.03.01, 09.09.01) — named, not copied, not reimplemented.
- **Function-like macro `readings!`** parsing a comma-separated list of expressions with a
  custom `syn` parser and emitting a `Vec<f64>`. This is the **same call site and the same
  output** as the `macro_rules!` `readings!` of 12.01.01 — an upgrade shown as a mapping
  table plus a standalone demo, never a replacement.
- A comparison table: when `macro_rules!` is enough, when a proc macro is worth a crate.
- No SQL DSL, no route macro, no framework reimplementation.

### S12-D9 — build scripts and cfg

`b-demo` prints one package with a real `build.rs` that:

1. reads `data/fixture.log` (printed inline, the carried nine-line P4/C1/C2 fixture);
2. emits `cargo::rerun-if-changed=data/fixture.log`;
3. emits `cargo::rustc-env=FIXTURE_LINES=9`, read in `src/main.rs` with `env!`;
4. emits `cargo::rustc-check-cfg=cfg(has_fixture)` and `cargo::rustc-cfg=has_fixture`;
5. writes one small generated table into `OUT_DIR`, consumed with `include!` via
   `concat!(env!("OUT_DIR"), "/fixture_table.rs")`.

Every instruction name is verified (F25). Also taught: `cfg!` vs `#[cfg]` vs `cfg_select!`
(F33, F34), `cfg_attr`, `all`/`any`/`not`, `feature = "..."` as a Cargo convention (F32),
the `unexpected_cfgs` lint and check-cfg (F28), `build-dependencies` separation (F30),
`option_env!` for optional metadata, `include_str!` for text, and the host-vs-target trap
(F27) as a `:::warning`. `cfg_select!` is included because it is stable in the pin (1.95.0)
and is the honest modern answer to a chain of `cfg!` branches.

Generated code is written as plain, hand-formatted text; `prettyplease` is named as the
formatting door for larger generators, not added as a dependency.

### S12-D10 — `#[track_caller]` placement (FLAGGED for author confirmation)

**Discharge at 12.03.01**, in a clearly-labelled attributes-and-diagnostics section,
keeping the glossary pointer `05.08.01 (full: 12.03.01)` intact. No page scope, ID, title
or order changes. The thematic link is real: both this attribute and `build.rs`/`cfg` are
about _where a diagnostic or a value comes from_, and 12.03.01 already owns the
attribute-and-compiler-interface material.

Content, all verified (F44): what the attribute changes, the walk to the nearest
unattributed frame, `Location::caller()` as the observation door, that the result is a
**hint** and not a guarantee, that it is lost across function-pointer and trait-object
coercion, that it cannot go on `main`, and the trait/`extern` rules. This is the mechanism
behind 05.08.01's observation that `unwrap` points at your line.

Alternative if the author prefers: move the discharge to 12.02.02 and record the pointer
change in `planning/BASELINE-v1.0.md`. Not done unless asked.

### S12-D11 — const depth

Taught as ordinary stable Rust: `const fn` arithmetic **including floats** (F46), loops and
mutable locals in const bodies (F42), `const` items vs `static`, `const {}` blocks (F45),
const panics, the full const-context list (F40), and the rule that overflow and
out-of-bounds are compile errors in a const context (F41). Const generics beyond array
lengths: a `FixedReadings<const N: usize>` holding `[f64; N]` with `const fn new` and
`const fn sum`. The outer-generic-parameter restriction on array lengths and const generic
arguments (F40) is stated, because it is the rule readers hit first.

Evaluation limits: the interpreter's step/termination limits are an **implementation
detail**; the page says a limit exists and that its value is not promised, and never
asserts a number. `const fn` called at runtime behaves like an ordinary function (F43) —
stated explicitly, because it is the most common misconception.

One labelled `:::warning` names the unstable doors and never writes them:
`const_trait_impl`, `adt_const_params`, `generic_const_exprs`. `const_mut_refs` is **stable
since 1.83** (F47) and is therefore taught, not warned about.

### S12-D12 — visuals

Two planned, both **Mermaid flowcharts**, no asset requests, no image files.

| Page     | Visual                                                                                                | Form              |
| -------- | ----------------------------------------------------------------------------------------------------- | ----------------- |
| 12.01.01 | Expansion steps: invocation tokens → matcher → captures → transcriber → re-parsed Rust                | Mermaid flowchart |
| 12.02.01 | Token pipeline: source → `proc_macro::TokenStream` → `syn` tree → `quote!` → `TokenStream` → compiler | Mermaid flowchart |

12.01.02 teaches hygiene with a **definition-site / call-site table**, not an animation —
clearer and cheaper. `Vis = 0` pages prefer tables. Mermaid rules: no `%%{init}%%`, no
`<br/>`, plain quoted labels, no `<`, `>` or `&` inside labels, flowchart only.

### S12-D13 — determinism and output

Part 12's analogue of S10-D4 → S11-D4.

1. Macro expansion is deterministic; every expansion is a hand-derived trace, labelled.
2. **Never assert an `OUT_DIR` path, a build timestamp, a host triple, or an absolute
   filesystem path.** Assert generated _content_.
3. `env!` values our own build script sets are contracts; anything the host supplies
   (`PATH`, `HOSTNAME`, `CARGO_PKG_*` beyond the name we chose) is an observation.
4. No timing number is ever asserted — which is why the attribute macro is `#[announce]`,
   not a timing macro.
5. No runnable program may hang, and **no proc macro may loop endlessly** (F13).
6. `stringify!` rendering is explicitly flagged as not promised (F36); where a page needs
   an exact string, it builds it with `concat!` or a literal instead.

### S12-D14 — writing-time verification

Re-verify before each page: current stable; the Reference's `macros-by-example.html`,
`macro-ambiguity.html`, `procedural-macros.html`, `attributes.html`,
`attributes/codegen.html`, `conditional-compilation.html`, `const_eval.html`,
`items/constant-items.html`, `items/generics.html`; the std built-in macro pages;
`proc_macro` item pages; `syn`/`quote`/`proc-macro2` item pages for every method used; the
Cargo Book's build-scripts and features pages; every doc URL cited. §4 is the verified
baseline; anything outside it is a V12 spot-check. If browsing is unavailable, say so in
the review note and assert no verbatim signature that could not be re-verified.

### S12-D15 — error-string and diagnostic policy

Never invent an error code; describe the rule in prose. Macro diagnostics are shown
trimmed, paraphrased and flagged; wording is not a stability promise. `compile_error!`
messages are **our strings** and become part of the error-string registry. New strings are
registered per page in the review note. Macro errors are noisy: show the one line that
names the rule, not the whole cascade, and say it is trimmed.

### S12-D16 — running-example upgrades

Upgrade, never replace (S5-D8): mapping table + method-level before/after + standalone
demo. Every P3/P4/P5/C1/C2/C3 contract preserved byte-for-byte.

| Page     | Upgrade                                                                                     | Preserved                                                                       |
| -------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 12.01.01 | `readings!` builds the canonical datum; `assert_total!` checks a sum                        | `[7.0, 21.5, -3.0]`, sum `25.5`, mean `8.5`                                     |
| 12.01.02 | the same macros made hygienic and exportable; a definition-site/call-site table             | identical output before and after                                               |
| 12.02.01 | `Describe` derive over the carried `Reading` / `Summary` shapes                             | field names and order; no printed message changes                               |
| 12.02.02 | `readings!` reimplemented as a function-like proc macro; `#[announce]` over a core function | same call site, same `Vec<f64>`, same sum                                       |
| 12.03.01 | build script generates the fixture's line count and a generated line table                  | nine lines; blank line 7 skipped; line 8 the only failure; 7 entries, 1 failure |
| 12.04.01 | `const fn` computes the readings sum at compile time; a const-generic fixed buffer          | `25.5` at compile time equals `25.5` at runtime                                 |

`readings!` design (12.01.01): the matcher captures a comma-separated expression list with
an optional trailing comma; the transcriber builds an array literal and converts it, so the
capacity is derived from the array's length rather than counted by an unstable
metavariable expression. This is deliberately **not** the Book's simplified push-based
`vec!`; std's `vec!` shape is described in prose and cited, not adapted.

**Reconciliation flag** (extends D7-05 / D8-06 / D9-03 / D10-08 / D11-14): `Reading` and
`Summary` are carried names whose full definitions are not in the state file. Each page
defines its stand-ins self-contained from documented behaviour and flags them for
reconciliation against the author's repo. The fixture's timestamps stay teaching values.

### S12-D17 — tier and page shape

Tiers exactly per `page_index.md`: Intermediate for 12.01.01, 12.01.02, 12.03.01; Advanced
for 12.02.01, 12.02.02, 12.04.01. **10–12 numbered H2 sections** per lesson — D10-05's
13–14 drift is not repeated. Exercise counts 7 / 6 / 7 / 6 / 8 / 8, rising difficulty,
numeric labels only, one `:::details Solution` per exercise, closing GFM task list.
S11-D19 and S11-D20 in force: lesson blocks carry a path plus an example name; exercise
blocks carry the path only.

### S12-D18 — what stays closed

**Proc-macro crates are safe Rust.** Nothing in Part 12 needs `unsafe`, and none is
written.

| Closed                                                                                      | Owner    |
| ------------------------------------------------------------------------------------------- | -------- |
| `unsafe`, raw pointers, `MaybeUninit`, `NonNull`, `ManuallyDrop`, `unsafe impl Send`/`Sync` | Part 13  |
| Custom allocators                                                                           | 13.07.01 |
| `no_std`, `core`/`alloc` split                                                              | 13.09.01 |
| Full memory-ordering model, spinlocks, lock-free structures                                 | 13.08.01 |
| Advanced testing: property-based, fuzzing, Miri, loom, compile-fail suites at depth         | 14.02.01 |
| Compiler pipeline in depth: HIR/MIR/LLVM, expansion's place in it                           | 14.03.01 |
| Performance engineering at depth, including expansion cost                                  | 14.01.01 |
| Security at depth, including proc-macro and build-script supply-chain risk                  | 14.05.01 |
| Release engineering at depth                                                                | 14.06.01 |

Unstable and excluded, named at most in a labelled `:::warning`: `decl_macro`,
`macro_metavar_expr` (so no `${count(...)}`), `const_trait_impl`, `adt_const_params`,
`generic_const_exprs`, `proc_macro_value`, `doc_cfg`, `trace_macros`, `log_syntax`,
`proc_macro::Diagnostic`, `proc_macro::quote!`, `proc_macro::tracked`,
`procmacro2_semver_exempt`. Plus the carried FCP list: `mpmc_channel`, `Rng`/`SystemRng`,
`Vec::repeat{_in}`, `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`,
`core::io::{Error, ErrorKind, IoSlice, Result}`, `iter_advance_by`.
`once_cell_get_mut` status still unverified; stays excluded.

**Not a gate:** function-like procedural macros in expression position are stable (F15).
No `proc_macro_hygiene` feature is needed or mentioned.

## 7. Page plans

### 12.01.01 — macro_rules! Basics (Intermediate, 7 exercises, 1 Mermaid)

Sections: why a function cannot do this → mental model (tokens, not values) → anatomy of a
rule → fragment specifiers → repetition → expansion, step by step (Mermaid) → scoping and
export → the `readings!` and `assert_total!` upgrades → engineering notes → common
misconceptions → summary + self-check → further reading.

Exercise categories: comprehension (macro vs function) · syntax (write a two-arm macro) ·
code reading (a transcriber) · prediction (repetition counts and separators) · error
diagnosis (a follow-set violation and a "no rules expected this token" case) · refactoring
(hand-written repetition into a macro) · integrated (`readings!` + `assert_total!` over the
canonical datum).

### 12.01.02 — Hygiene and Debugging Macros (Intermediate, 6 exercises, tables only)

Sections: why hygiene exists → mixed-site hygiene, the two-column table → what leaks and
what does not → `$crate` and paths → visibility is a separate question → textual vs
path-based scope in practice → debugging: hand-traced expansion, `stringify!`,
`compile_error!` → making the Part's macros exportable → engineering notes → common
misconceptions → summary + self-check → further reading.

Exercise categories: comprehension (which site owns which symbol) · prediction (which
binding a macro body sees) · error diagnosis (a missing `$crate` path) · debugging (a macro
whose two invocations must not share a local) · refactoring (make a macro hygienic) ·
integrated (export a macro from a module and call it by path).

### 12.02.01 — Derive Macros (Advanced, 7 exercises, 1 Mermaid)

Sections: why a derive needs its own crate → the token pipeline (Mermaid) → the workspace,
file by file → parsing with `syn` → generating with `quote!` → spans and honest errors →
the `Describe` derive over the carried shapes → what a derive may not do → engineering
notes → common misconceptions → summary + self-check → further reading.

Exercise categories: comprehension (the three kinds and their input/output) · code reading
(a `DeriveInput` walk) · syntax (a minimal derive) · prediction (the generated impl) ·
error diagnosis (a parse failure and its span) · abstraction (extend the derive) ·
integrated (`Describe` over two shapes, whole-output assertion).

### 12.02.02 — Attribute and Function-like Macros (Advanced, 6 exercises, tables only)

Sections: attributes as a macro door → `#[announce]` end to end → keeping the signature →
function-like macros and custom grammars → `readings!` as a proc macro, mapped against
12.01.01 → testing: helper unit tests and consumer tests → when to reach for which kind →
engineering notes → common misconceptions → summary + self-check → further reading.
**The one `cargo test` page.**

Exercise categories: comprehension (attribute vs derive input) · syntax (an attribute
macro) · code reading (a custom parser) · prediction (wrap order and output) · debugging (a
failing helper unit test) · integrated (function-like `readings!` plus a consumer test).

### 12.03.01 — Build Scripts and cfg (Intermediate, 8 exercises, tables only)

Sections: what a build script is for → the lifecycle and the instruction channel →
`env!` and generated code → `cfg` predicates and the three forms → features as a Cargo
convention → check-cfg and the `unexpected_cfgs` lint → attributes and diagnostics:
`#[track_caller]` → the fixture upgrade → engineering notes → common misconceptions →
summary + self-check → further reading.

Exercise categories: comprehension (`cfg!` vs `#[cfg]` vs `cfg_select!`) · prediction (which
arm compiles) · syntax (a `rustc-env` instruction) · code reading (an `include!` of a
generated table) · error diagnosis (an unexpected cfg) · debugging (a script that never
re-runs) · refactoring (add `#[track_caller]` and move the reported location) · integrated
(the fixture constant plus the generated table).

### 12.04.01 — Compile-time Computation (Advanced, 8 exercises, tables only)

Sections: what compile-time evaluation buys → const contexts → `const fn` and what its body
may do → `const` items, `static` and `const` blocks → compile-time failure is a compile
error → const generics beyond array lengths → the readings sum at compile time → limits
and what is not promised → engineering notes → common misconceptions → summary +
self-check → further reading.

Exercise categories: comprehension (which positions are const contexts) · prediction
(const overflow vs runtime overflow) · syntax (a `const fn`) · code reading (a const block)
· error diagnosis (a non-const call in a const context) · abstraction (a const-generic fixed
buffer) · algorithmic (a `const fn` sum and mean) · integrated (a compile-time readings
table asserted against the runtime value).

## 8. Verification debt — V12 (all open)

Nothing is compiled. Everything below must be checked by running, or kept unasserted.

| ID     | Claim                                                                                                                                                                                                                                                                                              | Page          |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| V12-01 | Every hand-derived expansion trace; the `readings!` and `assert_total!` transcriptions; trailing-comma handling; the follow-set rejection wording                                                                                                                                                  | 12.01.01      |
| V12-02 | The mixed-site hygiene table's outcomes; the `$crate` path forms; the visibility rejection; `stringify!` renderings used as observations only                                                                                                                                                      | 12.01.02      |
| V12-03 | Exact `syn` field names used (`DeriveInput.ident`/`data`, `Data::Struct`, `Fields::Named`, `FieldsNamed.named`, `Field.ident`/`ty`); `parse_macro_input!` error path; `syn::Error::new`/`to_compile_error`; `quote!` interpolation of a `Vec` of `Ident`; the generated `describe()` output string | 12.02.01      |
| V12-04 | `ItemFn.sig.ident`/`block`/`inputs`/`output`; `Punctuated::parse_terminated`; `Token![,]`; `format_ident!`; the attribute macro's argument stream handling; the helper unit test compiling against proc-macro2; both crates' tests passing                                                         | 12.02.02      |
| V12-05 | Every `cargo::` instruction actually accepted; `OUT_DIR` write plus `concat!(env!("OUT_DIR"), ...)` plus `include!`; the check-cfg declaration silencing `unexpected_cfgs`; `env!` rebuild triggering; the `#[track_caller]` location walk and the fn-pointer shim loss                            | 12.03.01      |
| V12-06 | `const fn` float sum compiling and equalling the runtime value; the const-generic buffer; the const-context rejections; the outer-generic-parameter restriction; the evaluation-limit wording (never a number)                                                                                     | 12.04.01      |
| V12-07 | Every Part-12 doc URL not in the fetched set; `trybuild`/`prettyplease`/`cargo-expand` versions if ever asserted; `once_cell_get_mut` current status                                                                                                                                               | all           |
| V12-08 | The whole V11 table, still open, plus V4–V10 as carried                                                                                                                                                                                                                                            | earlier Parts |

Numeric spot-checks (hand-derived): `25.5` and `8.5` for the canonical datum; `51` for the
doubled sum; `37.5` after `push(12.0)`; `28.5` for the two-element subset; fixture 9 lines,
7 entries, 1 failure at line 8; `FIXTURE_LINES = 9`. `Debug` keeps the trailing `.0`;
`Display` omits it.

## 9. Glossary plan

`GLOSSARY.md` is extended per page with append-only single-line GFM rows inside a fenced
markdown block. **Merge status unchanged:** Part 11's 143 rows are still unmerged, with four
duplicate term names to reconcile (`Pinned receiver`, `join! (tokio)`, `select!` vs
`select! (tokio)`, `Ephemeral port`). Part 12 appends only genuinely new terms and does not
re-emit Part 11 rows.

Collisions to respect — reuse, never redefine: `Macro` (01.03.01), `Attribute` (02.04.01),
`vec!` (06.01.01), `format_args!` (02.06.01), `Derive` (07.04.01, the attribute) vs a derive
macro you author, `Span` (01.03.02 diagnostic) and `Span (tracing)` (09.03.01) vs
`proc_macro::Span`, `Feature (Cargo)` (05.07.01) and `Explicit feature` (09.06.01),
`const fn` and `Constant evaluation` (02.04.01), `Const generic parameter` (07.01.01),
`#[track_caller]` (05.08.01), `Item` (02.04.01), `Opaque type` (07.03.01).

New terms will be qualified: `Fragment specifier`, `Matcher`, `Transcriber`, `Metavariable`,
`Repetition`, `Follow set`, `Macro hygiene`, `Mixed-site hygiene`, `Definition site`,
`Call site`, `$crate`, `Textual scope`, `Path-based scope`, `Token stream`, `Token tree`,
`Proc-macro crate`, `Derive macro`, `Attribute macro`, `Function-like macro`,
`Helper attribute`, `Quasi-quoting`, `Interpolation`, `Call-site span`, `Build script`,
`OUT_DIR`, `rerun-if-changed`, `cfg predicate`, `Conditional compilation`,
`Const context`, `Const block`, `Const evaluation limit`. `Token` is new.

## 10. Manifests

`manifest/source_register.md` — **Part 12 adds no rows.** Decision: reference-only
throughout. The Reference, the Book's macro chapter, the `proc_macro` docs, the Cargo Book
and the syn/quote/proc-macro2 docs are cited as references; no text, example, exercise set
or diagram is adapted. All macros, workspaces, fixtures and exercises are original. The
`readings!` design deliberately differs from the Book's simplified `vec!`, which is
described in prose and cited.

Still outstanding from Part 11: **D11-15** — the Tokio row was emitted with a five-column
schema; the corrected seven-column row must be appended. Re-emitted in this response's
review note as a copyable block.

`manifest/asset_manifest.md` — **Part 12 adds no rows.** Both visuals are Mermaid. The eight
pending rows are unchanged: BUGS-001, MOVES-001, BORROW-001, VEC-001, RC-001, LIST-001,
THREAD-001, PIN-001. No image file is created or claimed.

## 11. Confirmations requested and new defects

Flagged for explicit author confirmation before 12.01.01 is written:

1. **S12-D1** — snippet-based continues; 12.02.01 and 12.02.02 print two-crate workspaces
   inline; the derive generates an inherent impl so two crates suffice.
2. **S12-D3** — `cargo test` on 12.02.02 only; 12.01.02 keeps `cargo run`.
3. **S12-D10** — `#[track_caller]` discharged at 12.03.01, pointer unchanged.

Also confirm the `ch-01-macro-rules` slug (§3) and the part folder name against the root
`_meta.json` (D5-06 / D11-05 class).

New defects, notes only:

| ID     | Where                            | Issue                                                 | Fix                                                    |
| ------ | -------------------------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| D12-01 | The Book ch20-05 vs verified syn | the Book pins `syn = "2.0"`; current major is 3       | pages assert syn 3 and never cite the Book's pin       |
| D12-02 | PROJECT-STATE-12 §14             | says Part 12 plans 44 exercises; the index sums to 42 | index wins: 42                                         |
| D12-03 | PROJECT-STATE-12 §3              | expected this session to be past 2026-12-24           | it is 2026-12-22; 1.101.0 unshipped, pin stays 1.100.1 |

Carried outright errors still to fix before those Parts ship: D8-05, D7-01, D7-02, D5-01,
D6-01, D11-06, D11-07, D11-08, D11-12, and the navigation fix D9-01.

## 12. Next action

`WRITE NEXT PAGE` → **12.01.01 macro_rules! Basics** — Intermediate, 7 exercises,
1 Mermaid visual, folder `12-01-01-macro-rules-basics`, one plain `cargo run` reminder,
single-file examples, `readings!` and `assert_total!` over the canonical datum. Emit only
that page's `_meta.json` and `ch-01-macro-rules/_meta.json`.
