# Icon

`const { Icon } = window.ExamsUI;`

~~~jsx
<ExamsUI.Icon />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Icon"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `IconName` |  | Semantic name from the shared registry (`ExamsUI.ICON_NAMES`). |
| `size?` | `16 \| 20 \| 24` | `20` | Optical size in CSS px: 16 inline, 20 controls, 24 headers. |
| `className?` | `string` |  |  |

## Notes


A decorative inline SVG from the shared semantic icon registry. Geometry follows Lucide (ISC license): `24 × 24` viewBox, `1.75` stroke width, round caps and joins, `currentColor`.

Each semantic name has one meaning and one shape: `close`, `chevron-up`, `chevron-down`, `chevron-left`, `chevron-right`, `arrow-up`, `arrow-left`, `arrow-right`, `check`, `search`, `info`, `menu`, `external-link`. `ExamsUI.ICON_NAMES` lists them. An unknown name renders nothing. Add a name only for a real use case, and never reuse one shape for two meanings. Identity marks (`ExamMark`, `ThemeToggle`) stay outside the registry.

Icons are always `aria-hidden` and never focusable: the accessible name belongs to the control (`Button` text or `IconButton` `label`). Optical sizes: 16 px inline, 20 px in controls, 24 px in headers.

Correct: `Button` “Próxima” with `trailingIcon="arrow-right"`. Incorrect: an `Icon` alone used as a clickable element, or `arrow-left` on a forward action.

Uses `currentColor`, so it inherits `ex-text` / `ex-text-2` from its context.

Preview: `components/Icon/preview.html`.
