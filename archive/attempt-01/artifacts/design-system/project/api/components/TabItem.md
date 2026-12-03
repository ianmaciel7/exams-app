# TabItem

`const { TabItem } = window.ExamsUI;`

~~~jsx
<ExamsUI.TabItem />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.TabItem"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tab?` | `WorkspaceTab` |  |  |
| `id?` | `string` |  |  |
| `title?` | `string` |  |  |
| `pinned?` | `boolean` |  |  |
| `closable?` | `boolean` |  |  |
| `region?` | `"main" \| "side"` |  |  |
| `active?` | `boolean` |  |  |
| `draggable?` | `boolean` |  |  |
| `dragging?` | `boolean` |  |  |
| `dropTarget?` | `boolean` |  |  |
| `onSelect?` | `(id: string) => void` |  |  |
| `onClose?` | `(id: string) => void` |  |  |
| `onPin?` | `(id: string) => void` |  |  |
| `onMove?` | `(id: string) => void` |  |  |
| `onReorder?` | `(id: string, delta: number) => void` |  |  |
| `onStepFocus?` | `(dir: number) => void` |  |  |
| `className?` | `string` |  |  |
