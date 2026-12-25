# STRUCTURE-07 — Part 7 · Generics and Traits

Status date: 2026-12-15. Resolves PROJECT-STATE-07.md §14 (S7-D1 … S7-D12).
Read with: `writing_rules.md`, `page_index.md` (approved IDs, titles, order — unchanged),
`GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`. This record fixes slugs, navigation,
scope boundaries and the upgrade plan. It changes no ID, title or order.

## 1. Toolchain pin — re-verified 2026-12-15

- Stable **1.100.1** (2026-11-27), edition 2024. Verified via releases.rs and the official
  release-blog index (latest announcement: 1.100.1, Nov 27). Beta 1.101.0 due 2026-12-24,
  not shipped; nightly 1.102.0 due 2027-02-04. Pin unchanged; no `UPDATE REFERENCES` run.
- Re-verify before every page write: 1.101.0 lands mid-Part. If it ships, run
  `UPDATE REFERENCES` and record the new pin in the state file before continuing.
- Verified today, relevant to Part 07 (1.100.0 changelog via releases.rs; the Reference;
  the Edition Guide; std docs):
  - The never type `!` is stable in general type position; `Infallible` is now a type
    alias of `!`; never-type fallback is `!` on all editions. 07.09.01 teaches `!` as an
    ordinary stable type — no warning container, no history notes in the page.
  - The current term is **dyn compatibility** (the Reference notes it was formerly called
    object safety). 07.07.01 uses "dyn compatibility"; the older synonym may be named once
    as a search aid, not as a history lesson.
  - Edition-2024 RPIT capture: without `use<..>`, all in-scope generic parameters,
    including lifetimes, are captured; `use<..>` precise capturing is stable (added in
    1.82, all editions). 07.03.01 re-verifies against the Edition Guide at writing time.
  - 1.100.0 enabled the next trait solver in orphanck and checks dyn compatibility in
    more places: the rules are unchanged, diagnostics may differ. Flag for 07.02.01 and
    07.07.01.
- No Rust toolchain in the authoring environment (rustc, cargo, rustup all absent,
  checked today). Nothing in Part 07 is compiled unless that changes; every page review
  note says so.

## 2. Slugs and labels (derived from approved titles, never invented)

Part title (approved): **Generics and Traits** → folder `part-07-generics-and-traits`,
sidebar label `Part 7 · Generics and Traits`. Chapter labels are verbatim from
`page_index.md`; slugs are kebab-case with `/` replaced by `-`. Page slugs come from the
approved titles; the mini-project folder drops the "Mini-project PN:" prefix, following
`05-09-01-cli-tool` and `06-07-01-log-analyzer`.

| #     | Chapter label (approved) | Folder                      | Sidebar label             |
| ----- | ------------------------ | --------------------------- | ------------------------- |
| 07.01 | Generics                 | ch-01-generics              | 1 · Generics              |
| 07.02 | Traits                   | ch-02-traits                | 2 · Traits                |
| 07.03 | Bounds                   | ch-03-bounds                | 3 · Bounds                |
| 07.04 | Std traits               | ch-04-std-traits            | 4 · Std traits            |
| 07.05 | Operators/conversions    | ch-05-operators-conversions | 5 · Operators/conversions |
| 07.06 | Associated items         | ch-06-associated-items      | 6 · Associated items      |
| 07.07 | Trait objects            | ch-07-trait-objects         | 7 · Trait objects         |
| 07.08 | Advanced traits          | ch-08-advanced-traits       | 8 · Advanced traits       |
| 07.09 | Advanced types           | ch-09-advanced-types        | 9 · Advanced types        |
| 07.10 | HRTBs                    | ch-10-hrtbs                 | 10 · HRTBs                |
| 07.11 | Mini-project             | ch-11-mini-project          | 11 · Mini-project         |

Pages (folders created at WRITE PAGE, not now):

