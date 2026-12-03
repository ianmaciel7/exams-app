# QuestionGrid

`const { QuestionGrid } = window.ExamsUI;`

~~~jsx
<ExamsUI.QuestionGrid />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.QuestionGrid"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `total` | `number` |  |  |
| `current` | `number` |  |  |
| `statuses?` | `Record<number, QuestionCellStatus>` |  |  |
| `pageRange?` | `[number, number]` |  |  |
| `onSelect?` | `(num: number) => void` |  |  |

## Notes

Numbered grid to jump to any question, with status colors and the current page range highlighted. Replaces NavigatorModal on desktop.

Preview: `components/QuestionGrid/preview.html`.
