# STRUCTURE: APPENDIX — skeleton and decisions (Appendix A)

Status date: 2026-12-24. Extends `PROJECT-STATE-APPENDIX.md` §15; resolves SA-D1 … SA-D16.
Read with: `writing_rules.md` (static contract) → `page_index.md` (IDs, titles, order —
never change) → `GLOSSARY.md` → `STYLE-ANCHOR.md` → `master-prompt.md`. Precedence as in
the state file; explicit author instruction in session overrides everything.

## 1. What Appendix A is

Optional background — "How Computers Run Rust" — **not a fifteenth Part**. It explains
the machine under the Rust the reader already knows. Every section anchors backward,
in plain prose (S6-D10), to a page in Parts 01–14 that exists. It never re-teaches Rust
and never introduces a Rust feature. Voice: "here is the machine under the Rust you
already know", not "here is how computers work".

**Part 15 is deferred by author decision.** Its 32 provisional pages do not exist. No
Appendix A page may link a `15.xx.xx` page, cite it as written, or assume it was read.
Specialization topics are named in prose only as "the specialization tracks, to be
written". The index's XPrereq "references all Parts" is read as **Parts 01–14**.

Progress: 123 written (Parts 01–14) + 5 appendix pages = **128 of 160**. The book is not
complete at 128. When Part 15 is eventually written, Appendix A gets a light revision
pass converting plain-text Part-15 mentions into links (future action, logged here).
No `page_index.md` change; deferral is writing order, not curriculum.

**Tier: every Appendix A page is Core**, exactly as the index says. Do not carry Part
14's Advanced default. Core voice means simpler prose, not shallower facts.

## 2. Toolchain verification (2026-12-24, live)

| Source                                     | Result                                                                      |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| blog.rust-lang.org/releases/               | newest announcement 1.100.1 (2026-11-27); 1.101.0 not announced             |
| releases.rs (snapshot 2026-12-23 09:49:33) | Stable 1.100.1; Beta 1.101.0 due 2026-12-24; Nightly 1.102.0 due 2027-02-04 |

**Pin stays 1.100.1 / edition 2024.** The releases.rs snapshot predates today, and today
is 1.101.0's due date: re-check both sources immediately before writing A.01.01. If
1.101.0 (or later) has shipped, run `UPDATE REFERENCES`, record the new pin in the state
file, and re-check the representation/layout/atomics surface plus the whole V11–V14
tables. If browsing goes absent (it did for 14.03.01), state the assumption in the
review note. Sandbox re-checked today: no `rustc`/`cargo`/`rustup`/`rustfmt`/clippy,
no `node`/`pnpm`; `cc` present but useless without Rust. **Nothing is compiled.**

## 3. Decision register

### SA-D1 — folder and slug scheme (FLAGGED for author confirmation)

Resolved to the house-consistent form recommended in the state file, not the index's
proposed `appendix-a/ch-aNN-slug` scheme: part `appendix-a-how-computers-run-rust`;
chapters `ch-01-data-representation`, `ch-02-memory-and-addresses`,
`ch-03-processes-threads-os`, `ch-04-compilation-and-linking`,
`ch-05-cpu-and-memory-behavior`; pages `a-01-01-data-representation`,
`a-02-01-memory-and-addresses`, `a-03-01-processes-threads-and-the-os-boundary`,
`a-04-01-compilation-and-linking`, `a-05-01-cpu-and-memory-behavior`.
Note: the A.03 page slug is the state file's own recommendation; it adds connective
words to the approved title "Processes, Threads, OS Boundary". The strict title-derived
alternative is `a-03-01-processes-threads-os-boundary`. Author picks; default is the
state-file form. Titles and IDs are untouched either way.

### SA-D2 — navbar activeMatch (FLAGGED — a real decision, not a formality)

`_nav.json`'s Book item uses `activeMatch: "^/part-"`. An `appendix-a-…` route does not
match, so the Book tab will not stay highlighted on appendix pages. Options:

