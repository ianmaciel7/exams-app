# ExamRow

`const { ExamRow } = window.ExamsUI;`

~~~jsx
<ExamsUI.ExamRow />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ExamRow"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  | Exam title. |
| `meta?` | `string` |  | One-line metadata (position · board · question count). |
| `color?` | `string` | `"var(--ex-violet)"` | Exam mark color. |
| `progress?` | `number` |  | Progress ratio from 0 to 1; draws the thin progress bar. |
| `progressLabel?` | `string` |  | Text form of the progress, also appended to the accessible name. |
| `selected?` | `boolean` |  | Active/selected row state. |
| `onClick?` | `() => void` |  |  |

## Notes

Sidebar row for one exam: a decorative exam mark, title and one-line metadata.
Provide `title`, `meta` and a `color`. Selected rows use `ex-surface-3` and `aria-pressed`. The mark responds subtly on hover and keyboard focus, and remains still when reduced motion is requested. The visible title identifies the exam without relying on color.

Preview: `components/ExamRow/preview.html`.
