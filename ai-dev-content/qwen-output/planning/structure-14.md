# STRUCTURE-14 — Part 14 · Advanced Engineering

Status date: 2026-12-24. Resolves the twenty open tensions S14-D1 … S14-D20 from
`PROJECT-STATE-14.md` §14. Read with `writing_rules.md` (static contract),
`page_index.md` (approved IDs, titles, order — unchanged), `GLOSSARY.md`,
`STYLE-ANCHOR.md`, `master-prompt.md`. Precedence and all standing decisions
(S3-D1 … S13-D22, plus S12-D19/S12-D20 and the nine session overrides) carry
forward unchanged. Nothing in `page_index.md` was modified; no BASELINE change
control entry is needed.

## 1. Verified live this session

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                  | Source fetched                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | Newest stable announcement is 1.100.1 (2026-11-27); no 1.101.0 announcement exists yet                                                                                                                                                                                                                                                                                                                                                | blog.rust-lang.org/releases/            |
| 2   | Stable 1.100.1; Beta 1.101.0 due 2026-12-24 ("1 day left"); Nightly 1.102.0 due 2027-02-04; snapshot generated 2026-12-23 09:49:33                                                                                                                                                                                                                                                                                                    | releases.rs                             |
| 3   | Polonius Alpha stabilization PR open (waiting on author); ThinLTO module-ordering PR open; carried FCP list otherwise matches; `once_cell_get_mut` absent again — stays excluded, status unverified                                                                                                                                                                                                                                   | releases.rs FCP list                    |
| 4   | Rspress `DirSideMeta` = `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional `icon`, `tag`, `overviewHeaders`, `context`); item types `file`, `dir`, `divider`, `section-header`, `dir-section-header`, `custom-link`, bare string; a directory is clickable only with an `index.mdx` (chapters stay pure groups — none created); root `_meta.json` yields one global sidebar; `_meta.json` label overrides the page title | rspress.rs/guide/basic/auto-nav-sidebar |

Pin: **1.100.1 / edition 2024**, unchanged. 1.101.0 was due today and had not
shipped at checking time; re-verify before each page — if it ships mid-Part,
run `UPDATE REFERENCES` and re-check the V11/V12/V13 tables before continuing.

Toolchain: `rustc`, `cargo`, `rustup`, `rustfmt`, `clippy-driver`, `cargo-expand`,
`node`, `pnpm`, `perf` all absent; `cc`/`gcc` present but useless without Rust.
**Nothing in Part 14 is compiled unless that changes.** Every transcript is a
labelled paraphrase; every hand-derived number is a spot-check item.

## 2. Crate verification (S14-D5 discharge)

All fetched live 2026-12-24 via docs.rs crate roots, lib.rs and the crates.io
API. "Declared" = the `rust_version` field or the project's own README; never
infer an MSRV from an edition badge.

| Crate               | Version      | MSRV                                                                      | Edition      | License           | Role in Part 14                                |
| ------------------- | ------------ | ------------------------------------------------------------------------- | ------------ | ----------------- | ---------------------------------------------- |
| criterion           | 0.8.2        | 1.86 declared; policy: last three stable minors                           | 2021         | Apache-2.0 OR MIT | used — one complete exhibit at 14.01.01        |
| proptest            | 1.12.0       | 1.88 per README; policy: stable minus 7                                   | not asserted | MIT OR Apache-2.0 | used — 14.02.01                                |
| insta               | 1.49.0       | 1.66.0 declared                                                           | 2021         | Apache-2.0        | used — 14.02.01, inline snapshots              |
| loom                | 0.7.3        | 1.73 declared                                                             | 2021         | MIT               | used — one bounded model test at 14.02.01      |
| mockall             | 0.15.0       | 1.77.0 per README                                                         | not asserted | MIT OR Apache-2.0 | named — trade-offs only                        |
| cargo-fuzz          | 0.13.2       | none declared                                                             | 2021         | MIT OR Apache-2.0 | named — nightly tool, reference table + sketch |
| libfuzzer-sys       | not asserted | not asserted                                                              | not asserted | not asserted      | named — `fuzz_target!` shape only              |
| cargo-nextest       | 0.9.154      | two MSRVs (build/run), numbers unasserted                                 | 2024         | Apache-2.0 OR MIT | named — reference table                        |
| cargo-audit         | 0.23.0       | README says 1.74 but edition-2024 badge contradicts it — unasserted       | 2024         | Apache-2.0 OR MIT | named — 14.05.01 / 14.06.01 tables             |
| cargo-deny          | 0.22.3       | not asserted                                                              | 2024         | MIT OR Apache-2.0 | named — 14.05.01 policy exhibit                |
| cargo-semver-checks | 0.52.0       | two MSRVs (compile/runtime), numbers unasserted; MSRV bumps are not major | 2024         | Apache-2.0 OR MIT | named — 14.06.01 table                         |

Verified API and feature facts (carry into the pages):

1. criterion: `criterion_group!` / `criterion_main!` / `Criterion::bench_function`
   / `b.iter`; `[[bench]] harness = false`; stable-compatible; default features
   `rayon`, `plotters`, `cargo_bench_support`; `html_reports` optional. The
   verified README quickstart form is `criterion = { version = "0.8", features = ["html_reports"] }`
   — the exhibit uses exactly that. `criterion::black_box` is **deprecated**;
   use `std::hint::black_box`.
2. proptest: `proptest!` with `x in strategy`, `prop_assert_eq!`, `prop_compose!`,
   `proptest::prelude`; regex string strategies; failure persistence in
   `proptest-regressions/` (committed); case-count configuration exists — the
   exact inner-attribute config syntax is re-verified at writing time.
3. insta: inline snapshots `assert_snapshot!(value, @"...")`; `assert_debug_snapshot!`;
   default feature is `colors` only (crates.io API); plain string snapshots need
   no serde feature; `INSTA_UPDATE` modes `auto/new/always/unseen/no/force`
   (`no` for CI); `cargo-insta` is optional and its commands stay in a reference
   table.
4. loom: `loom::model`, `loom::thread`, `loom::sync::Arc`, `loom::sync::atomic`;
   default features none; `checkpoint` and `futures` optional. A standalone
   model test using loom types directly runs under plain `cargo test` — the
   `RUSTFLAGS="--cfg loom"` dance is only for swapping std/loom types in
   production code, and stays in a reference table. Honest caveats verified:
   `SeqCst` accesses are treated as `AcqRel` (incomplete — possible false
   alarms); load-buffering executions are not explored (unsound — can miss
   bugs); thread count capped (`MAX_THREADS`); preemption bound via
   `LOOM_MAX_PREEMPTIONS` or `Builder::preemption_bound`.
5. cargo-fuzz: nightly required (unstable flags), x86-64/Aarch64 Unix-like only,
   C++ compiler needed; subcommands `init/add/run/fmt/tmin/cmin/coverage`;
   `fuzz_target!` comes from libfuzzer-sys with `Corpus::Keep/Reject`.
6. cargo-nextest: install requires `--locked`; two distinct MSRVs.
7. cargo-deny: checks `licenses`, `bans`, `advisories`, `sources`;
   `cargo-deny-action` exists. cargo-audit scans `Cargo.lock` against the
   RustSec database (the `rustsec` library crate declares MSRV 1.85).
8. cargo-semver-checks: rustdoc-JSON lints over API pairs; generates witness
   code; stable/beta supported at release time; nightly best-effort.

Not verified this session, named without version claims unless fetched at
writing time: `cargo-insta`, `cargo-release`, `cross`, `cargo-auditable`,
`perf`, `cargo-flamegraph`, `quickcheck`. `miri` is a rustup component, not a
crate.

## 3. Slugs and labels — confirmed, derived from the approved titles

| Folder                             | Display label                  | Source              |
| ---------------------------------- | ------------------------------ | ------------------- |
| `part-14-advanced-engineering`     | Part 14 · Advanced Engineering | index Part title    |
| `ch-01-performance`                | 1 · Performance                | index chapter 14.01 |
| `ch-02-testing`                    | 2 · Testing                    | index chapter 14.02 |
| `ch-03-compiler`                   | 3 · Compiler                   | index chapter 14.03 |
| `ch-04-architecture`               | 4 · Architecture               | index chapter 14.04 |
| `ch-05-security`                   | 5 · Security                   | index chapter 14.05 |
| `ch-06-release`                    | 6 · Release                    | index chapter 14.06 |
| `14-01-01-performance-engineering` | Performance Engineering        | index page title    |
| `14-02-01-advanced-testing`        | Advanced Testing               | index page title    |
| `14-03-01-compiler-pipeline`       | Compiler Pipeline              | index page title    |
| `14-04-01-architecture-at-scale`   | Architecture at Scale          | index page title    |
| `14-05-01-security`                | Security                       | index page title    |
| `14-06-01-release-engineering`     | Release Engineering            | index page title    |

Kebab-case throughout; no chapter label needs a special-character decision this
time (confirmed against the index). Chapter `_meta.json` page entries, when
pages exist, are `type: "dir"` with the plain page title as `label` (S9-D16).

## 4. Navigation emission

This STRUCTURE emits: the part `_meta.json` (six chapter `dir` entries), six
chapter `_meta.json` files (`[]` until pages exist), and the one-time root entry
as a clearly marked append-only snippet. `_nav.json` is untouched
(`activeMatch: "^/part-"` already covers Part 14). All groups
`collapsible: true`, `collapsed: true`. During page writes, only the page
`_meta.json` (`lesson`/`Lesson`, `exercises`/`Exercises`) and its immediate
chapter `_meta.json` are emitted — never the root or an existing part meta.
Confirm the repo's Part 14 folder name against the root `_meta.json` before
shipping (D5-06 class).

## 5. Decisions S14-D1 … S14-D20

### S14-D1 — crate policy and multi-file shape (FLAGGED)

Snippet-based continues; no `exercise/` or `solution/` folders. Multi-file
pages, each printed entirely inline with a file tree:

1. 14.02.01 — one package `t-demo`: `Cargo.toml`, `rust-toolchain.toml`,
   `src/lib.rs` (self-contained reprints of `parse_reading` and `total`),
   `tests/properties.rs` (proptest), `tests/snapshots.rs` (insta inline),
   `tests/loom_cell.rs` (one bounded loom model). The fuzz target is a labelled
   reference sketch, not part of the package build.
2. 14.04.01 — workspace `a-scale`: virtual root + `a-core` (domain, port trait,
   typed errors) + `a-adapters` (fixture adapters implementing the port) +
   `a-app` (binary shell wiring adapters to the core).
3. 14.06.01 — one release-ready package `r-demo`: `Cargo.toml` (publish
   metadata, `rust-version`), `rust-toolchain.toml`, `src/lib.rs`, thin
   `src/main.rs`, and `.github/workflows/ci.yml` shown as an upgrade of C1's
   workflow (mapping table + before/after, never a replacement).

14.01.01 is single-file except one complete two-file Criterion exhibit
(`Cargo.toml` + `benches/layout.rs`) printed with a mini-tree; 14.03.01 and
14.05.01 are single-file. Author confirmation requested; proceeding confirms
(S6-D1 … S13-D1 precedent).

### S14-D2 — concept lifts and discharges

As §6 below. The only open `(full: X)` glossary pointer into Part 14 is `Miri`
(13.02.01 → 14.02.01); it is discharged there. No other Part-13 pointer remains
open.

### S14-D3 — command allowance (FLAGGED)

`cargo test` is the single reminder on **14.02.01 only**. Every other page gets
one plain `cargo run`. 14.06.01's CI workflow file runs the gates, but the
page's one reminder stays `cargo run`. `cargo bench`, `cargo +nightly miri`,
`cargo fuzz`, `cargo insta review`, `cargo nextest run`, `cargo audit`,
`cargo deny check`, `cargo semver-checks`, `cargo publish --dry-run`,
`--target`, `rustup target add`, `RUSTFLAGS`, `-Zunpretty`, `cargo expand`,
`objdump`, `perf` appear only in reference tables, never as steps; no "also run
with…" clause (D10-04). Alternative for the author: also allow `cargo test` on
14.06.01. Author confirmation requested; proceeding confirms.

### S14-D4 — the measurement rule (absolute)

No timing number is ever asserted. No benchmark result, cache-miss count,
instruction count or allocation count is presented as a contract. Every
measurement shown is a labelled observation about one machine on one run, or a
relationship (A slower than B on this workload; allocation count grows linearly
with n). Cache-line size, page size and core count are target-dependent and
never hardcoded: programs never assume a line width; the 14.01 occupancy table
uses a labelled hypothetical line width for illustration, marked as such. This
is S10-D4 → S11-D4 → S12-D13 → S13-D17 carried forward and sharpened.

### S14-D5 — ecosystem policy

Resolved by §2's live verification. Used: proptest, insta, loom, criterion
(exhibit). Named with verified versions but no runnable step: mockall,
cargo-fuzz, cargo-nextest, cargo-audit, cargo-deny, cargo-semver-checks.
Named without version claims: cargo-insta, cargo-release, cross,
cargo-auditable, perf, cargo-flamegraph, quickcheck. No page asserts an MSRV a
crate does not declare; the cargo-audit README/edition discrepancy is recorded
and left unasserted.

### S14-D6 — 14.01.01 depth

Cache lines and locality (spatial/temporal, stride, working set); false sharing
tied back to 13.08's atomics; allocation cost and counting allocations via
13.07's counting allocator revisited; AoS versus SoA with `repr` consequences
from 13.03; branch prediction and inlining as implementation behaviour, never
guarantees; profiling tools named (sampling vs instrumentation from 09.08);
`black_box` and optimizer elimination revisited from 09.08. The Criterion
benchmark is **written in full** as the two-file exhibit (manifest + bench),
runnable after adding the dev-dependency; its command lives in the reference
table and no result is asserted. The page's own programs stay std-only.

### S14-D7 — 14.02.01 depth, runnable versus named (FLAGGED)

Runnable on stable, inside `t-demo` under the single `cargo test` reminder:

1. proptest — generators, shrinking, a round-trip property over `parse_reading`
   and an invariant property over `total`, with a bounded case count set
   explicitly; the regressions-file discipline taught.
2. insta — inline snapshots only (`@"..."`), so the suite is deterministic and
   self-contained; `INSTA_UPDATE=no` for CI and `cargo insta review` in the
   reference table.
3. loom — one standalone model test beside 13.08's spinlock story: a bounded
   two-thread cell over loom's own atomics, asserting an invariant under every
   explored permutation; the SeqCst-as-AcqRel and load-buffering caveats stated
   plainly; the cfg-swap pattern and `RUSTFLAGS` form in the reference table.

Named, reference-only: cargo-fuzz (nightly; target shape as a labelled sketch),
Miri in practice (nightly component; what it catches — UB on executed paths —
and what it cannot — unexecuted paths, logic bugs, I/O; discharges the 13.02
pointer), mockall (trade-offs; the hand-written fake at the `Fetch` seam stays
the house form), cargo-nextest. Author confirmation requested; proceeding
confirms.

### S14-D8 — 14.03.01 depth

The pipeline AST → HIR → THIR → MIR → LLVM IR → machine code, what each stage
is for; the borrow-checker model (regions, liveness, two-phase borrows from
03.06; Polonius named as open-FCP, never used); monomorphization revisited with
its compile-time and binary-size cost (07.01). IR dumping is a reference table
only; nightly flags never a step. Any IR shown is a hand-derived schematic
sketch, explicitly labelled — never a fabricated tool transcript. One Mermaid
pipeline flowchart (the planned visual).

### S14-D9 — 14.04.01 depth

One workspace printed inline (`a-scale`, per S14-D1): modularity and module
boundaries; error layering across crates (05.03 revisited); ports and adapters
generalizing the `Fetch` seam C2/C3 already built; dependency inversion; plugin
systems at scale (P5's registry revisited); workspace topology and feature
unification at scale (09.06 revisited). Conceptual per the index, but carries
runnable programs (S14-D19). One Mermaid ports/adapters flowchart (the planned
visual).

### S14-D10 — 14.05.01 depth

What memory safety does not buy: logic bugs, leaks, deadlock, side channels,
secret zeroing (06.01's caveat revisited). Supply chain: advisories, cargo-deny
policy (a `deny.toml` reference exhibit), vendoring, auditable builds — all
named, commands in tables. Cryptography caveats: never roll your own;
constant-time is a property audited crates provide; crypto crates named as
ecosystem doors **without version claims**; no crypto code written. Input
validation at untrusted boundaries: a runnable demo treating the P4 fixture as
untrusted input. Auditing `unsafe`: 13.04's soundness checklist revisited.
Conceptual per the index, but carries runnable programs (S14-D19).

### S14-D11 — 14.06.01 depth

Upgrade C1's CI rather than printing a second unrelated workflow: mapping table

- method-level before/after + the standalone `r-demo` package. MSRV policy (the
  package's `rust-version` promise versus the toolchain pin; resolver 3's
  MSRV-aware selection); cross-compilation and target installation as a reference
  table, never a step; publishing to crates.io (metadata, dry-run in the table),
  yanking, semver enforcement with cargo-semver-checks named. One workflow file
  printed in full as the upgrade target.

### S14-D12 — visuals (FLAGGED)

Three planned, discharged as: 14.01 a cache-line occupancy **table** (clearer
than an animation, and the line width stays a labelled hypothesis); 14.03 a
Mermaid pipeline flowchart; 14.04 a Mermaid ports/adapters flowchart. **No new
asset requests**; the eight pending rows stand unchanged. Mermaid rules in
force: flowchart form, quoted labels, no init directives, no line-break tags,
no angle brackets or ampersands inside labels. Author confirmation requested;
proceeding confirms.

### S14-D13 — running-example upgrades

As §7 below. Every upgrade is a mapping table + method-level before/after +
standalone demo; every P3/P4/P5/C1/C2/C3 contract preserved byte-for-byte.

### S14-D14 — what stays closed

As §10 below, with owners named.

### S14-D15 — writing-time verification

The checklist in §13 is the V14 plan; it is a plan, not a debt table (S12-D20
still governs per-page notes). The rustc dev guide is **not** in the permitted
set: HIR/MIR claims are verified against the rustc book and the Reference; the
dev guide may be cited reference-only if fetched, never adapted.

### S14-D16 — tier and page shape

All six pages `Advanced`, exactly as the index says. 10–12 numbered H2 topic
sections (S7-D13; the D10-05/D12-06/D13-03 drift is not repeated). Exercise
counts 8/8/8/8/8/8. Numeric labels only. S11-D19 (named lesson blocks), S11-D20
(exercise blocks: path only), S12-D19 (path label outside the fence) in force.
14.01.01's frontmatter `Prerequisites` names its XPrereq pages (09.08.01,
13.03.01); later pages name the preceding page.

### S14-D17 — diagnostics and transcripts

Never invent an error code. Compiler, Clippy, libtest, Miri, loom, Criterion
and profiler output shown is a trimmed, labelled paraphrase — there is no
toolchain here. No fabricated benchmark table, no fabricated Miri transcript.
`# Safety` sections remain contracts. Guarantees, compiler behaviour, library
contracts and implementation details separated in the page text.

