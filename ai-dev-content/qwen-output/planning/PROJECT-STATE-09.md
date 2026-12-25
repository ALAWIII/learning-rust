# PROJECT-STATE-09 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-08.md`. **Self-contained**: no HANDOFF file and no earlier
`PROJECT-STATE-*` or `structure-*` record is required. Everything still load-bearing is here.
Status date: 2026-12-18 (close of Part 08).

Read with: `writing_rules.md` (static writing/formatting contract), `page_index.md`
(approved 160-page split), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.

## 1. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative. The author edits every page.
3. This file (mutable state) → `writing_rules.md` (static rules) → `page_index.md`
   (IDs, titles, order — never change) → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.
4. `writing_rules.md` overrides `master-prompt.md` §8/§10 wherever they conflict (lesson
   naming, crate policy, section list, numbering, solution placement, meta emission).
5. `STYLE-ANCHOR.md`'s alphabetic `(a)(b)(c)` labels are superseded — numeric only.
6. S7-D13 overrides `writing_rules.md` §6's section list (topic sections, no isolated
   worked-examples section). S8-D15 overrides the review-note output form for glossary rows.

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

Pin: **1.100.1 / edition 2024**.

1. Verified live 2026-12-15 (releases.rs + official release-blog index).
2. Re-verified live 2026-12-17 at `STRUCTURE: 08` and again at 08.01.01: releases.rs
   snapshot generated 2026-12-17 reported Stable 1.100.1, Beta 1.101.0 due **2026-12-24**,
   Nightly 1.102.0 due 2027-02-04; the blog index's newest announcement was 1.100.1
   (2026-11-27).
3. Browsing became **unavailable from 08.02.01 onward** (extractor tool absent from the
   toolset). Pages 08.02.01–08.07.02 state the assumption in their review notes: pin
   unchanged because the next stable was still future at writing time (2026-12-18).
4. **The next session is very likely past 2026-12-24. Re-verify before writing anything.**
   If 1.101.0 (or later) shipped, run `UPDATE REFERENCES`, record the new pin here, and
   re-check every version-sensitive claim in §10.6 that touches `Box`, `Rc`, `RefCell`.
5. If browsing is unavailable, say so in the review note and state the assumption.

### 3.1 Facts verified by actual fetch (do not re-litigate)

| #   | Fact                                                                                                                                                                                                                                                                                                                                      | Source fetched                                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Stable 1.100.1; beta 1.101.0 due 2026-12-24; nightly 1.102.0 due 2027-02-04                                                                                                                                                                                                                                                               | releases.rs; blog release index                        |
| 2   | Never type `!` stabilized in 1.100.0, general type position                                                                                                                                                                                                                                                                               | releases.rs/docs/1.100.0/                              |
| 3   | `Infallible` is now a type alias of `!`                                                                                                                                                                                                                                                                                                   | 1.100.0 changelog                                      |
| 4   | Never-type fallback changed to `!` on all editions                                                                                                                                                                                                                                                                                        | 1.100.0 changelog                                      |
| 5   | Custom allocators stabilized: `std::alloc::Allocator`, `Global`, `System`, `Box::new_in`, `Vec::new_in`, `Vec::with_capacity_in`, `Box::allocator`, `Vec::allocator`                                                                                                                                                                      | 1.100.0 changelog                                      |
| 6   | Also new in 1.100.0: `Box::take`, `Box::map`, `Rc::map`, `Arc::map`, `Vec::from_fn`, `trim_prefix`/`trim_suffix`, `bool::toggle`, `mem::DropGuard`, `mem::conjure_zst`, `UnsafeCell::replace`                                                                                                                                             | 1.100.0 changelog                                      |
| 7   | Next trait solver default in orphanck; dyn compatibility checked in more places; closures capture `if let` places more precisely; `box` patterns no longer parse                                                                                                                                                                          | 1.100.0 compatibility notes                            |
| 8   | Current term is **dyn compatibility** (formerly "object safety")                                                                                                                                                                                                                                                                          | Reference items/traits.html                            |
| 9   | Trait-object page is `types/trait-object.html` (**singular**); plural 404s                                                                                                                                                                                                                                                                | Reference                                              |
| 10  | Edition 2024: RPIT captures all in-scope generics incl. lifetimes; `use<..>` stable since 1.82; `impl_trait_overcaptures` lint                                                                                                                                                                                                            | Edition Guide RPIT page                                |
| 11  | `pub struct Vec<T, A = Global> where A: Allocator`                                                                                                                                                                                                                                                                                        | std Vec page                                           |
| 12  | `Vec` of ZSTs never allocates; capacity reported as `usize::MAX`                                                                                                                                                                                                                                                                          | std Vec page                                           |
| 13  | Const params: integers, `char`, `bool`; lifetimes first, then type/const intermixed                                                                                                                                                                                                                                                       | Reference items/generics.html                          |
| 14  | `for` in a where clause introduces higher-ranked **lifetime** params only                                                                                                                                                                                                                                                                 | Reference items/generics.html                          |
| 15  | Rspress `DirSideMeta`: `type`, `name`, `label`, `collapsible`, `collapsed` (+ optional icon/tag/overviewHeaders/context)                                                                                                                                                                                                                  | Rspress auto-nav-sidebar docs                          |
| 16  | Reference _Destructors_: two-phase destructor; locals reverse declaration; struct and active-variant fields declaration order; tuple/array/owned-slice first-to-last; closure captures unspecified; params drop last, reverse order; `mem::forget` safe; non-unwinding exit skips destructors; types may not rely on `Drop` for soundness | Reference destructors.html (fetched 2026-12-17)        |
| 17  | Reference _Trait objects_: DSTs behind a pointer; fat pointer = data + vtable; vtable per type                                                                                                                                                                                                                                            | Reference types/trait-object.html (fetched 2026-12-17) |
| 18  | std `Box<T, A = Global>` uniquely owns a heap allocation; `downcast` on `Box<dyn Any>`                                                                                                                                                                                                                                                    | std Box page (fetched 2026-12-17)                      |
| 19  | Book 15.1 E0072 transcript: "recursive type has infinite size"; help suggests `Box`, `Rc`, or `&`                                                                                                                                                                                                                                         | Book ch15-01 (fetched 2026-12-17)                      |
| 20  | Book 9.2: `main` may return `Result<(), Box<dyn Error>>`; exit 0 on `Ok(())`, nonzero on `Err`                                                                                                                                                                                                                                            | Book ch09-02 (fetched 2026-12-17)                      |
| 21  | Still in stabilization FCP at 2026-12-17, therefore **excluded**: `Vec::repeat`, `Box::new_uninit_in`/`new_zeroed_in`, the `refcell_try_map` family                                                                                                                                                                                       | releases.rs                                            |

The 1.100.0 blog-post URL 404s in both `/2026-11-12/Rust-1.100.0/` and `.html` forms; the
changelog was read at `releases.rs/docs/1.100.0/`. Re-check the blog URL at the next
`UPDATE REFERENCES`.

No `rustc`/`cargo`/`rustup` in the authoring sandbox (checked 2026-12-15: all absent).
**Nothing in Parts 03–08 has ever been compiled.**

## 4. Progress

| Part | Pages | Exercises | Visuals                                 | Status                           |
| ---- | ----- | --------- | --------------------------------------- | -------------------------------- |
| 01   | 7     | —         | —                                       | author-approved                  |
| 02   | 9     | —         | —                                       | author-approved                  |
| 03   | 10    | —         | 3 asset requests                        | complete; nothing compiled       |
| 04   | 8     | 61        | 5 Mermaid                               | complete; awaiting author review |
| 05   | 11    | 87        | 5 Mermaid                               | complete; awaiting author review |
| 06   | 9     | 76        | 5 Mermaid + tables + 1 asset request    | complete; awaiting author review |
| 07   | 11    | 100       | 4 Mermaid + 3 tables                    | complete; awaiting author review |
| 08   | 8     | 68        | 6 Mermaid + 2 tables + 2 asset requests | complete; awaiting author review |

**Total: 73 of 160 pages written. Next unfinished page: 09.01.01 API Design.**

### Part 08 per-page record

| ID       | Title                     | Tier         | Ex  | Visual discharge                             |
| -------- | ------------------------- | ------------ | --- | -------------------------------------------- |
| 08.01.01 | Box                       | Core         | 8   | Mermaid: stack pointer → heap value          |
| 08.02.01 | Deref                     | Core         | 8   | Mermaid: coercion chain converging on `&str` |
| 08.03.01 | Drop and RAII             | Core         | 10  | Table: §4 drop-order trace                   |
| 08.04.01 | Rc and Weak               | Intermediate | 10  | Mermaid ownership graph + asset **RC-001**   |
| 08.05.01 | Interior Mutability       | Intermediate | 10  | Mermaid: RefCell borrow states               |
| 08.06.01 | Cow                       | Intermediate | 8   | Tables only (Vis = 0)                        |
| 08.07.01 | Linked Lists Done Right   | Intermediate | 7   | Mermaid node chain + asset **LIST-001**      |
| 08.07.02 | Trees, Graphs, and Arenas | Intermediate | 7   | Mermaid arena layout + trade-offs table      |

Totals: 68 exercises, 10 planned visuals discharged as 6 Mermaid + 2 text-native tables +
2 asset requests. **P6 delivered** at 08.07.02 as `p6-arena` (lib), 6 tests
(3 unit / 2 integration / 1 doc).

### Part 08 tree as built