| ID       | Title (approved, verbatim)     | Page folder                         | Ex  | Vis                 |
| -------- | ------------------------------ | ----------------------------------- | --- | ------------------- |
| 07.01.01 | Generics                       | 07-01-01-generics                   | 10  | 1 Mermaid           |
| 07.02.01 | Defining Traits                | 07-02-01-defining-traits            | 10  | 1 Mermaid           |
| 07.03.01 | Bounds and impl Trait          | 07-03-01-bounds-and-impl-trait      | 10  | 0                   |
| 07.04.01 | Standard Traits                | 07-04-01-standard-traits            | 10  | 1 table             |
| 07.05.01 | Operators and Conversions      | 07-05-01-operators-and-conversions  | 10  | 0                   |
| 07.06.01 | Associated Items               | 07-06-01-associated-items           | 8   | 0                   |
| 07.07.01 | Trait Objects                  | 07-07-01-trait-objects              | 10  | 1 Mermaid + 1 table |
| 07.08.01 | Advanced Traits                | 07-08-01-advanced-traits            | 8   | 0                   |
| 07.09.01 | Advanced Types                 | 07-09-01-advanced-types             | 8   | 1 table             |
| 07.10.01 | Higher-Ranked Trait Bounds     | 07-10-01-higher-ranked-trait-bounds | 8   | 0                   |
| 07.11.01 | Mini-project P5: Plugin Engine | 07-11-01-plugin-engine              | 8   | 1 Mermaid           |

Totals: 11 pages, 100 exercises, 7 visuals (4 Mermaid + 3 tables), 0 asset requests.

Skeleton as created by STRUCTURE: 07 (page folders arrive at WRITE PAGE):

```text
docs/en/part-07-generics-and-traits/      "Part 7 · Generics and Traits"
  ├── _meta.json                          11 dir groups
  ├── ch-01-generics/                     "1 · Generics"            _meta.json []
  ├── ch-02-traits/                       "2 · Traits"              _meta.json []
  ├── ch-03-bounds/                       "3 · Bounds"              _meta.json []
  ├── ch-04-std-traits/                   "4 · Std traits"          _meta.json []
  ├── ch-05-operators-conversions/        "5 · Operators/conversions" _meta.json []
  ├── ch-06-associated-items/             "6 · Associated items"    _meta.json []
  ├── ch-07-trait-objects/                "7 · Trait objects"       _meta.json []
  ├── ch-08-advanced-traits/              "8 · Advanced traits"     _meta.json []
  ├── ch-09-advanced-types/               "9 · Advanced types"      _meta.json []
  ├── ch-10-hrtbs/                        "10 · HRTBs"              _meta.json []
  └── ch-11-mini-project/                 "11 · Mini-project"       _meta.json []
```

Frontmatter conventions for these pages: `location: Part 7 · Generics and Traits → N ·
<Chapter Label>`; `Prerequisites` is the immediate predecessor (07.01.01 ← 06.07.01);
07.10.01 additionally refreshes 03.09.01 (XPrereq) in prose. Quote any frontmatter value
containing a colon — notably the 07.11.01 title. D5-06/D6 lesson: confirm the repo's part
folder name against the root `_meta.json` before the first page write.

## 3. Navigation emission

- Part `_meta.json`: 11 dir groups, all `collapsible: true`, `collapsed: true`.
- Chapter `_meta.json`: `[]` until the chapter's first page exists. Page entries then use
  the plain page title as `label` (S6-D9), never an ID prefix.
- Page `_meta.json` at WRITE PAGE: `name: "lesson"`, `label: "Lesson"` / `"Exercises"`.
- Root: one append-only entry (emitted as a marked snippet in the response, not a rewrite).
- `_nav.json` untouched: `activeMatch: "^/part-"` already covers Part 07.
- No `index.mdx` anywhere: part and chapter folders are pure groups.
- Dir schema re-verified against the official Rspress auto-nav-sidebar docs today:
  `type`, `name`, `label`, `collapsible`, `collapsed`.

## 4. Resolutions S7-D1 … S7-D12

### S7-D1 — crate policy [AUTHOR CONFIRMATION REQUIRED]

Proposed: continue S5-D7/S5-D8 — snippet-based, self-contained. Code in `lesson.mdx`,
solution code in `exercises.mdx`; no `exercise/` or `solution/` folders. Rationale:
Parts 05–06 established the pattern; Part 07 is concept-dense and snippet-friendly; P5's
multi-file layout prints inline with a file tree. If the author rejects, fall back to
master-prompt §10 crates and re-plan before 07.01.01.

### S7-D2 — the three fixed trait shapes [RESOLVED]

07.02.01 opens `impl Trait for Type` without restriction and discharges the S5-D1
forward-reference notes. Method: a "here is what you were writing by hand" section
re-reads the Part 05 shapes (`impl From` from 05.02.01; `impl Display` and
`impl std::error::Error` from 05.03.01) as ordinary trait impls — mapping table plus one
standalone demo, never a re-derivation (S5-D6 framing). Contract depth lands where the
glossary points: Display/Debug/Error at 07.04.01, From/Into at 07.05.01. thiserror derives
stay as they are; proc-macro mechanics remain Part 12.