1. Accept the unhighlighted tab — purely cosmetic; the sidebar (root `_meta.json`)
   works regardless. This is the default if no approval is given.
2. Author-approved one-time change of `activeMatch` to `"^/(part-|appendix-)"`.
   Recommended: one string, no link change, keeps Book highlighted across the whole
   book. It is a deliberate deviation from "`_nav.json` is correct — do not touch",
   so it happens only on explicit author approval.
3. Name the folder to match `^/part-` — rejected: it would masquerade the appendix as
   a numbered Part and break the approved label semantics.
   `_nav.json` is NOT modified in this emission. Awaiting the author's choice.

### SA-D3 — tier and exercise counts (FLAGGED for author confirmation)

Core tier, **4 exercises per page, 20 total** — the index rows fix 4; the 8–15
core-chapter target does not apply to the appendix. Four-rung ladder per page:
comprehension (★) → calculation/prediction (★★) → code reading or diagnosis (★★★) →
integrated/open-ended (★★★★). Six self-check questions per lesson, per the house shape.

### SA-D4 — crate policy

Snippet-based continues. All five pages **single-file, std-only**; no crates, no
`exercise/` or `solution/` folders, no multi-file topics. Each page carries one to
three small complete programs plus tables and hand-derived traces. Every program
self-contained; no cross-page project memory.

### SA-D5 — command allowance

One plain `cargo run` reminder per page, near the top. **No `cargo test` page in
Appendix A.** `objdump`, `nm`, `readelf`, `RUSTFLAGS`, `--emit`, `cargo rustc`,
`rustc --print`, `-Zunpretty` appear only in reference tables, never as steps.

### SA-D6 — measurement and address rules (absolute)

S14-D4 + S13-D17 carry with full force: no timing number ever asserted; no benchmark
result, cache-miss count, instruction count or allocation count presented as a
contract; every measurement a labelled observation about one machine on one run, or a
relationship. Cache-line size, page size, core count and stack size are
target-dependent and **never hardcoded**. **No address is ever asserted**; A.02 may
print one as a labelled observation only. No runnable program may exhibit UB or hang;
unsound code appears only as a labelled non-compiling or do-not-run fragment naming
the rule; every loop bounded. **A.01 exception:** two's-complement ranges, IEEE-754
field widths, primitive widths from the Reference's table, and UTF-8 encodings are
fixed by the standards and the types — standard-guaranteed numbers, not observations.
The page must say which is which. Newly verified caveat for A.02: `align_of` returns
the ABI-required _minimum_ alignment, may be smaller than the preferred alignment, and
the std docs explicitly warn `align_of::<i32>() == 4` does not hold on all platforms —
alignment values of primitives are observations unless a `repr` guarantees them.

### SA-D7 — A.01.01 Data Representation (scope)

Binary and hexadecimal literals; bit patterns; two's complement and the width/range
tables; IEEE-754 binary32/binary64 field layout (sign, exponent, significand) and why
dyadic rationals are exact; UTF-8's one-to-four-byte encoding, with the `"héllo"`
datum's exact bytes `68 C3 A9 6C 6C 6F` (6 bytes, 5 scalar values, boundaries
0,1,3,4,5,6 — the state file owns this datum; the English-only rule targets stray
words, not this deliberate test string). Endianness named if it earns its place.
Anchors: the integers/overflow page, the floats/bool/char page, the slices page, the
strings page. Visual: bit-layout tables. Exact numbers standard-guaranteed; anything
target-dependent (usize width) labelled.

### SA-D8 — A.02.01 Memory and Addresses (scope)

What an address is; the address space as a map, not a number; alignment as a power of
two and size as a multiple of it (now Reference-verified, including the zero-size
case); stack frames and what a call pushes; the heap as an allocator-managed region.
Anchors: the ownership-rules page, the Box page, the memory-layout page, the Pin page.
Never assert an address, a frame size or a heap layout. Visual: one Mermaid
address-space flowchart.

