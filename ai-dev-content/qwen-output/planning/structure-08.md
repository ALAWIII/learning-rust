# STRUCTURE-08 — Part 8 · Smart Pointers and Resource Management

Record date: 2026-12-17. Resolves S8-D1 … S8-D14 from `PROJECT-STATE-08.md` §14.
Authority: `page_index.md` (IDs, titles, order — unchanged) → `PROJECT-STATE-08.md` →
`writing_rules.md` → `STYLE-ANCHOR.md` → `master-prompt.md`.
Three decisions await explicit author confirmation: S8-D1, S8-D3, S8-D11 (§9).

## 1. Toolchain pin — re-verified 2026-12-17

Fetched both official sources today:

1. https://releases.rs/ — Stable 1.100.1; Beta 1.101.0 due 2026-12-24; Nightly 1.102.0
   due 2027-02-04.
2. https://blog.rust-lang.org/releases/ — newest announcement is 1.100.1 (2026-11-27);
   no later release exists.

Pin stands: 1.100.1 / edition 2024. The next stable is due 2026-12-24; any page written
on or after that date re-verifies first (`UPDATE REFERENCES`) and records the new pin
in the state file.

Re-confirmed still unstable today (stabilization FCP listed on releases.rs), therefore
excluded from Part 08: `Vec::repeat`, `Box::new_uninit_in` / `Box::new_zeroed_in`, and the
`refcell_try_map` family. No Rust toolchain in the authoring sandbox (checked
2026-12-15); no Rust code is emitted in this response and nothing is compiled.

## 2. Slugs and labels — derived from page_index.md, confirmed

Kebab-case of the approved titles; punctuation dropped (slash in "Rc/Weak", commas in
"Trees, Graphs, and Arenas"). Nothing invented; matches the state §14 proposal.

| Level | Folder                                         | Sidebar label                                   |
| ----- | ---------------------------------------------- | ----------------------------------------------- |
| Part  | part-08-smart-pointers-and-resource-management | Part 8 · Smart Pointers and Resource Management |
| 08.01 | ch-01-box                                      | 1 · Box                                         |
| 08.02 | ch-02-deref                                    | 2 · Deref                                       |
| 08.03 | ch-03-drop                                     | 3 · Drop                                        |
| 08.04 | ch-04-rc-weak                                  | 4 · Rc/Weak                                     |
| 08.05 | ch-05-interior-mutability                      | 5 · Interior mutability                         |
| 08.06 | ch-06-cow                                      | 6 · Cow                                         |
| 08.07 | ch-07-data-structures                          | 7 · Data structures                             |

Page folders (from approved titles):

| ID       | Approved title            | Folder                           |
| -------- | ------------------------- | -------------------------------- |
| 08.01.01 | Box                       | 08-01-01-box                     |
| 08.02.01 | Deref                     | 08-02-01-deref                   |
| 08.03.01 | Drop and RAII             | 08-03-01-drop-and-raii           |
| 08.04.01 | Rc and Weak               | 08-04-01-rc-and-weak             |
| 08.05.01 | Interior Mutability       | 08-05-01-interior-mutability     |
| 08.06.01 | Cow                       | 08-06-01-cow                     |
| 08.07.01 | Linked Lists Done Right   | 08-07-01-linked-lists-done-right |
| 08.07.02 | Trees, Graphs, and Arenas | 08-07-02-trees-graphs-and-arenas |

Chapter folders are pure groups — no `index.mdx`. Chapter metas are `[]` until pages
exist. Each page folder will hold `lesson.mdx`, `exercises.mdx`, `_meta.json` only.
Root entry appended once (snippet emitted with this record). The author may shorten the
part folder (D5-06 precedent); if so, folder and root-entry `name` change together (§9).

## 3. Page plan

8 pages · 68 exercises · 10 planned visuals. Each page requires the previous one and all
earlier pages; only extra refresh dependencies are listed.