### S14-D18 — no-hang and no-UB (absolute)

No runnable program may exhibit undefined behaviour or hang. Every `unsafe`
block printed as runnable is sound and states its obligation; unsound code
appears only as a labelled non-compiling or do-not-run fragment naming the
rule. Every property/fuzz case count bounded, every loom model bounded by
construction (and the preemption bound named), every spin bounded, every retry
capped.

### S14-D19 — the two conceptual pages

14.04.01 and 14.05.01 are listed conceptual in the index; under the snippet
policy that only means no crate is required. Both carry small runnable
programs anyway (the ports/adapters workspace; the validation-boundary demo) —
adopted as recommended.

### S14-D20 — confirmation flags

S14-D1, S14-D3, S14-D7 and S14-D12 are flagged for explicit author
confirmation. The S6-D1 … S13-D1 precedent applies: proceeding confirms.

## 6. Concept openings and discharges

| Page     | Opens                                                                                         | Revisits / discharges                                                                                                                              |
| -------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.01.01 | Cache behaviour, allocation cost, data layout, profiling at depth                             | `black_box` and optimizer elimination (09.08); counting allocator (13.07); layout and `repr` (13.03); false sharing beside 13.08's atomics         |
| 14.02.01 | Property-based testing, fuzzing, snapshot testing, mocking trade-offs, Miri in practice, loom | Discharges the `Miri` pointer carried since 13.02; test independence and fixtures (05.04/05.05); the `Fetch` fake (C2/C3); invariant tests (10.05) |
| 14.03.01 | HIR/MIR/LLVM, the borrow-checker model, monomorphization's cost                               | NLL and two-phase borrows (03.06); monomorphization (07.01); Polonius named, open FCP, never used                                                  |
| 14.04.01 | Modularity, error layering, ports/adapters, plugin systems at scale                           | Generalizes the `Fetch` seam C2/C3 built; P5's registry; error layering (05.03); feature unification (09.06)                                       |
| 14.05.01 | Limits of memory safety, supply chain, cryptography caveats, input validation                 | Secret-zeroing caveat (06.01); advisory database and cargo-deny policy (09.06); soundness checklist (13.04)                                        |
| 14.06.01 | CI, MSRV policy, cross-compilation, publishing                                                | Upgrades C1's workflow and manifest; resolver 3 and `rust-version` (01.02/09.06); semver (09.01)                                                   |