```text
docs/en/part-08-smart-pointers-and-resource-management/   "Part 8 · Smart Pointers and Resource Management"
  ├── ch-01-box/                       "1 · Box"
  │   └── 08-01-01-box/
  ├── ch-02-deref/                     "2 · Deref"
  │   └── 08-02-01-deref/
  ├── ch-03-drop/                      "3 · Drop"
  │   └── 08-03-01-drop-and-raii/
  ├── ch-04-rc-weak/                   "4 · Rc/Weak"
  │   └── 08-04-01-rc-and-weak/
  ├── ch-05-interior-mutability/       "5 · Interior mutability"
  │   └── 08-05-01-interior-mutability/
  ├── ch-06-cow/                       "6 · Cow"
  │   └── 08-06-01-cow/
  └── ch-07-data-structures/           "7 · Data structures"
      ├── 08-07-01-linked-lists-done-right/
      └── 08-07-02-trees-graphs-and-arenas/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json` — nothing else.
Root entry emitted once as an append-only snippet: name
`part-08-smart-pointers-and-resource-management`, label
`Part 8 · Smart Pointers and Resource Management`, `collapsible: true`, `collapsed: true`.
**Confirm the repo's Part 08 folder name against the root `_meta.json`** (the D5-06 lesson:
the author shortened Part 05's folder mid-Part).

Navigation conventions in force: part label `Part N · <Title>`; chapter label
`C · <Chapter Label>`; chapter `_meta.json` page entries use the **plain page title** as
`label`; page `_meta.json` is `[{file lesson Lesson},{file exercises Exercises}]`; all
groups `collapsible: true`, `collapsed: true`; `_nav.json` untouched (`activeMatch: "^/part-"`).

### Earlier trees (unchanged)

```text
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

## 5. Standing author decisions

### Carried from Parts 03–04

1. S3-D1 (named-field-only struct stopgap) — lifted at 04.01.01.
2. S3-D3 (single sanctioned minimal `impl`) — lifted at 04.01.01.
3. **S3-D4 (no `Drop` impls) — LIFTED at 08.03.01.** `Drop` impls, `Option::take/replace`,
   `mem::take/replace/swap` are all open from that page. `mem::drop` opened at 08.01.01.
4. S4-D1 — combinators-first at 04.03.01; closure-taking half lifted at 06.04.01.
5. S4-D2 — builders before `Option`; the `Option`-field upgrade was 04.03.01 Ex 7.
6. S4-D3 — `Excerpt` expanded in place; `Reading`/`Sample` reused unchanged.
7. S4-D4 — Part-04 closed list with owners; P2's fixed arrays lifted at 06.01.01.

### Part 05 (S5-D1 … S5-D8)

1. S5-D1 — narrow staged trait-impl lift; discharged at 07.02.01, contracts at 07.04/07.05.
2. S5-D2 — superseded by S5-D7.
3. **S5-D3 — command allowance.** `cargo test` is the single reminder on test-heavy pages
   only: 05.04.01, 05.05.01, 05.09.01, 06.07.01, 07.11.01, **08.07.02**. All other pages:
   one plain `cargo run`. 05.08.01 used `RUST_BACKTRACE=1 cargo run`. Never `--bin`; never
   `cargo add` as a step.
4. S5-D4 — concrete error enums only in Parts 05–06; superseded for `dyn` by S7-D6 and for
   `Box<dyn Error>` by S8-D3 (opened 08.01.01). **Scope note still to log in
   `planning/BASELINE-v1.0.md`**: `page_index.md` lists `Box<dyn Error>` in 05.03.01's scope;
   treatment moved to 08.01.01. IDs/titles/order unchanged.
5. S5-D5 — testing before modules. Resolved.
6. **S5-D6 — framing, not condemnation.** Never "those pages were wrong"; always "here is
   when that was acceptable".
7. **S5-D7 — snippet-based (author override).** Code examples inside `lesson.mdx`; solution
   code inside `exercises.mdx`. No `exercise/` or `solution/` crate folders are emitted.
   Layout-heavy topics teach structure as annotated code blocks and file trees inside MDX.
8. **S5-D8 — self-contained examples (author override).** Every lesson example is a complete
   standalone program, or complete items plus a `main` on the same page. Multi-file topics
   print every file inline. Within-page reuse is allowed; cross-page project memory is not.
   Migrations of a running project are mapping tables + method-level before/after + a
   standalone demo. Exercises follow the same spirit.

### Part 06 (S6-D1 … S6-D10) — all resolved

S6-D1 snippet-based confirmed · S6-D2 closure ban held to 06.03.02, payoff 06.04.01 ·
S6-D3 first `impl Iterator` at 07.02.01, formalized 07.06.01 · **S6-D4 deref coercion was a
reading shape; discharged at 08.02.01** · S6-D5 06.04.01 owned closure combinators and
`map_err`/`with_context` retrofits · S6-D6 iterator invalidation shown at 06.01.01 and
06.05.01 · S6-D7 P4 reads stdin or its bundled `FIXTURE` · S6-D8 `cargo test` on 06.07.01
only · **S6-D9 sidebar label form** (plain page title in chapter meta) · **S6-D10 sparse
cross-references** (plain prose, no page-ID litter; frontmatter and Further reading keep
required IDs/links).

### Part 07 (S7-D1 … S7-D13) — all resolved

S7-D1 snippet-based · S7-D2 `impl Trait for Type` opened 07.02.01 · S7-D3 associated-type
split (07.02.01 fixed shape → 07.06.01 formal) · S7-D4 generics formalized 07.01.01 ·
S7-D5 standard-trait contracts 07.04.01 · S7-D6 `&dyn` only in Part 07 · S7-D7 P5 borrowed
registry · S7-D8 no `Deref` impls in Part 07 · S7-D9 writing-time checks · S7-D10 `cargo test`
on 07.11.01 only · S7-D11 GATs and HRTBs are bounded intros · S7-D12 `Send`/`Sync` named only.

**S7-D13 (author instruction, overrides `writing_rules.md` §6).** "Worked examples" means
**spread examples through the page inside the section that explains them** — never an
isolated `## Worked examples` section. Shape: numbered H2 **topic** sections
(why → mental model → topic sections carrying their own programs → engineering notes →
common misconceptions → summary + `### Self-check` → `## N. 📚 Further reading`).
10–12 numbered H2s. The author removed the two isolated sections from 07.01.01 and
07.02.01 personally — do not re-emit or "fix" them.

### Part 08 (S8-D1 … S8-D15) — all resolved

Resolved in `planning/structure-08.md`. S8-D1/D3/D11 were flagged for confirmation; the
author confirmed by proceeding (the S6-D1/S7-D1 precedent).

1. **S8-D1** — continue snippet-based (S5-D7/S5-D8). Part 09 re-confirms (S9-D1).
2. **S8-D2** — `mem::drop` allowed from 08.01.01 (free function, not a `Drop` impl).
   S3-D4 otherwise held through 08.02.01 and **lifted at 08.03.01**.
3. **S8-D3** — 08.01.01 discharged both owned-pointer promises: P5's owned registry
   `Vec<Box<dyn Plugin>>` (mapping table + before/after + standalone demo) and
   `Box<dyn Error>` (library-vs-application strategy revisited against anyhow).
4. **S8-D4** — deref coercion opened at 08.02.01: `Deref`/`DerefMut` impls, chains, the
   method ladder, Deref polymorphism as an anti-pattern. **House policy: smart pointers
   coerce; domain newtypes keep explicit accessors; our examples prefer `as_slice()` /
   `as_str()` and `&*x` when the pointee must be named.**
5. **S8-D5** — 08.03.01 scope: two-phase destructor; order rules; `Copy`+`Drop` exclusivity
   (E0184); move-out-of-`Drop` rejection (E0509); conditional init and drop flags
   (implementation detail); `mem::drop` vs scope end; `take`/`replace`/`swap`; RAII guards.
   `Box::take` named as a reading shape only (signature unverified).
6. **S8-D6** — 08.04.01: explicit `Rc::clone(&x)` house form; counts as inspection aids;
   `downgrade`/`upgrade`; `Weak::new`; cycles leak safely; `make_mut` (strong-only demo);
   `Rc` not `Send`/`Sync`. `Rc::new_cyclic` reading shape; `Rc::map`/`Arc::map` omitted;
   persistent `Rc` list deferred and named at 08.07.01.
7. **S8-D7** — 08.05.01: `Cell` whole-value ops; `RefCell` guards; `try_borrow`/`try_borrow_mut`;
   conflict panic; `Rc<RefCell<T>>`; `UnsafeCell` named never used; `refcell_try_map` excluded.
8. **S8-D8** — 08.06.01: `Cow`, `ToOwned`, `to_mut`, `into_owned`, `from_utf8_lossy`;
   P4 `Entry<'a>` upgraded to `Cow` fields with `into_owned` for the streaming case.
9. **S8-D9** — 08.07.01: `Option<Box<Node<T>>>` list, `take`-based push/pop, the three
   iterators, recursive-drop overflow and the iterative `Drop`. **First adapted source**
   (Too Many Linked Lists) — register row + visible attribution emitted.
10. **S8-D10** — 08.07.02 is **P6**: index arena, `Handle<T>` upgrade, adjacency lists,
    stale handles, generation counters + free list.
11. **S8-D11** — `cargo test` single reminder on **08.07.02 lesson only**; its exercises
    file carries one `cargo run` reminder. 08.07.01 back-references the testing pages.
12. **S8-D12** — `Send`/`Sync` named with reasons; `Arc` named as the thread-safe sibling;
    no thread examples, no `spawn`, no `Mutex`/`RwLock`.
13. **S8-D13** — closed in Part 08 (owners in brackets): raw pointers and
    `Box::into_raw`/`from_raw` [13.02/13.05], `NonNull`/`MaybeUninit`/`ManuallyDrop` [13.05.01],
    `UnsafeCell` usage [13.04], `Pin`/`Unpin` [11.04.01], custom allocators and `Box::new_in`
    [13.07.01 — reading shape only], threads [Part 10], async [Part 11], proc macros [Part 12],
    `unsafe` [Part 13], files and I/O [09.05.01], logging [09.03.01], clap [09.07.01].
    `Box::leak` allowed and used at 08.01.01.
