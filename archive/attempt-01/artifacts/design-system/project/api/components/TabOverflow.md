# TabOverflow

`const { TabOverflow } = window.ExamsUI;`

~~~jsx
<ExamsUI.TabOverflow />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.TabOverflow"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tabs` | `WorkspaceTab[]` |  |  |
| `activeId?` | `string \| null` |  |  |
| `compactLabel?` | `boolean` |  |  |
| `label?` | `string` |  |  |
| `onSelect?` | `(id: string) => void` |  |  |
| `onClose?` | `(id: string) => void` |  |  |
| `className?` | `string` |  |  |
