# PROJECT-STATE-5 — The Complete Rust Textbook

Supersedes `PROJECT-STATE-4.md`. **This file overrides `master-prompt.md` §8 and §10
wherever they conflict** (lesson naming, crate policy, page section list, numbering,
solution placement, meta emission). Read with `HANDOFF3.md`, `page_index.md`,
`GLOSSARY.md`, `STYLE-ANCHOR.md`.

Status date: 2026-12-11 (close of Part 04).

---

## 1. Precedence

1. The author's repo version of any page is always authoritative. The author edits every
   page personally.
2. `page_index.md` fixes the 160-page split. **Never change IDs, titles or order.**
3. This file, then `HANDOFF3.md`, then `STYLE-ANCHOR.md`, then `master-prompt.md`.
4. `STYLE-ANCHOR.md` supplies the universal voice and structure. **One override:** its
   alphabetic `(a)(b)(c)` item labels are superseded — numeric labels only.

## 2. Project identity

Rspress site, English only, 160 approved pages. Audience: experienced programmers learning
Rust's specifics, not general programming. Edition 2024, latest stable only. No
version-history or edition-history notes. Unstable features are excluded or confined to a
clearly labelled `:::warning`.

## 3. Toolchain and version policy

- Pin: **1.100.1 / edition 2024**, verified in-session 2026-12-11 via releases.rs and the
  official release-blog index. 1.101.0 was due 2026-12-24; nightly 1.102.0 due 2027-02-04.
- **Re-verify current stable before writing each page.** If browsing is unavailable, say so
  and state the assumption explicitly.
- Run `UPDATE REFERENCES` if a new stable ships mid-Part.
- Let chains: stable since 1.88.0, edition 2024 only. Canonical URL
  `https://blog.rust-lang.org/2025/06/26/Rust-1.88.0/` (no `.html`).
- Rspress `_meta.json` dir schema verified: `type`, `name`, `label`, `collapsible`,
  `collapsed`. Chapter folders are pure groups — no `index.mdx`.

## 4. Files and identity

- Lesson file is **`lesson.mdx`**, never `index.mdx`. Page `_meta.json` uses `name: "lesson"`.
- Identity metadata lives only in YAML frontmatter, keys in this order:
  `title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
- Quote any value containing a colon. No invented keys (`id`, `rust`, `edition`). No visible
  identity table.
- `location` uses display labels without zero-padding:
  `Part 5 · <Part Title> → 1 · <Chapter Label>`.
- Lesson `Prerequisites: PP.CC.NN — Title`.
- Exercises: `page_id: PP.CC.NN · exercises`,
  `Prerequisites: "PP.CC.NN lesson — Title"` (quote when the title contains a colon).

## 5. MDX and containers

- Blank line **before, after and inside** every `:::` container.
- Container titles unquoted; types lowercase: `note`, `tip`, `important`, `info`, `warning`,
  `danger`, `details`.
- Escape or avoid bare `{ } < >` in prose; put such text in backticks or fenced code.
- Every code block carries a language tag. No custom React components.
- No navigation footers, no "Next page", no back-links, no exercises-link section.
- No self-corrections or meta-commentary inside a file. Report defects in the review note.

## 6. Visuals

- Never create or claim to create image files. Prefer text-native visuals: Mermaid, tables,
  annotated code.
- Mermaid: no `%%{init}%%`, no `<br/>`, plain quoted labels, no manual line breaks. Because
  `htmlLabels` is on globally, avoid `<`, `>` and `&` inside labels. Flowchart syntax is the
  proven form in this project.
- One diagram per page where `page_index.md` plans a visual. Vis = 0 → prefer tables.
  Vis = 2 → one Mermaid plus a table or an asset request.
- Where animation or complex layout genuinely helps, insert a
  `{/* VISUAL ASSET REQUEST ... */}` placeholder with all fields and add a row to
  `manifest/asset_manifest.md`.
- Pending from Part 03: **BUGS-001, MOVES-001, BORROW-001**. Part 04 requested none.

## 7. Lists, numbering, solutions

- **Numeric numbering only.** Never `(a)`, `(b)`, `(c)` — not in sub-questions, solutions or
  table rows. Use `1. 2. 3.` and a `#` column.
- **Every exercise has its own `:::details Solution` directly beneath it**, optionally
  preceded by `:::details Hint`. Never a grouped solutions section.
- Solution content: reasoning → code → notes, as numbered items.

## 8. Lesson structure (universal)

H1 → lead → `Learning objectives. After this page and its exercises you can:` (numbered) →
`:::note What you will run` → numbered H2 sections in the order why → mental model →
mechanics → examples → engineering notes → common misconceptions → summary with
`### Self-check` → `## N. 📚 Further reading` last.

Further reading opens with: "Original explanations on this page; the sources below are
references, not adapted text." Emoji only in the Further reading marker and container types.
Misconceptions are `:::warning` with the false belief as the title.

