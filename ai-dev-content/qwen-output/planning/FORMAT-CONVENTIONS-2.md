# FORMAT-CONVENTIONS-2 — mermaid & container rules (author, 2026-12-04)

F6. NO per-diagram overrides: never emit %%{init: ...}%% directives. The global mermaid
config in rspress.config.ts is the single source of truth (author-configured:
fontSize 18px, htmlLabels, useMaxWidth, wrappingWidth 200, padding 16,
diagramPadding 12, nodeSpacing 32, rankSpacing 44, overflow-visible themeCSS).

F7. NO <br/> inside mermaid labels. Auto-wrapping (wrappingWidth) and fit sizing handle
overflow. Write plain quoted label text.

F8. Container titles are UNQUOTED: :::warning Rust replaces Python — never
:::warning "Rust replaces Python" (quotes render literally).

F9. Blank lines around every container: before the opening :::, after the opener,
before the closing :::, and after the closer. Prevents MDX mis-formatting.

Also noted: author added global SVG pan/zoom (theme/MermaidPanZoom.tsx) — diagrams are
zoomable; no per-page zoom handling needed.
Applies from 01.02.01 onward. Author corrected 01.01.01 / 01.01.02 personally; not regenerated.