### SA-D9 — A.03.01 Processes, Threads, OS Boundary (scope)

Process versus thread; the user/kernel boundary and what a syscall costs conceptually;
scheduling and preemption; what the OS provides that `std` assumes and `core` does
not. Anchors: the threads page, the why-async page, the files-and-I/O page, the
`no_std` page. No syscall transcript, no timing. Visual: one Mermaid OS-boundary
flowchart.

### SA-D10 — A.04.01 Compilation and Linking (scope)

Translation units and crates; object files and symbol tables; what the linker resolves
and what it does not check (names, not types); static versus dynamic linking; where
monomorphized code and LTO fit. Anchors: the toolchain page, the packages page, the
FFI page, the compiler-pipeline page. No fabricated `nm`/`objdump` transcript.
Visual: one Mermaid link-pipeline flowchart.

### SA-D11 — A.05.01 CPU and Memory Behavior (scope)

The cache hierarchy and line transfer; hits, misses and prefetch as concepts;
out-of-order execution and store buffers; why the memory model exists and why
`SeqCst` costs what it costs. Anchors: the performance-engineering page, the
atomics-II page, the atomics-I page. Every performance statement a relationship,
never a number. Visual: cache-hierarchy table.

### SA-D12 — visuals (FLAGGED for author confirmation)

Five planned visuals discharged as **three Mermaid flowcharts** (A.02 address space,
A.03 OS boundary, A.04 link pipeline) plus **two tables** (A.01 bit layouts, A.05 cache
hierarchy). **No new asset requests**; the eight pending rows stand. Mermaid rules
carry: no init directive, no line-break tags, plain quoted labels, no angle brackets
or ampersands inside labels, flowchart only.

### SA-D13 — backward-reference discipline

Appendix A anchors to Parts 01–14 in prose ("as the layout page showed"), never ID
litter; links only where genuinely useful and verified. Part 15 pages are never
linked; its topics are "the specialization tracks, to be written".

### SA-D14 — frontmatter prerequisites

A.01.01 names `14.06.01 — Release Engineering` (the last written page) as its
Prerequisites value; its lead states the appendix assumes the whole core (Parts
01–14). Later pages chain: A.02.01 → `A.01.01 — Data Representation`; A.03.01 →
`A.02.01 — Memory and Addresses`; A.04.01 → `A.03.01 — Processes, Threads, OS Boundary`;
A.05.01 → `A.04.01 — Compilation and Linking`. Exercises use
`page_id: A.0N.01 · exercises` and `Prerequisites: A.0N.01 lesson — <Title>`.
`location` form: `Appendix A · How Computers Run Rust → C · <Chapter Label>` with
display labels un-padded (`1 · Data Representation` … `5 · CPU and Memory Behavior`).
Key order per the static contract; no invented keys; `tier: Core`.

### SA-D15 — writing-time verification (plan; VA table opens at page write)

Fetched live today (2026-12-24), discharging the three highest-risk never-fetched URLs:

1. `reference/type-layout.html` — EXISTS. Verified clauses: alignment is at least 1
   and always a power of two; size is always a multiple of alignment (0 counts as a
   multiple — `[u16; 0]` has size 0, alignment 2 on some platforms); repr(Rust)
   guarantees only non-overlap, not field order; repr(C) declaration-order algorithm
   with tail rounding; `align`/`packed` alone give no field-order guarantee;
   repr(transparent) shares layout and ABI with its single non-zero-sized field;
   primitive size table (bool 1, u8/i8 1, u16/i16 2, u32/i32 4, u64/i64 8,
   u128/i128 16, f32 4, f64 8, char 4; usize/isize target-dependent).
2. `std/mem/fn.size_of.html` — EXISTS. `pub const fn size_of<T>() -> usize`; size in
   general is not stable across compilations, primitives are; pointer-size
   equalities; repr(C) sizing; zero-sized structs not rounded to one byte.
