# STRUCTURE 06 — Collections, Strings, Iterators, Closures

Emitted 2026-12-13 for author review. No Part 06 lesson page exists yet.
Reference files read: `master-prompt.md`, `page_index.md`, `PROJECT-STATE-6.md`
(precedence), `GLOSSARY.md`, `STYLE-ANCHOR.md`, `HANDOFF4.md`. This record resolves
S6-D1 … S6-D8 (HANDOFF4 §10, T1–T8). IDs, titles and order are fixed by `page_index.md`.

## 1. Toolchain verification (2026-12-13)

| Check       | Result                                                                   |
| ----------- | ------------------------------------------------------------------------ |
| Stable      | 1.100.1 (2026-11-27) — official release-blog index and releases.rs agree |
| Next stable | 1.101.0 scheduled 2026-12-24 — not shipped at writing time               |
| Nightly     | 1.102.0 scheduled 2027-02-04 (excluded from the book)                    |
| Pin         | 1.100.1 / edition 2024 — unchanged from PROJECT-STATE-6 §3               |
| Sandbox     | no rustc/cargo/rustup (checked 2026-12-13) — nothing compiled            |

1. If a session crosses 2026-12-24, re-verify and run `UPDATE REFERENCES` before writing.
2. Let chains remain stable (1.88.0, edition 2024) and may be used where natural.
3. Version-sensitive exclusions confirmed at structure time: `Vec::repeat` is still in
   a stabilization PR — excluded. No unstable API enters a Part 06 page.
4. Rspress `_meta.json` dir schema re-verified against the official auto-nav-sidebar
   docs: `type`, `name`, `label`, `collapsible`, `collapsed`. A directory is clickable
   only with an `index.mdx`; chapter folders here are pure groups, so none is created.

## 2. Slugs, labels, folders (derived from page_index.md — nothing invented)

Part title `Collections, Strings, Iterators, Closures` → folder
`part-06-collections-strings-iterators-closures`, label
`Part 6 · Collections, Strings, Iterators, Closures`. If the author shortens the
folder (Part 05 precedent: `part-05-errors-testing`), the root entry's `name` must
be renamed to match — the D5-06 lesson.

| Chapter            | Label (verbatim) | Folder             |
| ------------------ | ---------------- | ------------------ |
| 06.01 Vec          | 1 · Vec          | ch-01-vec          |
| 06.02 Strings      | 2 · Strings      | ch-02-strings      |
| 06.03 Maps/sets    | 3 · Maps/sets    | ch-03-maps-sets    |
| 06.04 Closures     | 4 · Closures     | ch-04-closures     |
| 06.05 Iterators    | 5 · Iterators    | ch-05-iterators    |
| 06.06 Sorting      | 6 · Sorting      | ch-06-sorting      |
| 06.07 Mini-project | 7 · Mini-project | ch-07-mini-project |

`Maps/sets` keeps its slash in the label; the slug maps the slash to a hyphen.

Planned page folders (emitted one per `WRITE NEXT PAGE`, never in bulk):

| ID       | Title (verbatim)                | Folder                                   | Ex  | Vis |
| -------- | ------------------------------- | ---------------------------------------- | --- | --- |
| 06.01.01 | Vec                             | 06-01-01-vec                             | 10  | 2   |
| 06.02.01 | Strings in Depth                | 06-02-01-strings-in-depth                | 10  | 2   |
| 06.03.01 | HashMap and HashSet             | 06-03-01-hashmap-and-hashset             | 8   | 1   |
| 06.03.02 | Choosing Collections            | 06-03-02-choosing-collections            | 6   | 1   |
| 06.04.01 | Closures                        | 06-04-01-closures                        | 10  | 1   |
| 06.05.01 | The Iterator Trait and Laziness | 06-05-01-the-iterator-trait-and-laziness | 7   | 1   |
| 06.05.02 | Adaptors and Consumers          | 06-05-02-adaptors-and-consumers          | 7   | 0   |
| 06.06.01 | Sorting and Searching           | 06-06-01-sorting-and-searching           | 10  | 0   |
| 06.07.01 | Mini-project P4: Log Analyzer   | 06-07-01-log-analyzer                    | 8   | 0   |

