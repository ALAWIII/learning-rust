# HANDOFF3 — Part 04 → Part 05

Written at the close of Part 04 (2026-12-11). Read with `PROJECT-STATE-5.md`,
`page_index.md`, `GLOSSARY.md`, `STYLE-ANCHOR.md`, `master-prompt.md`.
Part 04 is complete: 8 pages, 61 exercises, 5 Mermaid visuals, 0 asset requests.
**Nothing in Part 04 was compiled.** Treat every compiler-behaviour claim below as
unverified until a toolchain runs it.

---

## 1. What Part 05 inherits

Part 04 taught custom data and pattern matching and deliberately left five holes that
Part 05 owns. It also left a working program (P2 Inventory) whose weaknesses are named
in its own text. Part 05's job is to close those holes **on that program**, not on fresh
examples. Revisit at higher sophistication; do not silently re-derive.

---

## 2. Promise ledger — Part 04 → Part 05 (must discharge)

| #   | Promised in                                               | Exact promise                                                                                                                             | Owning page                                   |
| --- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| P1  | 04.03.01 §4, §8, Ex 5, Ex 6; 04.05.01 Ex 8; 04.06.01 §6   | When a panic is acceptable versus propagating a failure; `expect` messages state an invariant, not an emotion                             | 05.01                                         |
| P2  | 04.03.01 §5, Ex 8; 04.04.02 §4; 04.06.01 §8               | The `?` operator: same job as hand-written `let Ok(x) = … else { return Err(…) }`, in one character, converting the error type on the way | 05.02                                         |
| P3  | 04.03.01 §5; 04.06.01 §8, Ex 8                            | Custom error types and `std::error::Error`; an error enum with a variant per case so callers do not compare strings                       | 05.03                                         |
| P4  | 04.06.01 §7, §8                                           | Organising the nine acceptance rows as `#[test]` functions that run independently under `cargo test`                                      | 05.04                                         |
| P5  | 04.01.01 §3; 04.05.01 §6 + misconception; 04.06.01 §3, §8 | Modules and visibility; privacy is what turns a validating constructor's invariant from convention into guarantee                         | 05.06                                         |
| P6  | 04.06.01 §8                                               | P3 assembles error handling, tests and modules into one program                                                                           | Part 05 mini-project (ID per `page_index.md`) |

Specific debts stated in print, worth quoting back:

- 04.06.01 Ex 8: _"with `&'static str` the only way to tell the two failures apart is to
  compare text, which breaks the moment a message is reworded."_ 05.03 must fix exactly
  this, on `Store::apply_to`.
- 04.05.01 §6: _"`Label(String::new())` still compiles … What enforces it is privacy."_
  05.06 must show the module split that stops it.
- 04.06.01 §7: _"They run inside `main` and stop at the first failure."_ 05.04 must show
  all nine rows running independently.
- 04.04.02 §4: _"Learn this form so you know what `?` means; then stop writing it by hand."_
  05.02 should refactor `double` and `Item::apply` to `?`.

---

## 3. Promise ledger — Part 04 → Parts 06–13 (deferred, do not forget)

These IDs were printed in Part 04. **Verify each against `page_index.md`**; correct in
place if any is wrong, and record the correction.

| Concept promised                                                                             | ID printed | Where printed                              |
| -------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------ |
| `Vec`, growable collections                                                                  | 06.01      | 04.02.01 Ex 10, 04.06.01 §5 §8             |
| Strings in depth (UTF-8, boundaries)                                                         | 06.02      | 04.01.01 §7, 04.03.01 §6                   |
| Closures; `map`, `and_then`, `or_else`, `unwrap_or_else`, `is_some_and`, `filter`, `inspect` | 06.04      | 04.03.01 §4 note, Ex 7                     |
| `Iterator`, iterator adaptors, the cursor contract formalised                                | 06.05      | 04.04.02 §5 note                           |
| Full slice API                                                                               | 06.06      | structure-04 record                        |
| Generics; the `<T>` in `Option`/`Result`                                                     | 07.01      | 04.03.01 §2 note                           |
| Trait implementations; extending foreign types                                               | 07.02      | 04.01.01 §8, 04.02.01 §9                   |
| Standard-trait contracts; `Default`, `Display`                                               | 07.04      | 04.03.01 §4, 04.05.01 §6 warning           |
| Operator overloading (`Celsius + Celsius`)                                                   | 07.05      | 04.05.01 §7                                |
| Type aliases in full; newtype in full                                                        | 07.09      | 04.05.01 §5 note, glossary                 |
| `Box`                                                                                        | 08.01      | (not printed; relevant to tension T2)      |
| Deref coercion                                                                               | 08.02      | structure-04 record                        |
| `Drop`, drop order, `mem::drop/take/replace`, `Option::take/replace`                         | 08.03      | 04.04.02 §3 note, structure-04             |
| Borrowed-or-owned APIs (`Cow`)                                                               | 08.06      | 04.01.01 Ex 7 notes                        |
| Semver, public-API breaking changes, API naming conventions                                  | 09.01      | 04.02.01 §9, 04.05.01 §5                   |
| Threads, locks                                                                               | 10.02      | (not printed; relevant to drop-scope note) |
| Layout, `repr`, niche filling, exact sizes                                                   | 13.03      | 04.01.01 §3, 04.02.01 §6, 04.05.01 §5      |