## 9. Exercises structure

- Heading: `## Exercise N ★ — Title (category)`.
- One difficulty line after the opening notes:
  `Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.`
- 8–15 exercises per core chapter, rising difficulty, spanning comprehension, syntax, code
  reading, prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic,
  integrated. Include open-ended problems with several valid solutions.
- Counts come from `page_index.md`. Part 04's were 7, 6, 10, 8, 8, 6, 8, 8 = 61.
- End with a GFM task list under `## Done? Check yourself`, lead-in
  "You should now be able to:".
- State expected output precisely in `text` blocks so the learner self-checks by running.

## 10. Navigation emission

- During `WRITE NEXT PAGE`, emit **only** the page `_meta.json` and its immediate chapter
  `_meta.json` (in full, listing only pages that exist).
- **Do not re-emit `docs/en/_meta.json` or any existing part `_meta.json`.**
- All groups `collapsible: true`, `collapsed: true`, including the active branch.
- `STRUCTURE: NN` is the exception: it emits the new part's `_meta.json`, the chapter metas
  (`[]` until pages exist), and the one-time root entry as a clearly marked append-only
  snippet.
- `_nav.json` is correct — do not touch it.

## 11. Code and command policy

- Part 04 was snippet-based: no `exercise/` or `solution/` crates.
- **Standing rule: crates return from Part 05 or on explicit request.** Confirm the layout in
  `STRUCTURE: 05` (see §14, S5-D2).
- Plain `cargo run`; **never `--bin`**. At most one short general command reminder per page,
  near the top. No per-exercise run instructions.
- `cargo test` allowance for 05.04 pending author confirmation (S5-D3).
- Separate language guarantees, compiler behaviour, standard library, and implementation
  details in the page text. Be fair in comparisons; no slogans.

## 12. Progress

| Part | Pages                            | Status                                  |
| ---- | -------------------------------- | --------------------------------------- |
| 01   | approved                         | author-approved                         |
| 02   | approved                         | author-approved                         |
| 03   | through 03.10.01                 | review status in repo; nothing compiled |
| 04   | 8 pages, 61 exercises, 5 visuals | complete, awaiting author review        |

**Total: 34 of 160 pages written.** (Corrects the "33" slip in the 04.06.01 review note.)
Parts 01–02 together accounted for 26 pages through 03.10.01 per PROJECT-STATE-4.

Part 04 tree as built:

```text
docs/en/part-04-custom-data/            "Part 4 · Custom Data and Pattern Matching"
├── ch-01-structs/                      "1 · Structs"
│   ├── 04-01-01-structs-and-methods/
│   └── 04-01-02-associated-functions-builders/
├── ch-02-enums/                        "2 · Enums"
│   └── 04-02-01-enums-and-adts/
├── ch-03-option-result/                "3 · Option and Result"
│   └── 04-03-01-option-and-result/
├── ch-04-patterns/                     "4 · Patterns"
│   ├── 04-04-01-match-and-patterns/
│   └── 04-04-02-pattern-conveniences/
├── ch-05-type-modeling/                "5 · Type Modeling"
│   └── 04-05-01-modeling-with-types/
└── ch-06-mini-project/                 "6 · Mini-project"
    └── 04-06-01-inventory/
```

Each page folder holds `lesson.mdx`, `exercises.mdx`, `_meta.json`.
`planning/structure-04.md` records S4-D1…S4-D4.

## 13. Verification debt

**Nothing in Part 03 or Part 04 was compiled.** No `rustc`/`cargo`/`rustup` exists in the
authoring sandbox (checked repeatedly). Compiler and Clippy output shown in pages is
trimmed, paraphrased and flagged; error codes are stable, wording is not. **Never invent an
error code** — describe the rule in prose.

### 13.1 Part 03 (carried, still open)

The Part 03 spot-check list lives in `PROJECT-STATE-4.md` §13. It was not re-read verbatim
when this file was written. **Author action: paste that list here unchanged when merging.**
Known shape: several compiler-behaviour claims flagged, plus hand-derived numeric output.

### 13.2 Part 04 — compiler-behaviour claims

