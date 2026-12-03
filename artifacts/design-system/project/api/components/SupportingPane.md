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
| `title?` | `string` |  |  |
| `label?` | `string` |  |  |
| `className?` | `string` |  |  |
| `children?` | `React.ReactNode` |  |  |

## Notes

Right-hand panel of the exam shell. Props: open, onClose, title, children (PaneSection blocks). 320px column on desktop, slide-over on tablet, bottom sheet on phone. Animated with transform and opacity (grid column transition on desktop).

Preview: `components/SupportingPane/preview.html`.