14. **S8-D14** — writing-time verification list; unresolved items became V8 spot-checks (§10.6).
15. **S8-D15 (author instruction, 2026-12-18).** **Glossary append rows are emitted as raw
    markdown inside a fenced code block (copyable), never as a rendered table in the review
    note.** Manifest rows get the same treatment. Applies to every page from 08.01.01 onward.

## 6. What Part 08 discharged (do not redo)

| #   | Promise                                                                            | Discharged at |
| --- | ---------------------------------------------------------------------------------- | ------------- |
| 1   | `Box`, heap allocation, recursive types                                            | 08.01.01      |
| 2   | `Vec<Box<dyn Plugin>>` owned registry (named 07.11.01)                             | 08.01.01      |
| 3   | `Box<dyn Error>` (S5-D4 scope note)                                                | 08.01.01      |
| 4   | `'static` from deliberate leaks (`Box::leak`)                                      | 08.01.01      |
| 5   | `Deref`/`DerefMut`, coercion chains, method ladder (S6-D4, S7-D8)                  | 08.02.01      |
| 6   | `Drop` impls, order, `mem::drop/take/replace/swap`, `Option::take/replace` (S3-D4) | 08.03.01      |
| 7   | `Rc`, `Weak`, cycles and leaks                                                     | 08.04.01      |
| 8   | `Cell`, `RefCell`, runtime borrow checking; the cycle **constructed and observed** | 08.05.01      |
| 9   | `Cow`; borrowed-or-owned APIs; lossy conversion                                    | 08.06.01      |
| 10  | Safe linked lists; self-referential workaround (owning-pointer half)               | 08.07.01      |
| 11  | Trees, graphs, arenas — **P6**; self-referential workaround (index half)           | 08.07.02      |

Glossary `(full: X)` pointers now satisfied: Drop → 08.03.01; Deref coercion → 08.02.01;
Borrowed-or-owned API → 08.06.01; Lossy conversion → 08.06.01; Owned registry → 08.01.01;
Clone-on-write (make_mut) → 08.06.01. **Self-referential struct**: the 08.07 half is fully
discharged; **11.04.01 remains**. `Fat pointer` full stays 13.03.01.

## 7. Running examples — reuse, never replace

### Canonical data

1. Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
   Sorted `[-3.0, 7.0, 21.5]`. Doubled `[14.0, 43.0, -6.0]`. Sum after `push(12.0)` = `37.5`.
2. Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0,1,3,4,5,6; bytes
   `68 C3 A9 6C 6C 6F`. (Established canonical datum; the English-only rule targets stray
   non-English words, not this deliberate UTF-8 test string.)
3. P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available
   `5 → 12` after `reserve A-1` then `restock B-2 10`. Rendering `"{sku} {Stock:?}"` plus
   `" reorder"` when `needs_restock`. `LOW_STOCK = 5`.
4. P4 fixture: 9 lines (6 valid, 1 blank, 1 unknown level, 1 valid) → 7 entries; levels
   TRACE 1, DEBUG 1, INFO 2, WARN 2, ERROR 1; services auth 2, cache 2, db 1, disk 2; one
   failure at line 8.
5. P5 readings pipeline: `[7.0, 21.5, -3.0]` → `Scale(2.0)` → `[14.0, 43.0, -6.0]` →
   `DropNegatives` → `[14.0, 43.0]` → `RejectAbove(50.0)` passes. Count 2, total 57.
6. P6 canonical tree: root `A-1`, children `B-2` and `C-3`, `D-4` under `B-2`;
   `subtree_size(root) = 4`, `depth(d) = 2`. Canonical graph `a→b→c→a` plus `a→d`:
   reachable from `a` all true; from `d` only `d`.

### Canonical shapes (reprint, do not reinvent)

```rust
fn parse_reading(text: &str) -> Result<f64, &'static str>  // "empty input"; "not a number"
fn mean(readings: &[f64]) -> Option<f64>
enum ReadingError { Empty, NotANumber(std::num::ParseFloatError) }
enum ReportError { BadReading(ReadingError), NoReadings }
enum Stock { Available(u32), Reserved(u32), Sold(u32) }
enum Event { Reserve, Release, Sell, Restock(u32) }
enum StockError { NothingToReserve, RestockMustBePositive, RestockOverflows, SoldIsFinal, TransitionNotAllowed }
fn transition(stock: Stock, event: Event) -> Result<Stock, StockError>
mod sku { pub struct Sku(String); /* private field, pub new, pub as_str */ }
// P3: p3-core (lib) + p3-cli (lib + bin); Command, CommandError, parse_command, apply_command
// P4: p4-log-analyzer (lib + bin); Level, Entry<'a>, ParseError, parse_entry, Report<'a>, analyze, FIXTURE
//     08.06.01 upgrade: Entry<'a> fields become Cow<'a, str>; into_owned -> Entry<'static>
// P5: p5-plugin-engine (lib); Named, Plugin, PluginError, StageError, Batch, Engine<'a>,
//     Scale, DropNegatives, RejectAbove; registry &'a [&'a dyn Plugin]
//     08.01.01 upgrade: Engine (no lifetime) with registry Vec<Box<dyn Stage>> + register
// P6: p6-arena (lib); Handle<T> (index + PhantomData<T>, manual Clone/Copy/PartialEq/Eq/Debug),
//     Arena<T> (new/add/get/try_get/parent/children/len/is_empty/subtree_size),
//     Graph (new/add_node/add_edge/neighbors/reachable); Node<T> private
```

Also carried: `Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`,
`Cursor<'a>`, `Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder, `Pair<T>`,
`Slot<T>`, `Window<'a, T>`, `Handle<T>`, `Table<T>`, `Batch`, `Engine<'a>`,
`Summarize`/`Named` traits.

New in Part 08 and reusable: `Heap<T>` (teaching pointer over `Box<T>`), `Tag`/`Stage`
(printing guards), `Session`, `Holder`, `Buffer`, `Restore<'a>` (RAII guard), `Counter`/
`Tally`/`Hits` (`Cell<u32>`), `SharedReadings`, `SharedLog`, `Memo` (memoized fib),
`Lease`, `Message<'a>` (Cow field), `List<T>`/`Node<T>`/`Link<T>`/`Iter`/`IterMut`/`IntoIter`,
`GenId`/`GenSlot<T>`/`GenArena<T>`, `Graph` (adjacency).

**Reconciliation flag (extends D7-05):** `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>`,
`Handle<T>` and every Part-08 type above were defined self-contained from documented
behaviour, not quoted from the repo. Reconcile against the author's carried definitions.
`Handle<T>`'s marker parameter is the **value** type in Part 08 (`Handle<&str>` indexes
`Arena<&str>`); confirm that matches the advanced-types page's shape.

Not carried into P3 (deliberate): `Damaged(u32)` / `Event::Damage` / `"damaged is final"`;
`Store::counts`; `Script` / `run`.

## 8. Error-string registry

Every string an earlier page printed. Never silently change one. If a change alters a
printed message, show old and new side by side.

| #   | String                                                                                                                 | Owner / status                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | empty input                                                                                                            | `ReadingError::Empty`; preserved through 08.01.01                     |
| 2   | not a number                                                                                                           | `ReadingError::NotANumber`; preserved through 08.01.01                |
| 3   | could not read a value                                                                                                 | retired at 05.02.01; old/new table shown                              |
| 4   | no readings                                                                                                            | `ReportError::NoReadings`; reused by `PluginError::NoReadings`        |
| 5   | sku is blank                                                                                                           | `InventoryError::BlankSku` / `SkuError::Blank`                        |
| 6   | unknown sku                                                                                                            | `InventoryError::UnknownSku`                                          |
| 7   | nothing to reserve                                                                                                     | `InventoryError::NothingToReserve`                                    |
| 8   | restock must be positive                                                                                               | `InventoryError::RestockMustBePositive`                               |
| 9   | restock overflows the count                                                                                            | `InventoryError::RestockOverflows`                                    |
| 10  | sold is final                                                                                                          | `InventoryError::SoldIsFinal`                                         |
| 11  | transition not allowed                                                                                                 | `InventoryError::TransitionNotAllowed`                                |
| 12  | damaged is final                                                                                                       | not migrated                                                          |
| 13  | privileged port                                                                                                        | `PortError::PrivilegedPort`                                           |
| 14  | out of range                                                                                                           | `PortError::OutOfRange`; reused by `PluginError::OutOfRange`          |
| 15  | need exactly three readings                                                                                            | Part 05                                                               |
| 16  | unknown command, not a count, expected: `<command> <sku> [count]`                                                      | P3 `CommandError`                                                     |
| 17  | duplicate sku                                                                                                          | Part 05; reused unchanged in Part 06                                  |
| 18  | negative reading, not finite                                                                                           | Part 05/06 pipelines; `not finite` reused by `PluginError::NotFinite` |
| 19  | empty line, expected: TIMESTAMP LEVEL SERVICE MESSAGE, unknown level                                                   | P4 `ParseError`                                                       |
| 20  | available: {n} / reserved: {n} / sold: {n}                                                                             | `Summarize` for `Stock`; `Display` for `Stock`                        |
| 21  | stage {name}: {cause}                                                                                                  | `StageError`, e.g. `stage reject-above: out of range`                 |
| 22  | [scale] / [drop-negatives] / [reject-above] / [upper] / [lower] / [offset]                                             | `Plugin::banner` default method                                       |
| 23  | {name}: {summary}                                                                                                      | `Summarize::headline`                                                 |
| 24  | P5 report: `[scale] 3 -> 3\n[drop-negatives] 3 -> 2\n[reject-above] 2 -> 2\ncount 2\ntotal 57\n`                       | asserted as whole text in 07.11.01 tests                              |
| 25  | `[scale] 3 -> 3` / `[drop-negatives] 3 -> 2` / `[14.0, 43.0]` / `count 2` / `total 57`                                 | 08.01.01 owned-registry demo (two stages only; P5 text unchanged)     |
| 26  | `drop {name}` / `dropping {name}` / `session end` / `holder end` / `buffer closed` / `reclaim {name}` / `{label}: {n}` | Part 08 guard and destructor traces                                   |
| 27  | `already borrowed: BorrowMutError`                                                                                     | 08.05.01 conflict panic — **paraphrased and flagged**, not a promise  |
| 28  | `child sees parent {bool}` / `parent strong {n}` / `root strong {n}`                                                   | 08.04.01 / 08.05.01 / 08.07.02 traces                                 |

