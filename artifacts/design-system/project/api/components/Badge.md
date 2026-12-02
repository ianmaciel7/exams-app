# Badge

`const { Badge } = window.ExamsUI;`

~~~jsx
<ExamsUI.Badge />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Badge"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone?` | `BadgeTone` | `"neutral"` | Semantic tone. |
| `accentColor?` | `string` |  | Custom exam accent color when tone="accent". |
| `icon?` | `React.ReactNode` |  | Optional leading icon or symbol (✓, ✕). |
| `className?` | `string` |  |  |
| `children?` | `React.ReactNode` |  |  |

## Notes


Compact status and metadata pill (`ExamsUI.Badge`) in six semantic tones (`neutral`, `correct`, `incorrect`, `info`, `warning`, `accent`). Never conveys state by color alone — pair with clear text or `✓`/`✕`.

Preview: `components/Badge/preview.html`.