| ID       | Title                     | Tier | Ex  | Visual discharge                 | Extra prereq            |
| -------- | ------------------------- | ---- | --- | -------------------------------- | ----------------------- |
| 08.01.01 | Box                       | C    | 8   | Mermaid: box layout              | —                       |
| 08.02.01 | Deref                     | C    | 8   | Mermaid: coercion chain          | —                       |
| 08.03.01 | Drop and RAII             | C    | 10  | Table: drop-order trace          | —                       |
| 08.04.01 | Rc and Weak               | I    | 10  | Mermaid graph + asset RC-001     | —                       |
| 08.05.01 | Interior Mutability       | I    | 10  | Mermaid: RefCell states          | 08.02.01 (guards deref) |
| 08.06.01 | Cow                       | I    | 8   | Tables only (Vis = 0)            | 03.10.01                |
| 08.07.01 | Linked Lists Done Right   | I    | 7   | Mermaid chain + asset LIST-001   | —                       |
| 08.07.02 | Trees, Graphs, and Arenas | I    | 7   | Mermaid arena + trade-offs table | 07.09.01 (Handle)       |

Difficulty rises within each page; categories span comprehension, syntax, code reading,
prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic and
integrated across the chapter, with open-ended problems at the top end. Chapter 08.07's
two pages carry 14 exercises together, inside the 8–15 chapter target.

## 4. Decisions S8-D1 … S8-D14

### S8-D1 — crate policy (CONFIRM)

Continue snippet-based (S5-D7/S5-D8): no `exercise/` or `solution/` folders; every lesson
example a complete program or complete items plus `main`; multi-file topics print every
file inline with a file tree; solutions live in `exercises.mdx` under each exercise.
Recommended and assumed unless the author directs otherwise; flagged per kickoff.

### S8-D2 — S3-D4 lift timing; mem::drop

1. `mem::drop` is allowed from 08.01.01. It is a free function taking its argument by
   value — not a `Drop` impl — and 08.01.01 needs it for the early-release demonstration.
2. S3-D4 otherwise holds through 08.02.01: no learner-written `Drop` impls, no
   `Option::take/replace`, no `mem::take/replace/swap`.
3. S3-D4 lifts at 08.03.01, which owns all of those.

### S8-D3 — the two owned-pointer promises (CONFIRM)

Both discharged at 08.01.01:

1. P5 owned registry `Vec<Box<dyn Plugin>>` — mapping table + method-level before/after
   - standalone demo (S5-D8), never a replacement. The borrowed registry stays canonical;
     P5's report text and every registered message stay byte-for-byte (registry #24).
2. `Box<dyn Error>` — opened as the owned trait object it is; revisits the
   library-vs-application error strategy against anyhow: typed enums remain the library
   default; `Box<dyn Error>` is shown as the lightweight application seam, with its costs
   (no variant matching, an allocation, an indirection). D7-06 (P5 doc-test convention)
   may be revisited here.

Dependency-graph note: legal at 08.01.01 because `dyn` opened at 07.07.01 and owning
pointers open here. The D5-04 scope note (05.03.01 listed `Box<dyn Error>`; treatment
moved here) must be logged in `planning/BASELINE-v1.0.md` — author action, still
outstanding. IDs, titles, order unchanged.

### S8-D4 — deref coercion stops being a reading shape at 08.02.01

08.02.01 discharges S6-D4 and S7-D8: the `Deref`/`DerefMut` traits, the first
learner-written impls, coercion chains, auto-deref in method resolution, mutable chains,
and the anti-patterns (Deref polymorphism; implementing `Deref` for non-pointer
newtypes). House policy stays: smart pointers coerce; domain newtypes keep explicit
accessors; our examples prefer `as_slice()` / `as_str()`.

### S8-D5 — Drop page scope (08.03.01)

Coverage: drop order; `Drop` + `Copy` exclusivity; conditional initialization and
exactly-once drop; why moving a field out of a `Drop` type is rejected; `mem::drop` vs
scope end; `Option::take/replace`; `mem::take/replace/swap`; `Box::take` (stable on the
pin; `Default` bound — verify at writing time); RAII guards (a printing guard; real file
guards wait for 09.05.01).

