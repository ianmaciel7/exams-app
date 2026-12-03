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

Right-hand panel container (`ExamsUI.SupportingPane`, aliased as `ExamsUI.SideWorkspace`). Hosts `AppSidePanelHeader` (either a contextual title or independent `TabBar` + `HistoryNav` per `R13`/`R14`), inline column from `1024px` (closed via `SidePanelToggle`, no `X`), slide-over on tablet, and bottom sheet on phone (closed via `X`, scrim, or toggle). Hiding never closes its tabs.

Preview: `components/SupportingPane/preview.html`.
