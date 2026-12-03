# Button

`const { Button } = window.ExamsUI;`

~~~jsx
<ExamsUI.Button />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Button"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant?` | `ButtonVariant` | `"secondary"` | Visual hierarchy variant. |
| `leadingIcon?` | `IconName` |  | Semantic icon before the label (decorative, aria-hidden). |
| `trailingIcon?` | `IconName` |  | Semantic icon after the label (decorative, aria-hidden). |
| `size?` | `"md" \| "sm"` | `"md"` | Size preset (44px min height on mobile <=900px). |
| `disabled?` | `boolean` |  | Disabled state. |
| `ariaLabel?` | `string` |  | Accessible name (required for icon variant). |
| `pressed?` | `boolean` |  | Toggle pressed state. |
| `expanded?` | `boolean` |  | Disclosure expanded state. |
| `className?` | `string` |  |  |
| `onClick?` | `() => void` |  |  |
| `children?` | `React.ReactNode` |  |  |

## Notes


Primary, secondary, ghost, and icon actions (`ExamsUI.Button`) with WCAG 2.2 AA focus-visible rings and 44px mobile touch targets.

## Variants

- `primary` (`ex-ink`): main confirmation CTA (`Responder`).
- `secondary` (`ex-bubble`): navigation and auxiliary actions (`Refazer`, `Anterior`, `Próxima`, `Estatísticas`).
- `ghost`: low-emphasis inline actions.
- `icon`: circular icon controls (`Voltar`, `Eliminar alternativa`) — always pass `ariaLabel`.

## Icons

`leadingIcon` and `trailingIcon` take a semantic name from the `Icon` registry. Icons are decorative (`aria-hidden`): the label names the action. The gap between icon and text is the button's `8px` gap; icons are 20 px (16 px at `sm`). Match direction to meaning: “Anterior” leads with `arrow-left`, “Próxima” trails with `arrow-right`.

Preview: `components/Button/preview.html`.
