# Option

`const { Option } = window.ExamsUI;`

~~~jsx
<ExamsUI.Option />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Option"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `letter` | `string` |  | Alternative letter (A–E). |
| `state?` | `"idle" \| "selected" \| "correct" \| "incorrect" \| "eliminated" \| "disabled"` | `"idle"` | Visual/domain state. |
| `selected?` | `boolean` |  | Shorthand for state="selected". |
| `disabled?` | `boolean` |  | Locks selection and elimination after confirmation. |
| `onClick?` | `() => void` |  |  |
| `onEliminate?` | `() => void` |  | Enables explicit X button and right-click elimination/restoration (Spec R4). |
| `children` | `React.ReactNode` |  |  |

## Notes

Answer alternative with a letter, in six states: `idle` (not selected), `selected`, `correct`, `incorrect`, `eliminated` and `disabled`. Pass `state`; the old `selected` boolean still works.

| State | Look | Behavior |
| --- | --- | --- |
| idle | Neutral bubble | Hover nudges 2px; click selects |
| selected | Black bubble (light bubble in dark), `ex-on-ink` text | `aria-pressed` true |
| correct | `ex-ok-bg` with 2px `ex-ok` border, green letter and a ✓ mark | Pops in (380ms spring) |
| incorrect | `ex-bad-bg` with 2px `ex-bad` border, red letter and a ✕ mark | Short shake (240ms) |
| eliminated | 50% opacity, struck-through text | Not clickable; the user can restore it from outside the component |
| disabled | 55% opacity, no hover | After answering; correct and incorrect keep full opacity |

Feedback is never color-only: correct and incorrect add a mark, eliminated strikes the text. Annulled questions show no answer key and use the `ex-warn` notice instead. Tokens: `ex-ok`, `ex-ok-bg`, `ex-bad`, `ex-bad-bg`, `ex-warn`, `ex-warn-bg` (light and dark). Under reduced motion the pop and shake do not run.

Preview: `components/Option/preview.html`.