## 9. Facts already stated — do not contradict

### Parts 01–06 (condensed)

Two failure channels: `Result`/`Option` normal, panic emergency; the axis is recoverability.
`panic!` diverges, prints to stderr, unwinds the thread. `unwrap`/`expect` consume and panic;
`Result`'s versions require `E: Debug`. `?` yields or returns; `Result` errors convert via
`From::from`; `Option` has nothing to convert. `main` may return `Result<(), E>` when
`E: Debug`. An error enum's variants are the API; `Display` user, `Debug` developer;
`std::error::Error` requires both and defaults every method. `#[from]` generates `From` +
`source()`; `#[source]` only the override. Features are additive and unify. Privacy is
module-based; struct fields private by default; enum variants inherit visibility. A package
holds at most one library and any number of binaries; integration tests link a library.
Tests are independent and parallel; `cargo test` does not run `main`. `debug_assert!` is
compiled out when debug assertions are off; `dbg!` is not. A backtrace is a stack snapshot.
`Vec` guarantees: contiguous heap buffer, no small-buffer optimization, `new()` does not
allocate, `push`/`insert` never reallocate below capacity and always do at `len == capacity`,
amortized O(1) push, never shrinks on its own; growth factor, header field order and element
drop order are not guaranteed. `String`/`&str` are always valid UTF-8; `len` counts bytes;
slicing is boundary-checked. `HashMap`/`HashSet` promise no iteration order; `BTreeMap`/
`BTreeSet` iterate in key order; `BinaryHeap` iteration is unordered; `VecDeque` is a ring
buffer. Closures capture the places they use; `move` changes ownership, not the `Fn` family;
non-capturing closures coerce to `fn`. `Iterator` has one required method `next`; `for`
desugars through `IntoIterator`; adaptors are lazy; permanent exhaustion is not a trait
promise. `sort` is stable; `sort_unstable` in place; derived `Ord` compares in declaration
order; `binary_search` on unsorted input is unspecified; `dedup` removes consecutive only.

### Part 07 additions

Monomorphization is rustc's strategy, not a language guarantee; the guarantee is static
per-type checking. A generic body is checked once against its signature; bounds are assumed
in the body and proved at each call site; adding a bound to a public generic is breaking.
Inherent methods before trait methods; trait methods need the trait in scope. Coherence:
at most one impl per trait per type; orphan rule; no specialization on stable. Derives add
matching bounds on generic parameters. Trait ladder: `Copy: Clone`; `Eq: PartialEq`;
`Ord: Eq + PartialOrd`; `Error: Debug + Display`. `f64` is `PartialEq`/`PartialOrd`/`Hash`/
`Copy`/`Default` — not `Eq`, not `Ord`; sort floats with `total_cmp`. `Hash`/`Eq` agreement
is one-directional. `Display` is never derivable; never implement `ToString`. `From` → `Into`
blanket; `TryFrom` → `TryInto` blanket; `From` → `TryFrom` with `Error = Infallible`.
`AsRef` cheap explicit view, no reflexive impl; `Borrow` adds `Hash`/`Eq`/`Ord` agreement,
reflexive impl exists. Associated types are outputs; parameters are inputs. Associated
consts and GATs make a trait not dyn compatible. Dyn-compatibility rules as listed at
07.07.01; `where Self: Sized` is the escape hatch. Trait objects are DSTs behind a fat
pointer (data + vtable); vtable layout is an implementation detail. Supertraits require
both impls. Blanket impls exclude overlapping concrete impls. Marker traits carry no
methods; auto traits are derived structurally; manual impls are `unsafe`. Every generic
parameter has an implicit `Sized` bound; `?Sized` opts out. Single-field tuple struct adds
no tag; `repr(transparent)` makes layout equivalence a guarantee; a type alias introduces
no new type. ZSTs occupy no storage; `PhantomData` is zero-sized and affects variance,
dropck and auto traits. `!` is stable in general position, uninhabited, coerces to any type;
`Infallible` is an alias. HRTB: `for<'a>` late-binds; `Fn(&str)` elides to `for<'a> Fn(&'a str)`;
`'a: 'b` region covers; `T: 'a` holds no shorter borrows. P5's registry is an ordered slice
of trait-object references the caller owns; order is a contract; validation lives in
`Batch`'s constructor; the host adds the stage name with `map_err`.

### Part 08 additions (new — do not contradict)

1. `Box<T>` uniquely owns one heap allocation: allocation in `new`, contents dropped then
   allocation freed at drop, exactly once. Moving a box copies the pointer; the heap
   address is unchanged. For sized `T` the box is one pointer wide **in practice**;
   `Option<Box<T>>` fits the same space via a niche — implementation details, not ABI promises.
2. `*b` names a place: read, assign, and — for non-`Copy` `T` — **move the contents out**,
   consuming the box. Move-out-of-deref is a **compiler special case for `Box` alone**;
   a user `Deref` type gets E0507.
3. Recursive types need indirection: the unboxed form is E0072 (infinite size).
4. `Box<dyn Trait>` owns trait objects, enabling heterogeneous owned collections;
   `Vec<Box<dyn Stage>>` compiles because the box is `Sized`.
5. `Box<dyn Error>` is the std application error seam: a blanket `From` for
   `Error + Send + Sync + 'static` makes `?` unify error types; also converts from `&str`
   and `String` (a shortcut this book does not use). Erasure costs variant matching.
6. `Box::leak` consumes a box and returns a reference with an unbounded lifetime; choosing
   `'static` is sound. Leaking is safe and wasteful, never UB.
7. `Deref` is the pointer protocol (`Target`, `deref`). Three mechanisms consult it: the
   `*` operator, deref coercion at coercion sites, and the method-candidate ladder.
   `DerefMut: Deref` adds `deref_mut`. Coercion forms: `&T`→`&U` (Deref), `&mut T`→`&mut U`
   (DerefMut), `&mut T`→`&U` (Deref). Array-to-slice is **unsizing**, not deref coercion.
8. Method ladder: nearer deref levels win; inherent before trait; a wrapper's inherent
   method silently shadows the pointee's. Implement `Deref` only for pointer-like types;
   Deref polymorphism leaks the target's API and is an anti-pattern.
9. Destructors are two phases: your `Drop::drop` on a still-whole `&mut self`, then each
   field's destructor. Locals reverse declaration; struct and active-variant fields in
   declaration order; tuples, arrays and owned slices first-to-last; parameters last,
   reverse order; closure captures and `Vec` element order unspecified.
10. `Copy` + `Drop` is E0184; moving a field out of a `Drop` type is E0509; explicit
    `.drop()` calls are E0040. Exactly-once applies to initialized, non-moved values; drop
    flags are the implementation, not the promise.
11. `drop(x)` is `std::mem::drop`, an ordinary safe function taking by value. `drop(&mut x)`
    drops the reference (a no-op). `let _ = guard` drops at statement end; `let _guard`
    lives to scope end.
12. `take`/`replace`/`swap` move a value out from behind `&mut` by leaving `None`, a default,
    or the exchanged value. `mem::take` needs `Default`.
13. RAII guards restore state on every scope exit including unwinding, but **not** on
    non-unwinding termination (`process::exit`, `process::abort`, aborting panic).
    Soundness must never depend on a destructor running.
14. `Rc::clone` bumps a count, never clones `T`; prefer the explicit form. Value drops at
    strong zero; the allocation frees at weak zero. `Weak::upgrade` returns `Option<Rc<T>>`
    and is temporary ownership; `Weak::new` is a dangling observer. Counts are inspection
    aids with documented caveats — branch on `get_mut`/`make_mut`, not on a count.
15. `Rc::get_mut` needs no other strong **and** no weak handle; `make_mut` needs `T: Clone`
    and clones when shared; `try_unwrap` needs exactly one strong handle.
16. `Rc` cycles leak safely. Own downward with `Rc`, point upward with `Weak`.
    `Rc`/`RefCell`/`Cell` are never `Sync`; `Send` when `T` is.
17. Interior mutability enforces the same aliasing rule at a different time. `Cell` never
    lends references (`get` needs `Copy`; `set`/`replace` unbounded; `take` needs `Default`).
    `RefCell` lends `Ref`/`RefMut` guards; conflict panics or returns `Err` through the
    `try` doors. **A borrow ends at guard drop, not at last use.**
18. `Rc<RefCell<T>>` gives shared ownership plus shared mutation — all owners see each
    change, unlike `make_mut`'s private copy. Guards are per-cell.
19. `Cow<'a, B>` is `Borrowed(&'a B)` or `Owned(B::Owned)`; `ToOwned` supplies the owned form
    and requires `Owned: Borrow<Self>`. `to_mut` clones if borrowed and returns
    `&mut B::Owned`; `into_owned` clones if borrowed, moves if owned. Cloning a borrowed
    cow copies the reference and stays borrowed. `Cow` carries a lifetime; only
    `into_owned` severs it. An enum is at least as large as its largest variant.
20. `String::from_utf8_lossy` borrows valid UTF-8 (including multibyte) and owns the repair
    when it inserts U+FFFD (three bytes per maximal invalid subpart).
