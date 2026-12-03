# SupportingPane

`const { SupportingPane } = window.ExamsUI;`

~~~jsx
<ExamsUI.SupportingPane />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.SupportingPane"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open?` | `boolean` |  |  |
| `onClose?` | `() => void` |  |  |
| `onBack?` | `() => void` |  |  |
| `backLabel?` | `string` |  |  |
| `title?` | `string` |  |  |
| `label?` | `string` |  |  |
| `className?` | `string` |  |  |
| `children?` | `React.ReactNode` |  |  |

## Notes

Right-hand panel of the exam shell. Props: open, onClose, onBack, backLabel, title, children (PaneSection blocks). inline column from `1024px` (closed from `SidePanelToggle`; its `X` is hidden there), slide-over on tablet and bottom sheet on phone (closed with its `X`, the scrim, or the toggle). Its header is a `RegionHeader` (56px), aligned with `TopBar`. Animated with transform and opacity (grid column transition on desktop).

Preview: `components/SupportingPane/preview.html`.
