---

title: Vec
description: The growable array — length versus capacity, how push grows the buffer, indexing versus get, and why a live element borrow forbids growth.
page_id: 06.01.01
location: Part 6 · Collections, Strings, Iterators, Closures → 1 · Vec
tier: Core
Prerequisites: "05.09.01 — Mini-project P3: CLI Tool"
time: "~55 min lesson + ~75 min exercises"
format: Code and traces — you run programs and predict growth before observing it
---

# Vec

P3 stores its roster in `[Item; 3]`. That was a deliberate ceiling: the array's length is
part of its type, `Vec` had not been taught, and Part 05 kept printing 06.01.01 as the page
that would lift it. This is that page. `Vec<T>` is Rust's growable array — the first
collection in the book, and the one every later collection is compared against. Nothing
about ownership changes here: a `Vec` is an owned value like `String`, and the rules you
already know are exactly what make its growth safe.

Learning objectives. After this page and its exercises you can:

1. Explain what `Vec<T>` adds over `[T; N]` and what it costs.
2. Distinguish length from capacity and predict which pushes reallocate.
3. Choose between indexing and `get` at a call site, and justify the choice.
4. Explain why the borrow checker rejects holding an element borrow across `push` — the iterator-invalidation promise from 03.01.01, discharged concretely.
5. Pass a `Vec` to functions as `&[T]`, following the ownership contracts of 03.10.01.
6. Upgrade P3's `Store` from `[Item; 3]` to `Vec<Item>` without changing a single printed message.

:::note What you will run

Every program on this page is complete. Type it into your own project and run it with
`cargo run` — that is the only command reminder on this page. Where a program prints
capacity numbers, the page flags which columns are guaranteed and which are implementation
details; check the guarantees exactly and treat the rest as an observation to verify on
your toolchain. One deliberate restriction: the idiomatic helpers `retain` and `sort_by_key`
take closures, and closures are 06.04.01. Until then we write those loops by hand — so that
06.04.01 can show you what you were writing.

:::

## 1. Why the array had to go

An array `[T; N]` fixes `N` in the type (02.03.01). Three readings fit in `[f64; 3]`; a
fourth cannot, because "four readings" is a different type. P3 hit this wall from the other
side: the roster is exactly three items because the type says so, not because the domain
says so. The batch function in 05.09.01 Ex 8 already used `Vec` under an explicit
forward-reference label; that label is now paid off.

What the domain actually needs:

1. A length decided at runtime — read commands until `quit`, accept as many items as arrive.
2. Contiguous storage — index in constant time, iterate in memory order.
3. Owned data with the usual rules — move it, borrow it, drop it at scope end.

In C you would build this with `malloc`, `realloc` and a hand-maintained count, and every
caller would have to know that `realloc` may move the buffer. In garbage-collected languages
the runtime hides the relocation, at the cost of a runtime layer. Rust's answer is `Vec<T>`:
the library manages the buffer, and the borrow checker — not the programmer, not a garbage
collector — proves that no reference survives a relocation. You will see that proof reject
a program in §4.

`Vec<T>` is generic over its element type, exactly like `Option<T>` and `Result<T, E>`
(04.03.01): one type constructor, many element types. Generics in full are 07.01.01; here
you read and use the shape, as you have since Part 04.

## 2. Mental model: a header that owns a buffer

A `Vec` value is a small stack header that owns one contiguous heap buffer. The standard
library's own documentation draws it as three words — a pointer to the buffer, the length,
and the capacity:

```mermaid
flowchart LR
    V["readings: Vec of f64 (stack header)"] --> P["pointer to buffer"]
    V --> L["len 3"]
    V --> C["capacity 4"]
    P --> B["heap buffer, contiguous"]
    B --> E0["slot 0: 7.0"]
    B --> E1["slot 1: 21.5"]
    B --> E2["slot 2: -3.0"]
    B --> E3["slot 3: spare capacity, uninitialized"]
```

Two counts, two meanings:

1. **Length** (`len()`) — how many initialized elements the vector holds. Slots `0..len`.
2. **Capacity** (`capacity()`) — how many elements fit in the current buffer before it must
   be reallocated. Slots `len..capacity` are allocated but uninitialized; safe Rust never
   lets you read them (uninitialized memory is 13.05.01).

Ownership behaves exactly like `String` (03.02.01, 03.03.01): assigning or passing a `Vec`
moves the header — the buffer is not copied; `clone()` duplicates the buffer and every
element (03.04.01); dropping the `Vec` drops its elements and frees the buffer. That drop
is library code — you write no `Drop` impls before 08.03.01.

The std docs separate promises from choices explicitly. This table is the contract you can
build on:

| #   | Statement                                                                                                                           | Status                                            |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1   | Elements live in one contiguous heap buffer; no inline small-buffer optimization                                                    | Documented guarantee                              |
| 2   | `Vec::new()` does not allocate; capacity is 0 until the first push                                                                  | Documented guarantee                              |
| 3   | `push`/`insert` never reallocate while capacity suffices; they do reallocate when `len == capacity`                                 | Documented guarantee                              |
| 4   | `push` is O(1) amortized                                                                                                            | Documented guarantee                              |
| 5   | `vec![a, b, c]`, `vec![x; n]` and `with_capacity(n)` request exactly `n` elements from the allocator; the allocator may return more | Documented guarantee                              |
| 6   | A `Vec` never shrinks on its own; emptying it keeps the capacity                                                                    | Documented guarantee                              |
| 7   | The growth factor and the first allocation size                                                                                     | Implementation detail — explicitly not guaranteed |
| 8   | The header's field order and ABI                                                                                                    | Implementation detail — not stable                |
| 9   | The order in which elements are dropped                                                                                             | Unspecified — do not rely on it                   |

:::important Capacity is a contract, not a hint

The docs state that the reported capacity is "completely accurate, and can be relied on":
a push below capacity cannot reallocate, and a push at `len == capacity` must. That is why
you can predict exactly which pushes move the buffer once you know the starting capacity —
even though the capacity values themselves are not promised.

:::

## 3. Mechanics: building, growing, accessing

Program A builds the readings datum with `push`, then shrinks it:

