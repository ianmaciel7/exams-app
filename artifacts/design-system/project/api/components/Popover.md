# Popover

`const { Popover } = window.ExamsUI;`

~~~jsx
<ExamsUI.Popover />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Popover"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `trigger` | `string` |  | Visible text for the trigger button. |
| `label` | `string` |  | Accessible name for the non-modal dialog. |
| `children` | `React.ReactNode` |  | Contextual content; its actions are supplied by the consumer. |
| `className?` | `string` |  | Optional class on the trigger. |

## Notes


Show contextual content in a named, non-modal dialog opened by a text button.

Provide a visible `trigger`, an accessible dialog `label` and `children`. The trigger reports whether the dialog is expanded; opening moves focus to the dialog. Escape or the close button returns focus to the trigger; an outside pointer dismisses without stealing focus. The surface is portaled outside clipping ancestors, follows scroll and resize, flips near viewport edges, and scrolls when content exceeds the viewport. Tab is not trapped: this is non-modal.

Use for short optional context or a few related controls. Do not use as a tooltip, menu, modal confirmation, or sole access to essential content. The consumer owns any actions within `children` and must provide their event handlers and accessible labels. Surface, text, border, spacing, radius, focus and elevation reference the system tokens.

Example: “Detalhes” opens a small named panel with relevant context. Incorrect: hiding an irreversible confirmation in a tooltip or requiring right-click to open this panel.

Preview: `components/Popover/preview.html`.
