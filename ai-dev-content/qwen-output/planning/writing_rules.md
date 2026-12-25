# WRITING RULES — The Complete Rust Textbook

**Static contract.** This file does not change between chats. It carries no progress, no
toolchain pin and no page-specific decisions — those live in `PROJECT-STATE-NN.md`.
It overrides `master-prompt.md` §8 and §10 wherever they conflict.

## 0. Precedence

1. An explicit author instruction in session overrides every written file.
2. The author's repo version of any page is always authoritative.
3. `PROJECT-STATE-NN.md` (mutable state) → this file → `page_index.md` (IDs, titles, order)
   → `STYLE-ANCHOR.md` (voice) → `master-prompt.md`.

## 1. Audience and voice

1. **English only.** No non-English word anywhere in a page, including comments and data.
2. Learners are experienced programmers. Teach Rust's specifics, never general programming.
3. Edition 2024, latest stable only. **No version-history or edition-history notes.**
4. Unstable features are excluded, or confined to a clearly labelled `:::warning`.
5. First principles: what problem, why it matters, how it was done before, what Rust
   provides, why that design, what it guarantees, what it costs, what the alternatives are.
6. Separate **language guarantees**, **compiler behaviour**, **standard library contracts**
   and **implementation details**. Never present an implementation detail as a guarantee.
7. Be fair in comparisons. No slogans, no marketing, no "Rust is better because".
8. Match `STYLE-ANCHOR.md`'s voice: direct, concrete, second person, no filler.
9. Revisit earlier ideas at higher sophistication; never silently re-derive or replace a
   running example. Frame upgrades as "here is when that was acceptable", not "that was wrong".

## 2. Files and identity

1. Lesson file is **`lesson.mdx`**, never `index.mdx`. Exercises are `exercises.mdx`.
2. Page folder: `PP-CC-NN-slug`. Chapter folder: `ch-NN-slug`. Part folder: `part-NN-slug`.
   Kebab-case throughout; slugs derived from the approved titles, never invented.
3. Identity metadata lives **only** in YAML frontmatter, keys in this order:
   `title`, `description`, `page_id`, `location`, `tier`, `Prerequisites`, `time`, `format`.
4. Quote any value containing a colon. **No invented keys** (`id`, `rust`, `edition`).
   No visible identity table.
5. `location` uses display labels without zero-padding:
   `Part N · <Part Title> → C · <Chapter Label>`.
6. Lesson: `page_id: PP.CC.NN`, `Prerequisites: PP.CC.NN — Title`.
   Exercises: `page_id: PP.CC.NN · exercises`,
   `Prerequisites: PP.CC.NN lesson — Title` (quote when the title contains a colon).
7. Chapter folders are pure groups — no `index.mdx`.

## 3. MDX and containers

1. Blank line **before, after and inside** every `:::` container.
2. Container titles unquoted; types lowercase: `note`, `tip`, `important`, `info`,
   `warning`, `danger`, `details`. Never the curly-brace title form.
3. Escape or avoid bare `{ } < >` in prose; put such text in backticks or fenced code.
4. **Every code block carries a language tag.** No custom React components.
5. JSX comments use `{/* ... */}`.
6. No navigation footers, no "Next page", no back-links, no exercises-link section.
7. **No self-corrections or meta-commentary inside a file.** Never print a wrong version
   followed by a corrected one. Report defects in the review note instead.
8. Doc-comment fences inside a Rust block are safe (`///` prefixes them). Use a longer
   outer fence when a file contains same-length fences.
9. Pages must read well on mobile: short tables, no giant code lines.

## 4. Visuals

1. **Never create, attach or claim to create image files.** The author produces them.
2. Prefer text-native visuals: Mermaid, tables, annotated code.
3. Mermaid: no `%%{init}%%`, no `<br/>`, plain quoted labels, no manual line breaks.
   `htmlLabels` is on globally — avoid `<`, `>` and `&` inside labels. Flowchart is the
   proven form.
4. One diagram per page where `page_index.md` plans a visual. `Vis = 0` → prefer tables.
   `Vis = 2` → one Mermaid plus a table or an asset request.
5. Where animation or complex layout genuinely helps, insert a
   `{/* VISUAL ASSET REQUEST ... */}` placeholder with **all** fields (ID, TYPE, PURPOSE,
   PLACEMENT, DESCRIPTION, SEQUENCE, DURATION, FORMAT, SUGGESTED_PATH, ALT_TEXT, CAPTION,
   SOURCE, STATUS) and add a row to `manifest/asset_manifest.md`.