```rust
fn main() {
    let mut readings: Vec<f64> = Vec::new();
    println!("start: len {} cap-zero {}", readings.len(), readings.capacity() == 0);
    readings.push(7.0);
    readings.push(21.5);
    readings.push(-3.0);
    println!("{readings:?}");
    println!("len {}", readings.len());
    let last = readings.pop();
    println!("{last:?}");
    println!("{readings:?}");
    readings.clear();
    let none = readings.pop();
    println!("{none:?}");
}
```

Expected output:

```text
start: len 0 cap-zero true
[7.0, 21.5, -3.0]
len 3
Some(-3.0)
[7.0, 21.5]
None
```

`push` needs `mut` because it takes `&mut self`; `pop` returns `Option<f64>` — `None` on an
empty vector, never a panic (04.03.01). The type annotation on `Vec::new()` is needed only
when nothing else fixes the element type; after the first `push(7.0)` inference knows
`f64`. The `vec!` macro builds the same vector from a list: `vec![7.0, 21.5, -3.0]`;
`vec![x; n]` repeats a value `n` times, cloning it (macros intro 01.03.01, full Part 12).

Now watch growth. Program B pushes nine values and asserts the two invariants that always
hold — capacity never drops below length, and never decreases across a push:

```rust
fn main() {
    let mut v: Vec<i32> = Vec::new();
    println!("len {} capacity {}", v.len(), v.capacity());
    let mut prev_cap = v.capacity();
    for value in 1..=9 {
        v.push(value);
        assert!(v.capacity() >= v.len());
        assert!(v.capacity() >= prev_cap);
        println!("len {} capacity {}", v.len(), v.capacity());
        prev_cap = v.capacity();
    }
}
```

Representative trace — hand-derived, not compiled. The `len` column is guaranteed. The
capacity column shows what current toolchains typically produce for `i32` (0, then 4, then
doubling); your numbers may differ, and that is allowed. What must match everywhere: the
assertions pass, capacity changes only on a push where `len == capacity`, and it never
shrinks.

```text
len 0 capacity 0
len 1 capacity 4
len 2 capacity 4
len 3 capacity 4
len 4 capacity 4
len 5 capacity 8
len 6 capacity 8
len 7 capacity 8
len 8 capacity 8
len 9 capacity 16
```

Once the first allocation gives capacity 4, the guarantees force the rest of the trace:
pushes 2–4 cannot reallocate, push 5 must, and so on. The growth strategy itself is
deliberately unspecified — the std docs say any strategy must give O(1) amortized `push`,
and the Nomicon's teaching implementation starts at capacity 1 and doubles, which is not
std's current first-allocation size. Both are implementation choices (Nomicon: advanced,
13.05.02 builds a `Vec` from scratch).

import AnimatedSvg from '../../../../../components/AnimatedSvg.tsx';

<AnimatedSvg
  src="/img/part-06/vec-001-growth.svg"
  alt="A Vec header pointing at a heap buffer that is replaced by a larger buffer when the fifth element is pushed, invalidating any reference into the old buffer."
  duration={12}
/>

When you know the count, say so. `with_capacity` requests room for exactly `n` elements in
one allocation (the allocator may hand back more):

```rust
fn main() {
    let mut v: Vec<i32> = Vec::with_capacity(9);
    println!("len {} capacity-at-least-9 {}", v.len(), v.capacity() >= 9);
    let start = v.capacity();
    for value in 1..=9 {
        v.push(value);
    }
    println!("len {} same-buffer {}", v.len(), v.capacity() == start);
}
```

Expected output — both lines are guaranteed, because nine pushes into capacity of at least
9 never hit `len == capacity`:

```text
len 0 capacity-at-least-9 true
len 9 same-buffer true
```

`reserve(extra)` is the mid-life version: it makes room for at least `extra` more elements
beyond the current length, and like growth it may over-allocate. Use it before a bulk
`push` loop or `extend` when you can estimate the incoming count.

Access has two doors, and the choice is a policy decision (05.01.01):

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    println!("{}", readings[1]);
    println!("{:?}", readings.get(1));
    println!("{:?}", readings.get(3));
    match readings.get(3) {
        Some(value) => println!("{value}"),
        None => println!("no reading at 3"),
    }
}
```

Expected output:

```text
21.5
Some(21.5)
None
no reading at 3
```

Indexing `readings[i]` is bounds-checked and panics when `i >= len` — the same rule as
arrays (02.03.01). The index must be a `usize` (02.02.01). `get` returns `Option<&f64>`
instead (04.03.01). Here is the panic, so you have seen it before it surprises you:

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    println!("{}", readings[3]);
}
```

Trimmed panic transcript — paraphrased and flagged: the wording is current library
behavior, not a stability promise, and the line/column depend on your file.

```sh
thread 'main' panicked at src/main.rs:3:
index out of bounds: the len is 3 but the index is 3
```

Positional mutation has three verbs with different costs and different order contracts:

```rust
fn main() {
    let mut v = vec![7.0, 21.5, -3.0];
    v.insert(1, 12.0);
    println!("{v:?}");
    let removed = v.remove(0);
    println!("{removed:?} {v:?}");
    let swapped = v.swap_remove(0);
    println!("{swapped:?} {v:?}");
}
```

Expected output:

```text
[7.0, 12.0, 21.5, -3.0]
7.0 [12.0, 21.5, -3.0]
12.0 [-3.0, 21.5]
```

`insert` shifts everything right of the index; `remove` shifts everything left, preserving
order; `swap_remove` moves the last element into the hole — O(1), but order is not
preserved. All three panic on an out-of-range index (`insert` accepts `i == len`, appending).
Read the Panics section before calling unfamiliar methods — the habit from 01.04.01.

Reference tables. Build and grow:

