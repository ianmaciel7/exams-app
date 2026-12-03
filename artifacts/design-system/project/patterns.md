# Patterns & States

Composition patterns and domain state rules for Exams App (Stage 2, aligned with `Spec v0.2.0` `R1–R11` and `/grill-me` decisions `Q1–Q14`).

## 1. App Shell & Responsive Layout

- **Wide (`>= 1280px`):** `280px` sidebar + reading column (`max-width: 720px`) + `320px` supporting pane (ExamPane: progress ring, question grid, this-question stats, entity preview). The sidebar can be collapsed to the `64px` rail with `SidebarToggle` (session-only).
- **Laptop (`1024-1279px`):** `64px` rail + reading column + inline pane.
- **Shell controls:** `SidebarToggle` (start) and `SidePanelToggle` (end) sit in fixed slots of the main header, aligned with the pane header, and never move or unmount when a region opens or closes. Hiding a region never resets its content. Correção automática appears once, in the main header. From `1024px`, where the pane is inline, it closes from its toggle (no `X`), and `Questões` is hidden while the pane shows the question grid.
- **Region and page anatomy:** each region has a `RegionHeader` (`56px`; start / middle / end slots): `TopBar` in the main region holds controls only, the pane header holds its title and close button. The page starts with `PageHeader` (ExamMark, `h1` title, subtitle) and `PageToolbar` (compact page indicator and page actions), which scroll with the content; the numbered `Pagination` above and below the list stays the primary page control.
- **Tablet (`768-1023px`):** rail; the pane slides over with a scrim.
- **Phone (`< 768px`, `--ex-bp-mobile`):** single column; the pane is a bottom sheet opened from the floating Dock. Validate under continuous resize (`360px` to `1440px`).
- **Empty Start State (`R1`):** opens with no exam selected, showing the ExamMark, short PT-BR prompt, and quick-entry exam cards.

## 1b. Question List & Pagination (`Spec v0.3.0 R4`)

- The exam opens as a **vertical, continuous list of questions paginated in groups of 10** (ExamTopics-style), never one question per page. Page size is a prototype constant; DATAPREV has 7 pages and PPSA 6.
- Every question is an instance of the shared **`Question`** component, fed by the real exam data (official number, metadata, base text, statement, images and tables, options, `Responder`, feedback, statistics). No page, file or component exists for an individual question. Questions are separated by a hairline and consistent vertical spacing, not by rounded cards.
- Metadata that is identical for the whole exam (year, banca, órgão, prova) is shown once above the list; a question repeats a field only when it differs from the exam.
- **`Pagination`** (numbered pages, Anterior/Próxima of page) appears at the top and at the bottom of the list. Changing page scrolls to the top and plays `ex-page-in` (380ms, `--ex-ease-out`); it never delays input.
- **State** is per question (`selected`, `eliminated`, `confirmed`, attempts) and per exam (page and scroll). Switching exams or tabs, changing pages and reloading restore the page, scroll and every question state.
- **`QuestionNavigator`** jumps by number: it opens the right page and scrolls to the exact question. The question in focus (clicked or reached with Tab) shows a thin ink bar at its left and receives the keyboard shortcuts.

## 2. Question Reading & Long Content

- **Base text (`Texto de apoio`, `R3`):** always expanded by default on every dependent question, manually collapsible/expandable via `<details>`.
- **Official fidelity (`R6`):** statements, alternatives, captions, images, tables, and SQL/Java blocks reproduce official exam files word for word. Tables scroll horizontally inside a bordered container (`14px` radius exception); code uses `JetBrains Mono` (`code` style).

## 3. Question Solving, Elimination & Retry (`Refazer`)

