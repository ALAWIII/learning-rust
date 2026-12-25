# STRUCTURE-09 — Part 09 · Professional Rust Practice

Status date: 2026-12-19. Read with `PROJECT-STATE-09.md` §14, `writing_rules.md`,
`page_index.md`, `GLOSSARY.md`, `STYLE-ANCHOR.md`. This record resolves S9-D1 … S9-D14.
S9-D1, S9-D3 and S9-D11 need explicit author confirmation; the recommendations are in
force until overridden (the S6-D1/S7-D1/S8-D1 precedent: proceeding = confirmation).

## 1. Toolchain pin — re-verified live at structure time

- Stable **1.100.1** (2026-11-27), edition **2024**. Pin unchanged.
- Verified 2026-12-19 at releases.rs (snapshot generated 2026-12-18 23:54): Stable
  1.100.1; Beta 1.101.0 due 2026-12-24 ("5 days left"); Nightly 1.102.0 due 2027-02-04.
  The blog release index's newest announcement is 1.100.1 (Nov 27).
- Today is 2026-12-19 — **before** the 1.101.0 due date. The session prompt's "very
  likely shipped" assumption does not hold at this date. No UPDATE REFERENCES now.
- Re-verify before every page. Any page written on/after 2026-12-24 must re-check; if
  1.101.0 shipped, run UPDATE REFERENCES and record the new pin in the state file.
- Still in stabilization FCP at 2026-12-19, therefore excluded: `Vec::repeat`,
  `Box::new_uninit_in`/`new_zeroed_in`, `refcell_try_map`, std `Rng`/`SystemRng`
  (std randomness), `mpmc_channel`, `once_cell_get_mut`. Consistent with state fact 21.
- No rustc/cargo/rustup in the authoring sandbox (re-checked 2026-12-19: all absent).
  Nothing compiled.

## 2. Slugs and labels — derived from page_index.md, confirmed

Part title "Professional Rust Practice" → folder `part-09-professional-rust-practice`,
label `Part 9 · Professional Rust Practice`. Chapter labels verbatim from the index.

| #   | Chapter label   | Folder                | Display label       | Page folder (planned)          | Page title            | Tier | Ex  | Vis |
| --- | --------------- | --------------------- | ------------------- | ------------------------------ | --------------------- | ---- | --- | --- |
| 1   | API design      | ch-01-api-design      | 1 · API design      | 09-01-01-api-design            | API Design            | C    | 8   | 0   |
| 2   | Docs            | ch-02-docs            | 2 · Docs            | 09-02-01-documentation         | Documentation         | C    | 8   | 0   |
| 3   | Tracing         | ch-03-tracing         | 3 · Tracing         | 09-03-01-logging-and-tracing   | Logging and Tracing   | I    | 8   | 0   |
| 4   | Serde           | ch-04-serde           | 4 · Serde           | 09-04-01-serialization         | Serialization         | I    | 8   | 0   |
| 5   | I/O             | ch-05-io              | 5 · I/O             | 09-05-01-files-and-io          | Files and I/O         | C    | 8   | 1   |
| 6   | Dependencies    | ch-06-dependencies    | 6 · Dependencies    | 09-06-01-dependency-management | Dependency Management | I    | 8   | 0   |
| 7   | Everyday crates | ch-07-everyday-crates | 7 · Everyday crates | 09-07-01-everyday-crates       | Everyday Crates       | I    | 8   | 0   |
| 8   | Performance     | ch-08-performance     | 8 · Performance     | 09-08-01-performance-basics    | Performance Basics    | I    | 8   | 0   |
| 9   | Capstone 1      | ch-09-capstone-1      | 9 · Capstone 1      | 09-09-01-capstone-1            | Capstone 1            | I    | 8   | 1   |

Totals: 9 pages, 72 exercises, 2 visuals. Slugs are kebab-case derivations of the
approved labels and titles; none invented ("Files and I/O" → files-and-io; "Capstone 1"
→ capstone-1). The author may shorten the part folder (the D5-06 pattern); if so,
confirm the root `_meta.json` entry matches the real folder name.

## 3. Tree as emitted (structure only)