Totals: 9 pages, 76 exercises, 8 visuals — matches the approved index.
Prerequisite chain: 05.09.01 → 06.01.01 → … → 06.07.01 (row order; each page's
`Prerequisites` names the previous page). Each page folder holds `lesson.mdx`,
`exercises.mdx`, `_meta.json` (`name: "lesson"`). Empty chapter metas (`[]`) are
intentional until pages exist (Part 05 precedent). `_nav.json` is untouched;
`activeMatch: "^/part-"` already covers Part 06.

## 3. Decisions S6-D1 … S6-D8

### S6-D1 — Crate policy (T7) — AUTHOR CONFIRMATION REQUIRED

Continue S5-D7/S5-D8: snippet-based. No `exercise/` or `solution/` folders; no
workspace members added. Every lesson example is a complete standalone program (or
complete items plus `main` on the same page); solutions live inline in
`exercises.mdx`; multi-file topics print every file. 06.04.01 reprints the minimal
`anyhow` manifest snippet for the `with_context` retrofit (05.03.02 precedent);
Part 06 adds no new dependencies. Master §8/§10's crate rule stays overridden until
the author says otherwise.

### S6-D2 — Closure boundary (T1)

The closure ban holds through 06.03.02. Only non-closure forms are used; 06.04.01
then gets the genuine "here is what you were writing by hand" payoff. Permitted
closed list:

| Surface                            | Permitted through 06.03.02                                                                                                                                                                                                                                     | Deferred                                                                              |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Vec                                | `vec!`, `new`, `with_capacity`, `push`, `pop`, `insert`, `remove`, `swap_remove`, `len`, `is_empty`, `capacity`, `reserve`, `truncate`, `clear`, `get`, `get_mut`, `first`, `last`, `contains`, `extend`, `iter`, `iter_mut`, `sort`, `sort_unstable`, `dedup` | `retain`, `sort_by_key` → 06.04.01; full sort family → 06.06.01                       |
| HashMap/HashSet, BTreeMap/BTreeSet | `new`, `insert`, `get`, `get_mut`, `contains_key`, `remove`, `len`, `is_empty`, `entry().or_insert()`, `entry().or_default()`, `for` over `&map`, `keys()`, `values()`                                                                                         | `or_insert_with`, `retain` → 06.04.01                                                 |
| VecDeque, BinaryHeap (06.03.02)    | `push_back`/`push_front`/`pop_back`/`pop_front`; `push`/`pop`/`peek`                                                                                                                                                                                           | closure forms → 06.04.01                                                              |
| String/str                         | `push`, `push_str`, `replace`, `trim`, `to_uppercase`, `to_lowercase`, `len`, `is_empty`, `get`, literal-pattern `split`/`split_whitespace`, `for` over `chars()`/`bytes()`                                                                                    | closure predicates, char-map chains → 06.04.01 / 06.05.02                             |
| Option/Result                      | S4-D1 list unchanged: `is_some`, `is_none`, `is_ok`, `is_err`, `unwrap`, `expect`, `unwrap_or`, `unwrap_or_default`, `ok`, `err`, `ok_or`                                                                                                                      | the nine combinators plus `map_err`, `ok_or_else` → 06.04.01                          |
| Iteration                          | `for` over any iterator; `count`, `sum`, `min`, `max`, each labelled "formalised at 06.05.01–06.05.02"                                                                                                                                                         | all adaptors (incl. `rev`, `enumerate`) and `collect` → 06.05.02; protocol → 06.05.01 |

Guardrails:

1. `sort`, `sort_unstable`, `min`, `max` require `Ord` elements: integers, `char`,
   `String`/`&str`, tuples of `Ord`. Never on `f64` (not `Ord`); float ordering via
   `total_cmp` belongs to 06.06.01. The readings datum is never `.sort()`ed before then.
2. `or_default` only for value types without invariants — derived `Default` bypasses
   validating constructors (V4-08).
3. Early `sort`/`dedup`/`contains` are basic usage only; 06.06.01 owns the full slice
   API and `binary_search` (Q8). `dedup` removes adjacent duplicates only — stated
   wherever used.
4. Meanwhile learners write manual retain-style loops, eager `or_insert`, and
   `match`-based error transforms — deliberately, so 06.04.01 can replace them.

### S6-D3 — Iterator usage versus implementation (T2) — AUTHOR CONFIRMATION REQUIRED

