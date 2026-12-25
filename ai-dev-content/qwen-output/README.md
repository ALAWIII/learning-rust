## Project status

BOOTSTRAP complete (2026-12-04). Curriculum page split lives in `planning/PAGE_INDEX.md`
(pending author approval). Toolchain pinned to Rust **1.100.1**, edition **2024**.

## Repository layout

- `docs/en/` — the book (Rspress, MDX). Pages: `part-NN/ch-NN/PP-CC-NN-slug/` with
  `index.mdx`, `exercises.mdx`, `_meta.json`, and `exercise/` + `solution/` crates.
- `planning/` — PROGRESS, PAGE_INDEX, BASELINE change control, CI notes, GLOSSARY (starts
  with the first written page).
- `manifests/` — SOURCE_REGISTER (attributions), ASSET_MANIFEST (visuals).
- Root `Cargo.toml` — virtual workspace over all exercise/solution crates.

## Working on the book

```bash
pnpm install
pnpm dev     # authoring server
pnpm build   # production build (dead-link checks enabled)
```

## Working on exercises

```bash
rustup show                  # rust-toolchain.toml pins 1.100.1 automatically
cargo build --workspace      # starters compile; their tests fail until you solve them
cargo test --manifest-path docs/en/.../solution/Cargo.toml   # reference solutions pass
```
See `planning/CI.md` for the full verification policy.

## License

Book content: CC0 1.0 Universal (public domain dedication).
Source code (exercises, solutions, snippets): MIT OR Apache-2.0 at your option.
See [LICENSE.md](./LICENSE.md). Adapted third-party material keeps its original terms
and is credited per page and in `manifests/SOURCE_REGISTER.md`.