Guarantee vs implementation split, stated in the page: the order rules (locals in reverse
declaration order; struct fields in declaration order; tuple elements left to right) and
exactly-once drop of initialized, non-moved values are language rules (the Reference).
Drop flags, where the compiler inserts drops, and stack mechanics are implementation
details — named, never relied on. `Vec` element drop order stays unspecified, as already
stated at 06.01.01 — do not contradict.

### S8-D6 — Rc/Weak depth and visuals (08.04.01)

Depth: explicit `Rc::clone(&rc)` preferred over `.clone()` so count bumps are visible
(convention; the Clippy restriction lint named, not enforced); `strong_count` /
`weak_count` with their documented caveats (verify wording at writing time);
`downgrade` / `upgrade`; `Weak::new`; cycles leak — safe but wasteful (ties to the
01.01.01 memory-leak row); breaking cycles with `Weak`; `Rc::make_mut` (`T: Clone`,
foreshadows Cow); `Rc` is neither `Send` nor `Sync` — named only (S8-D12).
`Rc::new_cyclic` is a reading shape: named, linked, not exercised. `Rc::map` / `Arc::map`
(stable on the pin) stay out of the main text. The persistent `Rc` list is deferred —
named as an alternative at 08.07.01, not implemented.
Visuals: one Mermaid ownership graph (strong and weak edges) + asset request RC-001 for
the refcount evolution, which is genuinely temporal.

### S8-D7 — Cell/RefCell depth (08.05.01)

`Cell::get/set/replace/take` (`get/set` need `Copy`; `take` needs `Default`);
`RefCell::borrow` / `borrow_mut`; `Ref` / `RefMut` guards deref (08.02.01 prerequisite);
`try_borrow` / `try_borrow_mut`; the conflict panic (wording paraphrased and flagged);
`Rc<RefCell<T>>` and why the combo is common. `UnsafeCell` named as the primitive, never
used (Part 13). `RefCell` not being `Sync` named only. The `refcell_try_map` family is
unstable on the pin (§1) — excluded. Visual: one Mermaid flowchart of the three borrow
states (unborrowed, shared-borrowed, mutably borrowed) and the allowed transitions.

### S8-D8 — Cow discharges (08.06.01)

