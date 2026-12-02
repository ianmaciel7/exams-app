# QuestionNavigator

`const { QuestionNavigator } = window.ExamsUI;`

~~~jsx
<ExamsUI.QuestionNavigator />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.QuestionNavigator"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `total` | `number` |  | Total number of questions in the exam (e.g. 70 or 60). |
| `current` | `number` |  | Currently active question number (1-based). |
| `statuses?` | `Record<number, QuestionCellStatus>` |  | Map of question number -> last confirmed status (preserved across Refazer until new confirmation). |
| `onSelect?` | `(num: number) => void` |  | Called when the user clicks a cell or submits the numeric jump input. |
| `onClose?` | `() => void` |  | Called when pressing Escape to close the navigator and return focus to its trigger. |

## Notes


Direct-jump question grid and numeric input (`ExamsUI.QuestionNavigator`) with status legend and `Escape` keyboard dismissal (Spec R4, Q9). Cells reflect the last confirmed status so `Refazer` never loses overall progress clarity.

Preview: `components/QuestionNavigator/preview.html`.