21. `Option<Box<Node<T>>>` is the list link that works; `take` unlinks; partial moves out of
    a `Box` are legal. Default drop glue **recurses one frame per node**; a long chain can
    exhaust the stack — a resource limit, not UB, and not guaranteed to reproduce.
    An iterative `Drop` gives O(n) time, O(1) stack.
22. An arena owns every node; edges are indices. Cycles are data, not leaks; traversal needs
    a visited set. Handles are `Copy` and survive growth; references from `get` do not.
    A stale in-range index is memory-safe and silently wrong; generation counters plus a
    free list restore an honest `None`. Counters detect recycling, not cross-arena confusion,
    and a finite counter wraps.
23. `Handle<T>`'s trait impls are hand-written so no bound lands on `T`; deriving would add
    `T: Copy`/`PartialEq`/`Eq`/`Debug` and is wrong for an index.

## 10. Verification debt

**Nothing in Parts 03–08 was compiled.** Compiler, Clippy, libtest and panic output shown in
pages is trimmed, paraphrased and flagged. Error codes are stable; wording is not. Never
invent an error code — describe the rule in prose.

### 10.1 Part 03 (carried, still open)

The Part 03 spot-check list lived in `PROJECT-STATE-4.md` §13 and was never carried forward.
Author action: paste it here when available. Known shape: several compiler-behaviour claims
plus hand-derived numeric output.

### 10.2 Part 04 — V4 (still open)

V4-01 `Option<f64>`/`Result<f64,&str>` are `Copy` · V4-02 range exhaustiveness with
associated-const endpoints · V4-03 floats rejected in patterns · V4-04 `unreachable_patterns`
is a warning · V4-05 default binding modes under `match self` · V4-06 `if let` temporaries
dropped before `else` (2024) · V4-07 `irrefutable_let_patterns` level · V4-08 `derive(Default)`
bypasses a validating constructor · V4-09 newtype adds no tag · V4-10 `for item in &mut
self.items` yields `&mut Item` · V4-11 `assert_eq!` bounds · V4-12 `Option<&str>` niche.

### 10.3 Part 05 — V5 (still open)

V5-01…03 panic transcript shape, column at method-name start, exit status "commonly 101" ·
V5-04 `Result::unwrap/expect` need `E: Debug` · V5-05…07 reflexive `From`, `Termination`,
`Try`/`FromResidual` nightly · V5-08…11 `Error` supertraits, `source()` signature, `write!`
returns `fmt::Result`, `to_string()` blanket · V5-12 `ParseFloatError`/`ParseIntError`
Debug and Display text · V5-13…14 thiserror attribute→impl mapping, anyhow `chain()` order ·
V5-15…20 libtest behaviours, `assert_eq!` wording, `should_panic` substring, `expect_err`
bound · V5-21…23 doc tests library-only, names embed line numbers, crate-name normalisation ·
V5-24…29 privacy rules, `#[cfg(test)]`, file resolution, `pub use`, duplicate `mod` ·
V5-30…34 version requirements, `default-run`, resolver 3, `dep:` syntax, lockfile practice ·
V5-35…42 `dbg!` format, `#[track_caller]`, eight panic wordings, `RUST_BACKTRACE` filtering,
`debug_assert!` gating, `clippy::dbg_macro`, debugger wrappers.

### 10.4 Part 06 — V6 (still open)

V6-01 capacity trace 0→4→8→16 · V6-02 E0502 wording · V6-03 index panic wording · V6-04
`String` as `Vec<u8>` wrapper · V6-05 boundary checks · V6-06 case-mapping length changes ·
V6-07 OsString/Path output · V6-08 `HashMap::new()` no allocation · V6-09 map/set Debug ·
V6-10 BTree ordering · V6-11 VecDeque slices · V6-12 BinaryHeap costs · V6-13 capture modes ·
V6-14 closure→fn coercion · V6-15…17 combinator parameter types, `map_err(Constructor)`,
`with_context` laziness · V6-18…24 Iterator declaration, `#[must_use]`, `FusedIterator`,
zip/filter types, collect short-circuit, zero-cost model · V6-25…29 sort scratch, call
counts, `binary_search` duplicates, windows/chunks panics · V6-30 `thiserror = "2"` ·
V6-31 doc-test `Ok::<(), E>(())` tail convention · V6-32 BTreeMap `Index`, elision,
`read_to_string` on Stdin · V6-33 P4 test counts 7/3/2 = 12.

### 10.5 Part 07 — V7 (still open)

V7-01 monomorphization cost split · V7-02 `Vec<T, A = Global>` (verified) · V7-03…05
resolution order, orphanck wording, `Fn` receiver table · V7-06…09 `use<>` capture cases,
APIT turbofish, two-hidden-types rejection · V7-10…11 `f64: Hash` not `Eq`, derived `Ord`
field order · V7-12…15 `AsRef`/`Borrow` reflexivity, `String` Hash forwarding, `TryFrom`
blanket conflict, `ParseIntError` kinds · V7-16…18 GAT `where Self: 'a`, associated-const
resolution, `IntoIterator` linking bound · V7-19…21 `&mut dyn Iterator`, `where Self: Sized`
default method, fat-pointer widths · V7-22…23 supertrait reachability, `size_of_val` ·
V7-24…27 `Result<f64, !>`, `Celsius::try_from` via blanket, ZST sizes, manual `Clone`/`Copy`
for `Handle<T>` · V7-28…30 `Fn` elision regions, `where 'a: 'b`, `Window::first` ·
V7-31…33 unsize coercion at `Engine::new`, well-formedness, P5 test counts 4/3/1 = 8.

### 10.6 Part 08 — V8 (new, all open)

| ID    | Claim                                                                                              | Page     |
| ----- | -------------------------------------------------------------------------------------------------- | -------- |
| V8-01 | Deref-move in `let ReadingList::Cons(head, tail) = *list else { … }`                               | 08.01.01 |
| V8-02 | `std::ptr::addr_of!` print/compare program; address equality across moves                          | 08.01.01 |
| V8-03 | Size observations: three pointer-width booleans; `Message` 8200 → `SmallMessage` 16                | 08.01.01 |
| V8-04 | `Box::leak` exact signature (`&'a mut T`, unbounded) — page fetched but section truncated          | 08.01.01 |
| V8-05 | `into_boxed_str` / `into_boxed_slice` shrink wording                                               | 08.01.01 |
| V8-06 | Blanket `From<E: Error + Send + Sync + 'static> for Box<dyn Error>` bound set                      | 08.01.01 |
| V8-07 | E0072 transcript wording (cross-checked against Book 15.1)                                         | 08.01.01 |
| V8-08 | E0507 wording for `Heap` move-out; `&self.value` return-site coercion claim                        | 08.02.01 |
| V8-09 | Ladder order: `Vec::len` before slice `len`; inherent shadowing                                    | 08.02.01 |
| V8-10 | `Head::new(&[])` element inference; Ex 8 `deref_mut` borrow sequencing                             | 08.02.01 |
| V8-11 | E0040 / E0184 / E0509 wording                                                                      | 08.03.01 |
| V8-12 | `unused_assignments` behaviour for the conditionally initialized `_guard`                          | 08.03.01 |
| V8-13 | Clippy's no-destructor-drop warning name and level                                                 | 08.03.01 |
| V8-14 | `Box::take` semantics and `Default` bound (named only, not asserted)                               | 08.03.01 |
| V8-15 | `weak_count` shared-weak `+1` inclusion rules                                                      | 08.04.01 |
| V8-16 | `make_mut` interaction with live `Weak` (deliberately not asserted)                                | 08.04.01 |
| V8-17 | `get_mut` no-weak condition; `try_unwrap` strong-only condition                                    | 08.04.01 |
| V8-18 | `Rc::from(&str)` for `Rc<str>`; `&**handle == *label` comparison                                   | 08.04.01 |
| V8-19 | E0596-family mutability rejection for `Rc` (described in prose, no code asserted)                  | 08.04.01 |
| V8-20 | Panic wording `already borrowed: BorrowMutError`; `BorrowError`/`BorrowMutError` unit structs      | 08.05.01 |
| V8-21 | `Cell::get` `Copy`-bound rejection wording; `Ref`'s `Debug` forwarding                             | 08.05.01 |
| V8-22 | Guard-drop timing inside `if let Ok(mut edit)`; leak trace (no `dropping` lines)                   | 08.05.01 |
| V8-23 | Weak-fixed drop order `A-1` then `B-2`; `Vec`-element-order caveat in Ex 10                        | 08.05.01 |
| V8-24 | `Cow` `Display`/`Debug` forwarding; `Clone` staying `Borrowed`                                     | 08.06.01 |
| V8-25 | `ToOwned` blanket and `Borrow<Self>` bound; E0515 and E0506 wording                                | 08.06.01 |
| V8-26 | `str::replace` through `Deref`; `split_once`; `char::is_lowercase`                                 | 08.06.01 |
| V8-27 | U+FFFD prints literally under `{:?}`; `[0xFF, 0xFE]` → two replacements                            | 08.06.01 |
| V8-28 | Partial moves out of `Box` in `pop`; `IterMut` field-split reborrow                                | 08.07.01 |
| V8-29 | `while let Some(node) = cursor` mutable-cursor walk; `as_deref`/`as_deref_mut` on `Option<Box<_>>` | 08.07.01 |
| V8-30 | Stack-overflow transcript and its non-guarantee                                                    | 08.07.01 |
| V8-31 | Manual `Clone`/`Copy`/`PartialEq`/`Eq`/`Debug` for `Handle<T>` without `T` bounds                  | 08.07.02 |
| V8-32 | `PhantomData` dropck with `Arena<&str>`; `assert_eq!` on `Option<Handle<_>>`                       | 08.07.02 |
| V8-33 | E0502 on `get`-across-`add`; `Vec::get` in `try_get`; doc-test crate name `p6_arena`               | 08.07.02 |