## 7. Running examples — upgraded, never replaced

| Page     | Upgrade                                                                                                             | Contract preserved byte-for-byte                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 14.01.01 | The readings datum through an AoS/SoA comparison and an allocation-count measurement (counting allocator revisited) | `[7.0, 21.5, -3.0]`, sum `25.5`, mean `8.5`, doubled `[14.0, 43.0, -6.0]` sum `51`; counts are observations, never contracts |
| 14.02.01 | A proptest round trip over `parse_reading` and an invariant over `total`; a loom cell beside 13.08's spinlock       | `parse_reading` messages `empty input` / `not a number`; `total(&[f64]) -> f64`; canonical sums                              |
| 14.03.01 | The analyzer's monomorphization cost (generic versus erased seams)                                                  | P4 fixture: 7 entries, 1 failure, line 8 `unknown level`; the 12-line report and `{"entries":7,"failures":1}`                |
| 14.04.01 | C1/C2/C3's `Fetch` seam generalized into the `a-scale` ports/adapters workspace                                     | `Fetch` / `LocalFetch` semantics; `missing target` / `absent`; error-layer messages; C2's deterministic aggregation          |
| 14.05.01 | The fixture treated as untrusted input with a validation boundary                                                   | `empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE` / `unknown level`; blank-line policy; 1-based line numbers           |
| 14.06.01 | C1's CI and manifest turned into the publishable `r-demo` crate                                                     | C1's gates and feature policy; every printed message of the carried cores                                                    |

