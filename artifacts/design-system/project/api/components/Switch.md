# Switch

`const { Switch } = window.ExamsUI;`

~~~jsx
<ExamsUI.Switch />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Switch"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` |  | Current toggle state. |
| `onChange` | `(next: boolean) => void` |  | Called with the next boolean state on toggle. |
| `label?` | `string` | `"Correção automática"` | Full desktop label and accessible name. |
| `compactLabel?` | `string` | `"Auto"` | Short mobile label (<=900px); accessible name stays full label. |
| `disabled?` | `boolean` |  | Disabled state. |
| `className?` | `string` |  |  |

## Notes


Accessible `role="switch"` toggle (`ExamsUI.Switch`) used for `Correção automática` (Spec R4/R9).

- Desktop shows the full label (`Correção automática`); below `900px` it shows `Auto` while keeping `aria-label="Correção automática"`.
- Changing the switch never alters already-confirmed answers.

Preview: `components/Switch/preview.html`.