Also still open from Part 03: `mem::take`/`replace`, `Drop` impls (S3-D4 holds until 08.03).

---

## 4. Running examples — reuse unchanged

### 4.1 Carried from Part 03, extended in Part 04

```rust
#[derive(Debug, Copy, Clone)]
struct Reading { value: f64, is_valid: bool }
// 04.01.01 methods: is_usable(&self) -> bool, value_or(&self, f64) -> f64,
//                   invalidate(&mut self), into_value(self) -> f64
// 04.01.02 constructors: new(f64) -> Self (valid), invalid(f64) -> Self

#[derive(Debug, Clone)]
struct Sample { label: String, value: f64 }
// 04.01.01: into_label(self) -> String
// 04.01.01 Ex 6: describe(&self) -> String, relabel(&mut self, String)

struct Excerpt<'a> { text: &'a str }   // no derives
// impl<'a> Excerpt<'a>: tied(&self) -> &str, free(&self) -> &'a str,
//                       len(&self) -> usize, is_empty(&self) -> bool
// 04.01.01 also shows impl Excerpt<'_> for the methods that never name 'a
```

Readings data: `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`. Text datum: `"héllo"` —
6 bytes, 5 scalar values, boundaries 0, 1, 3, 4, 5, 6.

### 4.2 New in Part 04

```rust
// 04.01.02 — builder (plain fields; Option upgrade in 04.03.01 Ex 7)
struct ReportConfig { title: String, precision: usize, include_invalid: bool }
struct Builder { /* same fields */ }   // defaults "Report", 2, false
// new() -> Self; title/precision/include_invalid(mut self, ..) -> Self; build(self) -> ReportConfig
// ReportConfig::render(&self, r: Reading) -> String   // "{}: {:.prec$}" or "{}: skipped"

// 04.02.01
#[derive(Debug, Copy, Clone)] enum Measurement { Good(f64), Faulted }
enum Message { Quit, Move(i32, i32), Write(String), Change { r: u8, g: u8, b: u8 } }
enum Command { Run(u32), Quit(String) }
#[derive(Debug)] enum Job { Queued, Running(u32), Done }

// 04.03.01
fn parse_reading(text: &str) -> Result<f64, &'static str>  // trim; Err("empty input");
//   trimmed.parse::<f64>() via annotation; .ok().ok_or("not a number")
fn first_excerpt(text: &str) -> Option<Excerpt<'_>>        // trim; None when blank
fn mean(readings: &[f64]) -> Option<f64>                   // Ex 8
fn summarize(readings: &[f64]) -> Result<String, &'static str>  // Ex 8, Err("no readings")

// 04.04.01
struct Point { x: i32, y: i32 }
fn bucket(n: u8) -> &'static str    // 0, 1..=9, 10..=u8::MAX — no wildcard
fn combine(a: Option<i32>, b: Option<i32>) -> i32

// 04.04.02
struct Cursor<'a> { items: &'a [f64], pos: usize }
impl Cursor<'_> { fn next_value(&mut self) -> Option<f64> }
fn double(text: &str) -> Result<f64, &'static str>   // let Ok(value) = … else { return Err(..) }

// 04.05.01
#[derive(Debug, Copy, Clone)] struct Celsius(f64);
#[derive(Debug, Copy, Clone)] struct Fahrenheit(f64);
#[derive(Debug, Clone)] struct Label(String);        // new -> Option<Self>, as_str
#[derive(Debug, Copy, Clone)] struct Port(u16);      // Ex 7: new -> Result<Self, &'static str>
```

