# HANDOFF4 — Part 05 → Part 06

Written at the close of Part 05 (2026-12-12). Read with `PROJECT-STATE-6.md`, `page_index.md`,
`GLOSSARY.md`, `STYLE-ANCHOR.md`. `HANDOFF3.md` and `structure-05.md` are not needed; everything
still load-bearing is here or in `PROJECT-STATE-6.md`.

Part 05 is complete: **11 pages, 87 exercises, 5 Mermaid visuals, 0 asset requests.**
Nothing in Part 05 was compiled. Treat every claim in `PROJECT-STATE-6.md` §13.3 and every
output in §8.2 below as unverified until a toolchain runs it.

## 1. What Part 06 inherits

Part 05 turned P2 Inventory into P3, a workspace with a pure core library, a CLI library and a
thin binary, layered typed errors, privacy-enforced invariants and tests at three layers. It
deliberately left the collections hole open: **P3 stores items in `[Item; 3]`** because `Vec`
is 06.01.01, and its batch function is the one place `Vec` appears, labelled as a forward
reference.

Part 06's job is to close that hole on the same program, and to pay the closure and iterator
debts that Parts 04 and 05 accumulated. Revisit at higher sophistication; do not silently
re-derive.

## 2. Promise ledger — Part 04 → Part 05 (all discharged)

| #   | Promise                                                             | Delivered at       |
| --- | ------------------------------------------------------------------- | ------------------ |
| P1  | panic-vs-propagate policy; `expect` messages state an invariant     | 05.01.01           |
| P2  | `?` replaces hand-written propagation, converting on the way out    | 05.02.01           |
| P3  | error enum with a variant per case; no string comparison            | 05.03.01, 05.03.02 |
| P4  | nine acceptance rows as independent `#[test]` functions             | 05.04.01           |
| P5  | privacy turns a validating constructor's invariant into a guarantee | 05.06.01           |
| P6  | P3 assembles errors, tests and modules into one program             | 05.09.01           |

Specific debts quoted in Part 04 and paid in Part 05:

1. "with `&'static str` the only way to tell the two failures apart is to compare text" —
   05.03.01 §4 reproduces the silent break on rewording and repairs it with `matches!`.
2. "`Label(String::new())` still compiles … What enforces it is privacy" — 05.06.01 Program A
   shows it compiling before the split and rejected after; Ex 5 does the same for `Label`.
3. "They run inside `main` and stop at the first failure" — 05.04.01 shows a deliberate
   failure with the other eight rows still passing.
4. "Learn this form so you know what `?` means; then stop writing it by hand" — 05.02.01
   refactors `double` (with the message change shown) and `Item::apply`; Ex 10 does `apply_to`.

## 3. Promise ledger — Parts 04–05 → Part 06 (must discharge)

| #   | Concept promised                                                                                                      | IDs printed                                                                                                    | Owning page |
| --- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------- |
| Q1  | `Vec`, growable collections; capacity and growth                                                                      | 06.01 / 06.01.01 — printed in 04.02.01 Ex 10, 04.06.01 §5 §8, 05.03.01 §5, 05.07.01, 05.09.01 §5 and Ex 8 note | 06.01.01    |
| Q2  | Iterator invalidation: growth may relocate the buffer                                                                 | 06.01 — glossary row from 03.01.01                                                                             | 06.01.01    |
| Q3  | Strings in depth: UTF-8, boundaries, chars/bytes/graphemes, `OsString`/`Path` intro                                   | 06.02 — 04.01.01 §7, 04.03.01 §6, 05.06.02                                                                     | 06.02.01    |
| Q4  | Closures; `map`, `and_then`, `or_else`, `unwrap_or_else`, `is_some_and`, `filter`, `inspect`, `map_err`, `ok_or_else` | 06.04 — 04.03.01 §4 note and Ex 7, every Part 05 page avoided them                                             | 06.04.01    |
| Q5  | anyhow `with_context` (deliberately avoided in 05.03.02 because it takes a closure)                                   | 06.04 implied                                                                                                  | 06.04.01    |
| Q6  | `Iterator` trait, the cursor contract formalised, `next`                                                              | 06.05 — 04.04.02 §5 note, 05.05.01, 05.09.01                                                                   | 06.05.01    |
| Q7  | Iterator adaptors and consumers; laziness; `collect`                                                                  | 06.05 — 04.03.01, 05.02.01 §5                                                                                  | 06.05.02    |
| Q8  | Full slice API; `binary_search`; sort family                                                                          | 06.06 — structure-04, 05.08.01 Ex 6 note                                                                       | 06.06.01    |
| Q9  | P4 log analyzer                                                                                                       | 06.07.01                                                                                                       | 06.07.01    |