| #   | Call                           | Receiver    | Effect                                | Cost                |
| --- | ------------------------------ | ----------- | ------------------------------------- | ------------------- |
| 1   | `Vec::new()`                   | —           | empty, no allocation                  | O(1)                |
| 2   | `Vec::with_capacity(n)`        | —           | empty, room for at least `n`          | one allocation      |
| 3   | `vec![a, b, c]` / `vec![x; n]` | —           | owned vector from a list / `n` clones | one allocation      |
| 4   | `push(x)`                      | `&mut self` | append                                | amortized O(1)      |
| 5   | `pop()`                        | `&mut self` | remove last, `Option<T>`              | O(1)                |
| 6   | `insert(i, x)`                 | `&mut self` | shift right, insert at `i`            | O(n)                |
| 7   | `remove(i)`                    | `&mut self` | shift left, return element            | O(n)                |
| 8   | `swap_remove(i)`               | `&mut self` | last element fills the hole           | O(1)                |
| 9   | `reserve(extra)`               | `&mut self` | room for `len + extra` or more        | allocates if needed |
| 10  | `extend(iter)`                 | `&mut self` | append everything an iterator yields  | O(k) plus growth    |

Read and shape:

| #   | Call                            | Receiver              | Effect                            | Cost           |
| --- | ------------------------------- | --------------------- | --------------------------------- | -------------- |
| 1   | `len()` / `is_empty()`          | `&self`               | count / emptiness                 | O(1)           |
| 2   | `capacity()`                    | `&self`               | room before reallocation          | O(1)           |
| 3   | `v[i]`                          | —                     | bounds-checked element; panics    | O(1)           |
| 4   | `get(i)` / `get_mut(i)`         | `&self` / `&mut self` | `Option<&T>` / `Option<&mut T>`   | O(1)           |
| 5   | `first()` / `last()`            | `&self`               | `Option<&T>` at the ends          | O(1)           |
| 6   | `iter()` / `iter_mut()`         | `&self` / `&mut self` | shared / mutable element iterator | O(1) to create |
| 7   | `as_slice()` / `as_mut_slice()` | `&self` / `&mut self` | `&[T]` / `&mut [T]` view          | O(1)           |
| 8   | `truncate(n)`                   | `&mut self`           | drop elements past `n`            | O(dropped)     |
| 9   | `clear()`                       | `&mut self`           | drop all elements, keep capacity  | O(n)           |
| 10  | `shrink_to_fit()`               | `&mut self`           | ask to release unused capacity    | may reallocate |

Iteration is what you already know from 04.06.01: `for item in &v` yields `&T`,
`for item in &mut v` yields `&mut T`, `for item in v` consumes the vector and yields `T`.
`.iter()` and `.iter_mut()` are the explicit spellings of the first two. The protocol behind
`for` — the `Iterator` trait and `into_iter` — is formalised at 06.05.01; adaptors and
`collect` at 06.05.02. Sorting and searching wait for 06.06.01.

## 4. Growth meets the borrow checker

03.01.01 named iterator invalidation and promised the concrete story here. It is one
compile error away:

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = &v[0];
    v.push(4);
    println!("{first}");
}
```

The compiler rejects this. Trimmed diagnostic — the error code is stable, the wording is
paraphrased and flagged (cross-checked against the Book's vector chapter, not run here):

```sh
error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable
```

The rule in prose: `first` is a shared borrow of a place inside `v`'s buffer. `push` takes
`&mut self` — an exclusive borrow of the whole vector. Aliasing XOR mutability (03.05.01)
forbids both being live at once, and `println!` uses `first` after the push, so the shared
borrow is still live there (NLL, 03.06.01). The reason the rule exists is §3's trace: push
may allocate a new buffer, move the elements, and free the old one — `first` would point
into freed memory. This is exactly the use-after-free class from 01.01.01, caught at
compile time.

Note what the checker does not do: it does not inspect today's capacity. Even if this
particular push would fit without reallocating, the program is rejected, because `push`'s
contract permits relocation. The analysis is conservative — sound, not complete
(03.01.01). Two repairs, both ordinary Rust:

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = v[0]; // i32 is Copy: take the value, not a borrow
    v.push(4);
    println!("{first}");
    println!("{v:?}");
}
```

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = &v[0];
    println!("{first}"); // last use: the borrow ends here (NLL)
    v.push(4);
    println!("{v:?}");
}
```

Both print:

```text
1
[1, 2, 3, 4]
```

The same rejection protects loops. This is iterator invalidation by name:

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    for x in &v {
        v.push(*x); // rejected: the loop holds a shared borrow of v
    }
}
```

`for x in &v` borrows the whole vector for the loop's duration; `push` needs exclusive
access inside it. In C++, the analogous `push_back` inside a range-for over a `vector`
compiles and then misbehaves at runtime if growth relocates — the hazard is real in both
languages; Rust moves the report to compile time. When you genuinely need to mutate while
walking, restructure: walk by index over a length you re-check, or build a second vector
and swap it in. Exercise 7 practices exactly that; `retain`, the closure-taking idiom,
arrives at 06.04.01.

## 5. Upgrading P3: from `[Item; 3]` to `Vec<Item>`

The upgrade is surgical. P3's validation (`Sku`'s smart constructor, 05.06.01), its error
enums (05.03.01), and every printed message stay as they are. Only the storage changes:

| #   | P3 element (05.09.01)                     | After the upgrade                      | Effect                                  |
| --- | ----------------------------------------- | -------------------------------------- | --------------------------------------- |
| 1   | `items: [Item; 3]`                        | `items: Vec<Item>`                     | the length leaves the type              |
| 2   | `Store::new` builds a three-element array | `Vec::new` plus `push`, or `vec![...]` | the roster can grow at runtime          |
| 3   | `find` loops `for item in &self.items`    | unchanged                              | `&Vec<Item>` iterates like `&[Item; 3]` |
| 4   | `total_available` loops the same way      | unchanged                              | same body, any length                   |
| 5   | the duplicate-sku scan over three items   | same scan, any length                  | correctness scales with the roster      |
| 6   | `report` and its renderings               | unchanged                              | every message preserved                 |

The key observation: the loop bodies do not change, because `for item in &array` and
`for item in &vec` both yield `&Item` (04.06.01). `apply_to`'s `for item in &mut self.items`
is likewise untouched. This is the payoff of borrowing contracts: code written against
borrows survives a change of owner.