### 4.3 P2 Inventory (04.06.01) — the primary reuse target for Part 05

```rust
const LOW_STOCK: u32 = 5;

#[derive(Debug, Clone)]
struct Sku(String);
impl Sku {
    fn new(text: String) -> Result<Self, &'static str> { /* blank → Err("sku is blank") */ }
    fn as_str(&self) -> &str { &self.0 }
}

#[derive(Debug, Copy, Clone, PartialEq)]
enum Stock { Available(u32), Reserved(u32), Sold(u32) }

#[derive(Debug, Copy, Clone)]
enum Event { Reserve, Release, Sell, Restock(u32) }

#[derive(Debug, Clone)]
struct Item { sku: Sku, stock: Stock }
impl Item {
    fn new(sku: Sku, stock: Stock) -> Self;
    fn apply(&mut self, event: Event) -> Result<(), &'static str>;  // writes only on Ok
    fn line(&self) -> String;
}

struct Store { items: [Item; 3] }
impl Store {
    fn find(&mut self, sku: &str) -> Option<&mut Item>;
    fn total_available(&self) -> u32;
    fn report(&self) -> String;
    // Ex 8 adds: apply_to(&mut self, &str, Event) -> Result<(), &'static str>,
    //            counts(&self) -> (u32, u32, u32)
}

fn transition(stock: Stock, event: Event) -> Result<Stock, &'static str>;  // pure core
fn needs_restock(stock: Stock) -> bool;   // matches!(stock, Stock::Available(n) if n < LOW_STOCK)
```

Roster in `main`: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`.
Nine-row acceptance table (04.06.01 §1) is the specification; §7 asserts all nine.
Ex 2 extends with `Damaged(u32)` + `Event::Damage`; Ex 7 adds `Script`/`run`.

**Part 05 should upgrade this program, not replace it.** Suggested arc: error enum
(05.03) → `?` (05.02) → independent tests (05.04) → module split with private fields
(05.06) → P3.

---

## 5. Error strings already printed — keep or migrate deliberately

`"empty input"`, `"not a number"`, `"could not read a value"`, `"no readings"`,
`"sku is blank"`, `"nothing to reserve"`, `"restock must be positive"`,
`"restock overflows the count"`, `"sold is final"`, `"transition not allowed"`,
`"unknown sku"`, `"damaged is final"`, `"privileged port"`, `"out of range"`.

When 05.03 replaces these with an enum, show the mapping explicitly. Do not silently
change a message a previous page printed as expected output.

---

## 6. Facts already stated — do not contradict

**Language guarantees**

1. Struct forms are named, tuple, unit; each declaration is a distinct nominal type. A
   tuple struct's name is also a constructor; a unit struct's name is both type and value;
   a unit struct is zero-sized.
2. `mut` is whole-binding; there is no per-field `mut`. Disjoint field borrows coexist.
3. Struct update syntax requires a same-type base, moves non-`Copy` remaining fields,
   copies `Copy` ones, and leaves the base partially moved. Field init shorthand exists.
4. Struct expressions need parentheses in an `if`/`loop` head or an `if let`/`match`
   scrutinee. _(Verified against the Reference in-session.)_
5. Multiple inherent `impl` blocks are equivalent to one; the implementing type must be in
   the same crate. Foreign types are extended with traits, not inherent impls.
6. `Self` aliases the implementing type; `&self` is `self: &Self`. `mut self` is invisible
   to callers. Method calls insert the receiver's borrow automatically.
7. Elision: an elided `&self` output ties to the receiver borrow; `&'a str` ties to the
   data. `impl Excerpt<'_>` is the anonymous shorthand; naming `'a` needs the named header.
8. `new` is a convention, not a keyword. Constructors return owned values.
9. Enum = sum (OR); struct/tuple = product (AND); together algebraic data types. A variant
   is not a type. Derives apply structurally (`Copy` only when every payload is `Copy`).
10. Exhaustiveness is a language rule. **Guards do not count toward it.** `_` binds nothing
    and moves nothing; a named catch-all binds and moves non-`Copy` values.
11. Only inclusive `..=` range patterns were taught, over integers and `char`.
12. `Option`/`Result` are ordinary library enums in the prelude, not compiler magic. Their
    panic behaviour is a documented library contract.
13. `get` is the non-panicking route: slice → `Option<&T>`, text → `Option<&str>`, `None`
    for out-of-range **and** for a non-boundary range.