### 10.7 Numeric spot-checks — Parts 04–07 (carried, hand-derived)

Part 04: 04.01.01 §5 `true 21.5` / `false -999` / `21.5`; §7 `"héllo"` len 6; Ex 2 36.6 °C →
97.88 → 97.9. 04.01.02 Sensor 21.500 / Report 21.50. 04.02.01 write 6 bytes; circle 3.14 6.28,
rect 12.00 14.00. 04.03.01 21.5 / -999 / not a number; 25.5/3 = 8.5. 04.04.01 7/42/500.
04.04.02 cursor total 25.5. 04.05.01 97.9; 7→44.6, 21.5→70.7, −3→26.6; 80,1023 rejected.
04.06.01 totals 5→12; (5,0,1)→(2,3,1). All `checked_add(u32::MAX, 1)` → `None`.

Part 05: 05.01.01 panic at `12:37`; Ex 2 `13:41`. 05.02.01 8.5, `Error: BadReading(NotANumber)`.
05.04.01 2-test/9-test summaries, `left: Ok(Available(12))`. 05.05.01 A 2/2/1, B +5 doc,
C +1 integration. 05.06.01 seven lines, 3 tests. 05.06.02 8.5, 3 unit + 2 integration.
05.07.01 A-1, 1 unit. 05.08.01 panic 14:29. 05.09.01 nine-row session, totals 5→12,
7 + 2 + 3 + 2 = 14 tests.

Part 06: 06.01.01 capacity 0,4,4,4,4,8,8,8,8,16; Store total 5 / found B-2 / total 9 / items 5;
totals 25.5 ×3; `[14.0, 43.0, -6.0]`. 06.02.01 6/5 → 13/12; boundaries 0,1,3,4,5.
06.03.01 tally 9/Some(3)/Some(1)/None/11. 06.04.01 eager 1 / lazy 0. 06.05.02 sum 37,
product -5292. 06.06.01 Ok(2)/Err(4)/Err(0); partition 1 4; means 14.25/9.25/4.5.
06.07.01 7 entries, 5 levels, 4 services, `line 8: unknown level`; 12 tests.

Part 07: 07.01.01 A `7/3`; C `[14.0, 43.0, -6.0]`; Window 3. 07.03.01 E 28/10/2; F 51.
07.04.01 G `0 0 / 0 / "" / 0`. 07.05.01 Fahrenheit(70.7) ×2, (44.6), (26.6). 07.06.01
D `false true / 1024 65535 / 65535`; F 25.5. 07.07.01 E 25.5/51; F thin 8 / fat 16 / words 2.
07.08.01 F 8/8/5/24. 07.09.01 C six size lines; D `0 1` / `4 4`. 07.10.01 C 5.
07.11.01 C stages 2 / `[14.0, 43.0]`; report five lines; 8 tests (4/3/1).

### 10.8 Numeric spot-checks — Part 08 (new, hand-derived)

| Page     | Claims to verify by running                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 08.01.01 | A `7 / 7 / 21.5 / 22.5`; B `A-1 restock / len 9 / A-1 restock`; C `25.5 / 25.5 / true`; D `allocated 1000000 / released / A-1 / scoped gone`; E `25.5 / 3 / 7 / 18.5`; F `[scale] 3 -> 3 / [drop-negatives] 3 -> 2 / [14.0, 43.0] / count 2 / total 57`; G `21.5 x 3 = 64.5`; H `true / true / true / 8200 16`; leak `banner: A-1 / A-1`; Ex 3 `25.5 / 25.5 / true`; Ex 4 `25.5 / 3 / 7 / 18.5`; Ex 5 `25`; Ex 7 `3 / 8192 / smaller true`; Ex 8 `stages 2 / … / peak 3` |
| 08.02.01 | A `3 / [7.0, 21.5, -3.0] / 25.5`; B `[7.0, 21.5, -3.0, 12.0] / [14.0, 43.0, -6.0, 24.0] / [0.5]`; C `7 / 7`; D `A-1 / B-2 / C-3 / D-4`; E `3 / 3 / 3 / 3`; F `7 / 14 / false`; Report `3 / 2 / true`; explicit `2 / A-1 / 2`; Ex 2 `3 / A-1 / A-1`; Ex 3 `A / B / C / D`; Ex 4 `1 / 3 / 3 / 1`; Ex 6 `[14.0, 43.0, -6.0]`; Ex 8 `false / -3 / [7.0, 21.5, 0.5]`                                                                                                          |
| 08.03.01 | A `work / more work / drop B-2 / drop A-1`; B seven lines `body / session end / drop field-1 / drop field-2 / drop tuple-1 / drop tuple-2 / drop outer`; C six lines; D two lines; F six lines; H five lines; I three lines; guard seven lines; underscore two lines; Ex 3 eight lines; Ex 5 three lines; Ex 9 four lines; Ex 10 four lines                                                                                                                              |
| 08.04.01 | A `strong 1 / strong 2 / same allocation true / 25.5 / strong 1`; B `strong 3 / A-1 25.5 / B-2 25.5 / shared true`; C six lines ending `Ok("A-1 restock")`; D six lines; E `parent strong 1 / true / false / child alive B-2`; cycle table 2,2 → 1,2 → 1,1; Ex 2 four lines; Ex 3 `before 2 / inside 3 / after 2 / end 1`; Ex 4 five lines; Ex 6 `false`; Ex 7 four lines; Ex 8 five lines; Ex 9 `handles 3 / distinct 2 / 2 1 2`; Ex 10 five lines                      |
| 08.05.01 | A `hits 3 / hits 4`; B `A-1 / B-2 / empty ""`; C `25.5 / 3 / [7.0, 21.5, -3.0, 12.0]`; try four lines; Rc combo `strong 3 / 37.5 / [7.0, 21.5, -3.0, 12.0]`; leak `a strong 2 / b strong 2 / end`; Weak-fixed five lines; Ex 2 `count 2 / count 3`; Ex 3 four lines; Ex 4 six lines; Ex 6 `37.5`; Ex 8 three lines; Ex 9 `12586269025 / computes 49`; Ex 10 six lines                                                                                                    |
| 08.06.01 | ToOwned four lines (25.5); mechanics five lines; lossy four lines (`len 6`); upper three lines (`len 6`); P4 demo six lines; sizes `true / true`; Ex 2 three lines; Ex 3 five lines; Ex 4 five lines (3/6/4/6/0); Ex 5 `A-1`; Ex 6 `"evicted\tentry"`; Ex 7 two lines; Ex 8 `kept 3 / auth 2 / "evicted\tentry"`                                                                                                                                                         |
| 08.07.01 | A eight lines; iterators `25.5 / [14.0, 43.0, -6.0] / [14.0, 43.0, -6.0]`; overflow `built` then abort; iterative `built 100000 / dropped`; Ex 2 eight lines; Ex 3 three lines; Ex 4 `true / false`; Ex 5 buggy `[]` vs fixed `[21.5, -3.0]`; Ex 6 three lines; Ex 7 three lines                                                                                                                                                                                         |
| 08.07.02 | A five lines; tree five lines; graph three lines; generations seven lines; P6 summary 3/2/1; Ex 2 five lines; Ex 3 seven lines; Ex 4 three lines; Ex 5 `none`; Ex 6 three lines; Ex 7 `Some(2) / None / Some(0)`                                                                                                                                                                                                                                                         |

## 11. Glossary

`GLOSSARY.md` is extended per page; emit append-only rows **inside a fenced markdown block**
(S8-D15), never a replacement file.

**Gap:** the uploaded `GLOSSARY.md` ends at 07.11.01 (Part 07's rows are now present in the
uploaded file — verify against the repo). Part 08's **63 rows are NOT merged**. Do not
re-emit them blindly; append only genuinely new Part 09 terms and note the gap.

