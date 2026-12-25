# EXERCISE-POLICY (author decision, 2026-12-04)

Supersedes the crate-per-page assumption in master-prompt §8/§10 and the PAGE_INDEX legend
line "all other pages ship exercise/ + solution/ crates".

P1. Basics pages (Parts 01–02 and any small syntax/language page): NO exercise/ or solution/
crates. The learner creates their own scratch project (recommended: `cargo new rust-lab`)
and writes one file per program exercise under `src/bin/NAME.rs`, running it with
`cargo run --bin NAME`.

P2. Verification for basics = the exact expected output printed in the exercise; the learner
compares their terminal output by eye. No `cargo test`, no `-p` flags, no repository
assumptions, no reference to starter/reference crates in learner-facing text.

P3. The author verifies correctness of examples and solutions in their own environment.
The assistant still reports honestly that nothing was compiled here.

P4. Crates with automated tests are used only when manual comparison is impractical
(multi-file projects, libraries, data structures, concurrency, capstones) — and only
after testing is taught (Part 05), or when the author explicitly asks.

P5. Solutions always live in :::details Solution containers directly under the exercise.
There is no separate solutions page and no solutions crate for basics pages.
