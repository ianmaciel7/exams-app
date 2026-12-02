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
| `number` | `number \| string` |  | Official question number as printed in the exam. |
| `position?` | `string` |  | Optional position indicator (e.g. "14 / 70"). |
| `subject?` | `string` |  | Optional subject/discipline pill label. |
| `accentColor?` | `string` |  | Exam accent color for the subject pill. |
| `status?` | `{ tone: BadgeTone; label: string; icon?: React.ReactNode }` |  | Optional status badge (Correta, Incorreta, Respondida, Anulada). |

## Notes

Ink pill with the original question number and an optional "n / total" position on the right. Always use the exam's own numbering.

Preview: `components/QuestionHeader/preview.html`.