Part 08 rows emitted, by page (term names only, for the author's merge):

| Page     | Rows | Terms                                                                                                                                                                                 |
| -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 08.01.01 | 7    | Box; Indirection; Recursive type; Cons list; Deref move; Deliberate leak (Box::leak); Box<dyn Error>                                                                                  |
| 08.02.01 | 7    | Deref (trait); DerefMut; Deref target; Auto-deref (method resolution); Coercion site; Unsizing coercion; Deref polymorphism                                                           |
| 08.03.01 | 9    | RAII; Destructor; Drop scope; Drop order; Drop flag; RAII guard; Take (Option::take, mem::take); Replace (mem::replace, Option::replace); Swap (mem::swap)                            |
| 08.04.01 | 9    | Shared ownership; Reference count; Strong count; Weak count; Weak pointer (Weak); Downgrade / upgrade; Reference cycle; Clone-on-write (make_mut); Dangling weak (Weak::new)          |
| 08.05.01 | 9    | Interior mutability; Cell; RefCell; Borrow guard (Ref / RefMut); Runtime borrow checking; Borrow conflict; try_borrow / try_borrow_mut; Shared mutation (Rc plus RefCell); UnsafeCell |
| 08.06.01 | 6    | Cow; ToOwned; Owned form; to_mut; into_owned; Replacement character (U+FFFD)                                                                                                          |
| 08.07.01 | 8    | Singly-linked list; Node (list); Link (alias); Prepend; Recursive drop glue; Iterative drop; Owning iterator (IntoIter); Persistent list                                              |
| 08.07.02 | 8    | Arena (index arena); Typed handle; Adjacency list; Visited set; Stale handle; Generation counter; Free list; Cross-arena handle confusion                                             |

Rows with a `(full: X)` pointer Part 09 must discharge or respect:

1. `Doc comment` (02.07.01 → 09.02) — discharge at 09.02.01.
2. `Doc test` (05.05.01 → 09.02.01) — discharge at 09.02.01.
3. `Semver` (05.07.01 → 09.01.01) — discharge at 09.01.01.
4. `Feature (Cargo)` (05.07.01 → 09.06.01) — discharge at 09.06.01.
5. `OsString / OsStr`, `PathBuf / Path` (06.02.01 → 09.05.01) — discharge at 09.05.01.
6. `#[track_caller]` (05.08.01 → 12.03.01) — stays closed.
7. `Self-referential struct` (03.09.01 → 08.07 ✔, 11.04) — 08.07 done; 11.04.01 remains.
8. `Default type parameter` (07.01.01 → 13.07.01), `Const generic parameter` (→ 12.04.01),
   `Fat pointer` (→ 13.03), `Transparent representation` (→ 13.03.01) — stay closed.

## 12. Manifests and assets

`manifest/source_register.md` — **one row**, added at 08.07.01:

```markdown
| #   | Source                                         | URL                                               | What was used                                                                                                                                                                                                                    | Page     | Attribution wording                                                                                                                                                                                     | Date       |
| --- | ---------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | Learn Rust With Entirely Too Many Linked Lists | https://rust-unofficial.github.io/too-many-lists/ | Teaching progression only: Option<Box<Node>> singly-linked list, push/pop via take, the Iter/IterMut/IntoIter trio, and the iterative Drop avoiding recursive drop-glue stack overflow. No text, code, data or exercises copied. | 08.07.01 | "The teaching progression on this page is informed by Learn Rust With Entirely Too Many Linked Lists, used with the author's permission. All code, data, exercises, wording and diagrams are original." | 2026-12-18 |
```

`manifest/asset_manifest.md` — pending, six rows:

| ID         | Page     | Suggested path                           |
| ---------- | -------- | ---------------------------------------- |
| BUGS-001   | 03.01.01 | (Part 03 request)                        |
| MOVES-001  | 03.03.01 | (Part 03 request)                        |
| BORROW-001 | 03.05.01 | (Part 03 request)                        |
| VEC-001    | 06.01.01 | public/img/part-06/vec-001-growth.svg    |
| RC-001     | 08.04.01 | public/img/part-08/rc-001-refcounts.svg  |
| LIST-001   | 08.07.01 | public/img/part-08/list-001-push-pop.svg |

Parts 04, 05 and 07 added none. Part 09 plans **2 visuals** (09.05.01 buffered I/O,
09.09.01 workspace architecture) — decide the split at structure time (S9-D13).
Never create or claim to create image files. The author produces them.

## 13. Known defects awaiting author decision

| ID        | Page                                   | Issue                                                                                                                                                                        | Suggested fix                                                                                  |
| --------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| D4-01…05  | Part 04                                | unchanged; see the Part 04 review notes                                                                                                                                      | author decides                                                                                 |
| D5-01     | 05.06.01 §6                            | stray non-English word in the "I can mark an enum variant private" warning                                                                                                   | delete it; English-only violation. Reported six times                                          |
| D5-02     | 05.04.01, 05.09.01                     | `transition` restated, not quoted; nine-row table not verbatim                                                                                                               | reconcile against 04.06.01                                                                     |
| D5-04     | 05.03.01 scope                         | `Box<dyn Error>` listed in scope, treatment moved to 08.01.01                                                                                                                | log the scope note in `BASELINE-v1.0.md`                                                       |
| D5-05     | 05.01.01                               | four crate files emitted then withdrawn                                                                                                                                      | confirm deleted from the repo                                                                  |
| D5-06     | Part 05 / 07 / 08 roots                | folder names may have been shortened                                                                                                                                         | confirm root `_meta.json` matches each part folder                                             |
| D5-08     | 05.09.01                               | `Item::line` / `Store::report` renderings stated explicitly                                                                                                                  | reconcile with the author's P2                                                                 |
| D6-01     | 06.03.02 §3                            | `BTreeSet` example printed twice (collect version, then corrected loop)                                                                                                      | delete the first block and the sentence                                                        |
| D6-02     | 06.07.01 exercises                     | solutions extend the lesson's project rather than reprinting the core                                                                                                        | confirm this reading of S5-D8, or ask for full reprints                                        |
| D6-03     | 05.08.01 Ex 6 vs 06.06.01              | "debug panics on unsorted" vs documented "unspecified and meaningless"                                                                                                       | reconcile; 06.06.01 states the contract                                                        |
| D7-01     | 07.08.01 Ex 7                          | `publish(erased)` with `T = dyn Publish` and an `Audited` bound; `dyn Publish: Audited` does not hold — **exercise is not runnable to its stated output**                    | make `Audited` a supertrait of `Publish`, or drop the marker from the erased path              |
| D7-02     | 07.05.01 Ex 2                          | expected block assumes `Celsius(100)`; Debug prints `Celsius(100.0)` — **block is wrong**                                                                                    | correct the block, or switch to `{}` on the field                                              |
| D7-03     | 07.01.01 Ex 2                          | task states the `{}`-unwrapped form; solution prints `{:?}` and reconciles both                                                                                              | pick one form                                                                                  |
| D7-04     | 07.04.01 Ex 4 part 3                   | sample data does not separate the two field orders                                                                                                                           | use a data set that does                                                                       |
| D7-05     | 07.02.01, 07.06.01, 07.01.01, 07.05.01 | `Cursor<'a>`, `Point`, `Label`, `Window<'a, T>` defined self-contained                                                                                                       | reconcile against the repo's carried shapes                                                    |
| D7-06     | 07.11.01 doc test                      | uses `unwrap()` rather than P4's `Ok::<(), E>(())` tail convention (V6-31)                                                                                                   | confirm, or revisit now that `Box<dyn Error>` is open                                          |
| D7-07     | 07.01.01, 07.02.01                     | isolated `## Worked examples` section (S7-D13)                                                                                                                               | author removed these personally; do not re-emit                                                |
| **D8-01** | 08.01.01 Ex 3                          | `println!("{total}", total = 25.5)` hardcodes the answer instead of computing it                                                                                             | compute the sum again from the returned box                                                    |
| **D8-02** | 08.01.01 Ex 6 solution part 3          | muddled self-correcting sentence about `Box::leak` and `&'static String`                                                                                                     | rewrite: leaking a `Box<String>` yields `&'static mut String`, reborrowed as `&'static String` |
| **D8-03** | 08.07.01 Further reading               | `writing_rules` §6 mandates the opener "…not adapted text", literally untrue on an adapted page; the mandated sentence was kept and an explicit `:::note Attribution` added  | author confirms the wording, or supplies a replacement rule for adapted pages                  |
| **D8-04** | 08.07.01 Ex 7 note 2                   | tail-pointer optimization note is awkwardly phrased                                                                                                                          | trim to "cache a tail handle, at the cost of a second invariant"                               |
| **D8-05** | 08.07.02 §7 `tests/tree.rs`            | `handles_are_copy_and_comparable` ends with `assert_eq!(g.neighbors(0).len(), 0)` on an **empty** `Graph` — indexes an empty `Vec` and **panics**; the test as written fails | delete those two lines, or build a node first. **Outright error; fix before shipping**         |
| **D8-06** | 08.07.02                               | `Handle<T>` reconciled from documented behaviour, marker parameter is the value type                                                                                         | reconcile with 07.09.01's carried shape (extends D7-05)                                        |

## 14. Part 09 plan

Part 09 — Professional Rust Practice [C/I]. **9 pages, 72 exercises, 2 planned visuals.**

Chapters (labels verbatim from `page_index.md`): 09.01 API design · 09.02 Docs ·
09.03 Tracing · 09.04 Serde · 09.05 I/O · 09.06 Dependencies · 09.07 Everyday crates ·
09.08 Performance · 09.09 Capstone 1.

| ID       | Title                 | Scope                                                    | Tier | Ex  | Vis                        | XPrereq |
| -------- | --------------------- | -------------------------------------------------------- | ---- | --- | -------------------------- | ------- |
| 09.01.01 | API Design            | API Guidelines; naming; ergonomics; error design; semver | C    | 8   | 0                          | —       |
| 09.02.01 | Documentation         | rustdoc; doc tests; intra-doc links                      | C    | 8   | 0                          | —       |
| 09.03.01 | Logging and Tracing   | tracing crate; spans; subscribers                        | I    | 8   | 0                          | —       |
| 09.04.01 | Serialization         | serde fundamentals; JSON; format ecosystem               | I    | 8   | 0                          | —       |
| 09.05.01 | Files and I/O         | Read/Write; buffering; paths; directories                | C    | 8   | 1 (buffered I/O)           | —       |
| 09.06.01 | Dependency Management | Features; workspaces; audit/deny; supply-chain security  | I    | 8   | 0                          | —       |
| 09.07.01 | Everyday Crates       | Time; randomness; environment; clap                      | I    | 8   | 0                          | —       |
| 09.08.01 | Performance Basics    | Release profiles; benchmarking; profiling intro          | I    | 8   | 0                          | —       |
| 09.09.01 | Capstone 1            | Multi-crate CLI application; tests; docs; CI             | I    | 8   | 1 (workspace architecture) | —       |

Proposed slugs (**derive at structure time from the approved titles, never invent**):
part `part-09-professional-rust-practice`; chapters `ch-01-api-design`, `ch-02-docs`,
`ch-03-tracing`, `ch-04-serde`, `ch-05-io`, `ch-06-dependencies`, `ch-07-everyday-crates`,
`ch-08-performance`, `ch-09-capstone-1`; pages `09-01-01-api-design`,
`09-02-01-documentation`, `09-03-01-logging-and-tracing`, `09-04-01-serialization`,
`09-05-01-files-and-io`, `09-06-01-dependency-management`, `09-07-01-everyday-crates`,
`09-08-01-performance-basics`, `09-09-01-capstone-1`.
The author may shorten the part folder (D5-06); confirm against the root `_meta.json`.

Note: 09.01.01 and 14.04.01 / 14.05.01 are listed in `page_index.md` as **conceptual pages**
(no crates). Under S5-D7 that distinction no longer changes the file set, but 09.01.01
should still be prose-and-table heavy rather than program-heavy.

### Open tensions — resolve as S9-D1 … S9-D14 in `planning/structure-09.md`

1. **S9-D1 — crate policy.** Continue S5-D7/S5-D8 snippet-based (recommended) or return to
   crates. Capstone 1 is multi-crate; under snippet policy every file is printed inline
   with a file tree. **Author confirmation required.**
2. **S9-D2 — concept lifts.** Files and I/O lift at 09.05.01 (`std::fs`, `std::io`,
   `Read`/`Write`, `BufReader`/`BufWriter`, `Path`/`PathBuf` full treatment). Logging lifts
   at 09.03.01. clap at 09.07.01. Decide whether 09.03/09.04 may show _reading_ shapes of
   I/O before 09.05.01, or must stay in-memory. Recommendation: keep I/O closed until
   09.05.01; 09.03 and 09.04 write to stdout or to strings only.
3. **S9-D3 — command allowance.** `cargo test` as the single reminder on which pages?
   Recommendation: **09.02.01** (doc tests are the topic) and **09.09.01** (capstone).
   All others: one plain `cargo run`. Decide whether 09.06.01 and 09.08.01 need other
   commands (`cargo tree`, `cargo audit`, `cargo bench`) and how they are presented —
   reference tables, never steps. **Author confirmation required.**
4. **S9-D4 — ecosystem dependency policy.** Part 09 is the first Part that leans on
   third-party crates: `tracing`, `tracing-subscriber`, `serde`, `serde_json`, `clap`,
   `rand`, `time` or `chrono`, `cargo-audit`, `cargo-deny`. Decide: which are actually
   used in programs versus named as reading shapes; how manifests are shown (snippets
   only, never `cargo add`); and how versions are stated. Recommendation: use `tracing` +
   `tracing-subscriber`, `serde` + `serde_json`, `clap`; name the rest. **Never assert a
   version number that was not verified at writing time.**
5. **S9-D5 — API Guidelines handling (09.01.01).** The Rust API Guidelines are a permitted
   source. Decide: reference-only (cite, never adapt) or adapted with a
   `source_register` row and a visible attribution note. Recommendation: reference-only,
   with the checklist names cited and original prose; adapt nothing.
6. **S9-D6 — rustdoc scope (09.02.01).** Doc-comment syntax, `# Examples` / `# Errors` /
   `# Panics` / `# Safety` sections, hidden lines, `compile_fail` / `should_panic` /
   `no_run`, intra-doc links, `#[doc(hidden)]`, `cargo doc` presentation. Decide whether
   `# Safety` is taught here or deferred to 13.04.01. Recommendation: name the section
   here, defer its rules to Part 13.
7. **S9-D7 — tracing depth (09.03.01).** Events, spans, levels, fields, the subscriber
   and `fmt` layer, `#[instrument]` (a proc macro — allowed as a _use_, not as
   metaprogramming). Decide whether `EnvFilter` and JSON output are in scope.
   Recommendation: `fmt` subscriber + `EnvFilter` named; JSON output as a reading shape.
8. **S9-D8 — serde depth (09.04.01).** `Serialize`/`Deserialize` derives, `serde_json`
   `to_string`/`from_str`/`Value`, field attributes (`rename`, `default`, `skip_serializing_if`),
   untagged/tagged enums, error handling. Decide whether manual impls are in scope.
   Recommendation: derives plus attributes; manual impls deferred and named.
9. **S9-D9 — I/O scope (09.05.01).** `File::open`/`create`, `read_to_string`, `Read`/`Write`
   traits, buffering, `BufRead::lines`, `Path`/`PathBuf` component semantics, directories,
   `std::io::Error` and `ErrorKind`, stdin/stdout locking. Decide whether `seek`, memory-mapped
   files and async I/O are named-and-closed. Recommendation: all three closed; async I/O
   belongs to Part 11.
10. **S9-D10 — dependency management depth (09.06.01).** Feature unification revisited,
    `dep:` syntax, workspace inheritance, `cargo tree`, lockfile policy, `cargo audit` /
    `cargo deny`, MSRV interaction, vendoring. Decide which tools are demonstrated versus
    named. Recommendation: features and workspaces demonstrated; audit/deny named with
    output shapes only, since they need network and a real advisory database.
11. **S9-D11 — Capstone 1 shape (09.09.01).** Decide the crate split, the domain, and how
    much of P3/P4/P5/P6 it reuses. Recommendation: a two-crate workspace — a core library
    plus a CLI — that **upgrades P4's log analyzer** into a documented, serialized,
    file-reading, clap-driven tool, with tracing spans and a CI job list. Mapping tables +
    before/after + standalone demos, never a replacement (S5-D8). **Author confirmation
    required — touches the project roadmap.**
12. **S9-D12 — CI and release presentation.** CI YAML, `cargo fmt --check`,
    `cargo clippy -- -D warnings`, MSRV policy, publishing. Decide: printed as reference
    files with a file tree, or described in tables. Recommendation: one printed workflow
    file plus a table of gates; publishing to crates.io stays a reading shape until 14.06.01.
13. **S9-D13 — visuals.** Two planned: 09.05.01 buffered I/O and 09.09.01 workspace
    architecture. Recommendation: **both Mermaid** (reader→buffer→file chain; workspace
    crate graph), with tables carrying the rest. No asset requests unless a temporal
    animation genuinely helps.
14. **S9-D14 — version-sensitive checks at writing time.** Verify before citing:
    `thiserror` major (V6-30 recorded "2"), `anyhow`, `serde`/`serde_json`, `tracing`/
    `tracing-subscriber`, `clap` major and derive feature, `rand` API shape (it changed
    across majors — do not assert from memory), `time` vs `chrono`, `cargo-audit` /
    `cargo-deny` existence and flags, whether the built-in `cargo bench` harness is usable
    on stable (the `test` crate is nightly — confirm and present accordingly), and every
    doc URL. If browsing is unavailable, say so and mark every one of these a spot-check.

### What Part 09 must discharge

| #   | Promise                                                                                  | Owning page |
| --- | ---------------------------------------------------------------------------------------- | ----------- |
| 1   | Semver full treatment (05.07.01 pointer)                                                 | 09.01.01    |
| 2   | API Guidelines, naming, ergonomics, error design                                         | 09.01.01    |
| 3   | Doc comments full (02.07.01 pointer); doc tests full (05.05.01 pointer); intra-doc links | 09.02.01    |
| 4   | Logging and tracing                                                                      | 09.03.01    |
| 5   | Serialization fundamentals                                                               | 09.04.01    |
| 6   | `OsString`/`Path` full (06.02.01 pointers); files, buffering, directories                | 09.05.01    |
| 7   | Features full (05.07.01 pointer); workspaces; supply-chain security                      | 09.06.01    |
| 8   | Time, randomness, environment, clap                                                      | 09.07.01    |
| 9   | Release profiles, benchmarking, profiling intro                                          | 09.08.01    |
| 10  | **Capstone 1** — multi-crate CLI with tests, docs, CI                                    | 09.09.01    |

### Still closed during Part 09

Threads and `Arc`/`Mutex` (Part 10); async and Tokio (Part 11); proc-macro _authoring_
(Part 12 — using `#[derive]` and `#[instrument]` is fine); `unsafe`, raw pointers,
`MaybeUninit`, `Pin` (Parts 11/13); custom allocators (13.07.01); `no_std` (13.09.01);
advanced testing — property-based, fuzzing, Miri, loom (14.02.01); performance engineering
at depth (14.01.01); security at depth (14.05.01); release engineering at depth (14.06.01).

## 15. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above, outside the block. Four-backtick fence around MDX containing code.
Short review note outside the blocks: what was verified, what was not, assets requested,
manifest rows, glossary rows (**copyable markdown block**, S8-D15), next page ID. Then stop
and wait for review. Ask at most one precise question, only if it would materially change
the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`, `GENERATE EXERCISES: [ID]`,
`REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

Page shape in force (S7-D13 + `STYLE-ANCHOR.md`): H1 → lead → "Learning objectives. After
this page and its exercises you can:" (numbered) → `:::note What you will run` → 10–12
numbered H2 topic sections carrying their own programs → engineering notes → common
misconceptions (`:::warning`, false belief as title) → summary with `### Self-check`
(6 questions, each with its own `:::details Solution`) → `## N. 📚 Further reading`
(mandated opener, ~5 official links). Exercises: heading
`## Exercise N ★ — Title (category)`, optional `:::details Hint`, mandatory
`:::details Solution` (reasoning → code → numbered notes), one difficulty line after the
opening note, closing `## Done? Check yourself` GFM task list.

## 16. Next actions

1. Author reviews Part 08 (8 pages) and decides **D8-01 … D8-06**; **D8-05 is an outright
   error** in a test block and should be fixed before that page ships.
2. Author merges Part 08's **63 glossary rows** (§11) and updates the discharged
   `(full: X)` pointers listed in §6 and §11.
3. Author confirms the Part 08 folder name against the root `_meta.json`.
4. Author logs the S5-D4 scope note in `planning/BASELINE-v1.0.md` (still outstanding).
5. Author resolves the older defects D5-01, D6-01, D7-01, D7-02 before those Parts ship.
6. **Re-verify current stable Rust.** 1.101.0 was due 2026-12-24 and has very likely shipped.
   If so, run `UPDATE REFERENCES` and record the new pin in this file.
7. `STRUCTURE: 09` — part skeleton, chapter metas (`[]`), one-time root entry as an
   append-only snippet, and `planning/structure-09.md` resolving S9-D1 … S9-D14.
   Flag **S9-D1, S9-D3 and S9-D11** for explicit author confirmation.
8. `WRITE NEXT PAGE` → **09.01.01 API Design** (8 exercises, Vis = 0).