### S7-D3 — impl Iterator for OurType [RESOLVED]

Split ownership. 07.02.01 writes the first `impl Iterator for Cursor<'a>` (canonical shape
from 04.04.02/06.05.01), with `type Item = f64;` presented as a fixed shape
forward-referencing 07.06.01 — the S5-D1 policy applied once more, and the last fixed-shape
note in the book. 07.06.01 formalizes associated types and re-reads the same impl, fully
discharging the 06.05.01 deferral. Coherence angle: foreign trait + local type is the
permitted orphan-rule combination — a teaching moment.

### S7-D4 — generics retrofit [RESOLVED]

07.01.01 formalizes the reading shapes used since Part 04: `Option<T>`, `Result<T, E>`,
`Vec<T>`, `HashMap<K, V>`, `parse::<T>`, and the turbofish from 06.05.02. Const generics
intro connects `[T; N]` (02.03.01) and the P2/P3 fixed-array history; full treatment stays
at 12.04.01. Monomorphization is the cost model (zero-cost abstraction, 01.01.01); the
code-size trade-off is stated honestly. Pedagogical constraint: before bounds (07.03.01),
generic examples may only do what works for every `T` — no comparison or arithmetic on `T`.

### S7-D5 — standard-trait contracts [RESOLVED]

07.04.01 owns the contracts and what each derive generates. Derives were allowed since
Part 03; hand-written impls are unrestricted from 07.02.01. Revisits V4-08 (`Default`
bypassing a validating constructor — Port/Sku) and the `unwrap_or_default`/`or_default`
usages from Parts 04–06. Eq/Hash consistency connects to 06.03.01's "equal keys must hash
equally"; Ord/PartialOrd to 06.06.01's `total_cmp`.

### S7-D6 — dyn without Box [AUTHOR CONFIRMATION REQUIRED — touches the dependency graph]

Proposed: 07.07.01 teaches `&dyn Trait` only. `Box<dyn Trait>` and `Box<dyn Error>` remain
read-only shapes until 08.01.01 (the S5-D4 scope note still applies; its BASELINE-v1.0.md
log entry is still outstanding). Terminology: dyn compatibility (verified today).
Consequence: no owned heterogeneous collections in Part 07; P5 is handled by S7-D7.

### S7-D7 — P5's plugin registry [AUTHOR CONFIRMATION REQUIRED — depends on S7-D6]

Proposed: P5 (07.11.01) uses `&[&dyn Plugin]` — `main` builds concrete plugins, the
registry borrows them. The owned-registry upgrade (`Vec<Box<dyn Plugin>>`) is named as a
forward reference to 08.01.01, where it lands as a mapping table + method-level
before/after + standalone demo (S5-D8). P5 is test-heavy: the single `cargo test`
reminder (S7-D10).

### S7-D8 — deref coercion [RESOLVED]