3. `std/mem/fn.align_of.html` — EXISTS. `pub const fn align_of<T>() -> usize`;
   ABI-required minimum alignment, may be below preferred alignment; the docs
   explicitly caution that `i32` alignment 4 is not guaranteed on all platforms.

Still to fetch before the page that needs them: `size_of_val`/`align_of_val` std pages;
the Reference's numeric-types, literals and expressions pages; std primitive
integer/float/`char`/`str` pages; the Nomicon's representation and ABI chapters (A.01,
A.02); the Reference's `runtime.html` and std thread/process docs (A.03); the rustc
book's codegen/linking material and the Cargo Book's profiles/targets chapters (A.04);
std atomics `Ordering`/`hint` pages as needed (A.05, partially fetched in Part 14).
Never-fetched set stays **named in prose, unlinked** until verified:
`attributes/type-system.html`, `items/static-items.html`, `items/unions.html`,
`items/external-blocks.html`, `inline-assembly.html`; std `transmute`/`offset_of!`
pages; `UnsafeCell`; `slice::from_raw_parts_mut`; the `std::ffi` pages; `GlobalAlloc`
and `Layout`; the `no_std`/`no_main`/`panic_handler`/lang-item/prelude docs; the rustc
book overview page. The **rustc dev guide is not in the permitted set** —
reference-only at most, never adapted; prefer the rustc book and the Reference.
Re-verify stable before every page. VA rows are collected at session end (S12-D20),
not in per-page notes.

### SA-D16 — what stays closed

All Part 15 surface, with owners: WebAssembly [15.01] · embedded [15.02] · boot and
bare metal [15.03] · networking fundamentals [15.04.01] · TCP/UDP in Rust [15.04.02] ·
protocols and framing [15.04.03] · distributed patterns [15.04.04] · storage engines
[15.05] · language implementation [15.06] · graphics and games [15.07] · HTTP and axum
[15.08.01] · extractors and middleware [15.08.02] · database access [15.08.03] ·
service capstone [15.08.04]. All deferred with Part 15; named in prose only. Inline
assembly stays named only. Unstable/FCP exclusions carry: Polonius Alpha,
`generic_const_exprs`, `adt_const_params`, `const_trait_impl`, `doc_cfg`,
`proc_macro_value`, `offset_of_slice`, `more_qualified_paths`, `derive(CoercePointee)`,
`asm`/`naked_asm` in practice, the unstable `alloc` and pointer surfaces, plus the
carried FCP list (re-checked today on releases.rs: still open).

## 4. Navigation and file conventions

Skeleton emitted with this record: part `_meta.json` (five `dir` chapter entries),
five chapter `_meta.json` files (`[]` until pages exist), and the one-time root entry
as an append-only snippet. Rspress `dir` schema re-verified against the official
auto-nav/sidebar docs today: `type`, `name`, `label`, `collapsible`, `collapsed`.
Chapters are pure groups — no `index.mdx` anywhere. At WRITE time each page emits only
its own `_meta.json` (`[{file lesson Lesson},{file exercises Exercises}]`) and its
immediate chapter `_meta.json` (`type: "dir"` page entries, plain page-title labels,
S9-D16). All groups `collapsible: true`, `collapsed: true`. Never re-emit the root or
an existing part meta during a page write. `_nav.json` untouched pending SA-D2.

## 5. Page plan

| ID      | Title                           | Page folder                                   | Tier | Ex  | Vis                   |
| ------- | ------------------------------- | --------------------------------------------- | ---- | --- | --------------------- |
| A.01.01 | Data Representation             | a-01-01-data-representation                   | Core | 4   | bit-layout tables     |
| A.02.01 | Memory and Addresses            | a-02-01-memory-and-addresses                  | Core | 4   | Mermaid address space |
| A.03.01 | Processes, Threads, OS Boundary | a-03-01-processes-threads-and-the-os-boundary | Core | 4   | Mermaid OS boundary   |
| A.04.01 | Compilation and Linking         | a-04-01-compilation-and-linking               | Core | 4   | Mermaid link pipeline |
| A.05.01 | CPU and Memory Behavior         | a-05-01-cpu-and-memory-behavior               | Core | 4   | cache-hierarchy table |

