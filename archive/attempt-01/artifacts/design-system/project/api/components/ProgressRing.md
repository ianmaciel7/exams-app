# ProgressRing

`const { ProgressRing } = window.ExamsUI;`

~~~jsx
<ExamsUI.ProgressRing />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ProgressRing"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `total` | `number` |  |  |
| `correct` | `number` |  |  |
| `incorrect` | `number` |  |  |
| `recorded?` | `number` |  |  |
| `annulled?` | `number` |  |  |

## Notes

Progress ring with correct, incorrect, remaining and annulled counts. Annulled questions are excluded from progress and accuracy.

Preview: `components/ProgressRing/preview.html`.
