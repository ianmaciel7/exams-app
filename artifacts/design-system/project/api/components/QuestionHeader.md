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
| `number` | `number \| string` |  |  |
| `position?` | `string` |  |  |

## Notes

Ink pill with the original question number and an optional "n / total" position on the right. Always use the exam's own numbering.

Preview: `components/QuestionHeader/preview.html`.
