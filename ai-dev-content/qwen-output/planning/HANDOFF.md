# HANDOFF — Part 02 → Part 03 (2026-12-08)

Purpose: Part 03 must **discharge promises Part 02 already made**, reuse its running examples,
and never contradict a fact already stated. Read with `PROJECT-STATE-2.md`, `GLOSSARY.md`,
`STYLE-ANCHOR.md`, `page_index.md`.

## 1. Promises ledger — Part 02 forward references Part 03 owns

Every row below was explicitly promised in a Part 02 page. Part 03 must deliver it, and may
cite the promising page as motivation.

| Promised concept                                                                      | Promised in                  | Deliver in         |
| ------------------------------------------------------------------------------------- | ---------------------------- | ------------------ |
| `&` and `&mut` — what a reference is, why `read_line` takes `&mut String`             | 02.06.01, 02.08.01           | 03.05.01           |
| `&str` / `&'static str` as borrowed text; why literals are `'static`                  | 02.02.02, 02.04.01, 02.08.01 | 03.07.01, 03.09.01 |
| Assignment **moves** for non-`Copy` element types; source becomes unusable            | 02.03.01                     | 03.03.01           |
| `mut` on a by-value parameter is invisible to callers; `&mut` is part of the contract | 02.04.01                     | 03.05.01           |
| Passing `[f64; 10_000]` by value copies 80 KB — borrow instead                        | 02.03.01                     | 03.05.01           |
| `Copy` as the reason array assignment and `[0; 5]` work                               | 02.02.01, 02.03.01           | 03.04.01           |
| `[String::new(); 3]` rejected because a repeat expression must copy                   | 02.03.01                     | 03.04.01           |
| Shadowing hides a name; the old value still drops at scope end, not at the shadow     | 02.01.01, 02.03.01           | 03.02.01           |
| `String`, `String::from`, `to_string`, `format!` allocation                           | 02.03.01, 02.06.01, 02.08.01 | 03.02.01           |
| Slices `&[T]`, `&a[..]`, slice methods reached through an array                       | 02.03.01, 02.05.01           | 03.07.01           |
| `str::len` counts bytes; indexing by "character number" is not constant time          | 02.02.02, 02.06.01           | 03.07.01           |
| Slicing at a non-boundary is rejected                                                 | 02.02.02                     | 03.07.01           |
| `trim()` returns a borrowed view, not a new allocation                                | 02.08.01                     | 03.07.01           |
| `for value in &values` / `&mut values` — borrowing forms of iteration                 | 02.05.01                     | 03.05.01, 03.07.01 |
| Ownership explains why `unwrap(self)` consumes the option                             | 01.04.01 (anchor)            | 03.03.01           |

Deferred elsewhere, **not** Part 03's job: `Option`/`Result` in full (04.03, Part 05), `match`
and `if let` (04.04), structs and `impl` (04.01), traits and `::<>` (Part 07), `Vec` (06.01),
iterators and `split_whitespace().next()` (06.05), closures (06.04), stdin/args and buffering
in depth (09.05, 09.07), tuple/struct layout and `repr(C)` (13.03), never type in full (07.09).

## 2. Running examples to reuse (continuity beats novelty)

- `String::from("  hello  ")` — trim / push_str / to_uppercase receiver exercise (01.04.01).
- `"héllo"` — `len()` 6 bytes, `chars().count()` 5 (01.04.01, 02.02.02).
- `"é"` (U+00E9, 2 bytes) versus `"e\u{301}"` (3 bytes, 2 scalar values) — normalization and
  grapheme clusters (02.02.02). Reuse for UTF-8 boundary slicing in 03.07.01.
- `[1, 2, 3]` copied by assignment then mutated independently (02.03.01). Reuse as the
  `Copy` baseline in 03.04.01, then contrast with an array of `String`.
- `struct Reading { value: f64, is_valid: bool }` with `#[derive(Debug)]` (02.06.01, 02.07.01).
  The only struct shape shown so far — reuse it rather than inventing a new one.