14. `Option<Excerpt<'a>>` does not loosen the struct's lifetime bound.
15. `if let` bindings live in the then-block; `let ... else` bindings live in the enclosing
    block and its `else` must diverge; `while let` stops rather than skips and evaluates
    the scrutinee on the failing iteration; let chains use `&&` only, short-circuit left to
    right, and require edition 2024.
16. A newtype is a distinct nominal type; a type alias checks nothing. A validating
    constructor's invariant is a **convention** until privacy enforces it (05.06).
17. In P2, a rejected event cannot change the item — `apply` writes only on the `Ok` path.

**Compiler behaviour / implementation details (flagged, unverified)**

18. Default `repr` layout is unspecified; fields may be reordered. Exact size, alignment
    and niche filling are implementation details (13.03).
19. `Option<&str>` is the same size as `&str` via niche optimisation — compiler behaviour,
    not a guarantee.
20. `unreachable_patterns` is a warning, not an error.
21. Float types cannot be used in patterns.
22. Default binding modes: `match self` on `&Measurement` binds `v: &f64`.
23. `if let` scrutinee temporaries are dropped before the `else` block (edition 2024).
24. `irrefutable_let_patterns` is a warn-by-default lint.
25. `#[derive(Default)]` on a validating newtype bypasses its constructor.
26. `Option<f64>` and `Result<f64, &'static str>` are `Copy`.

**Numeric outputs already printed** — see §8.

---

## 7. Ordering tensions Part 05 must resolve in `structure-05.md`

These are harder than Part 04's. Two touch the approved dependency graph, so the author
must confirm the resolution.

**T1 — `?` and custom errors need trait implementations, which are closed until 07.02.**
`?` desugars through `From::from`. `std::error::Error` requires `Display` + `Debug`.
Teaching 05.02/05.03 fully therefore needs `impl From<A> for B`, `impl Display for E`,
`impl Error for E`.
Options: (1) lift the ban narrowly at 05.03 for `From`, `Display`, `Error` only, with 07.02
still owning the trait system; (2) keep the ban, teach error _enums_ with `Debug` only and
`?` between identical error types, defer the rest; (3) fixed-shape read-only previews as in
S4-D1. **Recommendation: option 1, recorded as S5-D1** — option 2 leaves P3 undischarged.

**T2 — `Box<dyn Error>` is the idiom, but `Box` is 08.01 and trait objects are 07.x.**
**Recommendation: concrete error enums only in Part 05.** No `Box<dyn Error>`, no
`dyn Error`. Forward-reference type erasure to 08.01. Note that `fn main() -> Result<(), E>`
needs `E: Debug` and works without `Box`.

**T3 — testing (05.04) precedes modules (05.06).** The conventional
`#[cfg(test)] mod tests { use super::*; }` needs modules.
**Recommendation: inline `#[test]` functions in the crate root** for 05.04 — no `mod tests`,
no `#[cfg(test)]`, no `use super::*`. Then 05.06 introduces the conventional layout as an
upgrade exercise. Integration tests in `tests/` need `pub`, so they follow 05.06.

**T4 — do crates return?** The standing rule says crates return from Part 05. Testing and
modules need real crate layout.
**Recommendation: yes — reintroduce `exercise/` and `solution/` crates**, and confirm the
directory shape in `STRUCTURE: 05`. Record as S5-D2.

**T5 — `cargo test` is a new command.** The rule allows one short general command reminder
per page and forbids `--bin`.
**Recommendation: allow `cargo test` as that single reminder on 05.04 and on test-heavy
pages; still plain `cargo run` elsewhere; never `--bin`.** Record as S5-D3.

**T6 — 05.01 must not retroactively condemn Part 04.** Earlier pages used `unwrap` on
values known present, and said so. Frame the policy as "here is when that was acceptable",
not "those pages were wrong".

---

## 8. Numeric spot-check list (hand-derived, never compiled)

