# DECISIONS — quick notes

## D6 (2026-12-04): sidebar label convention — no zero-padding

- Part labels: "Part 1 · Getting Started" (not "Part 01 · ...").
- Chapter labels: "1 · Why Rust" — chapter number within its part, no part prefix, no padding.
- Page labels: the page title only. All nested display labels follow this pattern.
- UNCHANGED: page IDs (01.01.01), folder names (part-01-getting-started, ch-01-why-rust,
  01-01-01-what-rust-is), crate names (ex-01-03-01). Padding stays in identifiers, never in labels.
- Author is correcting the already-saved structure labels personally; assistant applies D6
  to all new content from 2026-12-04 onward.

## Plugin snapshot (author-provided, 2026-12-04)

@rspress/core ^2.1.4 · rspress-plugin-file-tree ^1.0.7 · giscus ^1.0.5 · katex ^1.0.1 ·
mermaid ^2.0.0 · pdf-generator ^1.0.0 · reading-time ^1.0.2 · third-parties ^3.0.1.
Usage policy: STRUCTURE-01 §F (file-tree/katex syntax verified before first use).