```text
docs/en/part-09-professional-rust-practice/
├── _meta.json
├── ch-01-api-design/_meta.json          []
├── ch-02-docs/_meta.json                []
├── ch-03-tracing/_meta.json             []
├── ch-04-serde/_meta.json               []
├── ch-05-io/_meta.json                  []
├── ch-06-dependencies/_meta.json        []
├── ch-07-everyday-crates/_meta.json     []
├── ch-08-performance/_meta.json         []
└── ch-09-capstone-1/_meta.json          []
```

Chapter folders are pure groups — no index.mdx. Page folders (lesson.mdx,
exercises.mdx, _meta.json — nothing else) are created at WRITE PAGE time.

## 4. Navigation

- Part `_meta.json`: nine dir entries, all `collapsible: true`, `collapsed: true`.
- Chapter `_meta.json`: `[]` until pages exist; later page entries use the plain page
  title as `label`, never an ID prefix.
- Root: one append-only entry emitted with this record; do not overwrite
  `docs/en/_meta.json`.
- `_nav.json` untouched (`activeMatch: "^/part-"` already covers /part-09-…).
- Page `_meta.json` at WRITE PAGE: lesson (name "lesson", label "Lesson") and
  exercises (label "Exercises"). During a page write, emit only the page meta and its
  immediate chapter meta.

## 5. Decisions S9-D1 … S9-D14

### S9-D1 — crate policy (CONFIRM)

Continue snippet-based (S5-D7/S5-D8). No `exercise/` or `solution/` folders anywhere in
Part 09. Every example complete and self-contained; multi-file topics (09.06
workspaces, 09.09 capstone) print every file inline with a file tree. Capstone 1 is a
multi-crate workspace presented entirely as printed files. 09.01.01 stays
prose-and-table heavy (conceptual page) but the file set is unchanged.

### S9-D2 — concept lifts

- Files and I/O lift at **09.05.01**: `std::fs`, `std::io`, `Read`/`Write`,
  `BufReader`/`BufWriter`, `BufRead::lines`, `Path`/`PathBuf` full, `OsString`/`OsStr`
  full, directories, `io::Error`/`ErrorKind`, stdin/stdout locking.
- Logging lifts at **09.03.01** (tracing). clap at **09.07.01**. serde at **09.04.01**.
- Until 09.05.01, pages 09.01–09.04 stay in-memory: output to stdout via
  `println!`/`eprintln!` or into Strings. The tracing `fmt` subscriber writes to stdout
  by its own behavior — that is the crate's output, not our I/O code; allowed.
  `serde_json` `from_reader`/`to_reader` are named as reading shapes and used only from
  09.05.01 onward.
- 09.05.01 programs create their own sample files (write-then-read) so every example
  stays self-contained; no external fixture files.

### S9-D3 — command allowance (CONFIRM)

- `cargo test` is the single reminder on **09.02.01** (doc tests are the topic) and
  **09.09.01** (capstone) only.
- All other pages: one plain `cargo run` near the top.
- 09.06.01 and 09.08.01: `cargo tree`, `cargo audit`, `cargo deny`, `cargo bench`,
  `cargo build --release`, `cargo run --release`, `cargo doc` appear in reference
  tables only, never as steps. 09.08.01's dev-vs-release comparison is a two-row
  command table the reader runs; the page reminder stays plain `cargo run`.
  (Alternative if the author prefers: the 05.08.01 precedent of one modified reminder,
  `cargo run --release`. Default: table.)

### S9-D4 — ecosystem dependency policy

Used in programs (versions verified 2026-12-19, §10): tracing 0.1.45,
tracing-subscriber 0.3.24 (fmt + env-filter), serde 1.0.230 (derive), serde_json
1.0.157, clap 4.6.10 (derive), thiserror 2.0.21, anyhow 1.0.105, rand 0.10.5.
Named as reading shapes (verified versions, no programs): time 0.3.55, criterion,
cargo-audit, cargo-deny.

