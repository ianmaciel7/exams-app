# QuestionHeader

`const { QuestionHeader } = window.ExamsUI;`

Ink pill with the original question number, optional status badge and position; with `trails` + `resolveEntity` it adds two rows of related-object links with previews (`EntityTrail`, `EntityPreview`).

| Prop | Type | Description |
|---|---|---|
| `number` | `number \| string` | Official question number. |
| `position?` | `string` | e.g. "14 / 70". |
| `status?` | `{ tone, label, icon? }` | Correta, Incorreta, Respondida, Anulada. |
| `trails?` | `{ label, items: EntityRef[] }[]` | Exam context row, classification row. |
| `resolveEntity?` | `(id) => EntityPreviewModel \| null` | Returns null when an entity has no destination (renders static text). |
| `subject?`, `accentColor?` | | Deprecated legacy pill, used only without `trails`. |

Types: `components/QuestionHeader/QuestionHeader.d.ts`. Preview: `components/QuestionHeader/preview.html`.