Here is the idea as a standalone program, stripped to storage — plain `String` skus stand
in for P3's `Sku` newtype so the whole demo fits on one page; in P3 itself the newtype and
its validation remain. The roster and the `total_available` rule are P3's:

```rust
#[derive(Debug, Copy, Clone)]
enum Stock {
    Available(u32),
    Reserved(u32),
    Sold(u32),
}

#[derive(Debug)]
struct Item {
    sku: String,
    stock: Stock,
}

struct Store {
    items: Vec<Item>,
}

impl Store {
    fn new() -> Store {
        Store { items: Vec::new() }
    }

    fn add(&mut self, sku: &str, stock: Stock) {
        self.items.push(Item { sku: sku.to_string(), stock });
    }

    fn find(&self, sku: &str) -> Option<&Item> {
        for item in &self.items {
            if item.sku == sku {
                return Some(item);
            }
        }
        None
    }

    fn total_available(&self) -> u32 {
        let mut total = 0;
        for item in &self.items {
            if let Stock::Available(n) = item.stock {
                total += n;
            }
        }
        total
    }
}

fn main() {
    let mut store = Store::new();
    store.add("A-1", Stock::Available(3));
    store.add("B-2", Stock::Available(2));
    store.add("C-3", Stock::Sold(1));
    println!("total {}", store.total_available());
    match store.find("B-2") {
        Some(item) => println!("found {} {:?}", item.sku, item.stock),
        None => println!("unknown sku"),
    }
    store.add("D-4", Stock::Available(4));
    store.add("E-5", Stock::Reserved(2));
    println!("total {}", store.total_available());
    println!("items {}", store.items.len());
}
```

Expected output:

```text
total 5
found B-2 Available(2)
total 9
items 5
```

The canonical roster still totals 5; the canonical session trace (`reserve A-1` then
`restock B-2 10`, totals 5 → 12) is unchanged, because `transition` and `apply` are
untouched. What is new: a fourth and fifth item — the thing `[Item; 3]` could not do.
`find` still returns `Option<&Item>`; the returned borrow is valid until the next mutation
of the store, which is §4's rule wearing a method signature. Exercise 10 adds the
duplicate-sku rejection with P3's exact message.

## 6. Engineering notes

**Borrow, don't own, at function boundaries.** A function that only reads elements should
take `&[T]`, not `&Vec<T>` and not `Vec<T>` (03.10.01: over-narrow parameters, round-trip
ownership). One signature then serves arrays, vectors and sub-slices:

```rust
fn total(readings: &[f64]) -> f64 {
    let mut sum = 0.0;
    for value in readings {
        sum += *value;
    }
    sum
}

fn main() {
    let fixed = [7.0, 21.5, -3.0];
    let owned = vec![7.0, 21.5, -3.0];
    println!("{}", total(&fixed));
    println!("{}", total(owned.as_slice()));
    println!("{}", total(&owned));
}
```

Expected output:

```text
25.5
25.5
25.5
```

:::note A coercion you can already read

`total(&owned)` passes a `&Vec<f64>` where `&[f64]` is expected, and it compiles: the
compiler converts the reference automatically. This is deref coercion — a fixed reading
shape for now, mechanism at 08.02.01. In our own code we prefer the explicit
`as_slice()` (and `as_str()` for strings, 06.02.01); the full-range slice `&owned[..]`
(03.07.01) works too. Arrays borrow as slices the same way (03.07.01).

:::

Mutation through a borrow works the same way — `&mut [T]` when the length stays fixed:

```rust
fn double_all(readings: &mut [f64]) {
    for value in readings {
        *value *= 2.0;
    }
}

fn main() {
    let mut owned = vec![7.0, 21.5, -3.0];
    double_all(owned.as_mut_slice());
    println!("{owned:?}");
}
```

Expected output:

```text
[14.0, 43.0, -6.0]
```

A function that changes the _length_ — pushing or removing — needs `&mut Vec<T>`, because a
slice cannot change its own length. That is an API decision, not a limitation to work
around (03.10.01).

Four more habits worth keeping:

1. **Preallocate when the count is known or estimable.** `with_capacity` before a build
   loop, `reserve` before a bulk append. The docs recommend it explicitly; it turns a
   logarithmic number of reallocations into zero or one.