| Layer | States | Rules |
|---|---|---|
| **UI Interaction** | `default`, `hover`, `pressed`, `focus-visible`, `selected`, `disabled`, `expanded`, `collapsed` | Keyboard focus ring `2px solid var(--ex-focus)`; mobile targets `>= 44px`, desktop `>= 36px`. |
| **Option Domain** | `idle`, `selected`, `correct`, `incorrect`, `eliminated`, `disabled` | Eliminate/restore via the ghost `Scissors` button (left of the letter, hover/focus/touch reveal) or right-click without selecting (`R4`); restoring never selects; eliminations persist across pages. |
| **Question Domain** | `unanswered`, `selected`, `confirmed` (`correct` \| `incorrect` \| `recorded`), `annulled`, `revisited`, `retried` | Default requires explicit `Responder` click; `Correção automática` (`Auto` on mobile) is `off` by default, persisted, and never alters already-confirmed answers. Official answer key is never revealed before confirmation. |

### `Refazer` & Attempt History (`Q9`)
When the user clicks **`Refazer`** on a confirmed question:
1. Clear the current selection and eliminated options.
2. Hide the official answer key and `AnswerFeedback` banner.
3. Preserve personal attempt history (distinguishing the **current in-progress attempt** from the **last confirmed result**).
4. Never double-count a retried question in overall progress or accuracy denominators.
5. Keep **`QuestionNavigator`**, **`ProgressSummary`**, and statistics synchronized: cells and totals reflect the last confirmed attempt until the new attempt is confirmed.

## 4. Personal Statistics (inside `Question`)

- Starts **collapsed** on every question (`R4`), opens only on explicit click (height and opacity animate, `--ex-dur-base`) and stays as the user left it; there is no automatic collapse.
- Contains only real personal data (attempts, subject accuracy, official answer key source). There is no community statistic and no placeholder for one.
- Uses `tabular-nums` (`Inter` / `JetBrains Mono` `uid`) and excludes annulled questions (`DATAPREV Q58`) from completion and accuracy denominators (`R8`).

## 5. Keyboard & Accessibility (WCAG 2.2 AA)

- Theme: the first visit follows the system preference (`prefers-color-scheme`); once the user toggles, the choice is persisted and wins over the system.

- Shortcuts act on the question in focus: `A–E` for non-eliminated options and `Enter` to confirm; `←/→` change page (non-circular); `Escape` closes the navigator. They are ignored when focus is inside `<input>`, `<textarea>`, or interactive form controls.
- `AnswerFeedback` uses `role="status"` + `aria-live="polite"`.
- `QuestionNavigator` closes on `Escape` and returns focus to its trigger button.
- Every color signal pairs with text and/or an icon (`✓`, `✕`). All motion respects `prefers-reduced-motion: reduce`.

## 6. Question Properties & Related Objects

- **Properties vs relations.** Official question number and year are primitive properties: static text. Concurso, Prova, Banca, Órgão, Cargo, Especialidade, Disciplina, Assunto and Subassunto are objects with stable ids (`banca:fgv`) and explicit relations; they are never tags, filters or decorative badges. The technical question id is not shown in the interface.
- **Header.** Number pill and status badge stay capsules. Two compact rows follow: exam context (`Concurso › Prova · Banca · Órgão`) and classification (`Disciplina › Assunto › Subassunto`). `›` marks hierarchy, `·` marks siblings. The statement and options keep visual priority; the header is never a property form.
- **Links.** A value is a link (`EntityLink`) only when a destination exists; otherwise it is plain text. Links differ from static text by ink color with a thin underline, hover and open tint, `focus-visible` ring and press feedback.
- **Destination.** Clicking an `EntityLink` navigates to the entity's page (`EntityHeader` + paginated `Question` list of all linked questions): shows entity type, name, subtitle, inferred note (when applicable), properties, clickable related entities (pushing onto a back stack), and the real linked questions. `EntityPreview` remains available as a lightweight popover/sheet component when inline preview is needed.
- **Inferred classification.** Assunto and Subassunto are inferred by the app (`classificacaoFonte: "inferida"`): dashed underline, screen-reader note and an "Inferida" note in the preview. Never presented as official taxonomy.
- **In the list.** Every `Question` takes `trails` + `resolveEntity`; the exam-level line above the list stays, and per-question topic, differing metadata and technical id are no longer shown.
- **Data.** One registry (`artifacts/prototype/data/entities.json`, generated by `scripts/build-entities.cjs`) and one resolver (`entities.js`); each question references entities by id. No per-entity or per-question UI files.

