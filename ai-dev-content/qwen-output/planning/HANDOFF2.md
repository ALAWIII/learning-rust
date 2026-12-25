HANDOFF2 — Part 03 → Part 04 (2026-12-11)

Purpose: Part 04 must discharge promises Part 03 already made, reuse its running examples, and
never contradict a fact already stated. Read with `PROJECT-STATE-4.md`, `GLOSSARY.md`,
`STYLE-ANCHOR.md`, `page_index.md`. Supersedes `HANDOFF.md` (Part 02 → Part 03), whose ledger
is now fully discharged.

1. Promises ledger — Part 03 forward references Part 04 owns

| Promised concept                                                                          | Promised in                                      | Deliver in |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------- |
| Full struct treatment: named, tuple and unit forms; field syntax beyond the stopgap shape | 03.03.01, 03.04.01, 03.05.01, 03.07.01, 03.09.01 | 04.01.01   |
| `impl` blocks in full; inherent methods; the three receivers formally                     | 03.09.01 (the one minimal impl), 03.10.01        | 04.01.01   |
| Receiver semantics as a contract: `&self`, `&mut self`, `self`                            | 03.05.01, 03.09.01, 03.10.01                     | 04.01.01   |
| Method output lifetimes: elided `&self` tie versus explicit `&'a str`                     | 03.09.01                                         | 04.01.01   |
| `impl Excerpt<'_>` anonymous-lifetime shorthand, in context                               | 03.09.01                                         | 04.01.01   |
| Constructors return owned values; associated functions                                    | 03.08.01, 03.10.01                               | 04.01.02   |
| Builder pattern (excluded from Part 03 by S3-D1)                                          | structure-03 record, 03.10.01                    | 04.01.02   |
| `Option` and its `Some`/`None` variants in full                                           | 03.03.01, 03.07.01, 03.09.01                     | 04.03.01   |
| Absence versus failure; `Option` for "no readings", `Result` for failure                  | 03.09.01, 03.10.01                               | 04.03.01   |
| Non-panicking access: `get` returning `Option` (slice and str)                            | 03.07.01                                         | 04.03.01   |
| `Option<Excerpt<'a>>` for the empty-slice case                                            | 03.09.01                                         | 04.03.01   |
| Basic combinators beyond `is_none`/`unwrap`/`unwrap_or`                                   | 03.03.01, 03.10.01                               | 04.03.01   |
| `match`, exhaustiveness, guards, bindings                                                 | Part 03 avoided them entirely                    | 04.04.01   |
| `if let`, `let else`, `while let`, let chains                                             | Part 03 avoided them entirely                    | 04.04.02   |
| Making illegal states unrepresentable; newtype                                            | 03.09.01, 03.10.01 (design pressure)             | 04.05.01   |

Curriculum commitments (not page promises, but Part 04 owns them): enums with data and
algebraic modeling (04.02.01), tag+payload layout (04.02.01), P2 inventory state machine
(04.06.01).

Refactoring opportunity: Part 03 used `if` chains wherever `match` would be idiomatic —
`classify` in 03.10.01 is the clearest case. Part 04 can revisit those as honest refactoring
exercises, showing the same behaviour with better structure.

Deferred elsewhere, **not** Part 04's job: `?` and `From`-based conversion (05.02), custom
error types and `std::error::Error` (05.03), panic-versus-`Result` policy (05.01), `Vec`
(06.01), strings in depth (06.02), closures (06.04), iterators and `chars()`/`char_indices()`
in full (06.05), the full slice API including `split_at_mut` (06.06), generics (07.01), trait
definitions and `impl Trait for Type` (07.02), `Display` by hand and the standard-trait
contracts (07.04), `Deref`/deref coercion (08.02), unsize coercion (07.08/08.02), explicit
`T: 'a` bounds and HRTBs (07.10), `Box::leak` (08.01), `Drop`, drop order and
`mem::drop`/`take`/`replace` (08.03), `Rc`/`Weak` (08.04), `Cell`/`RefCell` (08.05), `Cow`
(08.06, XPrereq 03.10.01), arenas and index handles (08.07), `Send`/`Sync` and data-race
freedom (10.03), deadlocks (10.05), `Pin` (11.04), const blocks (12.04), layout and `repr`
(13.03), `unsafe` and raw pointers (Part 13), API Guidelines in full (09.01), rustdoc (09.02).

2. Running examples to reuse (continuity beats novelty)

- `struct Reading { value: f64, is_valid: bool }` — **now `#[derive(Debug, Copy, Clone)]`**
  as of 03.04.01. It moved in 03.03 and copies from 03.04 onward. Reuse it as the first
  struct to gain methods in 04.01.01; do not silently re-derive or change its fields.
- `struct Sample { label: String, value: f64 }` with `#[derive(Debug, Clone)]` — introduced
  03.04.01 as the non-`Copy` struct. Reuse for partial moves, clone cost, and owned-field
  design in 04.01/04.05.