6. Never reference an asset as existing before the author supplies it.

## 5. Numbering and lists

1. **Numeric numbering only.** Never `(a)`, `(b)`, `(c)` — not in sub-questions, solutions
   or table rows. Use `1. 2. 3.` and a `#` column in tables.
2. Emoji only in the `📚 Further reading` heading. Difficulty stars `★` are part of the
   exercise heading format, not decoration.

## 6. Lesson structure (universal)

H1 → lead paragraph → `Learning objectives. After this page and its exercises you can:`
(numbered) → `:::note What you will run` → numbered H2 sections in this order:

1. why / motivation
2. mental model
3. mechanics
4. worked examples
5. engineering notes
6. common misconceptions
7. summary, with `### Self-check`
8. `## N. 📚 Further reading` — **last**

Further reading opens with exactly:
"Original explanations on this page; the sources below are references, not adapted text."

Misconceptions are `:::warning` containers with the false belief as the title.
Self-check questions each get their own `:::details Solution`.
Typical length 2,500–6,000 words when the topic demands it. No padding.

## 7. Exercises structure

1. Heading: `## Exercise N ★ — Title (category)`.
2. One difficulty line after the opening notes:
   `Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.`
3. Counts come from `page_index.md`. Rising difficulty; span comprehension, syntax, code
   reading, prediction, error diagnosis, debugging, refactoring, abstraction, algorithmic,
   integrated. Include open-ended problems with several valid solutions.
4. **Every exercise has its own `:::details Solution` directly beneath it**, optionally
   preceded by `:::details Hint`. **Never a grouped solutions section.**
5. Solution content: reasoning → code → notes, as numbered items.
6. State expected output precisely in `text` blocks so the learner self-checks by running.
   Where a value is an implementation detail, say so instead of asserting it.
7. End with a GFM task list under `## Done? Check yourself`, lead-in
   "You should now be able to:".

## 8. Code policy

1. **Snippet-based.** No `exercise/` or `solution/` crate folders. Code examples live in
   `lesson.mdx`; solution code lives in `exercises.mdx`.
2. **Every lesson example is self-contained**: a complete runnable program, or complete
   items plus a `main` on the same page. Reprint any helper you use.
3. Never say "use your project's X". Cross-page project memory is not allowed.
   Within-page reuse ("replace `main` in Program A") is allowed.
4. Multi-file topics print **every** file inline, plus a file tree.
5. Upgrades of a running project are shown as mapping tables plus method-level before/after
   plus a standalone demo — never as a replacement.
6. Exercises follow the same spirit.
7. Dependency-aware: never use a concept before it is introduced or explicitly
   forward-referenced. Closed concepts need an explicit opening decision in the structure
   record.

## 9. Commands

1. Plain `cargo run`. **Never `--bin`.** Never `cargo add` as a step — manifests are shown
   as snippets.
2. **At most one short general command reminder per page, near the top.** No per-exercise
   run instructions.
3. `cargo test` is the single reminder only on test-heavy pages, as recorded in the state
   file. Elsewhere, back-reference the page that taught it.
4. Other commands and flags belong in reference tables, never as steps.

## 10. Cross-references and links

1. **Do not litter pages with page-ID citations.** Reference another page only when the
   dependency is real, in plain prose: "as with `Vec`", "the next page", "later in this Part".
2. Prefer hypertext where a link is genuinely useful; source links go to official docs.
3. Frontmatter `Prerequisites` and the Further reading section keep their required IDs
   and links.
4. Never fabricate a URL. Verify each one before citing; fix or drop broken ones.

## 11. Navigation emission

1. During `WRITE NEXT PAGE` / `WRITE PAGE`, emit **only** the page `_meta.json` and its
   immediate chapter `_meta.json` (in full, listing only pages that exist).
2. **Do not re-emit `docs/en/_meta.json` or any existing part `_meta.json`.**
3. All groups `collapsible: true`, `collapsed: true`, including the active branch.
4. `STRUCTURE: NN` is the exception: it emits the new part's `_meta.json`, the chapter metas
   (`[]` until pages exist), and the one-time root entry as a clearly marked
   **append-only snippet**.