Scopes per SA-D7 … SA-D11. Default time budget ~40 min lesson + ~40 min exercises,
adjusted per page. Reading order is row order; each page implicitly requires the core.

## 6. Shape and policy carried forward

Lesson: H1 → lead → "Learning objectives. After this page and its exercises you can:"
(numbered) → `:::note What you will run` → **10–12 numbered H2 topic sections** with
examples spread inside the section that explains them (S7-D13 — never an isolated
"Worked examples" section; never 13+, the D10-05/D12-06/D13-03 drift) → engineering
notes → common misconceptions (`:::warning`, false belief as title) → summary with
`### Self-check` (6 questions, each its own `:::details Solution`) →
`## N. 📚 Further reading` (mandated opener, about five official links).
Exercises: `## Exercise N ★ — Title (category)`; one difficulty line after the opening
note; optional Hint; mandatory Solution directly beneath (reasoning → code → numbered
notes); expected output in `text` blocks; closing `## Done? Check yourself` GFM task
list. Numeric labels only. Path labels OUTSIDE fences (S12-D19); lesson blocks named
(S11-D19); exercise blocks path-only (S11-D20). MDX escaping (S9-D15). Containers:
blank lines before/after/inside, lowercase types, three colons, unquoted titles.
Glossary/manifest rows: single-line GFM inside fenced blocks (S8-D15, S10-D16).
One command reminder per page (SA-D5). No navigation footers, no self-corrections
inside files, no non-English words (the `"héllo"` datum is the recorded exception).
Error-string registry rows, verification-debt rows and defect rows are withheld from
per-page notes and collected at session end (S12-D20).

## 7. Glossary policy

Part 14's 95 rows are still unmerged in `GLOSSARY.md` — do not re-emit them. Appendix A
introduces very few new terms; most machine vocabulary is already owned by Parts
02/03/08/10/11/13/14 (the state file's collision list governs — reuse, never redefine).
Candidates, only if genuinely new after the collision check: Machine word; Address
space; Stack frame; Frame pointer; Heap allocation site; Syscall; User/kernel boundary;
Context switch; Translation unit; Object file; Symbol table; Relocation; Static vs
dynamic linking; Cache hit / miss; Memory-level parallelism; Store buffer;
Out-of-order execution; Bit pattern; Hexadecimal literal; Endianness. Append-only,
single-line rows, per page, in a fenced block.

## 8. Sources and assets

Recommendation confirmed: **reference-only throughout Appendix A** — the Reference,
std docs, Nomicon, rustc book, Cargo Book and the Book are references, not adapted
sources. No source-register rows planned; the register keeps its two rows (the
corrected seven-column Tokio row is still an author action, D11-15). If any page ends
up adapting a permitted source, add a seven-column row and a visible 📚 attribution
note. No new asset requests; the eight pending asset rows stand. Never create or
claim to create image files.

## 9. Flags and next action

Author confirmation requested: **SA-D1** (slug scheme; A.03 page-slug variant),
**SA-D2** (navbar — accept the cosmetic gap or approve the one-time `activeMatch`
change to `"^/(part-|appendix-)"`; nothing changes without approval),
**SA-D3** (Core, 4×5 exercises), **SA-D12** (three Mermaid + two tables).
Other decisions proceed-on-review per the S6-D1 … S14-D20 precedent.
Next: `WRITE NEXT PAGE` → **A.01.01 Data Representation** (Core, 4 exercises,
bit-layout tables; re-verify stable first; fetch the remaining SA-D15 sources for
A.01 before writing).