1. From 06.01.01: `for` over any iterator (already used since 02.05.01 and over
   `split_whitespace` in 05.09.01); explicit `.iter()`/`.iter_mut()` as spellings of
   `for` over `&v`/`&mut v`; the four non-closure consumers listed in S6-D2.
2. 06.05.01 formalises the protocol: `Iterator`, `next`, laziness, `for` desugaring
   (intro), `IntoIterator`/`into_iter`. The trait signature is shown as a read-only
   reading shape (01.04.01 precedent). `next` is not called before this page
   (04.04.02's `Cursor::next` was an inherent method, not the trait).
3. 06.05.02 owns adaptors, consumers, `collect`, chains versus loops, and the
   performance model (verified against std docs, not blogs).
4. `impl Iterator for OurType` is deferred to 07.02.01/07.06.01 (needs trait
   definitions and associated types), with a fixed-shape note at 06.05.01.
5. Graph sensitivity: the approved order (closures/iterators before traits) is
   preserved for usage; only implementation moves later. Confirm explicitly.

### S6-D4 — Deref coercion stopgap (T3)

Named once at 06.01.01 as a fixed reading shape: `&Vec<T>` coerces to `&[T]`,
`&String` to `&str` — mechanism at 08.02.01. Our own signatures take `&[T]`/`&str`
(03.10.01 contracts); our code prefers explicit `.as_slice()`/`.as_str()`;
full-range `&v[..]` is also allowed (03.07.01). Slice methods called on a `Vec`
(e.g. `v.sort()`) read as "Vec borrows as a slice" until 08.02.01. Indexing is
`Index`, not deref — no new mechanism. No `Deref` impls are written.

### S6-D5 — Combinator debt (T4)

1. 06.04.01 owns closure mechanics (capture modes, `Fn`/`FnMut`/`FnOnce`, `move`)
   plus the `Option`/`Result` combinators: `map`, `and_then`, `or_else`,
   `unwrap_or_else`, `is_some_and`, `filter`, `inspect`, `map_err`, `ok_or_else`.
2. Retrofits, shown old/new side by side: Part 05's hand-written error `match`es →
   `map_err`; 05.03.02's eager `.context()` → `with_context` where laziness matters
   (Q5). Every printed message preserved (HANDOFF4 §6 rule).
3. Name collision handled explicitly: `Option::filter` keeps or discards one
   contained value; `Iterator::filter` selects elements of a sequence. A
   `:::warning` at 06.04.01, cross-referenced at 06.05.02.
4. Iterator adaptors land at 06.05.02. `move` closures for threads stay 10.01.01.
5. Capture semantics verified at write time against the Reference (closure
   expressions) and the Edition Guide; no edition-history notes in the page.

### S6-D6 — Iterator invalidation (T5)

06.01.01 shows the concrete rejection, not an assertion:

```rust
let mut v = vec![1, 2, 3];
let first = &v[0];
v.push(4);            // rejected: the shared borrow of v is still live
println!("{first}");
```

The rule is described in prose; E0502 is a stable code, wording paraphrased and
flagged. A len/capacity trace table across pushes shows relocation; amortized O(1)
`push` is the documented guarantee, the growth factor is an implementation detail
(verify against std docs and the Nomicon at write time, flagged as advanced).
Discharges Q2 and the 03.01.01 glossary row; links to 03.05.01/03.06.01.

### S6-D7 — P4 input boundary (T6)

P4 reads stdin (the P1–P3 session-loop pattern) or an embedded `&str` fixture
defined in the page. No file I/O (09.05.01), no clap (09.07.01); the boundary is
stated in the page. Grapheme segmentation is mentioned conceptually with a
`unicode-segmentation` pointer — no dependency added.

### S6-D8 — Command allowance (T8)

Plain `cargo run` as the single reminder on every Part 06 page except 06.07.01,
where `cargo test` is the single reminder (test-heavy project page). Test suites
elsewhere back-reference 05.04.01 without a command reminder. Never `--bin`; no
`cargo add` — manifests appear as snippets. Flags live in reference tables only.

## 4. Stopgaps: lifted versus still closed

Lifted by Part 06:

| #   | Stopgap                                                   | From                        | Lifted at           | How                                                                                                  |
| --- | --------------------------------------------------------- | --------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------- |
| 1   | `[Item; 3]` fixed roster                                  | 04.06.01 / 05.09.01 (S4-D4) | 06.01.01            | `Store` upgrades to `Vec<Item>`; mapping table + method-level before/after + standalone demo (S5-D8) |
| 2   | Labelled `Vec` forward reference in 05.09.01 Ex 8 (D5-03) | Part 05                     | 06.01.01            | debt discharged; the note becomes a back-reference (author may update the repo page)                 |
| 3   | Hand-written error `match`es                              | 05.02.01 / 05.03.01         | 06.04.01            | `map_err` retrofit, old/new side by side                                                             |
| 4   | Eager `.context()`                                        | 05.03.02                    | 06.04.01            | `with_context` where laziness matters                                                                |
| 5   | Closure-taking combinator ban (S4-D1)                     | Part 04                     | 06.04.01 / 06.05.02 | staged lift: `Option`/`Result` first, iterator adaptors second                                       |

Still closed:

1. S3-D4 — no `Drop` impls until 08.03.01; `Option::take`/`replace`,
   `mem::take`/`replace`/`swap` also wait for 08.03.01.
2. Generics 07.01.01; trait definitions and any `impl Trait for Type` beyond the
   three lifted shapes (`From`, `Display`, `std::error::Error`) 07.02.01; derives
   remain allowed. Standard-trait contracts 07.04.01; operator overloading 07.05.01;
   `dyn`/trait objects 07.07.01; type aliases in full 07.09.01.
3. `Box` 08.01.01; `Deref` impls 08.02.01; `Cow` 08.06.01 (lossy conversions named
   as reading shapes only at 06.02.01).
4. Files and paths in depth 09.05.01; clap 09.07.01; logging 09.03.01; threads and
   `move` closures for spawn 10.01.01.

## 5. Promise ledger discharge map (HANDOFF4 §3)

| #   | Promise                                                                 | Discharged at    |
| --- | ----------------------------------------------------------------------- | ---------------- |
| Q1  | `Vec`, capacity and growth                                              | 06.01.01         |
| Q2  | Iterator invalidation, concretely                                       | 06.01.01 (S6-D6) |
| Q3  | Strings in depth; UTF-8; chars/bytes/graphemes; `OsString`/`Path` intro | 06.02.01         |
| Q4  | Closures and the nine `Option`/`Result` combinators                     | 06.04.01         |
| Q5  | `anyhow` `with_context`                                                 | 06.04.01         |
| Q6  | `Iterator` trait, cursor contract, `next`                               | 06.05.01         |
| Q7  | Adaptors, consumers, laziness, `collect`                                | 06.05.02         |
| Q8  | Full slice API, `binary_search`, sort family                            | 06.06.01         |
| Q9  | P4 log analyzer                                                         | 06.07.01         |

`OsString`/`Path` at 06.02.01 is a conceptual intro: what they are for, why not
`String` (platform encoding), `to_str() -> Option<&str>` usable; file operations
stay 09.05.01.

## 6. Visual plan (8 planned; one new asset request)

| Page                         | Vis | Delivery                                                                                                                                                                                         |
| ---------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 06.01.01                     | 2   | Mermaid: `Vec` layout (binding, pointer/len/capacity header, heap buffer). Asset request VEC-001: growth-and-relocation animation. Capacity trace table as text support                          |
| 06.02.01                     | 2   | Mermaid: string-type map (`String`, `&str`, `&String`, `OsString`, `Path`). UTF-8 views as a text-native byte table for "héllo" (boundaries 0, 1, 3, 4, 5, 6) — replaces the animation candidate |
| 06.03.01                     | 1   | Mermaid: hash to bucket to entries; collision handling flagged as implementation detail                                                                                                          |
| 06.03.02                     | 1   | Decision table (text-native)                                                                                                                                                                     |
| 06.04.01                     | 1   | Mermaid: capture modes (shared borrow, mutable borrow, move)                                                                                                                                     |
| 06.05.01                     | 1   | Mermaid: lazy pipeline (source, adaptors, consumer pull)                                                                                                                                         |
| 06.05.02, 06.06.01, 06.07.01 | 0   | Tables only                                                                                                                                                                                      |

Rationale: relocation is temporal (states across pushes) — an animation genuinely
helps, so VEC-001 is requested. UTF-8 layout is static structure — a precise byte
table beats an animation, so no asset. The VEC-001 row is added to
`manifest/asset_manifest.md` when 06.01.01 is written (placeholder in the page);
BUGS-001, MOVES-001, BORROW-001 remain Pending, unchanged. Mermaid labels avoid
angle brackets and ampersands (write "Vec of T", not the generic form).

## 7. P3 upgrade, P4 strategy, running data

1. P3 is upgraded, never replaced: 06.01.01 shows `Store`'s `[Item; 3]` →
   `Vec<Item>` as a mapping table plus method-level before/after (`new`, `find`,
   `apply_to`, `total_available`, `report`) and a standalone demo program (S5-D8).
   Roster A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`; totals 5 → 12;
   renderings `"{sku} {Stock:?}"` plus `" reorder"`; every error string unchanged.
2. Message rule (HANDOFF4 §6): any collection- or string-driven message change is
   shown old and new side by side. Never silent.
3. P4 (06.07.01) is a new program on the P1–P3 architecture: pure core plus shell,
   typed errors (thiserror), acceptance table written first and executed as tests,
   stdin session loop. Log fixture format is defined in the page.
4. Running data reused unchanged: readings `[7.0, 21.5, -3.0]` (sum 25.5, mean 8.5,
   exactly representable); `"héllo"` (6 bytes, 5 scalar values).

## 8. Verification debt and glossary gap

1. Nothing in Parts 03–05 was compiled; V4-01…V4-12 and V5-01…V5-42 plus every
   hand-derived numeric row remain spot-check items. Part 06 adds its own list per
   page; compiler/libtest wording is paraphrased and flagged; error codes are
   stable, wording is not.
2. Part 06 API claims are verified against std docs at write time: `Vec` growth
   wording, `HashMap` iteration order and default hasher (randomization framed as
   an implementation detail; "no order guarantee" is the contract), `BTreeMap`
   ordered iteration, `VecDeque`/`BinaryHeap` contracts, `Iterator` laziness,
   closure capture rules.
3. Glossary gap: the uploaded `GLOSSARY.md` ends at 04.06.01. If the Part 05 rows
   (93) are not yet merged, do not re-emit them blindly — Part 06 appends only
   genuinely new terms and notes the gap in each review note.
4. D5-01 (stray non-English word in 05.06.01) and D5-02 (transition restatement)
   remain author decisions; Part 06 does not silently patch Part 05 pages.

## 9. Open questions — author confirmation required

1. S6-D1: confirm Part 06 continues snippet-based (S5-D7/S5-D8), no crates.
2. S6-D3: confirm iterator methods from 06.01, protocol at 06.05.01,
   `impl Iterator for OurType` deferred to 07.02.01/07.06.01.

All other decisions follow HANDOFF4's recommendations as recorded above.

## 10. Emission inventory and next action

Emitted at this step: the part `_meta.json`, seven chapter `_meta.json` files
(`[]`), the one-time root entry as an append-only snippet, and this record.
`_nav.json` untouched; no root or existing part meta re-emitted.

Next: author review, then `WRITE NEXT PAGE` → 06.01.01 Vec (10 exercises, Vis = 2:
Mermaid layout + VEC-001 asset request + capacity trace table; prereq 05.09.01).

### S6-D9 — sidebar label form (author correction, 2026-12-13)

Chapter `_meta.json` page entries use the plain page title as `label` — `"Vec"`,
`"Strings in Depth"` — never an ID prefix such as `"06.01.01 · Vec"`. The author corrected
06.01.01 in the repo; 06.02.01 onward follows this form. Page `_meta.json` keeps
`label: "Lesson"` and `label: "Exercises"`. Chapter and part labels are unchanged.

### S6-D10 — cross-reference style (author instruction, 2026-12-13)

Stop dense page-ID citations. From 06.03.01 onward: reference other pages only when the
dependency is real, in plain prose ("as with `Vec`", "the next page", "the log analyzer at
the end of this Part"), not as `(PP.CC.NN)`. Prefer hypertext where a link is genuinely
useful; source links go to official docs. Frontmatter `Prerequisites` and the Further
reading section keep their required IDs and links. The author will retrofit older pages.