Canonical shapes are reprinted self-contained from the carried definitions,
never quoted from the repo; the reconciliation flag (D7-05/D10-08/D11-14/
D12-07/D13-07) extends to every Part-14 reprint.

## 8. Per-page plan (from the approved index — unchanged)

| ID       | Title                   | Tier     | Ex  | Vis                            | Shape                                    |
| -------- | ----------------------- | -------- | --- | ------------------------------ | ---------------------------------------- |
| 14.01.01 | Performance Engineering | Advanced | 8   | 1 (cache-line occupancy table) | single-file + two-file Criterion exhibit |
| 14.02.01 | Advanced Testing        | Advanced | 8   | 0                              | `t-demo` package, `cargo test` reminder  |
| 14.03.01 | Compiler Pipeline       | Advanced | 8   | 1 (Mermaid pipeline)           | single-file                              |
| 14.04.01 | Architecture at Scale   | Advanced | 8   | 1 (Mermaid ports/adapters)     | `a-scale` workspace                      |
| 14.05.01 | Security                | Advanced | 8   | 0                              | single-file                              |
| 14.06.01 | Release Engineering     | Advanced | 8   | 0                              | `r-demo` package + CI upgrade            |

Exercise sum 48; visual sum 3; progress after this Part: 123 of 160. Every
core chapter spans the exercise categories with rising difficulty and at least
one open-ended problem; each exercise has its own Solution container; pages end
with the GFM task list.