**chrono is not used.** Its own docs.rs front page (fetched 2026-12-19) states it is
deprecated and no longer maintained, recommends migrating to jiff or time, and
references advisory RUSTSEC-2026-0543. This is a verified teaching fact: 09.06 uses it
as the supply-chain case study (advisories include unmaintained/deprecation, not only
vulnerabilities); 09.07 explains why the book does not reach for it. jiff is named only
as chrono's own recommended migration target (reference-only citation).

Manifests are shown as Cargo.toml snippets with caret requirements on the verified
majors (for example `serde = { version = "1", features = ["derive"] }`). Never
`cargo add` as a step. Re-verify every version at the page's writing time.

rand API shape verified today: `rand::random()`, `rand::random_range(range)`,
`rand::rng()` (thread_rng feature); traits `TryRng` (base), `Rng` (infallible),
`RngExt` (user-level). Do not assert 0.8/0.9 shapes from memory.

### S9-D5 — API Guidelines handling

**Reference-only.** Cite checklist item names and the checklist URL; all prose
original; adapt nothing. No source_register row. The register stays at one row (Too
Many Linked Lists, 08.07.01). Further reading links to
https://rust-lang.github.io/api-guidelines/ (live, fetched 2026-12-19).

### S9-D6 — rustdoc scope (09.02.01)

In scope: `///` and `//!`; Markdown in docs; `# Examples` / `# Errors` / `# Panics`
sections; hidden lines (`#`); fence attributes `compile_fail` / `should_panic` /
`no_run` / `ignore`; intra-doc links; `#[doc(hidden)]`; `cargo doc` presentation
(command in a reference table; `cargo test` is the reminder). `# Safety` is named here
as the section unsafe abstractions must document; its rules are deferred to 13.04.01.
Discharges the Doc comment and Doc test glossary pointers.

### S9-D7 — tracing depth (09.03.01)

Demonstrated: events (`trace!`/`debug!`/`info!`/`warn!`/`error!`), structured fields
(`=`, `?` and `%` sigils), spans (`span!`/`info_span!`, `enter` guard, `in_scope`),
levels, `fmt` subscriber init, `EnvFilter` (env-filter feature verified),
`#[instrument]` as a use (proc-macro authoring stays closed until Part 12). Reading
shapes: JSON output (json feature verified), tracing-log bridge, layers.
Library-vs-application rule from tracing's own docs: libraries instrument,
applications install the subscriber.

### S9-D8 — serde depth (09.04.01)

Demonstrated: `Serialize`/`Deserialize` derives, `serde_json`
`to_string`/`from_str`/`Value`/`json!`, field attributes `rename`, `rename_all`,
`default`, `skip_serializing_if`; internally tagged enums (`tag = "..."`) on a
P4-shaped type; `serde_json::Error` as a std `Error`. Named with pitfalls: untagged
enums (ambiguity, poor errors). Manual impls deferred and named. In-memory only until
09.05.01 (S9-D2).

### S9-D9 — I/O scope (09.05.01)

In scope: `File::open`/`create`, `read_to_string`, `Read`/`Write`, `write!`/`writeln!`
into files, `BufReader`/`BufWriter`, `BufRead::lines`, `Path`/`PathBuf` component
semantics (join, parent, extension, components), `OsString`/`OsStr` full (discharge),
`read_dir`/`create_dir_all`, `io::Error`/`ErrorKind`, stdin/stdout locking.
Named-and-closed: `seek`, memory-mapped files (memmap2 named), async I/O (Part 11).
Programs write-then-read their own fixtures (S9-D2).

### S9-D10 — dependency management depth (09.06.01)

Demonstrated in manifest snippets: `[features]`, default features, optional deps +
`dep:` syntax, feature unification revisit, workspace inheritance
(`[workspace.package]`/`[workspace.dependencies]`, `field.workspace = true`),
cfg-gated code. Reference tables + output shapes only: `cargo tree`, `cargo audit`,
`cargo deny` (network + advisory DB needed), `cargo vendor`. Named: MSRV interaction
(`rust-version` + resolver 3, from 05.07), lockfile policy revisit, vendoring.
Supply-chain principles (minimize deps, audit, lockfile) taught here; security depth
stays at 14.05.01. chrono deprecation as the case study (S9-D4).

### S9-D11 — Capstone 1 shape (CONFIRM)