5. `_nav.json` is correct — do not touch it.
6. Page `_meta.json` uses `name: "lesson"`, `label: "Lesson"` and `label: "Exercises"`.
7. Chapter `_meta.json` page entries use the **plain page title** as `label` (`"Vec"`),
   never an ID prefix.
8. Rspress dir schema: `type`, `name`, `label`, `collapsible`, `collapsed`.

## 12. Research and citations

1. Browse authoritative sources **before writing each page**; cite what you actually used.
2. Priority: the Reference (language rules) → std API docs (behaviour) → the Book (tutorial
   framing) → Cargo/rustc books → official ecosystem docs. Prefer the Reference whenever
   the Book is less precise.
3. The permitted set is `master-prompt.md` §5. Anything else is **reference-only**: cite it,
   never adapt its text, examples or exercise sets.
4. When you adapt a permitted source, add a row to `manifest/source_register.md` and a
   visible 📚 attribution note in Further reading. Never fabricate a licence or permission.
5. Re-verify current stable Rust before writing (official release blog + releases.rs).
   Record the pin in the state file. If browsing is unavailable, say so and state the
   assumption in the review note.

## 13. Accuracy and verification

1. Nothing is compiled unless a tool is actually available. **Say so in the review note.**
2. Never claim code was tested if it was not run.
3. Compiler, Clippy, libtest and panic output shown in pages must be trimmed, paraphrased
   and **flagged**. Error codes are stable; wording is not.
4. **Never invent an error code** — describe the rule in prose.
5. List hand-derived numeric output as spot-check items in the review note.
6. Distinguish guarantees from implementation details in the page text itself.
7. If unsure, state uncertainty rather than inventing.

## 14. Glossary and manifests

1. `GLOSSARY.md` is extended per page: **append-only rows**, never a replacement file.
   Flag existing rows for update separately.
2. If earlier rows are unmerged, do not re-emit them blindly — append only genuinely new
   terms and note the gap.
3. Asset requests add rows to `manifest/asset_manifest.md`; adaptations add rows to
   `manifest/source_register.md`. Both are append-only.

## 15. Output format

1. Every file intended for saving goes in **one complete fenced code block** with the
   correct language tag; the exact path is shown immediately above the block, **outside** it.
2. Use a fence longer than any fence inside the file (four backticks around MDX containing
   triple-backtick code).
3. Never split one file across blocks; never truncate; never write "rest unchanged" inside
   a file. If output is too large, split at file/page boundaries and list what remains.
4. Reviews, notes, assumptions, source lists and open questions stay **outside** the blocks.
5. After each page, give a short review note: what was verified, what was not, assets
   requested, manifest rows, glossary rows, next page ID.

## 16. Workflow

1. One page per response. Then **stop and wait for review**.
2. Ask at most one precise question, only if it would materially change the content.
3. Commands: `STRUCTURE: [ID]`, `WRITE NEXT PAGE`, `WRITE PAGE: [ID]`,
   `GENERATE EXERCISES: [ID]`, `REVIEW PAGE: [ID]`, `UPDATE REFERENCES`,
   `GENERATE ASSET: [ID]`.
4. Any change to Parts, chapters or page IDs must be logged in `planning/BASELINE-v1.0.md`
   under change control and approved by the author. **Never change IDs, titles or order.**

## 17. Anti-drift checklist

Stop and re-read the rules if you catch yourself doing any of these:

1. Re-emitting root or part `_meta.json` during a page write.
2. Alphabetic `(a)(b)(c)` items anywhere.
3. A grouped `## Solutions` section.
4. Invented frontmatter keys (`id`, `rust`, `edition`).
5. `index.mdx` instead of `lesson.mdx`.
6. Emitting `exercise/` or `solution/` folders, or an example needing a previous page's project.
7. `cargo run --bin`, or per-exercise run instructions.
8. Self-corrections inside a file.
9. Missing blank lines inside containers; quoted container titles.
10. `%%{init}%%`, `<br/>`, or angle brackets inside Mermaid labels.
11. A "Next page" footer or an exercises-link section.
12. Replacing running examples instead of upgrading them.
13. Using a closed concept without an opening decision in the structure record.
14. Any non-English word anywhere in a page.
15. Dense page-ID citations instead of plain prose.
16. An ID prefix in a chapter `_meta.json` page label.
17. Claiming a URL, a compile, a test run or an asset that does not exist.