`Cow<'a, B>` with `Borrowed` / `Owned`; `ToOwned` introduced here (new glossary term);
`to_mut`, `into_owned`; `String::from_utf8_lossy`. Discharges Borrowed-or-owned API
(03.10.01) and Lossy conversion (06.02.01). P4's `Entry<'a>` zero-copy upgrade shown as a
mapping table + standalone demo. Vis = 0: decision tables only (Cow vs `&str` vs
`String`; when Cow is not worth its tag and branch).

### S8-D9 — linked lists and the first attribution (08.07.01)

Scope: `Option<Box<Node>>` singly-linked list; `push` / `pop` via `take()`; `Iter`,
`IterMut`, `IntoIter`; why a long list's default recursive drop can overflow the stack,
and the manual iterative `Drop` that fixes it (Drop impls opened at 08.03.01).
Persistent/`Rc` list: named, deferred. This is the book's first adapted source (Too Many
Linked Lists): add the first `manifest/source_register.md` row and a visible 📚
attribution note in Further reading; original structure and exercises; verify the URL
at writing time. Visuals: one Mermaid node-chain diagram + asset request LIST-001
(push/pop relinking, temporal).

### S8-D10 — arenas and P6 (08.07.02)

08.07.02 is P6, the tree/graph library, under its approved title "Trees, Graphs, and
Arenas" (no rename). Index arenas (`Vec<Node>` + indices); the `Handle<T>` typed index
from 07.09.01 upgraded via mapping table + before/after + standalone demo (reconcile
against the repo shape first — D7-05 flag); adjacency lists; why `Rc<RefCell<>>` graphs
are painful (borrow panics, cycle leaks — cross-links to 08.04/08.05); trade-offs:
indices are not pointers, stale indices are a logical use-after-free (memory-safe,
logically wrong), generation counters implemented as the mitigation demo. Visuals: one
Mermaid arena layout + one text-native trade-offs table.

### S8-D11 — cargo test allowance (CONFIRM)

Recommended: `cargo test` is the single command reminder on 08.07.02 only (P6,
test-heavy library); 08.07.01 back-references the testing pages in prose. Every other
Part 08 page: one plain `cargo run` reminder near the top. Alternative (both 08.07
pages) rejected unless the author prefers it.

### S8-D12 — Send/Sync and Arc stay named

`Rc` and `RefCell` not being `Send`/`Sync` is named with the reason (non-atomic counts;
non-atomic borrow flag), no thread examples, no `spawn`. `Arc` named as the thread-safe
sibling; full treatment 10.02.01. `Mutex` / `RwLock` not used. Part 10's Send/Sync page
lists 08.04.01 and 08.05.01 as refresh prerequisites — this Part lays that groundwork.

### S8-D13 — closed concepts in Part 08

Still closed: raw pointers and `Box::into_raw` / `from_raw` (13.02/13.05); `NonNull`,
`MaybeUninit`, `ManuallyDrop` (13.05.01); `UnsafeCell` usage (13.04); `Pin` / `Unpin`
(11.04.01); custom allocators and `Box::new_in` (13.07.01 — stabilized in 1.100.0,
reading shape only: calling `new_in` with `Global`/`System` is safe; writing an
`Allocator` impl requires `unsafe`); threads (Part 10); async (Part 11); proc macros
(Part 12); `unsafe` (Part 13); files and I/O (09.05.01); logging (09.03.01); clap
(09.07.01). `mem::DropGuard` and `conjure_zst` (new in 1.100.0) are out of scope.
Allowed: `Box::leak` at 08.01.01 — safe, and discharges 03.09.01's "'static from
deliberate leaks" (ties to the memory-leak row: leaking is safe, wasteful).

### S8-D14 — writing-time verification checklist

Verify against official docs at each page write; nothing below is assumed verified today
beyond the state §3.1 facts:

1. `Box::take` semantics and `Default` bound (08.03.01), against `Option::take`.
2. `Allocator` safe surface on the pin (08.01.01 reading shape).
3. `RefCell` conflict-panic wording — paraphrase and flag (08.05.01).
4. `Rc::strong_count` / `weak_count` documented caveats (08.04.01).
5. `mem::take/replace/swap` signatures and bounds; `Box::leak` signature (08.01/08.03).
6. `Cow` / `ToOwned` bound forms (08.06.01).
7. Reference drop-order and temporary-scope wording; error codes for moving out of a
   `Drop` type and `Copy`+`Drop` (describe the rule in prose; never invent a code).
8. Too Many Linked Lists URL live check (08.07.01).
9. Every doc link cited on a page fetched before citing.

## 5. What Part 08 discharges (carried from state §14)

| #   | Promise                                                                                 | Owning page |
| --- | --------------------------------------------------------------------------------------- | ----------- |
| 1   | `Box`, heap allocation, recursive types                                                 | 08.01.01    |
| 2   | `Vec<Box<dyn Plugin>>` owned registry (named at 07.11.01)                               | 08.01.01    |
| 3   | `Box<dyn Error>` (S5-D4 scope note)                                                     | 08.01.01    |
| 4   | `Deref` / `DerefMut`, coercion chains (S6-D4, S7-D8)                                    | 08.02.01    |
| 5   | `Drop` impls, drop order, `mem::drop/take/replace/swap`, `Option::take/replace` (S3-D4) | 08.03.01    |
| 6   | `Rc`, `Weak`, cycles and leaks                                                          | 08.04.01    |
| 7   | `Cell`, `RefCell`, runtime borrow checking                                              | 08.05.01    |
| 8   | `Cow`; borrowed-or-owned APIs; lossy conversion                                         | 08.06.01    |
| 9   | Safe linked lists; self-referential-struct workaround (partial)                         | 08.07.01    |
| 10  | Trees, graphs, arenas — P6                                                              | 08.07.02    |
| 11  | `'static` from deliberate leaks (`Box::leak`)                                           | 08.01.01    |

