# IconButton

`const { IconButton } = window.ExamsUI;`

~~~jsx
<ExamsUI.IconButton />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.IconButton"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Non-empty accessible name describing the action. |
| `children` | `React.ReactNode` |  | Decorative icon; hidden from assistive technology. |
| `size?` | `"md" \| "sm"` | `"md"` | Size preset. |
| `disabled?` | `boolean` |  |  |
| `pressed?` | `boolean` |  |  |
| `expanded?` | `boolean` |  |  |
| `className?` | `string` |  |  |
| `onClick?` | `() => void` |  |  |

## Notes


An icon-only action with a required accessible name, using the standard Button appearance and interaction states.

Use for familiar, compact actions such as closing a panel; prefer a text button when the meaning is not immediately clear. Supply a concise action in `label` (for example, “Fechar painel”), and pass one decorative icon as `children`. An empty or missing label renders nothing to prevent an unnamed control. The icon is hidden from assistive technology.

`pressed` and `expanded` expose toggle and disclosure states when applicable. `disabled` uses the native button state. The component inherits Button's sizing, focus, hover, pressed and reduced-motion behavior; pair it with a tooltip for a visible explanation when available. It does not manage a popup or its focus.

Correct: `IconButton label="Fechar painel"` with a close icon. Incorrect: an icon with no accessible label, or an ambiguous label such as “Ícone”.

Preview: `components/IconButton/preview.html`.