**09.09.01 is Capstone 1.** Two-crate workspace under a virtual root manifest:

1. `c1-core` (lib): P4's parsing and reporting upgraded — `Level`, `Entry` (Cow fields
   from 08.06), `ParseError`, `parse_entry`, `Report`, `analyze`, `FIXTURE` — plus
   serde derives and a JSON report rendering alongside the exact preserved text
   rendering.
2. `c1-cli` (bin): clap-driven (09.07), file-reading via 09.05 (stdin path preserved),
   tracing spans (09.03), the thiserror/anyhow seam (05.03.02) preserved.
3. Three-layer test suite; one printed CI workflow + gates table (S9-D12).

P3/P5/P6 are not reused; named as pattern sources only. Presentation per S5-D8:
mapping tables + method-level before/after + standalone demos; every file printed
inline with a file tree; never a replacement. Canonical P4 numbers preserved: 9-line
fixture → 7 entries; TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1; auth 2, cache 2, db 1,
disk 2; one failure at line 8. Every P4 error string preserved byte-for-byte; new
CLI/JSON messages are new surface, shown as additions.

### S9-D12 — CI and release presentation

09.09.01 prints one workflow file (`.github/workflows/ci.yml`) with the file tree, plus
a gates table: `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`,
`cargo doc`. Commands inside the YAML are file contents, not steps. MSRV policy named
(`rust-version` + resolver); publishing to crates.io stays a reading shape until
14.06.01.

### S9-D13 — visuals

Both planned visuals are Mermaid + tables; no asset requests.

1. 09.05.01: flowchart — File → BufReader buffer → lines; a table carries the buffering
   contracts. Labels plain quoted text; no angle brackets, no `<br/>`, no `%%{init}%%`.
2. 09.09.01: flowchart — workspace crate graph (c1-cli → c1-core, dev-deps); a table
   carries the CI gates.

`asset_manifest` stays at six pending rows; no new requests at structure time.

### S9-D14 — writing-time verification

Snapshot verified 2026-12-19 (§10). Still to verify at each page's writing time:

1. Current stable (every page; mandatory after 2026-12-24).
2. Crate versions and the exact API shapes used on that page (clap derive attributes,
   rand 0.10 signatures, tracing field sigils, serde attribute names,
   tracing-subscriber init path).
3. `std::io`/`fs`/`Path` API details and doc URLs; rustdoc Book subpages; API Guidelines
   checklist item names; Cargo profiles reference (opt-level, lto, codegen-units,
   panic, strip) and cargo bench wording.
4. `cargo tree`/`audit`/`deny` flags and output shapes; criterion's current shape if
   named with specifics.
5. clap MSRV: crates.io metadata for 4.6.10 says rust_version 1.85; the docs.rs
   front-page prose says 1.74 (stale). Use the crate metadata; re-check at writing.
6. Every cited URL live; Rspress build validity.

## 6. Glossary pointer discharges (Part 09 owners)

| #   | Pointer                          | Introduced | Discharged at |
| --- | -------------------------------- | ---------- | ------------- |
| 1   | Semver                           | 05.07.01   | 09.01.01      |
| 2   | Doc comment                      | 02.07.01   | 09.02.01      |
| 3   | Doc test                         | 05.05.01   | 09.02.01      |
| 4   | OsString / OsStr; PathBuf / Path | 06.02.01   | 09.05.01      |
| 5   | Feature (Cargo)                  | 05.07.01   | 09.06.01      |

Stay closed: `#[track_caller]` → 12.03.01; Self-referential struct (11.04 half) →
11.04.01; Default type parameter → 13.07.01; Const generic parameter → 12.04.01;
Fat pointer / Transparent representation → 13.03.01.

Merge observation: the uploaded GLOSSARY.md now ends at "Cross-arena handle confusion"
(08.07.02) and contains all 63 Part 08 rows — the state file's §11 merge gap appears
closed. Verify against the repo; do not re-emit Part 08 rows. Structure adds no
glossary rows.

## 7. Still closed during Part 09 (owners)