Stays a reading shape until 08.02.01 (S6-D4 unchanged). 07.05.01 teaches `AsRef`/`Borrow`
as explicit conversion traits and separates them from `Deref` in a warning ("Borrow is
not Deref"); our code keeps explicit `as_slice()`/`as_str()`/`as_ref()`. No
`Deref`/`DerefMut` impls are written in Part 07.

### S7-D9 — edition-2024 and stability checks [RESOLVED as a writing-time checklist]

Two items verified today (§1): dyn compatibility terminology; never type `!` stable in
general position on the pin. Remaining checks at writing time: RPIT/APIT capture rules
and `use<..>` (07.03.01; Edition Guide read today, re-verify then); GAT stable scope
(07.06.01); auto-trait naming (07.08.01); orphan-rule diagnostics under the new solver
(07.02.01). See §11.

### S7-D10 — cargo test allowance [RESOLVED]

Single `cargo test` reminder on 07.11.01 only. All other Part 07 pages: plain `cargo run`,
one reminder near the top. Never `--bin`; never `cargo add` as a step.

### S7-D11 — depth bounds [RESOLVED]

GATs (07.06.01): one bounded motivating example (a lending iterator), no GAT design
patterns. HRTBs (07.10.01): `for<'a>` over callback/closure shapes from 06.04.01; no async
overlap — Part 11 owns `async fn` in traits. Each intro page states its boundary
explicitly. Const generics depth stays at 12.04.01; layout depth at 13.03.01.

### S7-D12 — Send/Sync [RESOLVED]

Named as auto traits at 07.08.01 (what auto traits are; structural derivation by the
compiler). Full treatment 10.03.01. No thread examples, no spawn, no move-for-thread
before Part 10.

## 5. Opening decisions — stopgaps Part 07 lifts

| Stopgap                                                            | Lifted at                                     | Form                           |
| ------------------------------------------------------------------ | --------------------------------------------- | ------------------------------ |
| Generic reading shapes (Option/Result/Vec/HashMap/parse/turbofish) | 07.01.01                                      | formalized                     |
| `impl Trait for Type` restricted to From/Display/Error (S5-D1)     | 07.02.01                                      | unrestricted; notes discharged |
| Fn/FnMut/FnOnce as fixed families (06.04.01)                       | 07.02.01                                      | revealed as traits             |
| `impl Iterator for OurType` deferred (S6-D3)                       | 07.02.01 (fixed Item shape) → 07.06.01 (full) | discharged                     |
| Derive-only standard traits                                        | 07.04.01                                      | contracts + hand-written impls |
| Newtype / type-alias intro (04.05.01)                              | 07.09.01                                      | full treatment                 |
| `dyn` read-only shapes (S5-D4)                                     | 07.07.01 (`&dyn` only, pending S7-D6)         | bounded opening                |
| Bounds and impl Trait                                              | 07.03.01                                      | new topic                      |
| Operator and conversion traits                                     | 07.05.01                                      | new topic                      |
| Associated items + GAT intro                                       | 07.06.01                                      | new topic                      |
| Supertraits, blanket impls, marker/auto traits, Sized/?Sized       | 07.08.01                                      | new topic                      |
| `for<'a>` HRTBs                                                    | 07.10.01                                      | bounded intro                  |

## 6. Still closed (unchanged)

`Box` (08.01.01); `Deref`/`DerefMut` impls (08.02.01); **`Drop` impls, `Option::take/replace`,
`mem::take/replace/swap` (08.03.01 — S3-D4 still holds)**; `Rc`/`Weak` (08.04.01);
`Cell`/`RefCell` (08.05.01); `Cow` (08.06.01); files and I/O (09.05.01); logging (09.03.01);
clap (09.07.01); threads and move-for-spawn (10.01.01); async (Part 11); procedural macros
(12.02.01); unsafe (Part 13). **Deref coercion stays a reading shape until 08.02.01.**

## 7. Running examples — upgraded, never replaced

Canonical data is unchanged: readings `[7.0, 21.5, -3.0]`; text `"héllo"`; P3 roster
A-1/B-2/C-3; the P4 fixture. Upgrades are mapping tables + method-level before/after +
standalone demos (S5-D8), framed per S5-D6 ("here is when that was acceptable"). Planned
anchors (not final content):

| Canonical shape                          | Upgrade                                                | Page                |
| ---------------------------------------- | ------------------------------------------------------ | ------------------- |
| Option/Result/Vec/HashMap reading shapes | declared as generic enums/structs; turbofish revisited | 07.01.01            |
| `[f64; 3]`, P3's `[Item; 3]` history     | const generics intro `[T; N]`                          | 07.01.01            |
| Part 05 impl From/Display/Error          | re-read as ordinary trait impls                        | 07.02.01            |
| Fn/FnMut/FnOnce families                 | trait receivers explained                              | 07.02.01            |
| `Cursor<'a>`                             | `impl Iterator`; Item formalized later                 | 07.02.01 → 07.06.01 |
| Derived traits on Stock/Level/Entry/Sku  | what derives generate; contracts                       | 07.04.01            |
| Port/Sku smart constructors              | TryFrom upgrade; Default warning (V4-08)               | 07.04.01 / 07.05.01 |
| Celsius/Fahrenheit, Point                | operator traits; From pairs                            | 07.05.01            |
| Sku/Label `as_str`                       | `AsRef<str>`/`Borrow<str>`                             | 07.05.01            |
| Newtype intro, type-alias contrast       | full; PhantomData; ZSTs; `!` and Infallible            | 07.09.01            |
| `Excerpt<'a>`, `Cursor<'a>`              | lifetimes + generics; `for<'a>` callbacks              | 07.10.01            |
| P4 report rendering                      | `&dyn` dispatch preview → P5 registry                  | 07.07.01 → 07.11.01 |

## 8. Glossary discharge map (the "full:" pointers Part 07 owns)

| Term(s)                                               | Owning page |
| ----------------------------------------------------- | ----------- |
| Fn, FnMut, FnOnce                                     | 07.02.01    |
| Display, Debug, Clone, unwrap_or_default, Error trait | 07.04.01    |
| From conversion (? path)                              | 07.05.01    |
| Iterator, Item (iterator)                             | 07.06.01    |
| Marker trait, DST                                     | 07.08.01    |
| Newtype, Type alias, Never type, ZST                  | 07.09.01    |
| Outlives bound ('a: 'b)                               | 07.10.01    |

Glossary rows are appended per page at WRITE PAGE (append-only). Part 06 rows are already
merged in the uploaded GLOSSARY.md; do not re-emit them.

## 9. Visual plan — 7 planned, all text-native, 0 asset requests

| Page     | Planned              | Decision                                                                                                 |
| -------- | -------------------- | -------------------------------------------------------------------------------------------------------- |
| 07.01.01 | monomorphization     | Mermaid flowchart: one generic source → per-type instantiations                                          |
| 07.02.01 | impl resolution      | Mermaid flowchart: call → inherent impl → trait impls in scope                                           |
| 07.04.01 | trait map            | table: trait → what it powers → derive → contract (06.03.02 precedent)                                   |
| 07.07.01 | vtable + fat pointer | one Mermaid (fat pointer → data pointer + vtable → method slots) + one static-vs-dynamic trade-off table |
| 07.09.01 | ZST layout           | size table (`size_of` comparisons) + annotated code                                                      |
| 07.11.01 | plugin architecture  | Mermaid flowchart: host → borrowed registry → dyn Plugin → concrete plugins                              |

Mermaid rules per writing_rules §4: no `%%{init}%%`, no `<br/>`, plain quoted labels, no
angle brackets or ampersands inside labels. No asset requests; the pending list is
unchanged (BUGS-001, MOVES-001, BORROW-001, VEC-001).

## 10. Commands, cross-references, exercises

- `cargo test` single reminder on 07.11.01 only; plain `cargo run` elsewhere (S7-D10).
- Sparse cross-references in plain prose (S6-D10); official-doc links verified per page.
- 100 exercises per the §2 table; rising difficulty within each page; the ten categories
  spread across the Part; open-ended problems included; every exercise has its own
  `:::details Solution` directly beneath it; numeric labels only; GFM task list at the end.

## 11. Writing-time verification items (V7)

| ID    | Item                                                                           | Page     | Status                                             |
| ----- | ------------------------------------------------------------------------------ | -------- | -------------------------------------------------- |
| V7-01 | Stable pin 1.100.1; 1.101.0 due 2026-12-24                                     | all      | verified 2026-12-15                                |
| V7-02 | Dyn compatibility terminology and rules                                        | 07.07.01 | verified today (Reference)                         |
| V7-03 | `!` stable in general position; Infallible alias; fallback `!` on all editions | 07.09.01 | verified today (1.100.0 changelog; std never page) |
| V7-04 | Edition-2024 RPIT/APIT capture; `use<..>`; impl_trait_overcaptures lint        | 07.03.01 | Edition Guide read today; re-verify at writing     |
| V7-05 | GAT stable scope (believed 1.65); intro boundary                               | 07.06.01 | writing-time check                                 |
| V7-06 | Orphan-rule diagnostics under the next solver (orphanck, 1.100.0)              | 07.02.01 | writing-time check                                 |
| V7-07 | Closure capture precision in `if let` (1.100.0 compat note) vs V6-13           | 07.02.01 | cross-check at writing                             |
| V7-08 | Iterator min/max Ord-method change (1.100.0 compat note) vs V6-23              | 07.04.01 | cross-check at writing                             |

Per-page numeric spot-checks and compiler-output flags are logged at WRITE PAGE as usual.
The 1.100.0 blog-post URL did not resolve in this session (both forms); the changelog was
verified via releases.rs/docs/1.100.0/ instead. Re-check the blog URL at UPDATE REFERENCES.

## 12. Confirmations awaited, then next action

1. S7-D1 (snippet-based), S7-D6 (`&dyn` only), S7-D7 (`&[&dyn Plugin]` registry) need
   explicit author confirmation before 07.01.01 is written.
2. Carried author actions: D6-01 … D6-03 decisions; the S5-D4 scope note in
   BASELINE-v1.0.md; confirm the Part 06 folder name against the root `_meta.json`.
3. On confirmation: `WRITE NEXT PAGE` → 07.01.01 Generics (10 exercises, 1 Mermaid).