## 9. Absolute rules carried into every Part-14 page

1. No timing number is ever asserted; measurements are labelled observations
   or relationships only (S14-D4).
2. No runnable program exhibits UB or hangs; unsound code only as labelled
   do-not-run fragments; every case count, spin and retry bounded (S14-D18).
3. Cache-line size, page size and core count never hardcoded.
4. No fabricated transcript of any tool; no invented error code (S14-D17).
5. Nothing is compiled here; every page's review note says so.
6. One command reminder per page; tool commands in reference tables only
   (S14-D3).
7. English only; numeric labels only; path labels outside fences; containers
   with blank lines inside; MDX escaping per S9-D15.

## 10. Still closed during Part 14 (owners)

Networking fundamentals [15.04.01] · TCP/UDP in Rust [15.04.02] · protocols and
framing [15.04.03] · distributed patterns [15.04.04] · HTTP and axum [15.08.01] ·
extractors and middleware [15.08.02] · database access [15.08.03] · service
capstone [15.08.04] · WebAssembly [15.01] · embedded [15.02] · boot, bare metal
and custom targets [15.03] · inline assembly in practice [13.06 named it; 15.03
owns depth] · storage engines [15.05] · language implementation [15.06] ·
graphics and games [15.07] · Appendix A (written last). Part 15 and Appendix A
splits are PROVISIONAL — re-split and re-approve before writing.