Glossary pointers to update when merged: Drop → 08.03.01; Deref coercion → 08.02.01;
Borrowed-or-owned API and Lossy conversion → 08.06.01; Self-referential struct → partial
at 08.07.01 (full stays 11.04.01). Fat pointer full stays 13.03.01.

## 6. Running examples — upgrade, never replace

1. P5: the borrowed registry stays canonical; the owned upgrade is a mapping table +
   method-level before/after + standalone demo. Report text is a contract.
2. P4: the `Entry<'a>` Cow upgrade takes the same shape; fixture and report contract
   preserved.
3. `Handle<T>` (07.09.01): upgraded into P6's arena handles; reconcile against the
   author's repo shape first (D7-05).
4. Canonical data reused unchanged: readings `[7.0, 21.5, -3.0]` (sum 25.5, mean 8.5),
   P3 roster (total 5 → 12), P4 fixture (7 entries), P5 pipeline (count 2, total 57).
5. Error-string registry: no printed message changes anywhere in Part 08.

## 7. Visual plan (10 planned → 6 Mermaid + 2 tables + 2 asset requests)

| Page     | Discharge                                                                   |
| -------- | --------------------------------------------------------------------------- |
| 08.01.01 | Mermaid: stack binding, box pointer, heap value; recursive-type indirection |
| 08.02.01 | Mermaid: coercion chain from boxed string to string slice                   |
| 08.03.01 | Text-native drop-order trace table + annotated code                         |
| 08.04.01 | Mermaid ownership graph (strong/weak edges) + RC-001 (temporal refcounts)   |
| 08.05.01 | Mermaid: RefCell borrow-state transitions                                   |
| 08.06.01 | Tables only (Vis = 0)                                                       |
| 08.07.01 | Mermaid node chain + LIST-001 (temporal push/pop via take)                  |
| 08.07.02 | Mermaid index-arena layout + representation trade-offs table                |

Asset requests (placeholders and manifest rows emitted at page write, not now):

| ID       | Page     | Suggested path                           |
| -------- | -------- | ---------------------------------------- |
| RC-001   | 08.04.01 | public/img/part-08/rc-001-refcounts.svg  |
| LIST-001 | 08.07.01 | public/img/part-08/list-001-push-pop.svg |

Mermaid constraints (writing_rules §4): flowchart only; no init directives, no manual
line breaks, quoted labels, no angle brackets or ampersands inside labels — write
"Option of Box of Node", never the generic spelling, inside labels.

## 8. Glossary and manifests

Part 07's 84 glossary rows are still unmerged (state §11). Part 08 appends only genuinely
new terms per page and flags pointer updates separately; no blind re-emission.
`manifest/source_register.md` stays empty until 08.07.01 (first adaptation row + visible
📚 note). `manifest/asset_manifest.md` gains RC-001 and LIST-001 rows when their pages are
written; pending BUGS-001, MOVES-001, BORROW-001, VEC-001 unchanged.

## 9. Author confirmations requested

1. S8-D1 — continue snippet-based (recommended). Confirm or direct otherwise.
2. S8-D3 — 08.01.01 discharges both owned-pointer promises; log the D5-04 scope note in
   `planning/BASELINE-v1.0.md`. Confirm.
3. S8-D11 — `cargo test` reminder on 08.07.02 only (recommended). Confirm.
4. Folder name — the root snippet uses the full slug; if you shorten the part folder
   (D5-06 precedent), rename the folder and the snippet's `name` together.

Unchanged author actions from state §16: Part 07 review (D7-01/D7-02 are outright
exercise-block errors); Part 07 glossary merge; Part 07 folder-name check.

## 10. Next action

`WRITE NEXT PAGE` → 08.01.01 Box (8 exercises, 1 Mermaid). One page per response; stop
and wait for review after each.
