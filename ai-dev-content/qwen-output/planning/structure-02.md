# STRUCTURE 02 — Part 2 · Core Language Basics

Emitted 2026-12-05. Navigation skeleton only; no lesson pages exist yet.
Baseline: `page_index.md` Part 02 (8 chapters, 9 pages). No curriculum change, no CC entry needed.

## Folders created

```text
docs/en/
├── _meta.json                         updated: part-02 entry appended
├── _nav.json                          conditional fix: Book link → .../lesson
└── part-02-core-basics/
    ├── _meta.json                     8 chapter dirs, all collapsed
    ├── ch-01-variables/_meta.json     []
    ├── ch-02-scalars/_meta.json       []
    ├── ch-03-compounds/_meta.json     []
    ├── ch-04-expressions/_meta.json   []
    ├── ch-05-control-flow/_meta.json  []
    ├── ch-06-formatting/_meta.json    []
    ├── ch-07-style/_meta.json         []
    └── ch-08-mini-project/_meta.json  []
```

Empty chapter metas render as empty collapsible groups; Part 2 stays collapsed at the root
until the first page lands, so nothing empty is visible by default.

## Display labels (D6 — no zero-padding)

| Scope | Folder              | Label                         |
| ----- | ------------------- | ----------------------------- |
| Part  | part-02-core-basics | Part 2 · Core Language Basics |
| 02.01 | ch-01-variables     | 1 · Variables                 |
| 02.02 | ch-02-scalars       | 2 · Scalars                   |
| 02.03 | ch-03-compounds     | 3 · Compounds                 |
| 02.04 | ch-04-expressions   | 4 · Expressions               |
| 02.05 | ch-05-control-flow  | 5 · Control Flow              |
| 02.06 | ch-06-formatting    | 6 · Formatting                |
| 02.07 | ch-07-style         | 7 · Style                     |
| 02.08 | ch-08-mini-project  | 8 · Mini-project              |

## Pages, in write order

| ID       | Title                         | Page folder                    | Ex  | Vis (planned)             |
| -------- | ----------------------------- | ------------------------------ | --- | ------------------------- |
| 02.01.01 | Variables and Mutability      | 02-01-01-variables-mutability  | 10  | 1 (shadowing vs mutation) |
| 02.02.01 | Integers and Overflow         | 02-02-01-integers-overflow     | 8   | 1 (overflow modes)        |
| 02.02.02 | Floats, bool, and char        | 02-02-02-floats-bool-char      | 6   | 1 (char vs bytes)         |
| 02.03.01 | Tuples, Arrays, and Unit      | 02-03-01-tuples-arrays-unit    | 8   | 1 (array layout)          |
| 02.04.01 | Expressions and Functions     | 02-04-01-expressions-functions | 10  | 0                         |
| 02.05.01 | Control Flow                  | 02-05-01-control-flow          | 10  | 1 (label flow)            |
| 02.06.01 | Printing and Formatting       | 02-06-01-printing-formatting   | 8   | 0                         |
| 02.07.01 | Style and Tools               | 02-07-01-style-and-tools       | 8   | 0                         |
| 02.08.01 | Mini-project P1: Number Tools | 02-08-01-number-tools          | 8   | 0                         |

Frontmatter `location` for each page = `Part 2 · Core Language Basics → <chapter label>`,
e.g. `Part 2 · Core Language Basics → 1 · Variables`.

## Meta templates used from WRITE NEXT PAGE onward

Page `_meta.json` (F10):

```json
[
	{ "type": "file", "name": "lesson", "label": "Lesson" },
	{ "type": "file", "name": "exercises", "label": "Exercises" }
]
```

Chapter entry appended per written page:

```json
{
	"type": "dir",
	"name": "02-01-01-variables-mutability",
	"label": "Variables and Mutability",
	"collapsible": true,
	"collapsed": true
}
```

## Fill rules

1. Chapter `_meta.json` starts `[]` and gains one `dir` entry per written page, emitted in full.
2. Part and root metas already list every folder; they change only when the open branch moves.
   At 02.01.01: root `part-01` → `collapsed: true`, `part-02` → `collapsed: false`;
   part meta `ch-01-variables` → `collapsed: false`. Both files re-emitted in full at that step.
3. Only files that exist are listed. No page dir is listed before its `lesson.mdx` is written.
4. `_nav.json` needs no further change for Part 2 (`activeMatch: "^/part-"`).

## Policy reminders for Part 02

- No `exercise/` or `solution/` crates (basics policy). Snippets only; learner runs `cargo run`.
  The 02.08 mini-project crate decision is deferred to that page and asked then.
- At most one general command reminder per page; expected output stated precisely.
- Visuals: prefer Mermaid, tables and annotated code. No `%%{init}%%`, no `<br/>` in labels.
- Solutions: numbered items inside `:::details Solution`; exercises end with the GFM task list.
