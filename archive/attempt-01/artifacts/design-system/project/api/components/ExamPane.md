# ExamPane

`const { ExamPane } = window.ExamsUI;`

~~~jsx
<ExamsUI.ExamPane />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ExamPane"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open?` | `boolean` |  |  |
| `onClose?` | `() => void` |  |  |
| `title?` | `string` |  |  |
| `hasProgress?` | `boolean` |  |  |
| `total?` | `number` |  |  |
| `correct?` | `number` |  |  |
| `incorrect?` | `number` |  |  |
| `recorded?` | `number` |  |  |
| `annulled?` | `number` |  |  |
| `hasGrid?` | `boolean` |  |  |
| `current?` | `number` |  |  |
| `statuses?` | `Record<number, QuestionCellStatus>` |  |  |
| `pageFirst?` | `number` |  |  |
| `pageLast?` | `number` |  |  |
| `onSelect?` | `(num: number) => void` |  |  |
| `stats?` | `{ k: string; v: string }[]` |  |  |
| `statsLabel?` | `string` |  |  |
| `preview?` | `{ entity: any; onBack?: () => void; backLabel?: string; onOpen?: () => void; onClose?: () => void; action?: React.ReactNode }` |  |  |

## Notes

Composite pane: entity preview, progress ring, question grid and this-question stats. Takes data props, not children. Correção automática lives only in `TopBar`, not here.

Preview: `components/ExamPane/preview.html`.