Threads, `Arc`/`Mutex`/`RwLock`, channels [Part 10]; async, Tokio, `Pin` [Part 11];
proc-macro authoring [Part 12 — using `#[derive]` and `#[instrument]` is fine];
`unsafe`, raw pointers, `MaybeUninit`, `NonNull`, `ManuallyDrop` [Part 13]; custom
allocators [13.07.01]; `no_std` [13.09.01]; advanced testing (property-based, fuzzing,
Miri, loom) [14.02.01]; performance engineering at depth [14.01.01]; security at depth
[14.05.01]; release engineering at depth [14.06.01]. std randomness (`Rng`/`SystemRng`)
still in FCP — excluded; the rand crate is the stable path.

## 8. Running examples — upgrade, never replace

All canonical data, shapes and error strings in PROJECT-STATE-09.md §7–§8 remain in
force. Part 09 upgrades:

1. 09.01.01 revisits P3/P4/P5 API surfaces as design case studies (mapping tables; no
   code changes).
2. 09.02.01 documents carried shapes (Sku, parse_reading, Report) — doc comments added
   around unchanged behavior.
3. 09.03.01 adds tracing around the P4 pipeline; printed report text unchanged.
4. 09.04.01 adds serde derives to P4-shaped types; the text rendering and every message
   preserved; JSON is a new, additional surface.
5. 09.05.01 lifts P4's input from stdin-only to files; the bundled FIXTURE and its
   numbers preserved.
6. 09.09.01 integrates all of the above as Capstone 1 (S9-D11).

Any change to a printed message is shown old/new side by side; none is planned.

## 9. Awaiting author confirmation

1. S9-D1 — snippet policy continues (recommended, in force).
2. S9-D3 — `cargo test` on 09.02.01 + 09.09.01 only (recommended, in force).
3. S9-D11 — Capstone 1 = two-crate workspace upgrading P4 (recommended, in force).

Proceeding with WRITE NEXT PAGE is taken as confirmation (S6-D1/S7-D1/S8-D1 precedent).

## 10. Verified source snapshot (2026-12-19)

| #   | Item                                       | Verified value                                                      | Source fetched                                         |
| --- | ------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Stable / beta / nightly                    | 1.100.1 / 1.101.0 due 2026-12-24 / 1.102.0 due 2027-02-04           | releases.rs (generated 2026-12-18); blog release index |
| 2   | thiserror                                  | 2.0.21                                                              | docs.rs/crate/thiserror/latest                         |
| 3   | anyhow                                     | 1.0.105                                                             | crates.io API                                          |
| 4   | serde                                      | 1.0.230 (derive feature)                                            | docs.rs/crate/serde/latest                             |
| 5   | serde_json                                 | 1.0.157                                                             | docs.rs/crate/serde_json/latest                        |
| 6   | tracing                                    | 0.1.45 (attributes default; MSRV 1.71)                              | crates.io API; docs.rs                                 |
| 7   | tracing-subscriber                         | 0.3.24 (env-filter, fmt, json features)                             | docs.rs/crate/tracing-subscriber/latest; docs.rs       |
| 8   | clap                                       | 4.6.10 (derive = dep:clap_derive; rust_version 1.85; edition 2024)  | crates.io API                                          |
| 9   | rand                                       | 0.10.5 (random/random_range/rng; TryRng/Rng/RngExt)                 | docs.rs/crate/rand/latest; docs.rs                     |
| 10  | time                                       | 0.3.55                                                              | docs.rs/crate/time/latest                              |
| 11  | chrono                                     | deprecated/unmaintained; migrate to jiff or time; RUSTSEC-2026-0543 | docs.rs/chrono/latest front page                       |
| 12  | cargo bench                                | #[bench] nightly-only; Criterion named; harness = false             | Cargo book cargo-bench page                            |
| 13  | cargo-audit / cargo-deny                   | exist; advisory DB / dependency-graph checks                        | rustsec.org; cargo-deny book                           |
| 14  | API Guidelines / rustdoc Book / Cargo Book | live                                                                | fetched                                                |

## 11. Next action

WRITE NEXT PAGE → 09.01.01 API Design (8 exercises, Vis = 0, prose-and-table heavy).
Then 09.02.01 … 09.09.01 in index order.