- `struct Excerpt<'a> { text: &'a str }` — introduced 03.09.01 with the single sanctioned
  `impl` block containing `fn tied(&self) -> &str` and `fn free(&self) -> &'a str`.
  04.01.01 should expand this impl rather than invent a parallel example.
- `struct Pair<'a, 'b> { left: &'a str, right: &'b str }` — 03.09.01, independent lifetimes.
- The P1 temperature core, **as redesigned in 03.10.01**: `FREEZING_C = 0.0`,
  `COLD_BELOW_C = 10.0`, `celsius_to_fahrenheit(f64) -> f64`, `classify(f64) -> &'static str`,
  `report(f64) -> String`, `summarize(&[f64]) -> String`,
  `to_fahrenheit_in_place(&mut [f64])`. Threshold values were assumed for the example —
  align with the author's 02.08.01 before reuse.
- `[7.0, 21.5, -3.0]` — the readings array used throughout Part 03 exercises.
- `"héllo"` (6 bytes, 5 scalar values), `"é"` (U+00E9, 2 bytes) versus `"e\u{301}"`
  (3 bytes, 2 scalar values), `" hello "` and `" hello world "` (trim views),
  `[1, 2, 3]` (the `Copy` baseline) versus `[String::from("x"), String::from("y")]`.

3. Facts already stated — do not contradict

Ownership and drops

1. Three rules: each value has one owner; one owner at a time; the value drops when the owner
   leaves scope. Scope is the block, not the function.
2. Within a scope, bindings drop in reverse declaration order; nested scopes exit inside-out.
3. Reassignment drops the old value immediately; shadowing does not drop anything early.
4. Destructors do not run on `process::exit`, `process::abort`, or a panic set to abort.
5. Leaks are safe, not UB; `mem::forget` is safe; `Rc` cycles leak (08.04).

Moves, Copy, Clone
6. A move copies the stack representation, never the heap buffer; the source becomes unusable
at compile time. There is no runtime "moved" flag and no nulling. Move cost is independent
of buffer length.
7. Partial moves leave remaining fields usable and the whole unusable; only initialized fields
drop; reassigning a moved-out field of a `mut` binding restores the whole.
8. Arrays cannot be partially moved by index; you cannot move out of a borrow; a type with a
custom destructor cannot be partially moved.
9. `Copy` is structural: every part must be `Copy`. `Copy` requires `Clone`; derive both.
`Copy` and `Drop` are mutually exclusive. `&T` is `Copy`; `&mut T` is not. `()` is `Copy`.
10. `[value; count]` requires a `Copy` element; `[String::new(); 3]` is refused. A const-block
form exists (12.04).
11. `Clone` cost is the type's contract: `String` O(len) plus an allocation, `Rc` O(1),
scalars trivial. Clippy flags `clone_on_copy`.
12. Large `Copy` values still copy bytes: `[f64; 10_000]` duplicates 80,000 bytes.

Borrowing
13. Aliasing XOR mutability: many shared borrows or one mutable borrow, never both, while live.
14. Liveness runs to the last use, not the scope end. NLL is a compile-time analysis; nothing
borrow-related executes at runtime.
15. In safe code a reference is non-null, aligned, and points at a live valid value.
16. You cannot move out of a reference. Passing `&mut` onward reborrows rather than moves.
17. Two-phase borrows reserve the mutable loan during argument evaluation.
18. Borrows are of places: disjoint fields do not conflict; indexed elements are one place,
so two `&mut a[i]` are refused. The analysis is sound but incomplete.
19. `mut` on a by-value parameter is invisible to callers; `&mut` is part of the contract.
`let m = &mut s;` needs no `mut m` to write through it; the owner must be mutable.
20. `for` over an owned array copies it when the element type is `Copy` (array survives) and
moves the elements otherwise (array consumed).

Slices and text
21. Slice references are fat pointers: conceptually address plus length; exact layout is an
implementation detail. Dropping a slice does nothing to the elements.
22. `str` indices are byte offsets; slicing at a non-boundary panics (a compile-time error in
const evaluation). `is_char_boundary` and `get` are the non-panicking routes.
23. `trim` returns a borrowed view and does not allocate; `to_string` and `to_uppercase` do.
`&mut str` permits length- and UTF-8-preserving changes such as `make_ascii_uppercase`.
24. `&[T; N]` coerces to `&[T]`; `&String` coerces to `&str`. `split_at_mut` yields two
disjoint mutable slices and panics if the midpoint exceeds the length.

Lifetimes
25. Elision is three signature-only rules: fresh lifetime per elided input; a single input
lifetime assigns all elided outputs; otherwise `&self`/`&mut self` assigns them. If none
determines an output, the signature is refused. Elision never reads the body.
26. Annotations constrain regions; they never extend a value's life. Returning a reference to
a local is refused regardless of annotation.
27. A struct holding a reference takes a lifetime parameter bounding its usable region; the
parameter is part of the type and appears in the `impl` header.
28. A method returning the struct's borrowed view is looser with `&'a str` than with the
elided `&self` tie.
29. `&'static T` is a whole-run reference (literals, `static` items, deliberate leaks).
`T: 'static` means the type holds no shorter borrowed data; `String: 'static` is true even
though a `String` drops at its scope end. `'static` is never a repair for a dangling view.
30. `'b: 'a` is an outlives bound. `T: 'a` is implicit for well-formedness; explicit in 07.10.
31. A self-referential struct's declaration compiles; the self-referential construction is what
safe code cannot do.