| Page          | Claim                                                                            |
| ------------- | -------------------------------------------------------------------------------- |
| 04.01.01 §5   | `true 21.5` / `false -999` / `21.5` / `Reading { value: 21.5, is_valid: false }` |
| 04.01.01 §7   | `"héllo"` len 6; `free` escapes, `tied` refused                                  |
| 04.01.01 Ex 2 | `36.6 °C → 97.88 → 97.9`                                                         |
| 04.01.01 Ex 7 | Gauge `23.5` / `out of range` / `out of range`; `-15.0 + 2.0 = -13.0`            |
| 04.01.02 §4   | `Sensor: 21.500` / `Report: 21.50`                                               |
| 04.01.02 Ex 6 | `Report 2 []` / `Sensor 6 [end]` / `Sensor: 21.5`; precision 9 → 6               |
| 04.02.01 §3   | `quit` / `stay`-style arms; `write 6 bytes`                                      |
| 04.02.01 Ex 8 | circle `3.14 6.28`; rect `12.00 14.00`                                           |
| 04.03.01 §5   | `21.5` / `-999` / `-999` / `not a number`                                        |
| 04.03.01 §6   | `21.5` / `0` / `hé` / `none` / `é`                                               |
| 04.03.01 Ex 7 | `false` / `Report 2` / `true` / `Report 2`                                       |
| 04.03.01 Ex 8 | `25.5 / 3 = 8.5` → `mean 8.50`                                                   |
| 04.04.01 §5   | char table incl. `'é' → other`; `7` / `42` / `500`                               |
| 04.04.01 Ex 3 | `4 → single` (range arm precedes even-guard)                                     |
| 04.04.02 §5   | cursor total `25.5`; while-chain prints `7` / `21.5`, consumes `-3.0`            |
| 04.04.02 Ex 3 | `7` / `21.5` / `-3` / `pos 3` (four calls)                                       |
| 04.05.01 §5   | `97.9`; `7 → 44.6`, `21.5 → 70.7`, `-3 → 26.6`                                   |
| 04.05.01 Ex 2 | `1.75 m → 175 cm` exact                                                          |
| 04.05.01 Ex 7 | 80, 1023 rejected; 1024, 8080, 65535 accepted                                    |
| 04.06.01 §6   | totals `5 → 12` (`5 − 3 + 10`)                                                   |
| 04.06.01 Ex 4 | `total 1 → total 0`                                                              |
| 04.06.01 Ex 7 | `Sold(2) after 2` / `Available(5) after 3`                                       |
| 04.06.01 Ex 8 | `(5,0,1) → (2,3,1)`                                                              |
| all           | `checked_add(u32::MAX, 1) → None`                                                |

---

## 9. Open defects reported in Part 04 review notes (author decides)

| ID    | Page                 | Issue                                                                                                              | Suggested fix                                                 |
| ----- | -------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| D4-01 | 04.02.01 Ex 9        | Solution uses `_` and a catch-all `other => other` before 04.04.01 teaches them; labelled a preview extension      | Accept as labelled, or enumerate all four variants explicitly |
| D4-02 | 04.03.01 Ex 8        | Primary solution uses `?` (closed until 05.02); labelled forward reference with a preview-only alternative beneath | Swap so the preview form is primary                           |
| D4-03 | 04.06.01 review note | Page count stated as "33 of 160"                                                                                   | Correct is **34 of 160**; fixed in PROJECT-STATE-5            |
| D4-04 | all Part 04 pages    | Cross-references mix chapter shorthand (`03.03`, `02.05`) with full page IDs (`03.10.01`)                          | Normalise to full page IDs per `page_index.md`                |
| D4-05 | 04.01.01 Ex 1        | A signature-reading row mentions `Vec<u8>` (06.01); explicitly noted in the page                                   | Acceptable per STYLE-ANCHOR precedent; keep the note          |

---

## 10. Verification debt handed over

Part 04: **nothing compiled**; no `rustc`/`cargo`/`rustup` in the authoring sandbox (checked
repeatedly). Every item in §6 "compiler behaviour" plus every row in §8 is a spot-check
item. Part 03's debt is unchanged and still open — see `PROJECT-STATE-5.md` §13.

Toolchain at handoff: pin **1.100.1 / edition 2024**, verified in-session 2026-12-11
(releases.rs + official release-blog index). 1.101.0 was due 2026-12-24; nightly 1.102.0
due 2027-02-04. **Re-verify before writing Part 05** — the new chat may be past that date.

Let chains confirmed stable in 1.88.0, edition 2024 only, via
`https://blog.rust-lang.org/2025/06/26/Rust-1.88.0/` — the `.html` form 404s.

---

## 11. Suggested first moves for Part 05

1. Confirm the seven reference files were read.
2. Re-verify current stable; state the assumption if browsing is unavailable.
3. Emit `STRUCTURE: 05` with slugs derived from the approved Part 05 title, and resolve
   T1–T6 in `planning/structure-05.md`.
4. Stop for review. Then write the first Part 05 page.
