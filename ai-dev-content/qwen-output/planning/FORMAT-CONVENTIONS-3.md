# FORMAT-CONVENTIONS-3 — file naming & links (author, 2026-12-04)

F10. Lesson files are named lesson.mdx (NOT index.mdx). Author renamed all existing lesson
folders and corrected "name" in page _meta.json. Reason: with index.mdx, the Rspress
prev/next button rerouted to the top of the same page (directory-index behavior).
Page _meta.json pattern is now:
{ "type": "file", "name": "lesson", "label": "Lesson" }
{ "type": "file", "name": "exercises", "label": "Exercises" }
Never create index.mdx inside page folders. Page dirs are expandable groups.
Supersedes the index.mdx pattern in STRUCTURE-01 §D.

F11. No exercises-link section inside the lesson when exercises.mdx is adjacent
(prev/next buttons cover it). Link to exercises only when the target is far away
or when referencing one specific exercise.

F9 (re-emphasized — author corrected this twice): EVERY container has a blank line
before the opener, after the opener, before the closer, and after the closer:

text

:::type Title

content

:::

text

Applies from 01.02.02 onward. Author corrected prior files personally; not regenerated.
