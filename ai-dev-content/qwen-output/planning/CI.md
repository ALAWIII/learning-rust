# CI — documented commands and policy

## Site (Rspress)

- pnpm install
- pnpm dev # local authoring
- pnpm build # production build; dead-link checking is ON by default and must pass

## Rust (pinned by rust-toolchain.toml → 1.100.1, edition 2024)

Policy (§10): starter crates must COMPILE (todo!() stubs) but their tests may fail until the
student completes them; solution crates must PASS the same tests.

Gate (workspace has no members until page 01.03.01 creates the first crate):

```bash
if find docs -type f -name Cargo.toml -print -quit | grep -q .; then
  cargo build --workspace            # starters + solutions must compile
  cargo fmt --all -- --check
  # solutions must pass their tests:
  find docs -type d -name solution | while read -r d; do
    cargo test --manifest-path "$d/Cargo.toml" || exit 1
  done
else
  echo "No exercise crates yet; skipping cargo steps."
fi
```

## Member crate conventions

- Package names: ex-PP-CC-NN (starter), sol-PP-CC-NN (solution); folders exercise/ and solution/.
- Each member Cargo.toml inherits: edition.workspace = true, rust-version.workspace = true,
  license.workspace = true, publish.workspace = true. Version 0.1.0.
  No external deps unless the page teaches them.
- Identical tests in starter and solution (tests/ or #[cfg(test)]); solution passes them all.
- Profiles/patches only in this root manifest (Cargo ignores them in members).

## Notes

- If page-folder depth ever changes (e.g. Appendix A scheme), adjust the members globs here.
- A GitHub Actions workflow file can be generated on request; not created yet.
- Assistant environment cannot run cargo or pnpm; CI/local runs are the verification source.