Unstable/excluded: Polonius Alpha (open FCP, re-checked today),
`generic_const_exprs`, `adt_const_params`, `const_trait_impl`, `doc_cfg`,
`proc_macro_value`, `offset_of_slice`, `more_qualified_paths`,
`derive(CoercePointee)`, `asm`/`naked_asm` in practice, the unstable `alloc` and
pointer surfaces, plus the carried FCP list; `once_cell_get_mut` unverified,
stays excluded.

## 11. Glossary policy

Append-only single-line GFM rows inside a fenced markdown block per page
(S8-D15 + S10-D16); never a replacement file. Part 13's 179 rows are still
unmerged in the uploaded glossary — do not re-emit them; append only genuinely
new Part-14 terms and note the gap. Reuse, never redefine, the existing rows
listed in STATE-14 §11 (opt-level, LTO, codegen unit, panic strategy,
black_box, optimizer elimination, warm-up, measurement noise, sampling and
instrumentation profilers, custom bench harness, monomorphization,
instantiation, static/dynamic dispatch, coherence, orphan rule, sealed trait,
breaking change, API surface, panic contract, conversion naming, common-trait
eagerness, error layering, typed-to-opaque seam, core library, CLI shell,
workspace root, feature gate, report contract, acceptance trace, plugin, host,
borrowed/owned registry, Fetch boundary, local fixture fetcher, service
architecture, sync core async shell, blocking boundary, advisory database,
cargo-deny policy, vendoring, MSRV-aware resolver, lockfile policy, feature
graph, additive feature, MSRV, rust-version, target triple, edition, resolver,
semver, caret requirement, version requirement, workspace, virtual manifest,
path dependency, dev-dependency, CI gate, scoped suppression, lint group, unit
test, integration test, doc test, test independence, test harness, fixture,
should_panic, Result test, ignore attribute, three-layer test suite, contract
test, invariant test, Miri, alignment, padding, layout, layout observation,
field offset, repr(C), bump allocation, arena allocator, high-water-mark
memory, allocation strategy choice, global allocator, happens-before, memory
model, spinlock, lock-free, soundness, safety contract, safety documentation,
soundness checklist, privacy boundary, non-local soundness, data-race freedom,
logic hazard, memory leak, UB, memory safety). New Part-14 rows are qualified
per STATE-14 §11's list (Cache line, False sharing, Locality, AoS vs SoA,
Allocation cost, Working set, Branch prediction, Inlining, PGO, Flame graph,
Property-based test, Shrinking, Generator, Fuzzing, Coverage-guided fuzzing,
Corpus, Snapshot test, Test double, Mocking trade-off, Miri in practice, loom,
HIR, MIR, LLVM IR, Borrow-checker model, Polonius, Two-phase borrow (model),
Monomorphization cost, Codegen unit (revisit), Hexagonal architecture, Port,
Adapter, Dependency inversion, Module boundary, Error layer, Plugin system
(scale), Safety limits, Side channel, Supply-chain attack, Advisory,
Constant-time, Input validation, Untrusted boundary, CI pipeline, MSRV policy,
Cross-compilation, Target install, Publishing, Yank, Semver enforcement,
Reproducible build). The `Miri` row's `(full: 14.02.01)` pointer is discharged
at 14.02.01; flag the existing row for update, do not append a duplicate.

