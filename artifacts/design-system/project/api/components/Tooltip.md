# Tooltip

`const { Tooltip } = window.ExamsUI;`

~~~jsx
<ExamsUI.Tooltip />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Tooltip"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `React.ReactElement` |  | A single native focusable HTML element, such as a button or link. |
| `content` | `string` |  | Short supplemental text; never the trigger's only accessible name. |

## Notes


Supplement a native focusable control with a short, non-interactive description.

Pass a single native button or link as `children` and a plain string as `content`. Give the trigger its own accessible name. Existing `aria-describedby` references are preserved. Keyboard focus and non-touch pointer hover show the tooltip; Escape dismisses it. The tooltip is placed outside clipping ancestors, flips near viewport edges, and follows scroll and resize.

Use for optional clarification, not an essential instruction, label, or interactive content. Touch does not reveal hover-only text: provide any necessary information visibly or through a separate accessible control. A disabled native button cannot receive keyboard focus; do not put indispensable help solely on it. This component does not wrap custom React components because their props may not reach the DOM.

Example: a named “Salvar” button with the supplemental description “Salva nesta sessão”. Incorrect: an icon-only button with no accessible name, or a tooltip containing a link. Surface, border, text, spacing and focus colors use the system tokens; the consumer provides the trigger and message.

Preview: `components/Tooltip/preview.html`.