Design
32. Read-only text takes `&str`, elements `&[T]`; in-place change takes `&mut`; storing or
consuming takes ownership; small `Copy` scalars go by value. Return views of inputs, owned
data for anything created locally, `&'static str` for fixed labels.
33. Panic is a defined, repeatable failure; UB is the absence of any promise. Bounds checks are
the runtime exception to compile-time ownership checking.

4. Numeric claims Part 03 made (hand-derived, author spot-checks)

`[f64; 10_000]` is 80,000 bytes; a `String` move copies three machine words (24 bytes on a
typical 64-bit target — implementation detail). `"héllo"` is 6 bytes / 5 scalar values with
boundaries 0, 1, 3, 4, 5, 6; `"é"` is 2 bytes / 1 scalar; `"e\u{301}"` is 3 bytes / 2 scalars.
`" hello "` is 7 bytes, its trim 5. `7 °C → 44.6 °F`, `21.5 °C → 70.7 °F`, `-3 °C → 26.6 °F`;
mean of the three is 8.5, mean after conversion 47.3. `"beta [ok]"` is 9 bytes.
`5 + 4 + 3 + 7 = 19`. Exercise outputs used: `[99, 2, 3]`, `[10, 20, 30]`, `[11, 2, 103, 4]`,
`[5, 1, 4, 1, 3]`, sorted `[5, 4, 3, 1, 1]`, reversed `[5, 4, 3, 2, 1]`, `6 6 6`, `ccc`, `hi`,
`kept`, `x!`, `[hello world]`, `HELLO`, `25.5`, `hello [ok]`, `5`.
The ~70% memory-safety figure is attributed to MSRC and Chromium (verified 2026-12-09).
If Part 04 reuses any of these, re-derive rather than copying on trust.

5. Constraints on Part 04's own writing

Snippet-based, no crates. One general `cargo run` reminder per page, near the top.
Part 04 opens, in order: struct forms and `impl`/receivers (04.01.01); associated functions and
builders (04.01.02); enums (04.02.01); `Option`/`Result` and basic combinators (04.03.01);
`match` (04.04.01); `if let`/`let else`/`while let`/let chains (04.04.02); type modeling and
newtype (04.05.01); P2 inventory (04.06.01).
Still closed: trait implementations (07.02) — derives are fine; generic functions and generic
structs (07.01); `?` (05.02); `Vec` (06.01); closures (06.04); iterator adaptors (06.05);
`Drop` impls (08.03). Anything else must be explicitly forward-referenced.

**Ordering tension 1 — resolve at `STRUCTURE: 04`.** Enums (04.02.01) and `Option`/`Result`
(04.03.01) precede `match` (04.04.01) and `if let` (04.04.02). Those pages must inspect variants
somehow. Choose and record: permitted combinators only; explicitly forward-referenced
read-only `match` previews; or a local minimal introduction. Do not silently assume 04.04 has
happened. Note that `unwrap_or_else` takes a closure (06.04) and is therefore not a free escape.

**Ordering tension 2 — resolve at `STRUCTURE: 04`.** Builders (04.01.02) precede `Option`
(04.03.01), yet builder fields are conventionally `Option<T>`. Choose plain fields with
defaults, or an explicit forward reference, and say so.

**Verify let chains** against the pinned toolchain before 04.04.02; `page_index.md` records
them as stable 1.88 / edition 2024.

Planned visuals: 04.01.01 one (receivers), 04.01.02 zero, 04.02.01 one (enum layout),
04.03.01 one (null vs Option), 04.04.01 zero, 04.04.02 zero, 04.05.01 one (state modeling),
04.06.01 one (state machine). Prefer Mermaid and tables; animations become
`VISUAL ASSET REQUEST` placeholders plus manifest rows.

Custom data is where learners start designing rather than merely obeying. Keep the distinction
between language rules (exhaustiveness, move-out-of-enum restrictions), compiler behaviour
(layout optimization, niche filling), and library contracts (`Option`/`Result` methods)
explicit on every page. Enum layout in particular: the tag+payload model is conceptual;
exact size and niche optimizations are implementation details (13.03).

6. Voice locks carried forward

Second person, direct, no hype. "The compiler refuses", not "Rust won't let you". Diagnostics
trimmed and labelled as paraphrased. Expected output in `text` blocks. Tables for comparisons.
Misconceptions as `:::warning` with the false belief as the title. Every page ends with
`## N. 📚 Further reading`, opening with the originality sentence. Numeric labels only.
One `:::details Solution` per exercise. No navigation footers. No meta-commentary in files.
