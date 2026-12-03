# Dock

`const { Dock } = window.ExamsUI;`

~~~jsx
<ExamsUI.Dock />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Dock"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  |  |
| `value?` | `number` |  |  |
| `hidden?` | `boolean` |  |  |
| `open?` | `boolean` |  |  |
| `onClick?` | `() => void` |  |  |

## Notes

Floating phone button showing the current question and progress; opens the pane as a bottom sheet.

Preview: `components/Dock/preview.html`.
