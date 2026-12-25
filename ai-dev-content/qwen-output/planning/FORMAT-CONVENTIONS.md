# FORMAT-CONVENTIONS — page presentation rules (author, 2026-12-04)

F1. Identity metadata lives in YAML frontmatter ONLY: title, description, page_id, location,
tier, Prerequisites, time, format. No visible identity table — Rspress does not render
unknown frontmatter fields, so page_id and friends stay hidden from readers.

F2. Mermaid sizing: every diagram opens with an init directive (htmlLabels, padding 16,
diagramPadding 16, nodeSpacing 48, rankSpacing 56, useMaxWidth true). Keep each label
line short (~22 chars max), break lines with <br/>, quote all labels. Author verifies
visually that no box clips its text.

F3. No "Next page" footers and no back-links: Rspress generates prev/next buttons.
Lesson ends with Further reading; exercises end with the Check yourself checklist.

F4. Every enumeration is a real list. Solutions use numbered items, one per line.
Alphabetic items (a) (b) (c) are separated by blank lines so MDX does not collapse
them into one paragraph.

F5. Exercise checklist = GFM task list under "## Done? Check yourself" with the lead-in
"You should now be able to:". (Rspress Steps is for procedures, not checklists;
the native GFM task list is the correct feature.)

Status: 01.01.01 delivered and corrected by the author (approved). 01.01.02 delivered
2026-12-04 under these rules, awaiting review. PROGRESS.md page log updates at the next
approved step, per author instruction not to regenerate prior content.
