# ProgressSummary

`const { ProgressSummary } = window.ExamsUI;`

~~~jsx
<ExamsUI.ProgressSummary />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ProgressSummary"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `total` | `number` |  | Total questions in the exam (including annulled). |
| `correct` | `number` |  | Count of unique questions whose latest confirmed attempt is correct. |
| `incorrect` | `number` |  | Count of unique questions whose latest confirmed attempt is incorrect. |
| `recorded?` | `number` | `0` | Count of unique questions recorded without an official answer key. |
| `annulled?` | `number` | `0` | Count of annulled questions (excluded from denominators per Spec R8). |

## Notes


Segmented exam progress bar and tabular metric tiles (`ExamsUI.ProgressSummary`). Excludes annulled questions from completion and accuracy denominators (Spec R8) and never double-counts retried questions (Q9).

Preview: `components/ProgressSummary/preview.html`.
