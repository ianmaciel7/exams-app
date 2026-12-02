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
| `onEliminate?` | `() => void` |  | Enables the ghost scissors button (left of the letter; same icon to eliminate and restore) and right-click elimination/restoration (Spec R4). The button never selects or corrects the option. |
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

**Elimination control (when `onEliminate` is set).** A ghost Lucide `Scissors` button (16px, stroke 1.75, `currentColor`) sits in a permanently reserved 32px slot to the left of the option, before the letter, so nothing shifts on hover. No background, border or container.

| Situation | Scissors |
| --- | --- |
| Default / mouse leave (also for eliminated options) | Invisible (opacity 0) |
| Hover on the option row | Fades in (opacity, 120ms linear) |
| Hover on the scissors | Color moves from `ex-text-2` to `ex-text` |
| `:focus-visible` | Visible with the focus ring (keyboard) |
| Touch (`hover: none`) | Always visible at 60% opacity |
| Locked (`disabled`, correct, incorrect) | Invisible and inert |

Click eliminates (strike-through, option not selectable); a second click restores it. Same icon both ways; tooltip and `aria-label` say "Eliminar alternativa" or "Restaurar alternativa". The click never selects or corrects the option; right-click on the option keeps working. Under `prefers-reduced-motion` the fade is instant.

Preview: `components/Option/preview.html`.