**Name collision to handle explicitly:** `Option::filter` and `Iterator::filter` are different
methods. Q4 lands at 06.04.01, Q7 at 06.05.02. Do not let one page's `filter` silently mean the
other.

**Retrofit opportunity:** 06.04.01 should refactor Part 05's hand-written `match` error
transformations into `map_err`, and 05.03.02's `.context()` into `with_context` where laziness
matters. That is the same "learn the long form, then stop writing it" move 05.02.01 made for `?`.

## 4. Promise ledger — deferred to Parts 07–14 (do not forget)

| Concept                                                                       | ID       | Where printed in Part 05                           |
| ----------------------------------------------------------------------------- | -------- | -------------------------------------------------- |
| Generics; the `<T>` in `Option`/`Result`/`anyhow::Result`                     | 07.01.01 | 05.02.01, 05.03.02                                 |
| Trait system: definitions, coherence, orphan rule                             | 07.02.01 | 05.02.01 §3 note, 05.03.01 §3 note, 05.06.01       |
| Standard-trait contracts (`Display`, `Debug`, `Default`, `Eq`, `Ord`, `Hash`) | 07.04.01 | 05.03.01 §3, 05.03.02                              |
| `From`/`Into`/`TryFrom`/`AsRef`/`Borrow` in full                              | 07.05.01 | 05.02.01 §5                                        |
| Trait objects, `dyn`, type erasure, vtables                                   | 07.07.01 | 05.03.01 §3, 05.03.02 §3                           |
| Supertraits; blanket impls; `Sized`/`?Sized`                                  | 07.08.01 | 05.03.01 §3, 05.03.02 §3, 05.03.01 §4              |
| Type aliases in full; newtype in full                                         | 07.09.01 | 05.03.01 §3 (`fmt::Result`)                        |
| `Box`, heap allocation                                                        | 08.01.01 | 05.03.01 §5, 05.03.02 §5                           |
| Deref coercion                                                                | 08.02.01 | 05.02.01 Ex 7, 05.09.01 (`as_str()` used instead)  |
| `Drop`, drop order, `mem::take`/`replace`, `Option::take`/`replace`           | 08.03.01 | 05.01.01 §3, S3-D4                                 |
| Semver, public-API breaking changes, naming                                   | 09.01.01 | 05.06.01 §5, 05.06.02 §5, 05.07.01 §3              |
| rustdoc, intra-doc links                                                      | 09.02.01 | 05.05.01                                           |
| Logging and tracing                                                           | 09.03.01 | 05.08.01 §3 §5, 05.09.01 §5                        |
| Files, paths, buffering, directories                                          | 09.05.01 | 05.05.01 §4, 05.09.01 §5, Ex 8                     |
| Dependency audit, features in depth, supply chain                             | 09.06.01 | 05.03.02 §5, 05.07.01 §5                           |
| clap, environment, argument parsing                                           | 09.07.01 | 05.09.01 §5, Ex 8                                  |
| Release profiles, `panic = "abort"`, benchmarking                             | 09.08.01 | 05.01.01 §3 §6, 05.08.01 §3 §5                     |
| Threads; panic blast radius                                                   | 10.01.01 | 05.01.01 §3 §6, 05.04.01 §2                        |
| Concurrency hazards; testing concurrent code                                  | 10.05.01 | 05.08.01 §5                                        |
| Procedural macros                                                             | 12.02.01 | 05.03.02 §5                                        |
| `cfg`, attributes, `#[track_caller]`, build scripts                           | 12.03.01 | 05.04.01 §2, 05.06.01 §3, 05.07.01 §3, 05.08.01 §3 |
| Property-based testing, fuzzing                                               | 14.02.01 | 05.04.01 §5, 05.09.01 §6                           |
| MSRV policy, CI, publishing                                                   | 14.06.01 | 05.07.01 §5                                        |

## 5. Running examples — reuse unchanged

### 5.1 Carried from Parts 03–04, still canonical

