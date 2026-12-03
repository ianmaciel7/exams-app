---
name: question-list-pagination
description: Prototype lists questions in pages of 10 (ExamTopics-style) with one shared Question component; Spec R4 revised in v0.3.0
metadata:
  type: project
---

**Status:** Design decision from before the 2026-12-03 reset; this does not imply the blank canvas implements it. See [[prototype-restart]] and the current Spec before applying it.

Decided by Ian on 2026-12-02: the exam shows a vertical list of questions paginated 10 per page (numbered pagination at top and bottom), never one question per page. Every question is an instance of the DS `Question` component; `Pagination` is the DS pager. Keyboard shortcuts (A–E, Enter) act on the question in focus, arrows change page, the navigator jumps to the page and scrolls to the question. Page and scroll are remembered per exam. Statistics stay as the user left them. Everything animates with the DS Motion tokens.

**Why:** reading flow without clicking Next, closer to ExamTopics; replaces the one-question-at-a-time R4 of Spec v0.2.0.
**How to apply:** keep Spec R4, `patterns.md` section 1b and the DS components in sync; never add a per-question page, file or component.