- The P1 temperature core: `celsius_to_fahrenheit`, `classify`, `report`, `FREEZING_C`,
  `COLD_BELOW_C` (02.08.01). Reuse for owned-versus-borrowed API redesign in 03.10.01.

## 3. Facts already stated — do not contradict

1. `mut` is a property of the **binding**; the type is fixed once inferred (02.01.01).
2. A shadowed value is **not** dropped at the shadowing point (02.01.01, 02.03.01).
3. Integer overflow panics with checks on, wraps with checks off; compile-time overflow is
   always an error (02.02.01).
4. Float arithmetic never panics; `NaN` is unordered and propagates; `f64` is `PartialOrd`
   but not `Ord`/`Eq`/`Hash` (02.02.02).
5. `char` is four bytes; a scalar value is one to four bytes in UTF-8; three distinct units —
   byte, scalar value, grapheme cluster (02.02.02).
6. Array elements are contiguous; **tuple field order is unspecified** under the default
   representation (02.03.01).
7. `()` is a real zero-sized value, not null; `!` is divergence, not unit (02.03.01, 02.04.01).
8. Only `loop` can carry a break value; `while` and `for` evaluate to `()` (02.05.01).
9. stdout is line-buffered; stderr is unbuffered; each print call locks stdout (02.06.01).
10. `"inf"` and `"NaN"` parse successfully as `f64`; validity needs `is_finite()` (02.08.01).

## 4. Numeric claims Part 02 made (hand-derived, author spot-checks)

`0.1 + 0.2` displays `0.30000000000000004`; twenty-digit expansions `0.10000000000000000555`,
`0.29999999999999998890`, `0.30000000000000004441`; the `f64` gap at `1e20` is `16384`;
precision cliffs at 2^24 (`f32`) and 2^53 (`f64`); `7 °C → 44.6 °F`, `21.5 °C → 70.7 °F`,
`-3 °C → 26.6 °F`; `{:.1}` renders negative zero as `-0.0`; a 13-element tuple lacks `Debug`.
If Part 03 reuses any of these, re-derive or re-verify rather than copying on trust.

## 5. Constraints on Part 03's own writing

- **Snippet-based, no crates** (Part 03 is not Part 05). One general `cargo run` reminder per page.
- Part 03 precedes Part 04: **no `match`, no `if let`, no `impl` blocks, no `Option` combinators
  beyond `is_none` / `unwrap` / `unwrap_or`**, all of which Part 02 already used with forward
  references. Anything else must be forward-referenced explicitly.
- **Ordering tension:** 03.04.01 (deriving `Copy`/`Clone`) and 03.09.01 (lifetimes in structs and
  `impl`) need struct syntax that `page_index.md` places at 04.01.01. Resolve at `STRUCTURE: 03`:
  either forward-reference the minimal shape already shown in 02.06.01, or introduce it locally
  and say so. Do not silently assume Part 04 has happened.
- Planned visuals: 03.01.01 two, 03.02.01 two, 03.03.01 two, 03.04.01 one, 03.05.01 two,
  03.06.01 one, 03.07.01 two, 03.08.01 two, 03.09.01 one, 03.10.01 zero. Prefer Mermaid and
  tables; animations become `VISUAL ASSET REQUEST` placeholders plus manifest rows.
- Ownership is the part most likely to be taught with wrong mental models. Keep the
  distinction between **language rules**, **compiler behaviour (NLL is an analysis, not a
  runtime)**, and **library types** explicit on every page.

## 6. Voice locks carried forward

Second person, direct, no hype. "The compiler refuses", not "Rust won't let you". Diagnostics
trimmed and labelled as paraphrased. Expected output in `text` blocks. Tables for comparisons.
Misconceptions as `:::warning` with the false belief as the title. Every page ends with
`## N. 📚 Further reading`, opening with the originality sentence.
