# NavButtons

`const { NavButtons } = window.ExamsUI;`

~~~jsx
<ExamsUI.NavButtons />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.NavButtons"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `hasPrev?` | `boolean` | `true` | Whether a previous question exists (false disables Anterior at #1). |
| `hasNext?` | `boolean` | `true` | Whether a next question exists (false disables Próxima at last question). |
| `onPrev?` | `() => void` |  |  |
| `onNext?` | `() => void` |  |  |

## Notes

Previous/next pair. Next is the ink primary pill, Previous the outlined pill. Disable at the ends with `hasPrev`/`hasNext`. Both press with scale .97.

Preview: `components/NavButtons/preview.html`.