## 12. Sources and manifests

Reference-only throughout Part 14 (adopted as recommended): criterion,
proptest, insta, loom, mockall, cargo-fuzz, nextest, audit, deny and
semver-checks documentation are references, not sources to adapt. No new
source-register rows; the register holds its two rows, and the corrected
seven-column Tokio row (D11-15) remains an author action already recorded in
STATE-14 §12. No new asset rows; the eight pending rows stand. If any page
later adapts a permitted source, add a seven-column row and a visible
attribution note at that time.

## 13. Writing-time verification checklist (V14 plan)

Re-verify before each page; cite only what was actually fetched.

1. Every page: current stable (blog index + releases.rs); if 1.101.0 shipped,
   `UPDATE REFERENCES` first.
2. 14.01: std `hint::black_box` page; Cargo Book profiles page; rustc book
   codegen options (`-C opt-level`, `target-cpu` named); 13.07's counting
   allocator shape; the Criterion exhibit's manifest against the verified
   README form; `std::alloc::System` page if cited.
3. 14.02: the `proptest!` macro page (exact config syntax — highest risk);
   insta inline-snapshot docs; loom `model`/`Builder` pages; the RustSec site;
   Miri component docs (project README) if cited; cargo-fuzz book if cited.
4. 14.03: rustc book overview/codegen pages; the Reference's
   behavior-considered-undefined and destructors pages as needed; dev guide
   reference-only if fetched; never link an unfetched URL.
5. 14.04: Cargo Book workspaces/features pages; API Guidelines if cited.
6. 14.05: RustSec; cargo-deny book (policy schema for the exhibit); Cargo Book
   vendoring if cited.
7. 14.06: Cargo Book CI, `rust-version`, publishing, yank and config
   (cross-compilation) pages; the crates.io documentation if cited; GitHub
   Actions syntax kept to the verified C1 shape plus fetched facts.
8. Never-fetched URLs from STATE-14 §3.2 stay named in prose, unlinked, until
   fetched.

## 14. Next action

`WRITE NEXT PAGE` → 14.01.01 Performance Engineering (8 exercises, Vis = 1
discharged as the occupancy table, tier Advanced, XPrereq 09.08.01 and
13.03.01). Stop after each page for review.
