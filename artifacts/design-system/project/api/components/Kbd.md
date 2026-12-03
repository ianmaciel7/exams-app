# Kbd

`const { Kbd } = window.ExamsUI;`

~~~jsx
<ExamsUI.Kbd />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Kbd"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactNode` |  | Human-readable key or shortcut. |
| `className?` | `string` |  |  |

## Notes


An inline keyboard-input label using the semantic HTML `kbd` element.

Use to show a key or shortcut next to an instruction, such as “Pressione Enter”. It communicates a shortcut; it does not register or execute it. For a combination, put each key in its own Kbd and show separators as text. Spell out unfamiliar symbols and avoid making keyboard shortcuts the only way to complete an action.

Correct: “Pressione” plus `Kbd` with “Enter”. Incorrect: using Kbd as a clickable button or as a substitute for an accessible control.

Uses `ex-surface-2`, `ex-line-strong`, and `ex-text`; inherits the surrounding font and theme.

Preview: `components/Kbd/preview.html`.
