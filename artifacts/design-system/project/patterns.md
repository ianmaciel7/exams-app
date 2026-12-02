# Patterns & States

Composition patterns and domain state rules for Exams App (Stage 2, aligned with `Spec v0.2.0` `R1–R11` and `/grill-me` decisions `Q1–Q14`).

## 1. App Shell & Responsive Layout

- **Desktop (`>= 900px`):** fixed `320px` sidebar (`--ex-sidebar-w`) + fluid reading stage centering a `max-width: 760px` (`--ex-content-max`) single-column reading area.
- **Mobile & Tablet Portrait (`< 900px`, `--ex-bp-mobile`):** sidebar collapses into a full-width selection view / navigation sheet that never covers the active question while reading. Validate under continuous resize (`360px` → `1440px`) so statements, options, images, tables, and SQL/Java code remain comfortable.
- **Empty Start State (`R1`):** opens with no exam selected, showing the flat brand avatar, short PT-BR prompt, and quick-entry exam cards.

## 2. Question Reading & Long Content

- **Base text (`Texto de apoio`, `R3`):** always expanded by default on every dependent question, manually collapsible/expandable via `<details>`.
- **Official fidelity (`R6`):** statements, alternatives, captions, images, tables, and SQL/Java blocks reproduce official exam files word for word. Tables scroll horizontally inside a bordered container (`14px` radius exception); code uses `JetBrains Mono` (`code` style).

## 3. Question Solving, Elimination & Retry (`Refazer`)

| Layer | States | Rules |
|---|---|---|
| **UI Interaction** | `default`, `hover`, `pressed`, `focus-visible`, `selected`, `disabled`, `expanded`, `collapsed` | Keyboard focus ring `2px solid var(--ex-focus)`; mobile targets `>= 44px`, desktop `>= 36px`. |
| **Option Domain** | `idle`, `selected`, `correct`, `incorrect`, `eliminated`, `disabled` | Eliminate/restore via the ghost `Scissors` button (left of the letter, hover/focus/touch reveal) or right-click without selecting (`R4`); restoring never selects; eliminations persist across navigation. |
| **Question Domain** | `unanswered`, `selected`, `confirmed` (`correct` \| `incorrect` \| `recorded`), `annulled`, `revisited`, `retried` | Default requires explicit `Responder` click; `Correção automática` (`Auto` on mobile) is `off` by default, persisted, and never alters already-confirmed answers. Official answer key is never revealed before confirmation. |

### `Refazer` & Attempt History (`Q9`)
When the user clicks **`Refazer`** on a confirmed question:
1. Clear the current selection and eliminated options.
2. Hide the official answer key and `AnswerFeedback` banner.
3. Preserve personal attempt history (distinguishing the **current in-progress attempt** from the **last confirmed result**).
4. Never double-count a retried question in overall progress or accuracy denominators.
5. Keep **`QuestionNavigator`**, **`ProgressSummary`**, and **`StatisticsPanel`** synchronized: cells and totals reflect the last confirmed attempt until the new attempt is confirmed.

## 4. Personal Statistics (`StatisticsPanel`)

- Starts **collapsed** on every question (`R4`), opens only on explicit click, and collapses automatically when navigating to another question.
- Contains only real personal data (attempts, subject accuracy, official answer key source). There is no community statistic and no placeholder for one.
- Uses `tabular-nums` (`Inter` / `JetBrains Mono` `uid`) and excludes annulled questions (`DATAPREV Q58`) from completion and accuracy denominators (`R8`).

## 5. Keyboard & Accessibility (WCAG 2.2 AA)

- Theme: the first visit follows the system preference (`prefers-color-scheme`); once the user toggles, the choice is persisted and wins over the system.

- Shortcuts (`A–E` for non-eliminated options, `Enter` to confirm, `←/→` non-circular navigation) are ignored when focus is inside `<input>`, `<textarea>`, or interactive form controls.
- `AnswerFeedback` uses `role="status"` + `aria-live="polite"`.
- `QuestionNavigator` closes on `Escape` and returns focus to its trigger button.
- Every color signal pairs with text and/or an icon (`✓`, `✕`). All motion respects `prefers-reduced-motion: reduce`.

## 6. Question Properties & Related Objects

- **Properties vs relations.** Official question number and year are primitive properties: static text. Concurso, Prova, Banca, Órgão, Cargo, Especialidade, Disciplina, Assunto and Subassunto are objects with stable ids (`banca:fgv`) and explicit relations; they are never tags, filters or decorative badges. The technical question id is not shown in the interface.
- **Header.** Number pill and status badge stay capsules. Two compact rows follow: exam context (`Concurso › Prova · Banca · Órgão`) and classification (`Disciplina › Assunto › Subassunto`). `›` marks hierarchy, `·` marks siblings. The statement and options keep visual priority; the header is never a property form.
- **Links.** A value is a link (`EntityLink`) only when a destination exists; otherwise it is plain text. Links differ from static text by ink color with a thin underline, hover and open tint, `focus-visible` ring and press feedback.
- **Destination (this version).** A preview (`EntityPreview`), not a page: properties, relations (links that swap the preview, with a back button), and the real count of linked questions. Popover on desktop, bottom sheet under 900px. No lists, filters, search or graph (out of scope, evolution).
- **Inferred classification.** Assunto and Subassunto are inferred by the app (`classificacaoFonte: "inferida"`): dashed underline, screen-reader note and an "Inferida" note in the preview. Never presented as official taxonomy.
- **Data.** One registry (`artifacts/prototype/data/entities.json`, generated by `scripts/build-entities.cjs`) and one resolver (`entities.js`); each question references entities by id. No per-entity or per-question UI files.

