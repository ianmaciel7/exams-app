# QuestionHeader

`const { QuestionHeader } = window.ExamsUI;`

~~~jsx
<ExamsUI.QuestionHeader />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.QuestionHeader"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `number` | `number \| string` |  | Official question number as printed in the exam (a primitive property, static text). |
| `position?` | `string` |  | Optional position indicator (e.g. "14 / 70"). |
| `status?` | `{ tone: BadgeTone; label: string; icon?: React.ReactNode }` |  | Optional status badge (Correta, Incorreta, Respondida, Anulada). |
| `trails?` | `{ label: string; items: EntityRef[] }[]` |  | Related-object trails, one row each (exam context; discipline > topic > subtopic). Items render as links only when resolveEntity returns a destination. |
| `resolveEntity?` | `(id: string) => EntityPreviewModel \| null` |  | Returns the preview model for an entity id, or null when there is no destination. |
| `subject?` | `string` |  |  |
| `accentColor?` | `string` |  |  |

## Notes

Ink pill with the original question number, an optional status badge and "n / total" position. With `trails` and `resolveEntity` it adds two compact rows of related-object links (exam context; discipline › topic › subtopic) whose previews open inside the header (`EntityTrail` + `EntityPreview`). Only the number pill and the status badge stay capsules; everything else is text or a link. Always use the exam's own numbering. The technical question id is not shown.

Preview: `components/QuestionHeader/preview.html`.

Preview: `components/QuestionHeader/preview.html`.