| ID    | Claim                                                                        | Page              |
| ----- | ---------------------------------------------------------------------------- | ----------------- |
| V4-01 | `Option<f64>` / `Result<f64, &str>` are `Copy`                               | 04.03.01 §4, Ex 4 |
| V4-02 | Range exhaustiveness with associated-const endpoints (`10..=u8::MAX`)        | 04.04.01 §4       |
| V4-03 | Float types rejected in patterns                                             | 04.04.01 §5       |
| V4-04 | `unreachable_patterns` is a warning, not an error                            | 04.04.01 §4       |
| V4-05 | Default binding modes give `&f64` under `match self`                         | 04.04.01 §6       |
| V4-06 | `if let` scrutinee temporaries dropped before `else` (edition 2024)          | 04.04.02 §3       |
| V4-07 | `irrefutable_let_patterns` lint name and warn-by-default level               | 04.04.02          |
| V4-08 | `#[derive(Default)]` bypasses a validating constructor                       | 04.05.01 §6       |
| V4-09 | Newtype adds no tag or indirection (layout left to 13.03)                    | 04.05.01 §5       |
| V4-10 | `for item in &mut self.items` yields `&mut Item`                             | 04.06.01 §5       |
| V4-11 | `assert_eq!` on `Result<Stock, &str>` needs only derived `PartialEq`/`Debug` | 04.06.01 §7       |
| V4-12 | `Option<&str>` same size as `&str` via niche optimisation                    | 04.02.01 §6       |

### 13.3 Part 04 — numeric spot-checks

See `HANDOFF3.md` §8 for the full table (24 rows). Every expected-output block in Part 04 is
hand-derived.

## 14. Author decisions log

**Carried from Part 03**

- S3-D1 (named-field-only struct stopgap) — **lifted at 04.01.01**.
- S3-D3 (single sanctioned minimal `impl`) — **lifted at 04.01.01**.
- S3-D4 (no `Drop` impls) — **still holds until 08.03**.

**Part 04**

- **S4-D1** — Variant inspection before `match`: fixed read-only previews in 04.02.01 and
  04.03.01, one arm per variant, plain bindings, no guards/wildcards/`matches!`, `Copy` or
  consumed scrutinee, each use forward-referenced to 04.04.01. 04.03.01 is combinators-first.
  Permitted non-closure combinators: `is_some`, `is_none`, `is_ok`, `is_err`, `unwrap`,
  `expect`, `unwrap_or`, `unwrap_or_default`, `ok`, `err`, `ok_or`. Closure-taking combinators
  wait for 06.04; `Option::take`/`replace` for 08.03.
- **S4-D2** — Builders before `Option`: plain fields with documented defaults, consuming
  setters (`mut self -> Self`), `build(self)`. The `Option`-field upgrade is 04.03.01 Ex 7.
- **S4-D3** — Supersession of S3-D1/S3-D3 at 04.01.01; `Excerpt` expanded in place;
  `Reading`/`Sample` reused unchanged.
- **S4-D4** — Part-wide closed list with owners; P2 stores items in fixed arrays because
  `Vec` is 06.01; `Result`'s error type stays concrete.

**Open for Part 05 — resolve in `structure-05.md`, author confirms T1/T2**

- **S5-D1** — Trait-impl boundary for `From` / `Display` / `Error` (HANDOFF3 T1).
- **S5-D2** — Crates return: layout of `exercise/` and `solution/` (T4).
- **S5-D3** — `cargo test` command allowance (T5).
- **S5-D4** — No `Box<dyn Error>` / `dyn Error` in Part 05 (T2).
- **S5-D5** — Inline `#[test]` functions before modules; conventional `mod tests` at 05.06 (T3).

## 15. Manifests and assets

- `manifest/source_register.md` — **empty**. No permitted source has been adapted; all
  explanations are original. When you adapt one, add a row **and** a visible 📚 attribution
  note in Further reading.
- `manifest/asset_manifest.md` — BUGS-001, MOVES-001, BORROW-001 remain **Pending** from
  Part 03. Part 04 added no rows.

## 16. Glossary

`GLOSSARY.md` is extended per page. Part 04 added **63 rows** (10, 5, 9, 9, 12, 6, 7, 5 by
page). One existing Part 03 row was flagged for update: "Consuming receiver (self)" →
`(full: 04.01.01)`. Rows whose full treatment has now been delivered: "Associated function"
(04.01.02), "Exhaustiveness" (04.04.01), "Irrefutable pattern" (04.04.01).

## 17. Known defects awaiting author decision

D4-01 … D4-05 in `HANDOFF3.md` §9. Summary: two early-use-of-closed-concept exercise
solutions (labelled), one corrected page count, mixed cross-reference granularity, one
signature-reading row mentioning `Vec<u8>`.

## 18. Workflow

One page per response. Each file complete in a single fenced block with its exact path
immediately above; use a four-backtick fence around MDX containing code. Short review note
outside the blocks: what was verified, what was not, assets requested, manifest rows,
glossary rows, next page ID. Then **stop and wait for review**. Ask at most one precise
question, only if it would materially change the content.

Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
`GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`, `GENERATE ASSET: [ID]`.

## 19. Next actions

1. Author reviews Part 04 (8 pages) and decides D4-01 … D4-05.
2. `STRUCTURE: 05` — skeleton, chapter metas, one-time root entry,
   `planning/structure-05.md` resolving T1–T6.
3. `WRITE NEXT PAGE` → first Part 05 page per `page_index.md`.