Readings datum `[7.0, 21.5, -3.0]` — sum `25.5`, mean `8.5`, all exactly representable.
Text datum `"héllo"` — 6 bytes, 5 scalar values, boundaries 0, 1, 3, 4, 5, 6.
`Reading`, `Sample`, `Excerpt<'a>`, `Measurement`, `Message`, `Job`, `Point`, `Cursor<'a>`,
`Celsius`, `Fahrenheit`, `Label`, `Port`, `ReportConfig`/builder — shapes are in the Part 04
pages; Part 05 reprinted only what it used.

    fn parse_reading(text: &str) -> Result<f64, &'static str>
        // trim; Err("empty input"); trimmed.parse::<f64>().ok().ok_or("not a number")
    fn mean(readings: &[f64]) -> Option<f64>          // 04.03.01 Ex 8, reprinted in 05.04/05.05
    fn double(text: &str) -> Result<f64, &'static str> // 05.02.01 refactored to `?`

### 5.2 New in Part 05

    // 05.02.01 — typed stack, From discards the cause
    #[derive(Debug)] enum ReadingError { Empty, NotANumber }
    impl From<std::num::ParseFloatError> for ReadingError   // → NotANumber
    fn read_value(text: &str) -> Result<f64, ReadingError>
    #[derive(Debug)] enum ReportError { BadReading(ReadingError), NoReadings }
    impl From<ReadingError> for ReportError
    fn mean_of(texts: &[&str]) -> Result<f64, ReportError>

    // 05.03.01 — cause kept as data; Display hand-written; empty Error impl
    #[derive(Debug)] enum ReadingError { Empty, NotANumber(std::num::ParseFloatError) }
    #[derive(Debug)] enum InventoryError { BlankSku, UnknownSku }   // Program A subset
    mod sku { pub struct Sku(String); /* private field, pub new, pub as_str */ }

    // 05.03.02 — the same stack with thiserror; anyhow at the seam
    #[derive(Debug, thiserror::Error)] enum ReadingError { … #[from] … }
    use anyhow::{Context, Result};   // bail!, .context(), .chain()

    // 05.04.01 — P2 core restated with a typed error (see D5-02)
    #[derive(Debug, Copy, Clone, PartialEq)] enum Stock { Available(u32), Reserved(u32), Sold(u32) }
    #[derive(Debug, Copy, Clone)] enum Event { Reserve, Release, Sell, Restock(u32) }
    #[derive(Debug, PartialEq, thiserror::Error)] enum StockError {
        NothingToReserve, RestockMustBePositive, RestockOverflows, SoldIsFinal, TransitionNotAllowed }
    fn transition(stock: Stock, event: Event) -> Result<Stock, StockError>

    // 05.05.01 / 05.06.02 — reading-tools and inventory-tools packages
    // lib + bin, private modules, pub use facade, tests/common/mod.rs fixture

    // 05.09.01 — P3 workspace: p3-core (lib) + p3-cli (lib + bin)
    InventoryError { BlankSku, UnknownSku, NothingToReserve, RestockMustBePositive,
                     RestockOverflows, SoldIsFinal, TransitionNotAllowed }
    CommandError { UnknownCommand, Usage, NotACount, Inventory(#[from] InventoryError) }
    Command { Reserve{sku}, Release{sku}, Sell{sku}, Restock{sku,count}, Report, Quit }
    fn parse_command(line: &str) -> Result<Command, CommandError>   // pure
    fn apply_command(store: &mut Store, command: Command) -> Result<(), CommandError>
    Store { items: [Item; 3] } // new, find, apply_to, total_available, report; line_for in Ex 7
    Item  { sku: Sku, stock: Stock } // new, apply, stock, line
    pub(crate) const LOW_STOCK: u32 = 5;  pub(crate) fn needs_restock(Stock) -> bool
    fn run_batch(...)  // Ex 8, uses Vec — labelled forward reference (D5-03)

P3 roster: A-1 `Available(3)`, B-2 `Available(2)`, C-3 `Sold(1)`. Total available `5 → 12`
after `reserve A-1` then `restock B-2 10`. Rendering: `"{sku} {Stock:?}"`, plus `" reorder"`
when `needs_restock`. These renderings are **stated explicitly in 05.09.01**, not assumed from
04.06.01 — reconcile if the author's P2 differs.

### 5.3 Not carried into P3 (deliberate, flagged)

`Damaged(u32)` / `Event::Damage` / `"damaged is final"` (04.06.01 Ex 2); `Store::counts`
(04.06.01 Ex 8); `Script` / `run` (04.06.01 Ex 7). P3 covers the base machine only. 05.09.01 Ex 4
asks the learner to add a `count` command, which is the natural home for `counts`.

## 6. Error strings — migration status

The fourteen strings Part 04 printed, and where each stands after Part 05:

| #   | String                        | Status                                                                                 |
| --- | ----------------------------- | -------------------------------------------------------------------------------------- |
| 1   | `empty input`                 | `ReadingError::Empty` (05.03.01/05.03.02); message preserved                           |
| 2   | `not a number`                | `ReadingError::NotANumber`; message preserved                                          |
| 3   | `could not read a value`      | **retired at 05.02.01** — `double` now propagates the real reason; old/new table shown |
| 4   | `no readings`                 | `ReportError::NoReadings`; message preserved                                           |
| 5   | `sku is blank`                | `InventoryError::BlankSku` / `SkuError::Blank`; preserved                              |
| 6   | `unknown sku`                 | `InventoryError::UnknownSku`; preserved                                                |
| 7   | `nothing to reserve`          | `InventoryError::NothingToReserve`; preserved                                          |
| 8   | `restock must be positive`    | `InventoryError::RestockMustBePositive`; preserved                                     |
| 9   | `restock overflows the count` | `InventoryError::RestockOverflows`; preserved                                          |
| 10  | `sold is final`               | `InventoryError::SoldIsFinal`; preserved                                               |
| 11  | `transition not allowed`      | `InventoryError::TransitionNotAllowed`; preserved                                      |
| 12  | `damaged is final`            | not migrated — the `Damaged` extension was not carried into P3                         |
| 13  | `privileged port`             | `PortError::PrivilegedPort`; preserved                                                 |
| 14  | `out of range`                | `PortError::OutOfRange`; preserved                                                     |

New strings introduced by Part 05 (not P2 migrations): `need exactly three readings`,
`no readings` (as a `&str` in Ex 7), `unknown command`, `not a count`,
`expected: <command> <sku> [count]`, `duplicate sku`, `negative reading`, `no readings`
(as `ReportError`), and the `anyhow` context phrases.

**Rule for Part 06:** when a collection or string change alters a printed message, show old
and new side by side. Never silently change a message an earlier page printed.

## 7. Facts already stated — do not contradict

### 7.1 Language and library guarantees

1. Rust has two failure channels: `Result`/`Option` on the normal path, panic on the emergency
   path. The axis is recoverability by the caller, not severity.
2. `panic!` formats with the `format!` grammar, diverges (`!`), prints message and location to
   stderr, unwinds the current thread, and ends the process when that thread is main.
3. `unwrap`/`expect` consume and panic on the failure case; `expect` only prepends your text.
   `Result`'s versions require `E: Debug`.
4. `?` yields the payload on success and returns from the enclosing function on failure;
   `Result` errors convert through `From::from`; `Option` has nothing to convert. Return-type
   compatibility is required; bridge with `ok_or`/`ok`.
5. `main` may return `Result<(), E>` when `E: Debug`; zero exit on `Ok(())`, non-zero on `Err`.
6. An error enum's variants are the API; `Display` is the user rendering, `Debug` the developer
   rendering. `std::error::Error` requires both and defaults every method.
7. `#[from]` generates `From` **and** a `source()` override; `#[source]` only the override.
8. Features are additive and unify across the graph; `default-features = false` is a
   downstream decision.
9. Privacy is module-based: an item is visible in its defining module and every descendant.
   `pub` needs a reachable ancestor chain. Struct fields are private by default; a tuple
   struct's constructor follows its fields. Enum variants inherit the enum's visibility.
10. `mod name;` declares a module whose body is in another file; declarations create modules,
    files do not. `pub use` republishes a name without changing the tree.
11. A package holds at most one library crate and any number of binaries; the library
    identifier is the package name with underscores. Integration tests link a library, never
    a binary. Each `tests/*.rs` is its own crate.
12. Tests are independent and parallel with no ordering guarantee; a failure does not stop the
    others. `cargo test` does not run `main`.
13. `debug_assert!` is compiled out when debug assertions are off; `dbg!` is not.
14. `dbg!` evaluates once, returns the value, and takes ownership — a bare statement drops a
    non-`Copy` value.
15. A backtrace is a stack snapshot at the panic, not a history, and carries no values.

### 7.2 Compiler behaviour and implementation details (flagged, unverified)

Everything in `PROJECT-STATE-6.md` §13.3 (V5-01 … V5-42). The ones most likely to bite Part 06:
panic and `Debug` wordings, `assert_eq!` block format, libtest summary lines, doc-test
collection rules, feature unification, and the `#[test]`-stripping question.

## 8. Numeric spot-check lists (hand-derived, never compiled)

### 8.1 Part 04 (carried, 24 rows, still open)

| Page          | Claim                                                                            |
| ------------- | -------------------------------------------------------------------------------- |
| 04.01.01 §5   | `true 21.5` / `false -999` / `21.5` / `Reading { value: 21.5, is_valid: false }` |
| 04.01.01 §7   | `"héllo"` len 6; `free` escapes, `tied` refused                                  |
| 04.01.01 Ex 2 | 36.6 °C → 97.88 → 97.9                                                           |
| 04.01.01 Ex 7 | Gauge `23.5` / out of range / out of range; −15.0 + 2.0 = −13.0                  |
| 04.01.02 §4   | Sensor `21.500` / Report `21.50`                                                 |
| 04.01.02 Ex 6 | Report 2 `[]` / Sensor 6 `[end]` / `Sensor: 21.5`; precision 9 → 6               |
| 04.02.01 §3   | quit / stay arms; write 6 bytes                                                  |
| 04.02.01 Ex 8 | circle `3.14 6.28`; rect `12.00 14.00`                                           |
| 04.03.01 §5   | `21.5` / `-999` / `-999` / not a number                                          |
| 04.03.01 §6   | `21.5` / `0` / `hé` / none / `é`                                                 |
| 04.03.01 Ex 7 | false / Report 2 / true / Report 2                                               |
| 04.03.01 Ex 8 | 25.5 / 3 = 8.5 → mean 8.50                                                       |
| 04.04.01 §5   | char table incl. `'é'` → other; 7 / 42 / 500                                     |
| 04.04.01 Ex 3 | 4 → single (range arm precedes even-guard)                                       |
| 04.04.02 §5   | cursor total 25.5; while-chain prints 7 / 21.5, consumes −3.0                    |
| 04.04.02 Ex 3 | 7 / 21.5 / −3 / pos 3 (four calls)                                               |
| 04.05.01 §5   | 97.9; 7 → 44.6, 21.5 → 70.7, −3 → 26.6                                           |
| 04.05.01 Ex 2 | 1.75 m → 175 cm exact                                                            |
| 04.05.01 Ex 7 | 80, 1023 rejected; 1024, 8080, 65535 accepted                                    |
| 04.06.01 §6   | totals 5 → 12 (5 − 3 + 10)                                                       |
| 04.06.01 Ex 4 | total 1 → total 0                                                                |
| 04.06.01 Ex 7 | `Sold(2)` after 2 / `Available(5)` after 3                                       |
| 04.06.01 Ex 8 | (5,0,1) → (2,3,1)                                                                |
| all           | `checked_add(u32::MAX, 1)` → `None`                                              |

### 8.2 Part 05 (new, all hand-derived)

| Page              | Claim                                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 05.01.01 §3       | panic at `src/main.rs:12:37`; `called \`Result::unwrap()\` on an \`Err\` value: "not a number"`                                                                                         |
| 05.01.01 §5       | `accepted A-1` / `rejected: sku is blank`                                                                                                                                               |
| 05.01.01 Ex 2     | panic at `13:41`; prints `21.5` first                                                                                                                                                   |
| 05.01.01 Ex 3     | five message lines (Result/Option unwrap and expect)                                                                                                                                    |
| 05.01.01 Ex 5     | `B-2 7 rejected: not a number` / `8.5`                                                                                                                                                  |
| 05.01.01 Ex 6     | `Ok([7.0, 21.5, -3.0])` / `Err("not a number")` / `Err("need exactly three readings")`                                                                                                  |
| 05.01.01 Ex 7     | interactive `7 / rejected "abc": not a number / 21.5`; batch stdout `7`, stderr `aborting at "abc": not a number`                                                                       |
| 05.01.01 Ex 8     | `A-1 / B-2 / C-3 / Ok(Sku("B-2")) / Err("sku is blank")`                                                                                                                                |
| 05.02.01 §3–4     | `8.5`; `Error: BadReading(NotANumber)`; double old/new table                                                                                                                            |
| 05.02.01 Ex 3     | `8.5`; `Error: BadReading(NotANumber)`; `Error: NoReadings`                                                                                                                             |
| 05.02.01 Ex 6     | `Ok(28.5)` / `Err(Step(BadNumber))` / `Err(Step(OutOfRange))` / `Err(NoSteps)`                                                                                                          |
| 05.02.01 Ex 7     | `Ok(7.0)` / `Err("no readings")` / `Err("not a number")`                                                                                                                                |
| 05.02.01 Ex 9     | `Ok(14.25)` / `Err(Reading(Negative))` / `Err(EmptyBatch)`                                                                                                                              |
| 05.02.01 Ex 10    | `Ok(())` / `Err("unknown sku")` / `Err("sold is final")`                                                                                                                                |
| 05.03.01 §4       | `found at 1` / `unknown sku` / `sku is blank`; reword drops the fragile line                                                                                                            |
| 05.03.01 §4 B     | `21.5` / `not a number` / `cause: ParseFloatError { kind: Invalid }`                                                                                                                    |
| 05.03.01 §4 main  | `Error: BlankSku`                                                                                                                                                                       |
| 05.03.01 Ex 6     | `Err(PrivilegedPort)` / `Err(OutOfRange)` / `Ok(8080)` / `privileged port`                                                                                                              |
| 05.03.01 Ex 7     | `Ok(22.5)` / `not a number` / `unknown sku` / `Err(Inventory(UnknownSku))`                                                                                                              |
| 05.03.02 §4       | `21.5 / not a number / caused by: invalid float literal`; `8.5 / building the report / no readings`; `reading the first sample / not a number / invalid float literal`                  |
| 05.03.02 Ex 4     | `reading the batch size` / `invalid digit found in string`                                                                                                                              |
| 05.03.02 Ex 6     | `14.25` then four chain lines ending `negative reading`                                                                                                                                 |
| 05.04.01 §4       | 2-test and 9-test summaries; failure `left: Ok(Available(12))`, `right: Ok(Available(11))`; `8 passed; 1 failed`                                                                        |
| 05.04.01 Ex 5     | `expected = "sold is final"` fails; `SoldIsFinal` matches                                                                                                                               |
| 05.04.01 Ex 8     | `left: Some(0.15000000000000002)`, `right: Some(0.15)`                                                                                                                                  |
| 05.04.01 Ex 9     | `Item { stock: Available(0) }` vs `Item { stock: Sold(1) }`                                                                                                                             |
| 05.04.01 Ex 10    | 10 tests pass; `70000` classified `NotANumber` by design                                                                                                                                |
| 05.05.01 §4       | A: 2 unit / 2 integration / 1 doc; B adds 5 doc → 6; C adds 1 integration → 3                                                                                                           |
| 05.05.01 Ex 5     | 5 doc tests; Ex 8: 2 unit / 3 integration / 2 doc                                                                                                                                       |
| 05.06.01 §4       | A `A-1 / sku is blank`; B `Available(3) counts 3` / `Sold(1) counts 0`; C `7 / 8 / A-1 1`; enum `SoldIsFinal`; D 3 tests                                                                |
| 05.06.01 Ex 8     | `B-2` / `true`; 3 tests                                                                                                                                                                 |
| 05.06.02 §4       | A `8.5`, 2 unit; B `B-2 / Available(2): reorder / Available(5): ok`, 3 unit + 2 integration                                                                                             |
| 05.06.02 Ex 2/3/5 | `12`; `8.50`; `Counter { value: 0 }` and 1 test                                                                                                                                         |
| 05.07.01 §4       | A `A-1`, 1 unit; B `B-2 / sku B-2`                                                                                                                                                      |
| 05.07.01 Ex 4/5/8 | `42` and `report 4`; `42`; `C-3 / sku C-3`, 2 unit                                                                                                                                      |
| 05.08.01 §4       | `[src/main.rs:19:5] sum = 28.5`, `[20:5] readings.len() = 3`, `Some(9.5)`; label lines `3:5` and `7:17`; panic `14:29`; `attempt to subtract with overflow`; fixed `Some(8.5)` / `None` |
| 05.08.01 Ex 2     | `sum = 28.5`, `readings.len() = 3`, `name = "A-1"` at `7:16`; stdout `A-1` / `9.5`                                                                                                      |
| 05.08.01 Ex 3     | panic `9:21`, `batch always has a first reading: None`                                                                                                                                  |
| 05.08.01 Ex 5     | before `Some(9.5)` / `Some(0)`; after `Some(14.25)` / `None`                                                                                                                            |
| 05.08.01 Ex 6     | `Some(1)` / `Some(0)`; debug panics on unsorted                                                                                                                                         |
| 05.08.01 Ex 8     | `left: 26.5`, `right: 25.5`; seed `1.0`                                                                                                                                                 |
| 05.09.01 §4       | session table (9 rows); totals 5 → 12; 7 core unit + 2 doc + 3 cli unit + 0 bin + 2 integration = 14                                                                                    |
| 05.09.01 Ex 3     | seven-row session prediction ending `total available: 0`                                                                                                                                |
| 05.09.01 Ex 5     | `3` / `duplicate sku`                                                                                                                                                                   |
| 05.09.01 Ex 8     | clean batch 2 applied / no failures; mixed 2 applied, failures `(2, "unknown sku")`, `(3, "unknown command")`, total 12                                                                 |

## 9. Open defects reported in Part 05 review notes (author decides)

| ID    | Page               | Issue                                                                                                                               | Suggested fix                                                                                                                                                                            |
| ----- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D5-01 | 05.06.01 §6        | Stray non-English word "构造" in the "I can mark an enum variant private" warning                                                   | Delete it; sentence reads "exposes every case to callers". English-only violation                                                                                                        |
| D5-02 | 05.04.01, 05.09.01 | `transition` restated, not quoted; the nine-row table is not verbatim in the handoff                                                | Reconcile against the authoritative 04.06.01. Uncertain rows: `Reserved`+`Sell`, `Reserved`+`Restock`, `Available`+`Release`, and row 9 `Reserved(3)`+`Reserve` → `TransitionNotAllowed` |
| D5-03 | 05.09.01 Ex 8      | Solution uses `Vec` (06.01.01) with an explicit forward-reference note                                                              | Accept as labelled, or swap for the fixed-array variant the note offers                                                                                                                  |
| D5-04 | 05.03.01 scope     | `page_index.md` lists `Box<dyn Error>` in this page's scope; S5-D4 deferred it                                                      | Log the scope note in `BASELINE-v1.0.md`; IDs/titles/order unchanged                                                                                                                     |
| D5-05 | 05.01.01           | Four crate files emitted then withdrawn under S5-D7                                                                                 | Confirm they are deleted from the repo                                                                                                                                                   |
| D5-06 | Part 05 root       | `STRUCTURE: 05` emitted the root entry under `part-05-errors-testing-project-structure`; author renamed to `part-05-errors-testing` | Confirm the root `_meta.json` entry and the part `_meta.json` match the renamed folder                                                                                                   |
| D5-07 | all Part 05        | Cross-references mix chapter shorthand (`05.03`, `06.04`) with full page IDs                                                        | Normalise to full page IDs (same as D4-04)                                                                                                                                               |
| D5-08 | 05.09.01           | `Item::line` / `Store::report` renderings stated explicitly rather than taken from 04.06.01                                         | Reconcile with the author's P2 if they differ                                                                                                                                            |

Part 04's D4-01 … D4-05 remain open and unchanged.

## 10. Ordering tensions Part 06 must resolve in `structure-06.md`

Two touch the approved dependency graph and need explicit author confirmation.

**T1 — closures land at 06.04, but 06.01–06.03 come first.** `Vec`, strings and maps all have
closure-taking APIs that are the idiomatic route: `sort_by_key`, `retain` (takes a closure),
`entry().or_insert_with`, `unwrap_or_else`, `map_err`. Options: (1) hold the closure ban
through 06.03 and use only non-closure forms (`sort`, `sort_unstable`, `or_insert`,
`or_default`, `unwrap_or`, `match`); (2) lift narrowly at 06.01 for a fixed shape; (3) fixed
read-only previews as in S4-D1. **Recommendation: option 1**, recorded as S6-D2 — the
non-closure surface is large enough for three pages, and 06.04.01 then gets a genuine
"here is what you were writing by hand" payoff. Note `retain` is closure-taking and must wait.

**T2 — `Iterator` is used before it can be implemented.** 06.05 teaches the trait, but
`impl Iterator for Type` is a trait implementation, closed until 07.02.01. Also `for` loops
have been used since 02.05 and over `split_whitespace` in 05.09.01. **Recommendation:** use
iterator _methods_ freely from 06.01; formalise the protocol at 06.05.01; defer implementing
`Iterator` for our own types to 07.02/07.06.01, with a fixed-shape note. Record as S6-D3 and
**flag for author confirmation** — it touches the graph.

**T3 — deref coercion is 08.02, but `Vec`/`String` APIs need it constantly.** `&v` where
`&[T]` is wanted, `&s` where `&str` is wanted. Part 05 avoided it with explicit `.as_str()`.
**Recommendation:** name the coercion as a fixed reading shape at 06.01.01 and prefer
explicit `as_slice()`/`as_str()` in our own signatures; full mechanism 08.02.01. Record S6-D4.

**T4 — the Part 04 combinator debt.** `map`, `and_then`, `or_else`, `unwrap_or_else`,
`is_some_and`, `filter`, `inspect` were promised at 06.04; iterator adaptors at 06.05.
**Recommendation:** 06.04.01 owns the `Option`/`Result` closure combinators and `map_err`, and
retrofits Part 05's hand-written error `match`es; 06.05.02 owns iterator adaptors. Disambiguate
`Option::filter` from `Iterator::filter` explicitly. Record S6-D5.

**T5 — iterator invalidation was promised at 06.01 by name.** The 03.01.01 glossary row says
growth may relocate the buffer. 06.01.01 must show the concrete borrow-checker rejection, not
just assert it. Record S6-D6.

**T6 — P4 log analyzer needs text from somewhere.** Files are 09.05.01; clap is 09.07.01.
**Recommendation:** P4 reads stdin or uses an embedded `&str` fixture, exactly as P1–P3 did;
state the boundary in the page. Record S6-D7.

**T7 — crate policy.** `master-prompt.md` and `page_index.md` say crates; the author's S5-D7
and S5-D8 say snippets, and Part 05 shipped none. **Recommendation: continue snippet-based**
for Part 06 and record it as S6-D1, unless the author asks otherwise. Confirm explicitly.

**T8 — `cargo test` allowance.** S5-D3 limited it to three named pages. Part 06's collection
pages verify naturally with assertions in `main` or with tests. **Recommendation:** allow
`cargo test` as the single reminder on 06.07.01 (the project) and keep `cargo run` elsewhere,
with test suites back-referencing 05.04.01. Record S6-D8.

## 11. Verification debt handed over

Nothing in Parts 03, 04 or 05 was compiled. No `rustc`/`cargo`/`rustup` in the authoring
sandbox (checked repeatedly, most recently 2026-12-12). Every claim in `PROJECT-STATE-6.md`
§13 and every row in §8 above is a spot-check item.

Toolchain at handoff: pin **1.100.1 / edition 2024**, verified twice in-session 2026-12-12
(releases.rs + official release-blog index). **1.101.0 was due 2026-12-24** — the next session
may be past it. Re-verify before writing; run `UPDATE REFERENCES` if it shipped.

Browsing was available at the start of the Part 05 session and unavailable for most of it.
Pages written while it was unavailable carry explicit assumption statements in their review
notes. Do not treat a canonical URL as verified merely because it was cited.

## 12. Suggested first moves for Part 06

1. Confirm the reference files were read.
2. Re-verify current stable; state the assumption if browsing is unavailable.
3. Emit `STRUCTURE: 06` with slugs derived from the approved Part 06 title and chapter labels,
   and resolve T1–T8 as S6-D1 … S6-D8 in `planning/structure-06.md`. Flag T2 and T7 for
   explicit author confirmation.
4. Stop for review. Then `WRITE NEXT PAGE` → 06.01.01 Vec.

Part 06 plan from `page_index.md` (unchanged): 9 pages, 76 exercises, 8 planned visuals.
Two of those visuals are animation candidates (`Vec` growth, UTF-8 views) — decide at
structure time whether to request assets or use text-native forms.
