# STRUCTURE-04 — Part 4 · Custom Data and Pattern Matching

Emitted 2026-12-11 for author review. Scope: folder skeleton, navigation metas, ordering
decisions. No lesson content yet. Read with `PROJECT-STATE-4.md` and `HANDOFF2.md`.

## 1. Verification at structure time

- Stable re-verified 2026-12-11 against releases.rs and the official release-blog index:
  stable 1.100.1 (2026-11-27), beta 1.101.0 due 2026-12-24, nightly 1.102.0. No point
  release after 1.100.1. Edition 2024 remains current. Pin stays 1.100.1 (author's call).
- Let chains confirmed against the 1.88.0 release post: stabilized in 1.88.0, edition 2024
  only (they depend on the edition's `if let` temporary-scope change). Available under the
  pin; 04.04.02 may teach them. Canonical URL:
  `https://blog.rust-lang.org/2025/06/26/Rust-1.88.0/` — the `.html` form 404s.
- Rspress `_meta.json` schema re-verified against the auto-nav-sidebar guide: `dir` items
  take `type`, `name`, `label`, `collapsible`, `collapsed`; `label` overrides the display
  name. Chapter folders are pure groups (no `index.mdx`, per F10).
- No `rustc`/`cargo`/`rustup` in the authoring environment (checked). Nothing compiled.
- Re-verify stable before 04.04.02; run `UPDATE REFERENCES` if 1.101.0 ships mid-Part.

## 2. Slugs and labels (confirmed as proposed)

| Folder                | Display label                             |
| --------------------- | ----------------------------------------- |
| `part-04-custom-data` | Part 4 · Custom Data and Pattern Matching |
| `ch-01-structs`       | 1 · Structs                               |
| `ch-02-enums`         | 2 · Enums                                 |
| `ch-03-option-result` | 3 · Option and Result                     |
| `ch-04-patterns`      | 4 · Patterns                              |
| `ch-05-type-modeling` | 5 · Type Modeling                         |
| `ch-06-mini-project`  | 6 · Mini-project                          |

Kebab-case throughout; the Part 02 `ch-08-mini_project` underscore is not repeated. All
groups `collapsible: true`, `collapsed: true`. `_nav.json` untouched.

## 3. Tree as emitted

```text
docs/en/part-04-custom-data/
├── _meta.json                      (six chapter dirs)
├── ch-01-structs/_meta.json        ([])
├── ch-02-enums/_meta.json          ([])
├── ch-03-option-result/_meta.json  ([])
├── ch-04-patterns/_meta.json       ([])
├── ch-05-type-modeling/_meta.json  ([])
└── ch-06-mini-project/_meta.json   ([])
```

Page folders are created by `WRITE NEXT PAGE`, not now: `04-01-01-structs-and-methods`,
`04-01-02-associated-functions-builders`, `04-02-01-enums-and-adts`,
`04-03-01-option-and-result`, `04-04-01-match-and-patterns`,
`04-04-02-pattern-conveniences`, `04-05-01-modeling-with-types`, `04-06-01-inventory`.
Root `docs/en/_meta.json` gains one append-only entry (emitted separately as a snippet).

## 4. Page plan (unchanged from page_index.md)

| ID       | Title                             | Ex  | Vis                |
| -------- | --------------------------------- | --- | ------------------ |
| 04.01.01 | Structs and Methods               | 7   | 1 (receivers)      |
| 04.01.02 | Associated Functions and Builders | 6   | 0                  |
| 04.02.01 | Enums and Algebraic Data Types    | 10  | 1 (enum layout)    |
| 04.03.01 | Option and Result (intro)         | 8   | 1 (null vs Option) |
| 04.04.01 | match and Patterns                | 8   | 0                  |
| 04.04.02 | Pattern Conveniences              | 6   | 0                  |
| 04.05.01 | Modeling with Types               | 8   | 1 (state modeling) |
| 04.06.01 | Mini-project P2: Inventory        | 8   | 1 (state machine)  |

Totals: 61 exercises, 5 visuals. Snippet-based; no crates (Part 04 policy).

## 5. Decisions

### S4-D1 — Variant inspection before match (tension 1): read-only previews

04.02.01 and 04.03.01 may show `match` only as a fixed, read-only preview shape, each use
inside or immediately beside a `:::note` forward-referencing 04.04.01. Constraints:

1. Match on an enum value only; one arm per variant; arms are expressions.
2. Payload bindings are plain identifiers, listed in full (no `..` rest patterns).
3. No guards, `|`, `@`, ranges, `_`, nested patterns, `ref`/`mut` binding modes, `matches!`.
4. The matched value is `Copy` or consumed by the match; matching borrowed data (default
   binding modes) is 04.04.01. Non-`Copy` payload bindings move per the 03.03 rules.
5. 04.03.01 is combinators-first; the preview appears only where no permitted combinator
   fits, under the same constraints.

Permitted non-closure combinators in 04.03.01: `is_some`, `is_none`, `is_ok`, `is_err`,
`unwrap`, `expect`, `unwrap_or`, `unwrap_or_default`, `ok`, `err`, `ok_or` (optionally
`and`/`or`). Excluded until 06.04: everything taking a closure (`map`, `and_then`,
`or_else`, `unwrap_or_else`, `is_some_and`, `filter`, `inspect`). `matches!` is 04.04.01.
`Option::take`/`replace` wait for the 08.03 revisit. `unwrap`/`expect` are used
mechanically; the policy belongs to 05.01.

04.04.01 owns the full treatment: exhaustiveness as a language rule, `_`, guards, `|`,
`@`, nested patterns, refutability, matching non-enum values, move-out-of-enum rules,
default binding modes, `matches!`. The previews give it honest refactoring material
(the HANDOFF2 `classify` opportunity).

### S4-D2 — Builders before Option (tension 2): plain fields with defaults

04.01.02 builders hold plain typed fields initialized to documented defaults. Setters take
`mut self` and return `Self` (consuming chain; receivers formalized in 04.01.01);
`build(self)` returns the owned target. A `:::note` states the limitation — plain defaults
cannot distinguish "unset" from "set to the default" — and forward-references `Option<T>`
(04.03.01). One 04.03.01 exercise upgrades the same builder to `Option<T>` fields. No
`Option` syntax appears in 04.01.02.

### S4-D3 — Supersession of the Part 03 stopgaps

At 04.01.01, S3-D1 and S3-D3 are lifted:

1. Struct forms fully open: named, tuple, unit; full field syntax; struct update syntax
   with its move consequences (03.03 rules). Tuple-struct syntax here; the newtype pattern
   stays 04.05.01.
2. `impl` blocks and inherent methods fully open; the three receivers formalized as
   contracts (`&self`, `&mut self`, `self`).
3. `Excerpt<'a>` keeps its 03.09.01 impl and is expanded in place: the `tied`/`free`
   output-lifetime contrast and the `impl Excerpt<'_>` shorthand. No parallel example.
   `Reading` and `Sample` are reused unchanged — no silent re-derivation or field changes.

S3-D4 still holds: no `Drop` impls anywhere in Part 04 (08.03.01). Derives remain allowed;
`impl Trait for Type` stays closed until 07.02.

### S4-D4 — Boundaries for the whole Part

Closed, with owners: `?` and `From` conversion (05.02); custom error types and
`std::error::Error` (05.03); panic-vs-`Result` policy (05.01); `Vec` (06.01) — the P2
inventory stores items in fixed arrays and slices; strings in depth (06.02); closures
(06.04); iterator adaptors (06.05); the full slice API (06.06); generics (07.01) —
`Option`/`Result` appear only with concrete type arguments; trait impls and standard-trait
contracts (07.02/07.04); deref coercion (08.02); `Drop`, `mem::take`/`replace` (08.03);
`pub`/visibility (05.06) — snippets live in one file, noted where relevant. In 04.03.01 the
`Result` error type is concrete (`&'static str`, `String`, or an in-page enum); error
design is Part 05.

## 6. Promises discharged (from HANDOFF2)

| Promise                                                                                                       | Delivering page |
| ------------------------------------------------------------------------------------------------------------- | --------------- |
| Struct forms; full `impl`; three receivers; method output lifetimes; `impl Excerpt<'_>`                       | 04.01.01        |
| Constructors return owned values; associated functions; builder pattern                                       | 04.01.02        |
| Enums with data; algebraic modeling; tag+payload conceptual layout                                            | 04.02.01        |
| `Some`/`None` in full; absence vs failure; `get` returning `Option`; `Option<Excerpt<'a>>`; basic combinators | 04.03.01        |
| `match`, exhaustiveness, guards, bindings                                                                     | 04.04.01        |
| `if let`, `let else`, `while let`, let chains                                                                 | 04.04.02        |
| Illegal states unrepresentable; newtype                                                                       | 04.05.01        |
| P2 inventory state machine                                                                                    | 04.06.01        |

## 7. Visuals (5 planned)

| Page     | Subject        | Planned form                                                                                    |
| -------- | -------------- | ----------------------------------------------------------------------------------------------- |
| 04.01.01 | Receivers      | Mermaid decision flow: receiver → effect on the caller's binding                                |
| 04.02.01 | Enum layout    | Mermaid tag+payload model; exact sizes and niche filling labelled implementation detail (13.03) |
| 04.03.01 | Null vs Option | Mermaid or table; fair comparison, no slogans                                                   |
| 04.05.01 | State modeling | Mermaid: representable vs unrepresentable states                                                |
| 04.06.01 | State machine  | Mermaid state diagram (verify syntax at write time)                                             |

Form finalized at write time; asset requests only if animation genuinely helps, with
manifest rows. Vis = 0 pages use tables. Mermaid house rules apply (no init overrides, no
manual line breaks, no angle brackets in labels).

## 8. Manifests, glossary, workspace

- `manifest/source_register.md`: no rows (structure only; nothing adapted).
- `manifest/asset_manifest.md`: no new rows; BUGS-001, MOVES-001, BORROW-001 remain Pending.
- `GLOSSARY.md`: unchanged now; rows added per page at write time.
- Workspace, `rust-toolchain.toml`, CI: unchanged; Part 04 adds no crates.

## 9. Next

`WRITE NEXT PAGE` → 04.01.01 Structs and Methods (7 exercises, 1 visual), after author
approval of this record.