2. **Index when provably in range; `get` when input-driven.** `for i in 0..v.len()` makes
   `v[i]` provably safe; an index parsed from user input is a `get` plus a `match`
   (05.01.01's recoverability axis).
3. **Never plan around "this push won't reallocate."** The checker reasons from the
   contract (§4). Restructure the loop instead.
4. **Capacity is not a leak, and clearing is not freeing.** `clear` drops the elements but
   keeps the buffer — guaranteed, because a `Vec` never shrinks on its own. That is a
   feature for reuse loops; when you truly want the memory back, `shrink_to_fit` asks for
   it. Two related caveats from the docs: element drop order is unspecified, and removed
   elements' bytes are not erased — do not rely on `Vec` for secret zeroing (14.05.01).

Contiguous storage is also why `Vec` is the default collection: iteration walks memory in
order, which caches reward. The full performance treatment is 14.01.01; the honest summary
now is "contiguous and cache-friendly, with occasional relocation costs you can control."

## 7. Common misconceptions

:::warning Capacity is how many elements the vector has

That is `len`. Capacity is room before reallocation. A vector with len 3 and capacity 8
holds three elements; iterating it visits three, not eight. The spare slots are
uninitialized and unreadable in safe Rust.

:::

:::warning Vec::new() allocates

It does not. The docs state the vector will not allocate until elements are pushed onto
it; capacity is 0. `with_capacity(n)` is the constructor that allocates up front — for
exactly `n` requested elements, though the allocator may return more.

:::

:::warning push is always O(1)

It is O(1) amortized: most pushes write one slot, but a push at `len == capacity`
reallocates and moves every element — O(n) for that push. Averaged over a run of pushes
the cost per push is constant. If a single worst-case pause matters, preallocate.

:::

:::warning If this push will not reallocate, holding the borrow is fine

The checker rejects the program regardless of today's capacity, because `push`'s contract
permits relocation. It is sound, not complete (03.01.01). Copy the value out, end the
borrow before the push, or restructure the loop.

:::

:::warning Indexing a Vec returns an Option

`v[i]` is bounds-checked and panics; `v.get(i)` returns `Option<&T>`. Two doors, two
policies (05.01.01). If you want the failure as a value, ask for the value-shaped door.

:::

:::warning clear() frees the buffer

`clear` drops the elements and sets len to 0; the capacity stays, guaranteed — a `Vec`
never shrinks on its own. Reuse is the point. `shrink_to_fit` is the explicit request to
give memory back, and even it is best-effort.

:::

## 8. Summary

1. `Vec<T>` is an owned, contiguous, growable array: a stack header (pointer, len,
   capacity) owning one heap buffer. It moves, clones and drops like `String`.
2. Length counts initialized elements; capacity is a reliable contract — pushes below it
   never reallocate, pushes at `len == capacity` always do. Growth strategy and header
   layout are implementation details; amortized O(1) push, contiguity, no spontaneous
   shrinking, and no allocation in `new()` are guarantees.
3. Indexing panics; `get` returns `Option`. `insert`/`remove` shift (O(n)); `swap_remove`
   trades order for O(1); `pop`/`push` work the back in O(1).
4. A live element borrow forbids growth: E0502 is iterator invalidation turned into a
   compile error, and the checker reasons from the method contract, not the current
   capacity.
5. Functions that read take `&[T]`; functions that change length take `&mut Vec<T>`.
   `as_slice()` is the explicit bridge; `&Vec<T>` coerces automatically (08.02.01).
6. P3's `Store` upgrades by changing one field and its constructors — the loops, the
   errors and every printed message survive, because they were written against borrows.

### Self-check

1. Before any push, how do `Vec::new()` and `Vec::with_capacity(100)` differ in allocations?

:::details Solution

1. `Vec::new()` performs no allocation; capacity is 0.
2. `with_capacity(100)` requests room for exactly 100 elements in one allocation; the
   allocator may return more, and `capacity()` reports at least 100.
3. Both have len 0 — capacity is never length.

:::

2. A vector has len 3 and capacity 4. Does the next push reallocate? The one after it?

:::details Solution

1. The next push (len 3, capacity 4) fits: no reallocation — guaranteed by the capacity
   contract.
2. After it, len is 4 and capacity is 4, so the following push must reallocate.
3. The new capacity's value is not guaranteed; only the fact of reallocation is.

:::

3. What do `readings[3]` and `readings.get(3)` do on a vector of len 3?

:::details Solution

1. `readings[3]` panics: index out of bounds (the valid indices are `0..len`).
2. `readings.get(3)` returns `None` — failure as a value, no panic.
3. Choose by policy: provably-in-range indices may use `[]`; input-driven ones use `get`.

:::

4. Why is `let r = &v[0]; v.push(9); println!("{r}");` rejected even when the push would fit?

:::details Solution

1. `r` is a shared borrow into the buffer, live until the `println!`.
2. `push` needs `&mut self`; aliasing XOR mutability forbids overlap.
3. The checker uses `push`'s contract — growth may relocate the buffer — not today's
   capacity. Conservative: sound, not complete.

:::

5. Which of these are guarantees: doubling growth, amortized O(1) push, contiguous elements?

:::details Solution

1. Doubling growth: implementation detail — the docs explicitly decline to promise a
   growth strategy.
2. Amortized O(1) push: guaranteed.
3. Contiguous elements: guaranteed — it is `Vec`'s defining property.

:::

6. What changes in P3's `find` when `items` becomes `Vec<Item>`?

:::details Solution

1. Nothing. `for item in &self.items` yields `&Item` for both an array and a `Vec`.
2. The signature `fn find(&self, sku: &str) -> Option<&Item>` is unchanged.
3. Only the field's type and the constructors change — the borrow-based code survives.

:::

## 9. 📚 Further reading

Original explanations on this page; the sources below are references, not adapted text.

1. [std: Vec](https://doc.rust-lang.org/std/vec/struct.Vec.html) — the primary source: the Capacity and reallocation and Guarantees sections back every contract claim on this page.
2. [std: slice](https://doc.rust-lang.org/std/primitive.slice.html) — the `&[T]` view your functions should take; iteration yields references.
3. [The Book, ch. 8.1: Vectors](https://doc.rust-lang.org/book/ch08-01-vectors.html) — tutorial framing, including the same E0502 example.
4. [Nomicon: Implementing Vec](https://doc.rust-lang.org/nomicon/vec/vec.html) — advanced: the [layout](https://doc.rust-lang.org/nomicon/vec/vec-layout.html), [allocation and growth](https://doc.rust-lang.org/nomicon/vec/vec-alloc.html) and [push/pop](https://doc.rust-lang.org/nomicon/vec/vec-push-pop.html) chapters show the machinery this page treats as a contract. Full rebuild at 13.05.02.

---

title: "Exercises: Vec"
description: Ten exercises on capacity and growth, indexing versus get, the borrow checker at growth points, cost-aware removal, and upgrading the P3 roster.
page_id: 06.01.01 · exercises
location: Part 6 · Collections, Strings, Iterators, Closures → 1 · Vec
tier: Core
Prerequisites: 06.01.01 lesson — Vec
time: "~75 min"
format: Code and prediction — every program is complete and runnable
---

# Exercises: Vec

Ten problems, rising difficulty: vocabulary → building → predicting growth → reading
access code → diagnosing the borrow error → debugging an off-by-one → refactoring a
removal loop → a bounded-buffer abstraction → an interleaving algorithm → the roster
upgrade with duplicate rejection.

:::note How to work

Type each program into your own project and run it with `cargo run`. Expected output is
given in `text` blocks; compare by eye. Where a capacity value is an implementation detail,
the exercise says so — check the guaranteed parts exactly. No closures anywhere: the
hand-written loops here are deliberate, and 06.04.01 replaces them.

:::

Difficulty: ★ recall → ★★★★ design. Try each problem before opening its solution.

## Exercise 1 ★ — Guarantee or choice (comprehension)

For each statement, answer true or false and name the source of the answer (documented
guarantee, implementation detail, or neither):

| #   | Statement                                               |
| --- | ------------------------------------------------------- |
| 1   | `Vec::new()` allocates a small buffer immediately       |
| 2   | `capacity()` is the number of elements currently stored |
| 3   | A push below capacity cannot reallocate                 |
| 4   | Growth may move every element to a new address          |
| 5   | The current growth factor is a language guarantee       |

:::details Hint

Two of these are about the len/capacity distinction; three are about what the std docs
promise versus choose. Re-read the guarantees table in §2 of the lesson.

:::

:::details Solution

1. False. `new()` does not allocate until the first push — documented guarantee.
2. False. That is `len`; capacity is room before reallocation — documented definitions.
3. True. The reported capacity is "completely accurate, and can be relied on" — documented
   guarantee.
4. True. Reallocation allocates a new buffer and moves the elements — documented behavior;
   this is why stale references are rejected.
5. False. The docs explicitly decline to guarantee any growth strategy; only amortized
   O(1) push is promised. The factor is an implementation detail.

Why it matters: every prediction exercise below rests on sorting promises from choices.

:::

## Exercise 2 ★ — Build, shrink, regrow (syntax)

Write a complete program that: creates an empty `Vec<f64>`; pushes `7.0`, `21.5`, `-3.0`;
prints the vector with `{:?}` and its len; pops once and prints the result with `{:?}`;
pushes `12.0`; prints the vector again. Acceptance — exact output:

```text
[7.0, 21.5, -3.0] len 3
Some(-3.0)
[7.0, 21.5, 12.0]
```

:::details Hint

`push` and `pop` need `mut`. `pop` returns an `Option<f64>` — print it directly with
`{:?}`; do not unwrap it.

:::

:::details Solution

1. Reasoning: the vector is built and shrunk through `&mut self` methods; `pop` hands back
   the removed element as `Some`, or `None` when empty.
2. Code:

```rust
fn main() {
    let mut readings: Vec<f64> = Vec::new();
    readings.push(7.0);
    readings.push(21.5);
    readings.push(-3.0);
    println!("{readings:?} len {}", readings.len());
    let last = readings.pop();
    println!("{last:?}");
    readings.push(12.0);
    println!("{readings:?}");
}
```

3. Notes: the type annotation is optional once `push(7.0)` fixes the element type.
   `vec![7.0, 21.5, -3.0]` would build the same starting vector in one line; the push
   version is here to make the mutation visible.

:::

## Exercise 3 ★★ — Predict the reallocation points (prediction)

Assume the allocator hands back exactly the requested capacity, so `with_capacity(4)`
starts at capacity 4 and growth doubles from there. Predict the full output:

```rust
fn main() {
    let mut v = Vec::with_capacity(4);
    let start = v.capacity();
    for value in 1..=6 {
        v.push(value);
        println!("len {} same-buffer {}", v.len(), v.capacity() == start);
    }
}
```

Then answer: which rows are guaranteed regardless of the assumption, and which depend on
it?

:::details Hint

A push reallocates exactly when `len == capacity` at the moment of the push. Walk the two
counts side by side.

:::

:::details Solution

1. Reasoning: capacity starts at 4 (by the stated assumption). Pushes at len 0–3 fit; the
   push at len 4 must reallocate; capacity becomes 8, so the push at len 5 fits.
2. Expected output:

```text
len 1 same-buffer true
len 2 same-buffer true
len 3 same-buffer true
len 4 same-buffer true
len 5 same-buffer false
len 6 same-buffer false
```

3. Notes: rows 1–4 are guaranteed unconditionally — `with_capacity(4)` promises at least
   4, so the first four pushes cannot reallocate. Rows 5–6 depend on the assumption: if
   the allocator had returned more than 4, the fifth push might still fit. The lesson's
   rule holds everywhere: the fact of reallocation at `len == capacity` is a promise; the
   capacity values are not.

:::

## Exercise 4 ★★ — Two doors, one vector (code reading)

Predict the output, then answer: which line would panic if its index were replaced by
`readings.len()`, and what do `first()` and `last()` return on an empty vector?

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    println!("{}", readings[0]);
    println!("{:?}", readings.get(3));
    println!("{:?}", readings.first());
    println!("{:?}", readings.last());
    println!("{:?}", readings.get(readings.len()));
}
```

:::details Hint

`{}` is Display, `{:?}` is Debug (02.06.01) — they render `7.0` differently. `len` is
never a valid index.

:::

:::details Solution

1. Reasoning: index 0 exists; index 3 and index `len` are out of range, but `get` reports
   that as `None`. `first`/`last` borrow the ends.
2. Expected output:

```text
7
None
Some(7.0)
Some(-3.0)
None
```

3. Notes: the first line prints `7` because Display omits the trailing `.0`; Debug keeps
   it. Replacing `readings[0]` with `readings[readings.len()]` panics — that is the only
   indexing line. On an empty vector `first()` and `last()` return `None`; they never
   panic. `get(readings.len())` is the idiomatic "one past the end" probe: always `None`.

:::

## Exercise 5 ★★ — Name the rejection (error diagnosis)

This program does not compile:

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = &v[0];
    v.push(4);
    println!("{first}");
}
```

1. State the rule it breaks, in prose, naming the three relevant lines.
2. Explain why the rejection stands even if this push would not reallocate.
3. Give two different repairs that compile, and their output.

:::details Hint

Aliasing XOR mutability (03.05.01), plus borrow liveness (03.06.01). One repair removes
the borrow; the other shortens its life.

:::

:::details Solution

1. Rule: `first` (line 3) is a shared borrow into `v`'s buffer; `push` (line 4) needs an
   exclusive borrow of `v`; the shared borrow is still live at line 5, where `first` is
   used. Shared and mutable borrows may not overlap — E0502. Growth may relocate the
   buffer, which would leave `first` dangling.
2. The checker reasons from `push`'s contract, which permits reallocation on any push at
   `len == capacity`. It does not track today's capacity; the analysis is conservative —
   sound, not complete (03.01.01).
3. Repairs — copy the value (i32 is Copy), or end the borrow before the push:

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = v[0];
    v.push(4);
    println!("{first}");
    println!("{v:?}");
}
```

```rust
fn main() {
    let mut v = vec![1, 2, 3];
    let first = &v[0];
    println!("{first}");
    v.push(4);
    println!("{v:?}");
}
```

Both print:

```text
1
[1, 2, 3, 4]
```

Notes: for a non-Copy element (say `String`), the copy repair becomes `clone()` — a real
cost (03.04.01) — or restructure so the borrow ends first.

:::

## Exercise 6 ★★★ — The off-by-one that panics (debugging)

This program prints three values and then panics. Find the bug, explain it, and give two
fixes: one keeping the `while` loop, one replacing it with iteration.

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    let mut i = 0;
    while i <= readings.len() {
        println!("{}", readings[i]);
        i += 1;
    }
}
```

:::details Hint

Valid indices are `0..len` — half-open (02.05.01). What is the last value of `i` the
condition admits?

:::

:::details Solution

1. Reasoning: `i <= readings.len()` admits `i == 3`, which is not a valid index; the
   fourth iteration indexes one past the end. Output before the panic:

```text
7
21.5
-3
```

then a panic whose message is, in current wording (paraphrased, flagged): index out of
bounds, the len is 3 but the index is 3.
2. Fixes:

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    let mut i = 0;
    while i < readings.len() {
        println!("{}", readings[i]);
        i += 1;
    }
}
```

```rust
fn main() {
    let readings = vec![7.0, 21.5, -3.0];
    for value in &readings {
        println!("{value}");
    }
}
```

3. Notes: both print exactly the three lines and stop. The `for` version removes the
   index entirely — the best fix for a full walk. Keep indexed access for cases that
   genuinely need the position; then `0..len` or `i < len` is the invariant to maintain.

:::

## Exercise 7 ★★★ — Remove in place (refactoring)

Task: delete every negative reading from a `Vec<f64>`, preserving the order of the rest.
The starting version allocates a second vector:

```rust
fn keep_non_negative(readings: &mut Vec<f64>) {
    let mut kept = Vec::new();
    for value in readings.iter() {
        if *value >= 0.0 {
            kept.push(*value);
        }
    }
    *readings = kept;
}
```

1. Explain why the "obvious" one-liner — calling `readings.remove(...)` inside
   `for value in readings.iter()` — is rejected.
2. Refactor to an in-place version with no second allocation.
3. State its worst-case cost, and name the O(1)-per-removal alternative and its trade-off.

Acceptance: `vec![7.0, -1.0, 21.5, -3.0]` becomes `[7.0, 21.5]`; order preserved.

:::details Hint

For part 2: walk by index; after a removal the next element slides into the current
position — do not advance past it.

:::

:::details Solution

1. Reasoning for the rejection: `readings.iter()` holds a shared borrow of the vector for
   the whole loop; `remove` needs `&mut self`. Same E0502 rule as Exercise 5 — mutation
   during iteration is iterator invalidation's compile-time face.
2. In-place refactor:

```rust
fn keep_non_negative(readings: &mut Vec<f64>) {
    let mut i = 0;
    while i < readings.len() {
        if readings[i] < 0.0 {
            readings.remove(i);
        } else {
            i += 1;
        }
    }
}

fn main() {
    let mut readings = vec![7.0, -1.0, 21.5, -3.0];
    keep_non_negative(&mut readings);
    println!("{readings:?}");
}
```

Expected output:

```text
[7.0, 21.5]
```

3. Notes: each `remove` shifts the tail left — O(n) per removal, O(n²) worst case when
   most elements are removed. If order does not matter, `swap_remove(i)` is O(1) per
   removal (and still do not advance `i` after a swap — the swapped-in element is
   unexamined). The parameter is `&mut Vec<f64>`, not `&mut [f64]`: changing length needs
   the vector (03.10.01). The idiomatic one-liner `retain` takes a closure and arrives at
   06.04.01 — this loop is what it replaces.

:::

## Exercise 8 ★★★ — A bounded recent-readings buffer (abstraction)

Design `RecentReadings`, which keeps only the last three values pushed. Requirements:
`new()` starts empty; `push(value)` appends and evicts the oldest when full;
`as_slice()` exposes the contents as `&[f64]`. Acceptance table:

| #   | Action               | Contents after       |
| --- | -------------------- | -------------------- |
| 1   | push 7.0, 21.5, -3.0 | `[7.0, 21.5, -3.0]`  |
| 2   | push 12.0            | `[21.5, -3.0, 12.0]` |
| 3   | push 0.5             | `[-3.0, 12.0, 0.5]`  |

Implement it with a `Vec`, print the contents after each stage, and name one alternative
design with its trade-off. Several designs are valid.

:::details Hint

Evict with `remove(0)` when `len == 3`, then push. Preallocate so growth never happens
after construction.

:::

:::details Solution

1. Reasoning: the invariant is `len <= 3`. Evicting before pushing maintains it, and with
   capacity 3 the buffer never reallocates after the first pushes — the capacity contract
   makes that predictable.
2. Code:

```rust
struct RecentReadings {
    items: Vec<f64>,
}

impl RecentReadings {
    fn new() -> RecentReadings {
        RecentReadings { items: Vec::with_capacity(3) }
    }

    fn push(&mut self, value: f64) {
        if self.items.len() == 3 {
            self.items.remove(0);
        }
        self.items.push(value);
    }

    fn as_slice(&self) -> &[f64] {
        self.items.as_slice()
    }
}

fn main() {
    let mut recent = RecentReadings::new();
    recent.push(7.0);
    recent.push(21.5);
    recent.push(-3.0);
    println!("{:?}", recent.as_slice());
    recent.push(12.0);
    println!("{:?}", recent.as_slice());
    recent.push(0.5);
    println!("{:?}", recent.as_slice());
}
```

Expected output:

```text
[7.0, 21.5, -3.0]
[21.5, -3.0, 12.0]
[-3.0, 12.0, 0.5]
```

3. Notes: `remove(0)` shifts two elements — trivial at this size, O(n) in general.
   Alternatives: `insert(0, value)` plus `truncate(3)` (same shifting, different order of
   operations); a fixed `[f64; 3]` plus a cursor (02.03.01 — no allocation at all, more
   bookkeeping); `VecDeque`, the ring-buffer collection built for eviction at both ends,
   at 06.03.02. Exposing `&[f64]` keeps callers borrow-based, so the storage could change
   again without touching them — the §5 lesson in miniature.

:::

## Exercise 9 ★★★★ — Interleave two sequences (algorithmic)

Implement `fn interleave(a: &[i32], b: &[i32]) -> Vec<i32>`: take one element from `a`,
then one from `b`, alternating; when one side runs out, append the rest of the other.
Use a single allocation. Acceptance rows:

| #   | a           | b              | Result                  |
| --- | ----------- | -------------- | ----------------------- |
| 1   | `[1, 2, 3]` | `[10, 20, 30]` | `[1, 10, 2, 20, 3, 30]` |
| 2   | `[1]`       | `[10, 20, 30]` | `[1, 10, 20, 30]`       |
| 3   | `[]`        | `[]`           | `[]`                    |
| 4   | `[1, 2]`    | `[]`           | `[1, 2]`                |

:::details Hint

Two cursors, one `while` with an OR condition, and an `if` per side. The final length is
`a.len() + b.len()` — preallocate it.

:::

:::details Solution

1. Reasoning: advance each cursor independently; a side contributes only while its cursor
   is in range. The result length is known up front, so `with_capacity` eliminates growth
   entirely.
2. Code:

```rust
fn interleave(a: &[i32], b: &[i32]) -> Vec<i32> {
    let mut out = Vec::with_capacity(a.len() + b.len());
    let mut i = 0;
    let mut j = 0;
    while i < a.len() || j < b.len() {
        if i < a.len() {
            out.push(a[i]);
            i += 1;
        }
        if j < b.len() {
            out.push(b[j]);
            j += 1;
        }
    }
    out
}

fn main() {
    println!("{:?}", interleave(&[1, 2, 3], &[10, 20, 30]));
    println!("{:?}", interleave(&[1], &[10, 20, 30]));
    println!("{:?}", interleave(&[], &[]));
    println!("{:?}", interleave(&[1, 2], &[]));
}
```

Expected output:

```text
[1, 10, 2, 20, 3, 30]
[1, 10, 20, 30]
[]
[1, 2]
```

3. Notes: O(a + b) time, one allocation, indexing provably in range on both sides. The
   parameters are `&[i32]`, so arrays and vectors both work (03.10.01). An iterator
   version — `zip` plus a tail — arrives at 06.05.02; it expresses the same algorithm
   without cursors. Both are valid; the indexed form is the one you can write today.

:::

## Exercise 10 ★★★★ — The roster rejects duplicates (integrated, open-ended)

Extend the §5 store idea: `add` must reject a sku that is already present, returning
`Result<(), &'static str>` with exactly P3's message `duplicate sku` (05.09.01). Counts
stand in for P3's `Stock` to keep the program standalone. Acceptance — this program:

```rust
fn main() {
    let mut store = Store::new();
    println!("{:?}", store.add("A-1", 3));
    println!("{:?}", store.add("B-2", 2));
    println!("{:?}", store.add("A-1", 9));
    println!("{}", store.total());
    println!("{}", store.items.len());
}
```

prints exactly:

```text
Ok(())
Ok(())
Err("duplicate sku")
5
2
```

Decide where the check lives, justify it, and name the cost of your design and the
collection that would remove it.

:::details Hint

Scan before you push — the same `for item in &self.items` shape as `find`. The scan is a
borrow that ends before the mutation, so §4 is satisfied.

:::

:::details Solution

1. Reasoning: the invariant "no duplicate skus" belongs at the boundary that admits
   items — inside `add`, before the push — so no caller can forget it (boundary
   validation, 04.05.01). The scan borrows `self.items` shared; the borrow ends when the
   loop ends; the push then takes `&mut self` legally.
2. Code:

```rust
#[derive(Debug)]
struct Item {
    sku: String,
    stock: u32,
}

struct Store {
    items: Vec<Item>,
}

impl Store {
    fn new() -> Store {
        Store { items: Vec::new() }
    }

    fn add(&mut self, sku: &str, stock: u32) -> Result<(), &'static str> {
        for item in &self.items {
            if item.sku == sku {
                return Err("duplicate sku");
            }
        }
        self.items.push(Item { sku: sku.to_string(), stock });
        Ok(())
    }

    fn total(&self) -> u32 {
        let mut sum = 0;
        for item in &self.items {
            sum += item.stock;
        }
        sum
    }
}

fn main() {
    let mut store = Store::new();
    println!("{:?}", store.add("A-1", 3));
    println!("{:?}", store.add("B-2", 2));
    println!("{:?}", store.add("A-1", 9));
    println!("{}", store.total());
    println!("{}", store.items.len());
}
```

3. Notes: the rejected `A-1` never enters the vector — total stays 5, len stays 2, and
   the message is byte-for-byte P3's. The scan is O(n) per add, so bulk loading is O(n²);
   a `HashSet` of skus makes the membership test O(1) on average — 06.03.01. Valid
   variants: a separate `try_add` keeping an infallible `add` for trusted paths; returning
   P3's typed `InventoryError` instead of `&'static str` (05.03.01 — the right move inside
   P3 itself); checking with a `find`-style helper to share the scan. What is not valid:
   pushing first and checking later — the invariant would be broken between the two
   steps, and §4's borrow rule would reject the naive version anyway.

:::

## Done? Check yourself

You should now be able to:

- [ ] separate Vec's documented guarantees from its implementation choices;
- [ ] predict len and reallocation points across push, pop and with_capacity;
- [ ] choose indexing or get by policy and defend the choice;
- [ ] name the E0502 rule and repair a borrow-across-growth program two ways;
- [ ] debug an off-by-one index panic and remove the index entirely;
- [ ] refactor a copy-based filter into an in-place loop and state its cost;
- [ ] build a small borrow-based abstraction over a Vec;
- [ ] implement an indexed two-cursor algorithm with one allocation; and
- [ ] enforce a roster invariant at the boundary with the exact preserved message.
